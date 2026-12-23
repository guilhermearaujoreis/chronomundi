import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  CheckCircle2,
  Crown,
  DatabaseBackup,
  Flag,
  Globe2,
  Loader2,
  MapPin,
  PlayCircle,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_ID, HISTORICAL_BY_ID, HISTORICAL_TERRITORIES } from '../data';
import { SilhouetteSVG } from '../components/visuals/SilhouetteSVG';
import { FlagImage } from '../components/visuals/FlagImage';
import { EmblemImage } from '../components/visuals/EmblemImage';
import { AutocompleteInput } from '../components/ui/AutocompleteInput';
import {
  getCapitalClickablePoints,
  getEntitySilhouetteFeature,
  isCoordInsideFeature,
  snapCoordsInsideFeature,
} from '../utils/atlas';
import { formatHistoricalPeriodPt } from '../utils/geo';
import {
  GAME_STORE_STORAGE_KEY,
  createInitialGameStoreState,
  exportBackupJson,
  getGameStoreState,
  validateBackupPayload,
  validateGameStoreState,
} from '../store/useGameStore';
import type { ClickablePoint, Continent, GameMode, HistoricalEra } from '../types/game';

export const EXPECTED_COUNTRIES = 197;
export const EXPECTED_HISTORICAL = 50;

interface GalleryCase {
  mode: GameMode;
  id: string;
  motivoPt: string;
}

/** Casos difíceis: antimeridiano (±180°), transcontinentais e territórios ultramarinos. */
const HARD_CASES: GalleryCase[] = [
  { mode: 'modern', id: 'RUS', motivoPt: 'Antimeridiano (Chukotka)' },
  { mode: 'modern', id: 'USA', motivoPt: 'Alasca e Aleutas além de 180°' },
  { mode: 'modern', id: 'FJI', motivoPt: 'Ilhas cortadas pelo antimeridiano' },
  { mode: 'modern', id: 'KIR', motivoPt: 'Arquipélago nos dois hemisférios' },
  { mode: 'modern', id: 'NZL', motivoPt: 'Ilhas principais (sem Tokelau)' },
  { mode: 'modern', id: 'FRA', motivoPt: 'Sem territórios ultramarinos' },
  { mode: 'modern', id: 'NLD', motivoPt: 'Parte europeia (sem Caribe)' },
  { mode: 'modern', id: 'AUS', motivoPt: 'ID 036 duplicado no world-atlas' },
  { mode: 'modern', id: 'TUV', motivoPt: 'Microestado insular' },
  { mode: 'historical', id: 'imperio-mongol', motivoPt: 'Maior império contíguo' },
  { mode: 'historical', id: 'urss', motivoPt: 'Antimeridiano (11 fusos)' },
  { mode: 'historical', id: 'imperio-russo', motivoPt: 'Incluía o Alasca' },
  { mode: 'historical', id: 'imperio-britanico', motivoPt: 'Domínios em todos os oceanos' },
  { mode: 'historical', id: 'imperio-espanhol', motivoPt: 'Américas, Filipinas e Europa' },
  { mode: 'historical', id: 'imperio-portugues', motivoPt: 'Possessões em 4 continentes' },
];

type AssetStatus = 'pendente' | 'ok' | 'falhou';

function probeImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0 || src.endsWith('.svg'));
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

async function probeJson(src: string): Promise<boolean> {
  try {
    const res = await fetch(src, { method: 'GET', cache: 'no-store' });
    if (!res.ok) return false;
    const type = res.headers.get('content-type') ?? '';
    // O servidor de desenvolvimento devolve index.html (200) para caminhos inexistentes
    if (!type.includes('json')) return false;
    const body: unknown = await res.json();
    return typeof body === 'object' && body !== null;
  } catch {
    return false;
  }
}

interface CheckResult {
  labelPt: string;
  ok: boolean;
  detailPt?: string;
}

interface GeometryAuditResult {
  total: number;
  semPoligono: string[];
  capitaisAjustadas: Array<{ id: string; namePt: string; offsetKm: number }>;
  pontosFora: string[];
  duracaoMs: number;
}

function runGeometryAudit(): GeometryAuditResult {
  const started = performance.now();
  const semPoligono: string[] = [];
  const capitaisAjustadas: GeometryAuditResult['capitaisAjustadas'] = [];
  const pontosFora: string[] = [];

  const entities: Array<{ mode: GameMode; id: string; namePt: string }> = [
    ...COUNTRIES.map((c) => ({ mode: 'modern' as const, id: c.id, namePt: c.namePt })),
    ...HISTORICAL_TERRITORIES.map((h) => ({
      mode: 'historical' as const,
      id: h.id,
      namePt: h.namePt,
    })),
  ];

  for (const entity of entities) {
    const feature = getEntitySilhouetteFeature(entity.mode, entity.id);
    if (!feature) {
      semPoligono.push(entity.namePt);
      continue;
    }
    const raw =
      entity.mode === 'modern'
        ? COUNTRY_BY_ID.get(entity.id)
        : HISTORICAL_BY_ID.get(entity.id);
    if (raw) {
      const snap = snapCoordsInsideFeature(feature, raw.capitalCoords);
      if (snap.snapped) {
        capitaisAjustadas.push({ id: entity.id, namePt: entity.namePt, offsetKm: snap.offsetKm });
      }
    }
    for (const point of getCapitalClickablePoints(entity.mode, entity.id)) {
      if (!isCoordInsideFeature(feature, point.coords)) {
        pontosFora.push(`${entity.namePt} (${point.id})`);
      }
    }
  }

  return {
    total: entities.length,
    semPoligono,
    capitaisAjustadas,
    pontosFora,
    duracaoMs: Math.round(performance.now() - started),
  };
}

function runStorageAndBackupChecks(): CheckResult[] {
  const results: CheckResult[] = [];

  // 1. Disponibilidade do localStorage (gravação/leitura/remoção de chave temporária)
  const probeKey = 'chronoworldle:diagnostico:probe';
  try {
    const token = `ok-${Date.now()}`;
    window.localStorage.setItem(probeKey, token);
    const readBack = window.localStorage.getItem(probeKey);
    window.localStorage.removeItem(probeKey);
    results.push({
      labelPt: 'localStorage disponível (gravar, ler e remover)',
      ok: readBack === token,
    });
  } catch (err) {
    results.push({
      labelPt: 'localStorage disponível (gravar, ler e remover)',
      ok: false,
      detailPt: err instanceof Error ? err.message : 'Acesso bloqueado pelo navegador.',
    });
  }

  // 2. Estado persistido atual é válido
  try {
    const raw = window.localStorage.getItem(GAME_STORE_STORAGE_KEY);
    if (!raw) {
      results.push({
        labelPt: `Chave "${GAME_STORE_STORAGE_KEY}" válida`,
        ok: true,
        detailPt: 'Ainda não há progresso salvo (estado inicial em uso).',
      });
    } else {
      const check = validateGameStoreState(JSON.parse(raw));
      results.push({
        labelPt: `Chave "${GAME_STORE_STORAGE_KEY}" válida`,
        ok: check.valid,
        detailPt: check.errorPt,
      });
    }
  } catch {
    results.push({
      labelPt: `Chave "${GAME_STORE_STORAGE_KEY}" válida`,
      ok: false,
      detailPt: 'Conteúdo salvo não é JSON válido.',
    });
  }

  // 3. Ida e volta do backup (exportar → validar → comparar), sem alterar o progresso
  try {
    const exported = exportBackupJson();
    const check = validateBackupPayload(JSON.parse(exported));
    const sameData =
      check.valid &&
      JSON.stringify(check.backup?.data) === JSON.stringify(getGameStoreState());
    results.push({
      labelPt: 'Backup .json: exportar e revalidar (ida e volta)',
      ok: Boolean(sameData),
      detailPt: check.errorPt,
    });
  } catch (err) {
    results.push({
      labelPt: 'Backup .json: exportar e revalidar (ida e volta)',
      ok: false,
      detailPt: err instanceof Error ? err.message : undefined,
    });
  }

  // 4. Backups inválidos precisam ser rejeitados
  const invalidCases: Array<{ labelPt: string; payload: unknown }> = [
    {
      labelPt: 'Rejeita arquivo de outro aplicativo',
      payload: {
        app: 'OutroJogo',
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        data: createInitialGameStoreState(),
      },
    },
    {
      labelPt: 'Rejeita versão de esquema desconhecida',
      payload: {
        app: 'ChronoWorldle',
        schemaVersion: 2,
        exportedAt: new Date().toISOString(),
        data: createInitialGameStoreState(),
      },
    },
    {
      labelPt: 'Rejeita XP negativo',
      payload: {
        app: 'ChronoWorldle',
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        data: { ...createInitialGameStoreState(), xp: -10 },
      },
    },
  ];
  for (const testCase of invalidCases) {
    const check = validateBackupPayload(testCase.payload);
    results.push({
      labelPt: testCase.labelPt,
      ok: !check.valid,
      detailPt: check.errorPt,
    });
  }

  return results;
}

const StatusIcon: React.FC<{ status: AssetStatus | boolean }> = ({ status }) => {
  if (status === 'pendente') {
    return <Loader2 className="h-4 w-4 animate-spin text-slate-400" aria-label="Verificando" />;
  }
  if (status === true || status === 'ok') {
    return <CheckCircle2 className="h-4 w-4 text-[#22c55e]" aria-label="Aprovado" />;
  }
  return <XCircle className="h-4 w-4 text-[#ef4444]" aria-label="Falhou" />;
};

const CounterCard: React.FC<{
  labelPt: string;
  value: number;
  expected?: number;
  accent: string;
  icon: React.ReactNode;
}> = ({ labelPt, value, expected, accent, icon }) => {
  const ok = expected === undefined || value === expected;
  return (
    <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
        <span className="flex items-center gap-2">
          {icon}
          {labelPt}
        </span>
        <StatusIcon status={ok} />
      </div>
      <p className={`mt-1.5 tabular-nums text-3xl font-extrabold ${accent}`}>{value}</p>
      {expected !== undefined && (
        <p className="tabular-nums text-[11px] text-slate-400">Esperado: {expected}</p>
      )}
    </div>
  );
};

function pointsWithStates(points: ClickablePoint[]): ClickablePoint[] {
  return points.map(
    (p): ClickablePoint => ({ ...p, state: p.id === 'capital' ? 'correct' : 'default' })
  );
}

const GalleryCard: React.FC<{ item: GalleryCase }> = ({ item }) => {
  const entity =
    item.mode === 'modern' ? COUNTRY_BY_ID.get(item.id) : HISTORICAL_BY_ID.get(item.id);
  const points = useMemo(
    () => pointsWithStates(getCapitalClickablePoints(item.mode, item.id)),
    [item.mode, item.id]
  );
  const feature = useMemo(
    () => getEntitySilhouetteFeature(item.mode, item.id),
    [item.mode, item.id]
  );
  const insideCount = feature
    ? points.filter((p) => isCoordInsideFeature(feature, p.coords)).length
    : 0;

  if (!entity) {
    return (
      <div className="rounded-xl border border-[#ef4444]/50 bg-[#162032] p-3 text-xs text-red-300">
        Entidade “{item.id}” não encontrada na base.
      </div>
    );
  }

  return (
    <figure className="flex flex-col rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
            item.mode === 'modern'
              ? 'bg-[#1e3a8a] text-blue-100'
              : 'bg-[#ea580c]/20 text-[#f59e0b]'
          }`}
        >
          {item.mode === 'modern' ? 'Atual' : 'Histórico'}
        </span>
        <span
          className={`tabular-nums text-[11px] font-bold ${
            insideCount === 4 ? 'text-[#84cc16]' : 'text-[#ef4444]'
          }`}
          title="Pontos clicáveis dentro do polígono"
        >
          {insideCount}/4 pontos dentro
        </span>
      </div>
      <div className="my-2 flex aspect-square items-center justify-center rounded-lg bg-[#0b1120]">
        <SilhouetteSVG
          mode={item.mode}
          entityId={item.id}
          width={220}
          height={220}
          padding={22}
          clickablePoints={points}
          ariaLabelPt={`Silhueta de ${entity.namePt} com 4 pontos clicáveis`}
          className="h-full w-full"
        />
      </div>
      <figcaption>
        <p className="truncate text-sm font-bold text-white">{entity.namePt}</p>
        <p className="truncate text-[11px] text-slate-400">{item.motivoPt}</p>
        <p className="truncate text-[11px] text-slate-300">
          Capital: <span className="font-semibold text-[#84cc16]">{entity.capital}</span>
        </p>
      </figcaption>
    </figure>
  );
};

interface AssetRow {
  id: string;
  namePt: string;
  flag: AssetStatus;
  emblem: AssetStatus;
  geo: AssetStatus;
}

export const DiagnosticsPage: React.FC = () => {
  // ---------- Contadores ----------
  const continentCounts = useMemo(() => {
    const map = new Map<Continent, number>();
    for (const c of COUNTRIES) map.set(c.continent, (map.get(c.continent) ?? 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, []);
  const eraCounts = useMemo(() => {
    const map = new Map<HistoricalEra, number>();
    for (const h of HISTORICAL_TERRITORIES) map.set(h.era, (map.get(h.era) ?? 0) + 1);
    return [...map.entries()];
  }, []);

  // ---------- Inspetor individual dos 4 pontos ----------
  const inspectorItems = useMemo(
    () => [
      ...COUNTRIES.map((c) => ({
        id: `modern:${c.id}`,
        namePt: c.namePt,
        aliases: [...c.aliases, c.id],
        subtitlePt: c.continent,
      })),
      ...HISTORICAL_TERRITORIES.map((h) => ({
        id: `historical:${h.id}`,
        namePt: h.namePt,
        aliases: h.aliases,
        subtitlePt: formatHistoricalPeriodPt(h.startYear, h.endYear),
      })),
    ],
    []
  );
  const [inspected, setInspected] = useState<GalleryCase>({
    mode: 'modern',
    id: 'BRA',
    motivoPt: 'Seleção manual',
  });
  const [clickedPoint, setClickedPoint] = useState<string | null>(null);

  // ---------- Auditoria geométrica completa ----------
  const [audit, setAudit] = useState<GeometryAuditResult | null>(null);
  const [auditRunning, setAuditRunning] = useState(false);
  const handleRunAudit = useCallback(() => {
    setAuditRunning(true);
    // Adia para permitir que o indicador de carregamento seja pintado
    window.setTimeout(() => {
      setAudit(runGeometryAudit());
      setAuditRunning(false);
    }, 30);
  }, []);

  // ---------- Bandeiras, emblemas e GeoJSON locais ----------
  const [assets, setAssets] = useState<AssetRow[]>(() =>
    HISTORICAL_TERRITORIES.map((h) => ({
      id: h.id,
      namePt: h.namePt,
      flag: 'pendente',
      emblem: 'pendente',
      geo: h.customGeoJsonPath ? 'pendente' : 'falhou',
    }))
  );

  useEffect(() => {
    let cancelled = false;
    const update = (id: string, key: 'flag' | 'emblem' | 'geo', ok: boolean) => {
      if (cancelled) return;
      setAssets((prev) =>
        prev.map((row) => (row.id === id ? { ...row, [key]: ok ? 'ok' : 'falhou' } : row))
      );
    };
    for (const h of HISTORICAL_TERRITORIES) {
      void probeImage(h.flagPath).then((ok) => update(h.id, 'flag', ok));
      void probeImage(h.emblemPath).then((ok) => update(h.id, 'emblem', ok));
      if (h.customGeoJsonPath) {
        void probeJson(h.customGeoJsonPath).then((ok) => update(h.id, 'geo', ok));
      }
    }
    return () => {
      cancelled = true;
    };
  }, []);

  const assetSummary = useMemo(() => {
    const count = (key: 'flag' | 'emblem' | 'geo') => ({
      ok: assets.filter((a) => a[key] === 'ok').length,
      falhou: assets.filter((a) => a[key] === 'falhou').length,
    });
    return { flag: count('flag'), emblem: count('emblem'), geo: count('geo') };
  }, [assets]);
  const failedAssets = assets.filter(
    (a) => a.flag === 'falhou' || a.emblem === 'falhou' || a.geo === 'falhou'
  );

  // ---------- localStorage / Backup ----------
  const [storageChecks, setStorageChecks] = useState<CheckResult[] | null>(null);

  const inspectedEntity =
    inspected.mode === 'modern'
      ? COUNTRY_BY_ID.get(inspected.id)
      : HISTORICAL_BY_ID.get(inspected.id);
  const inspectedPoints = useMemo(() => {
    const base = getCapitalClickablePoints(inspected.mode, inspected.id);
    return base.map((p): ClickablePoint => {
      if (clickedPoint === p.id) {
        return { ...p, state: p.id === 'capital' ? 'correct' : 'wrong' };
      }
      return { ...p, state: 'default' };
    });
  }, [inspected, clickedPoint]);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5 shadow-xl">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-medium text-slate-300">
              <Activity className="h-3.5 w-3.5 text-[#84cc16]" />
              <span>Fase 1 — Fundação de Dados</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-white">Painel de Diagnóstico</h1>
            <p className="mt-1 text-sm text-slate-300">
              Conferência da base de dados, geometria cartográfica, imagens locais e persistência.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 self-start rounded-xl bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            Voltar ao Desafio Diário
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <CounterCard
            labelPt="Países soberanos"
            value={COUNTRIES.length}
            expected={EXPECTED_COUNTRIES}
            accent="text-[#84cc16]"
            icon={<Globe2 className="h-4 w-4 text-[#2563eb]" />}
          />
          <CounterCard
            labelPt="Entidades históricas"
            value={HISTORICAL_TERRITORIES.length}
            expected={EXPECTED_HISTORICAL}
            accent="text-[#f59e0b]"
            icon={<Crown className="h-4 w-4 text-[#ea580c]" />}
          />
          <CounterCard
            labelPt="Bandeiras locais carregadas"
            value={assetSummary.flag.ok}
            expected={EXPECTED_HISTORICAL}
            accent="text-white"
            icon={<Flag className="h-4 w-4 text-[#84cc16]" />}
          />
          <CounterCard
            labelPt="Emblemas locais carregados"
            value={assetSummary.emblem.ok}
            expected={EXPECTED_HISTORICAL}
            accent="text-white"
            icon={<ShieldCheck className="h-4 w-4 text-[#7c3aed]" />}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Países por continente
            </h2>
            <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-slate-200">
              {continentCounts.map(([continent, total]) => (
                <li key={continent} className="flex justify-between gap-2">
                  <span>{continent}</span>
                  <span className="tabular-nums font-bold text-[#84cc16]">{total}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Entidades históricas por era
            </h2>
            <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-slate-200">
              {eraCounts.map(([era, total]) => (
                <li key={era} className="flex justify-between gap-2">
                  <span>{era}</span>
                  <span className="tabular-nums font-bold text-[#f59e0b]">{total}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Galeria de casos difíceis */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5">
        <div className="flex items-center gap-2">
          <Globe2 className="h-5 w-5 text-[#2563eb]" />
          <h2 className="text-base font-bold text-white">
            Galeria de Casos Difíceis — Antimeridiano &amp; Ultramar
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Cada silhueta usa <code className="text-slate-300">rotate([-centroLng, 0])</code> antes do{' '}
          <code className="text-slate-300">fitExtent</code>. O ponto{' '}
          <span className="font-semibold text-[#84cc16]">verde</span> é a capital; os{' '}
          <span className="font-semibold text-indigo-300">azuis</span> são os 3 distratores — todos
          projetados com a mesma instância de projeção da silhueta.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {HARD_CASES.map((item) => (
            <GalleryCard key={`${item.mode}:${item.id}`} item={item} />
          ))}
        </div>
      </section>

      {/* Inspetor e auditoria dos 4 pontos clicáveis */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-[#84cc16]" />
          <h2 className="text-base font-bold text-white">
            Capital — 4 Pontos Clicáveis dentro do Polígono
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <AutocompleteInput
              items={inspectorItems}
              clearOnSelect
              ariaLabelPt="Escolher território para inspecionar"
              placeholderPt="Inspecionar país ou império (ex.: fiji, imperio mongol)..."
              onSelect={(item) => {
                const [mode, id] = item.id.split(':') as [GameMode, string];
                setInspected({ mode, id, motivoPt: 'Seleção manual' });
                setClickedPoint(null);
              }}
            />
            <div className="mt-3 flex aspect-square max-h-80 w-full items-center justify-center rounded-xl border border-[#2a3852] bg-[#0b1120]">
              <SilhouetteSVG
                mode={inspected.mode}
                entityId={inspected.id}
                width={300}
                height={300}
                clickablePoints={inspectedPoints}
                onPointClick={(point) => setClickedPoint(point.id)}
                ariaLabelPt={`Silhueta de ${inspectedEntity?.namePt ?? inspected.id}`}
                className="h-full w-full"
              />
            </div>
            <p className="mt-2 text-center text-xs text-slate-300">
              <strong className="text-white">{inspectedEntity?.namePt}</strong> — clique em um ponto
              para testar a sub-etapa “2. LOCALIZAR”.{' '}
              {clickedPoint && (
                <span
                  className={
                    clickedPoint === 'capital' ? 'font-bold text-[#84cc16]' : 'font-bold text-[#ef4444]'
                  }
                >
                  {clickedPoint === 'capital'
                    ? `Correto! ${inspectedEntity?.capital ?? ''}`
                    : 'Errado — esse ponto é um distrator.'}
                </span>
              )}
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-4">
            <h3 className="text-sm font-bold text-white">Auditoria completa (247 entidades)</h3>
            <p className="mt-1 text-xs text-slate-400">
              Verifica se a capital e os 3 distratores de cada país e entidade histórica caem dentro
              do polígono renderizado.
            </p>
            <button
              type="button"
              onClick={handleRunAudit}
              disabled={auditRunning}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a8a] disabled:opacity-50"
            >
              {auditRunning ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <PlayCircle className="h-4 w-4" />
              )}
              {auditRunning ? 'Auditando…' : 'Executar auditoria geométrica'}
            </button>

            {audit && (
              <div className="mt-4 space-y-2 text-xs">
                <p className="flex items-center gap-2 text-slate-200">
                  <StatusIcon status={audit.semPoligono.length === 0} />
                  <span className="tabular-nums">
                    Polígonos resolvidos: {audit.total - audit.semPoligono.length}/{audit.total}
                  </span>
                </p>
                <p className="flex items-center gap-2 text-slate-200">
                  <StatusIcon status={audit.pontosFora.length === 0} />
                  <span className="tabular-nums">
                    Pontos fora do polígono: {audit.pontosFora.length} de {audit.total * 4}
                  </span>
                </p>
                <p className="tabular-nums text-slate-400">
                  Concluída em {audit.duracaoMs.toLocaleString('pt-BR')} ms.
                </p>
                {audit.pontosFora.length > 0 && (
                  <p className="text-red-300">{audit.pontosFora.join(', ')}</p>
                )}
                {audit.semPoligono.length > 0 && (
                  <p className="text-red-300">Sem polígono: {audit.semPoligono.join(', ')}</p>
                )}
                <details className="rounded-lg border border-[#2a3852] p-2">
                  <summary className="cursor-pointer text-slate-300">
                    <span className="tabular-nums">{audit.capitaisAjustadas.length}</span> capitais
                    litorâneas/insulares ajustadas para dentro do contorno
                  </summary>
                  <ul className="mt-2 grid grid-cols-1 gap-0.5 text-slate-400 sm:grid-cols-2">
                    {audit.capitaisAjustadas.map((c) => (
                      <li key={c.id} className="flex justify-between gap-2">
                        <span className="truncate">{c.namePt}</span>
                        <span className="tabular-nums text-[#f59e0b]">
                          {c.offsetKm.toLocaleString('pt-BR')} km
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bandeiras e emblemas locais */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-bold text-white">
              Bandeiras, Emblemas e GeoJSON Locais (public/)
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold tabular-nums">
            <span className="rounded-full bg-[#0f172a] px-2.5 py-1 text-slate-200">
              Bandeiras: {assetSummary.flag.ok}/{EXPECTED_HISTORICAL}
            </span>
            <span className="rounded-full bg-[#0f172a] px-2.5 py-1 text-slate-200">
              Emblemas: {assetSummary.emblem.ok}/{EXPECTED_HISTORICAL}
            </span>
            <span className="rounded-full bg-[#0f172a] px-2.5 py-1 text-slate-200">
              GeoJSON: {assetSummary.geo.ok}/{EXPECTED_HISTORICAL}
            </span>
          </div>
        </div>
        {failedAssets.length > 0 && (
          <p className="mt-2 text-xs text-red-300">
            Falhas: {failedAssets.map((a) => a.namePt).join(', ')}
          </p>
        )}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {HISTORICAL_TERRITORIES.map((h) => {
            const row = assets.find((a) => a.id === h.id);
            return (
              <div key={h.id} className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-2.5">
                <div className="flex gap-2">
                  <FlagImage
                    src={h.flagPath}
                    altPt={h.namePt}
                    fallbackColors={h.fallbackColors}
                    className="h-12 w-[4.5rem] shrink-0"
                  />
                  <EmblemImage
                    src={h.emblemPath}
                    altPt={h.namePt}
                    descriptionPt={h.emblemDescription}
                    fallbackColors={h.fallbackColors}
                    className="h-12 w-12 shrink-0 !p-1"
                  />
                </div>
                <p className="mt-1.5 truncate text-xs font-bold text-white" title={h.namePt}>
                  {h.namePt}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                  <span className="flex items-center gap-0.5">
                    <StatusIcon status={row?.flag ?? 'pendente'} /> Band.
                  </span>
                  <span className="flex items-center gap-0.5">
                    <StatusIcon status={row?.emblem ?? 'pendente'} /> Emb.
                  </span>
                  <span className="flex items-center gap-0.5">
                    <StatusIcon status={row?.geo ?? 'pendente'} /> Geo
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* localStorage e backup */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <DatabaseBackup className="h-5 w-5 text-[#7c3aed]" />
            <h2 className="text-base font-bold text-white">Persistência — localStorage &amp; Backup</h2>
          </div>
          <button
            type="button"
            onClick={() => setStorageChecks(runStorageAndBackupChecks())}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
          >
            <PlayCircle className="h-4 w-4" />
            Executar testes de persistência
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Os testes não alteram seu progresso: usam uma chave temporária e validam o backup em memória.
        </p>
        {storageChecks && (
          <ul className="mt-4 space-y-1.5" aria-label="Resultados dos testes de persistência">
            {storageChecks.map((check) => (
              <li
                key={check.labelPt}
                className="flex items-start gap-2 rounded-lg border border-[#2a3852] bg-[#0f172a] px-3 py-2 text-xs"
              >
                <StatusIcon status={check.ok} />
                <div>
                  <p className="font-semibold text-slate-100">{check.labelPt}</p>
                  {check.detailPt && <p className="text-slate-400">{check.detailPt}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
        {storageChecks && (
          <p
            className={`mt-3 tabular-nums text-sm font-bold ${
              storageChecks.every((c) => c.ok) ? 'text-[#84cc16]' : 'text-[#ef4444]'
            }`}
          >
            {storageChecks.filter((c) => c.ok).length}/{storageChecks.length} verificações aprovadas
          </p>
        )}
      </section>
    </div>
  );
};
