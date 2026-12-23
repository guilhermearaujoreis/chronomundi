import React, { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Flame,
  Globe2,
  Minus,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import {
  calculatePlayerLevel,
  useGameStore,
} from '../../store/useGameStore';
import type { DailyRoundId, GameMode, RoundStatus } from '../../types/game';
import {
  PLAYABLE_ROUND_IDS,
  calculateDailySessionXp,
  formatDailyShareTextPt,
  getRoundLabelPt,
  type DailyGameSession,
} from '../../utils/dailyRoundsEngine';
import { formatHistoricalPeriodPt } from '../../utils/geo';
import { FlagImage } from '../visuals/FlagImage';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';

interface RoundSummaryViewProps {
  session: DailyGameSession;
  onJumpToRound: (roundId: DailyRoundId) => void;
  onSwitchMode: (mode: GameMode) => void;
}

const STATUS_BADGE_PT: Record<
  RoundStatus,
  { label: string; className: string; icon: React.ReactNode }
> = {
  won: {
    label: 'Venceu',
    className: 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]',
    icon: <Check className="h-3.5 w-3.5" />,
  },
  lost: {
    label: 'Errou',
    className: 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]',
    icon: <X className="h-3.5 w-3.5" />,
  },
  skipped: {
    label: 'Pulou',
    className: 'border-[#2a3852] bg-[#1e293b] text-slate-400',
    icon: <Minus className="h-3.5 w-3.5" />,
  },
  pending: {
    label: 'Pendente',
    className: 'border-[#f59e0b]/50 bg-[#f59e0b]/10 text-[#f59e0b]',
    icon: <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />,
  },
};

export const RoundSummaryView: React.FC<RoundSummaryViewProps> = ({
  session,
  onJumpToRound,
  onSwitchMode,
}) => {
  const { xp, streak } = useGameStore();
  const [copied, setCopied] = useState(false);

  const entity =
    session.mode === 'modern'
      ? COUNTRY_BY_ID.get(session.targetId)
      : HISTORICAL_BY_ID.get(session.targetId);

  const sessionXp = calculateDailySessionXp(session);
  const levelInfo = calculatePlayerLevel(xp);
  const modeStreak = streak[session.mode];
  const shareText = formatDailyShareTextPt(session);

  const wonBonusCount = PLAYABLE_ROUND_IDS.slice(1).filter(
    (id) => session.rounds[id].status === 'won'
  ).length;

  const handleCopyShare = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const otherMode: GameMode =
    session.mode === 'modern' ? 'historical' : 'modern';

  return (
    <div className="space-y-6">
      {/* Cartão de Identidade do Alvo */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#2a3852] bg-[#0b1120] p-5 sm:flex-row">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#2a3852] bg-[#162032] p-2">
          <SilhouetteSVG
            mode={session.mode}
            entityId={session.targetId}
            width={96}
            height={96}
            ariaLabelPt={entity?.namePt ?? 'Território do dia'}
            className="h-full w-full"
          />
        </div>

        {entity && (
          <FlagImage
            src={'flagUrl' in entity ? entity.flagUrl : entity.flagPath}
            altPt={entity.namePt}
            fallbackColors={entity.fallbackColors}
            initials={'iso2' in entity ? entity.iso2 : undefined}
            className="h-16 w-24 shrink-0"
          />
        )}

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-[#2563eb]/20 px-2.5 py-0.5 text-[11px] font-bold text-blue-300">
              {session.mode === 'modern' ? 'Mundo Atual' : 'Modo Histórico'}
            </span>
            {session.isArchiveReplay && (
              <span className="rounded-full bg-[#f59e0b]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#f59e0b]">
                Arquivo (50% XP)
              </span>
            )}
          </div>
          <h2 className="mt-1.5 text-xl font-extrabold text-white">
            {entity?.namePt ?? session.specs.pais.targetNamePt}
          </h2>
          {entity && (
            <p className="mt-0.5 text-xs text-slate-400">
              Capital: <strong className="text-slate-200">{entity.capital}</strong>{' '}
              •{' '}
              {'continent' in entity
                ? entity.continent
                : `${entity.era} (${formatHistoricalPeriodPt(
                    entity.startYear,
                    entity.endYear
                  )})`}
            </p>
          )}
        </div>
      </div>

      {/* Métricas consolidadas */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            Rodada Principal
          </p>
          <p
            className={`mt-1 text-lg font-extrabold tabular-nums ${
              session.rounds.pais.status === 'won'
                ? 'text-[#84cc16]'
                : 'text-[#ef4444]'
            }`}
          >
            {session.rounds.pais.status === 'won'
              ? `${session.rounds.pais.guesses.length}/6`
              : 'X/6'}
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            Rodadas Bônus
          </p>
          <p className="mt-1 text-lg font-extrabold tabular-nums text-white">
            {wonBonusCount}/12
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            XP da Partida
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold tabular-nums text-[#84cc16]">
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            <span>+{sessionXp.toLocaleString('pt-BR')}</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            Sequência ({session.mode === 'modern' ? 'Moderno' : 'Histórico'})
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold tabular-nums text-[#f59e0b]">
            <Flame className="h-4 w-4 fill-[#ea580c]" />
            <span>{modeStreak.current}</span>
          </p>
        </div>
      </div>

      {/* Nível do Jogador */}
      <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-4">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-1.5 text-white">
            <Trophy className="h-4 w-4 text-[#f59e0b]" />
            <span>
              Nível {levelInfo.level} — {levelInfo.titlePt}
            </span>
          </span>
          <span className="tabular-nums text-slate-400">
            {xp.toLocaleString('pt-BR')} XP totais
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#162032]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#84cc16] transition-all"
            style={{ width: `${levelInfo.progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desempenho por Rodada */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
          Desempenho por rodada (clique para revisar ou jogar pendentes)
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PLAYABLE_ROUND_IDS.map((id) => {
            const st = session.rounds[id].status;
            const badge = STATUS_BADGE_PT[st];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onJumpToRound(id)}
                className="flex items-center justify-between rounded-xl border border-[#2a3852] bg-[#0f172a] px-3 py-2 text-left text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-[#1e293b]"
              >
                <span className="truncate">
                  {getRoundLabelPt(id, session.mode)}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${badge.className}`}
                >
                  {badge.icon}
                  <span>{badge.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compartilhar resultado */}
      <div className="rounded-2xl border border-[#2a3852] bg-[#0b1120] p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          Compartilhar resultado
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 font-sans text-xs leading-relaxed text-slate-200">
          {shareText}
        </pre>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyShare}
            className="inline-flex items-center gap-2 rounded-xl bg-[#84cc16] px-4 py-2.5 text-xs font-extrabold text-[#0b1120] transition-colors hover:bg-[#a3e635]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Resultado copiado!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copiar resultado</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSwitchMode(otherMode)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2a3852] bg-[#1e3a8a] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2563eb]"
          >
            {otherMode === 'historical' ? (
              <Crown className="h-4 w-4 text-[#f59e0b]" />
            ) : (
              <Globe2 className="h-4 w-4 text-[#84cc16]" />
            )}
            <span>
              Jogar{' '}
              {otherMode === 'historical' ? 'Modo Histórico' : 'Mundo Atual'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
