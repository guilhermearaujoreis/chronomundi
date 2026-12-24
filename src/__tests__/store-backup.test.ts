import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { createElement } from 'react';
import { BackupModal } from '../components/layout/BackupModal';
import {
  GAME_STORE_STORAGE_KEY,
  LEGACY_GAME_STORE_STORAGE_KEY,
  addXp,
  calculateEntityMasteryPercent,
  createBackupSnapshot,
  createDefaultEntityKnowledge,
  createInitialGameStoreState,
  exportBackupJson,
  getGameStoreState,
  importBackupJson,
  recordDailyGame,
  reloadGameStoreFromStorage,
  resetGameStore,
  updateEntityKnowledge,
  useGameStore,
  validateBackupPayload,
  validateGameStoreState,
} from '../store/useGameStore';
import type { ChronoMundiBackup, DailyRecord, GameMode } from '../types/game';

function makeRecord(overrides: Partial<DailyRecord> = {}): DailyRecord {
  return {
    date: '2026-12-20',
    mode: 'modern',
    entityId: 'BRA',
    won: true,
    guessesCount: 2,
    firstTryStrike: false,
    bestDistanceKm: 0,
    roundsStatus: { pais: 'won', capital: 'lost' },
    durationSec: 95,
    xpEarned: 120,
    isArchiveReplay: false,
    playedAt: '2026-12-20T12:00:00.000Z',
    ...overrides,
  };
}

function makeBackup(data = createInitialGameStoreState()): ChronoMundiBackup {
  return {
    app: 'ChronoMundi',
    schemaVersion: 1,
    exportedAt: '2026-12-23T00:00:00.000Z',
    data,
  };
}

function readPersisted(): unknown {
  const raw = window.localStorage.getItem(GAME_STORE_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

beforeEach(() => {
  window.localStorage.clear();
  resetGameStore();
});

describe('estado inicial e persistência em localStorage', () => {
  it('usa a chave versionada chronomundi:store:v1', () => {
    expect(GAME_STORE_STORAGE_KEY).toBe('chronomundi:store:v1');
    expect(LEGACY_GAME_STORE_STORAGE_KEY).toBe('chronoworldle:store:v1');
  });

  it('migra automaticamente dados da chave legada chronoworldle:store:v1 para chronomundi:store:v1 sem perda', () => {
    const legacyState = createInitialGameStoreState();
    legacyState.xp = 845;
    legacyState.streak.modern = { current: 4, max: 7, lastWinDate: '2026-12-20' };
    legacyState.knowledgeById.BRA = {
      ...createDefaultEntityKnowledge('2026-12-20T12:00:00.000Z'),
      flag: 95,
      capital: 80,
    };
    legacyState.dailyRecords['2026-12-20'] = { modern: makeRecord() };

    window.localStorage.removeItem(GAME_STORE_STORAGE_KEY);
    window.localStorage.setItem(
      LEGACY_GAME_STORE_STORAGE_KEY,
      JSON.stringify(legacyState)
    );
    expect(window.localStorage.getItem(GAME_STORE_STORAGE_KEY)).toBeNull();

    const loaded = reloadGameStoreFromStorage();
    expect(loaded).toEqual(legacyState);
    expect(getGameStoreState()).toEqual(legacyState);
    expect(readPersisted()).toEqual(legacyState);
  });

  it('não sobrescreve a chave nova com dados legados quando chronomundi:store:v1 já existe', () => {
    const legacyState = { ...createInitialGameStoreState(), xp: 100 };
    const newState = { ...createInitialGameStoreState(), xp: 550 };

    window.localStorage.setItem(
      LEGACY_GAME_STORE_STORAGE_KEY,
      JSON.stringify(legacyState)
    );
    window.localStorage.setItem(
      GAME_STORE_STORAGE_KEY,
      JSON.stringify(newState)
    );

    const loaded = reloadGameStoreFromStorage();
    expect(loaded.xp).toBe(550);
    expect(readPersisted()).toMatchObject({ xp: 550 });
  });

  it('o estado inicial é válido e zerado', () => {
    const initial = createInitialGameStoreState();
    expect(validateGameStoreState(initial).valid).toBe(true);
    expect(initial).toEqual({
      xp: 0,
      streak: {
        modern: { current: 0, max: 0, lastWinDate: null },
        historical: { current: 0, max: 0, lastWinDate: null },
      },
      knowledgeById: {},
      dailyRecords: {},
    });
  });

  it('persiste cada alteração no localStorage', () => {
    addXp(50);
    expect(getGameStoreState().xp).toBe(50);
    expect(readPersisted()).toMatchObject({ xp: 50 });
  });

  it('ignora XP inválido (zero, negativo, NaN, Infinity)', () => {
    addXp(0);
    addXp(-10);
    addXp(Number.NaN);
    addXp(Number.POSITIVE_INFINITY);
    expect(getGameStoreState().xp).toBe(0);
  });

  it('recarrega do localStorage e cai para o estado inicial se estiver corrompido', () => {
    addXp(30);
    window.localStorage.setItem(GAME_STORE_STORAGE_KEY, '{ isto não é json');
    expect(reloadGameStoreFromStorage()).toEqual(createInitialGameStoreState());

    window.localStorage.setItem(
      GAME_STORE_STORAGE_KEY,
      JSON.stringify({ ...createInitialGameStoreState(), xp: -1 })
    );
    expect(reloadGameStoreFromStorage().xp).toBe(0);

    const valid = { ...createInitialGameStoreState(), xp: 777 };
    window.localStorage.setItem(GAME_STORE_STORAGE_KEY, JSON.stringify(valid));
    expect(reloadGameStoreFromStorage().xp).toBe(777);
  });

  it('o hook useGameStore reage a mudanças do store', () => {
    const { result } = renderHook(() => useGameStore());
    expect(result.current.xp).toBe(0);
    act(() => {
      result.current.addXp(25);
    });
    expect(result.current.xp).toBe(25);
  });
});

describe('conhecimento por entidade (Mapa de Conhecimento)', () => {
  it('cria registro padrão e limita sub-notas entre 0 e 100', () => {
    updateEntityKnowledge('BRA', { flag: 150, capital: -20, silhouette: 66.6 });
    const entry = getGameStoreState().knowledgeById.BRA;
    expect(entry.flag).toBe(100);
    expect(entry.capital).toBe(0);
    expect(entry.silhouette).toBe(67);
    expect(entry.emblem).toBe(0);
    expect(entry.needsReview).toBe(false);
    expect(Number.isNaN(Date.parse(entry.updatedAt))).toBe(false);
  });

  it('preserva sub-notas não informadas em atualizações parciais', () => {
    updateEntityKnowledge('imperio-romano', { facts: 80 });
    updateEntityKnowledge('imperio-romano', { needsReview: true });
    const entry = getGameStoreState().knowledgeById['imperio-romano'];
    expect(entry.facts).toBe(80);
    expect(entry.needsReview).toBe(true);
  });

  it('ignora IDs vazios', () => {
    updateEntityKnowledge('   ', { flag: 50 });
    expect(Object.keys(getGameStoreState().knowledgeById)).toHaveLength(0);
  });

  it('calcula domínio médio das 6 dimensões', () => {
    expect(calculateEntityMasteryPercent(undefined)).toBe(0);
    expect(
      calculateEntityMasteryPercent({
        ...createDefaultEntityKnowledge(),
        silhouette: 100,
        flag: 100,
        emblem: 100,
      })
    ).toBe(50);
  });
});

describe('registros diários e sequências', () => {
  it('soma XP e inicia sequência na primeira vitória', () => {
    recordDailyGame(makeRecord());
    const s = getGameStoreState();
    expect(s.xp).toBe(120);
    expect(s.streak.modern).toEqual({ current: 1, max: 1, lastWinDate: '2026-12-20' });
    expect(s.dailyRecords['2026-12-20'].modern?.entityId).toBe('BRA');
  });

  it('incrementa em dias consecutivos (inclusive na virada de mês/ano) e zera ao perder', () => {
    recordDailyGame(makeRecord({ date: '2026-12-30', playedAt: '2026-12-30T10:00:00Z' }));
    recordDailyGame(makeRecord({ date: '2026-12-31', playedAt: '2026-12-31T10:00:00Z' }));
    recordDailyGame(makeRecord({ date: '2027-01-01', playedAt: '2027-01-01T10:00:00Z' }));
    expect(getGameStoreState().streak.modern).toMatchObject({ current: 3, max: 3 });

    recordDailyGame(
      makeRecord({ date: '2027-01-02', won: false, guessesCount: 'fail', xpEarned: 0 })
    );
    expect(getGameStoreState().streak.modern).toMatchObject({ current: 0, max: 3 });
  });

  it('reinicia em 1 quando há um dia de intervalo', () => {
    recordDailyGame(makeRecord({ date: '2026-12-01' }));
    recordDailyGame(makeRecord({ date: '2026-12-03' }));
    expect(getGameStoreState().streak.modern).toMatchObject({ current: 1, max: 1 });
  });

  it('mantém sequências independentes por modo', () => {
    const modes: GameMode[] = ['modern', 'historical'];
    for (const mode of modes) {
      recordDailyGame(makeRecord({ mode, entityId: mode === 'modern' ? 'BRA' : 'urss' }));
    }
    const s = getGameStoreState();
    expect(s.streak.modern.current).toBe(1);
    expect(s.streak.historical.current).toBe(1);
    expect(s.dailyRecords['2026-12-20'].modern).toBeDefined();
    expect(s.dailyRecords['2026-12-20'].historical).toBeDefined();
  });

  it('partidas do Arquivo não alteram a sequência', () => {
    recordDailyGame(makeRecord({ date: '2026-12-10', isArchiveReplay: true }));
    expect(getGameStoreState().streak.modern.current).toBe(0);
    expect(getGameStoreState().xp).toBe(120);
  });

  it('não duplica a sequência ao gravar duas vezes o mesmo dia', () => {
    recordDailyGame(makeRecord());
    recordDailyGame(makeRecord());
    expect(getGameStoreState().streak.modern.current).toBe(1);
  });

  it('rejeita datas inválidas', () => {
    expect(() => recordDailyGame(makeRecord({ date: '2026-02-30' }))).toThrow();
    expect(() => recordDailyGame(makeRecord({ date: '20-12-2026' }))).toThrow();
  });
});

describe('backup .json: exportar e importar', () => {
  it('exporta um snapshot válido com metadados', () => {
    addXp(10);
    const snapshot = createBackupSnapshot();
    expect(snapshot.app).toBe('ChronoMundi');
    expect(snapshot.schemaVersion).toBe(1);
    expect(Number.isNaN(Date.parse(snapshot.exportedAt))).toBe(false);
    expect(snapshot.data.xp).toBe(10);
    expect(validateBackupPayload(snapshot).valid).toBe(true);
  });

  it('o snapshot é uma cópia profunda (não compartilha referências com o store)', () => {
    updateEntityKnowledge('BRA', { flag: 40 });
    const snapshot = createBackupSnapshot();
    snapshot.data.knowledgeById.BRA.flag = 99;
    expect(getGameStoreState().knowledgeById.BRA.flag).toBe(40);
  });

  it('faz ida e volta completa: exportar → zerar → importar restaura tudo', () => {
    recordDailyGame(makeRecord());
    updateEntityKnowledge('BRA', { capital: 70, needsReview: true });
    const exported = exportBackupJson();
    const before = structuredClone(getGameStoreState());

    resetGameStore();
    expect(getGameStoreState().xp).toBe(0);

    const result = importBackupJson(exported);
    expect(result).toEqual({ success: true });
    expect(getGameStoreState()).toEqual(before);
    expect(readPersisted()).toEqual(before);
  });

  it('rejeita conteúdo vazio ou JSON malformado com mensagem em PT-BR', () => {
    expect(importBackupJson('')).toMatchObject({ success: false });
    expect(importBackupJson('   ').errorPt).toMatch(/vazio/);
    expect(importBackupJson('{ quebrado').errorPt).toMatch(/JSON/);
  });

  it.each([
    ['objeto não-JSON', [1, 2, 3]],
    ['app diferente', { ...makeBackup(), app: 'Worldle' }],
    ['schemaVersion 2', { ...makeBackup(), schemaVersion: 2 }],
    ['sem exportedAt', { ...makeBackup(), exportedAt: '' }],
    ['xp negativo', makeBackup({ ...createInitialGameStoreState(), xp: -5 })],
    [
      'streak max < current',
      makeBackup({
        ...createInitialGameStoreState(),
        streak: {
          modern: { current: 5, max: 2, lastWinDate: '2026-12-01' },
          historical: { current: 0, max: 0, lastWinDate: null },
        },
      }),
    ],
    [
      'sub-nota acima de 100',
      makeBackup({
        ...createInitialGameStoreState(),
        knowledgeById: { BRA: { ...createDefaultEntityKnowledge(), flag: 101 } },
      }),
    ],
    [
      'chave de data inexistente (30/02)',
      makeBackup({
        ...createInitialGameStoreState(),
        dailyRecords: { '2026-02-30': { modern: makeRecord({ date: '2026-02-30' }) } },
      }),
    ],
    [
      'data interna diferente da chave',
      makeBackup({
        ...createInitialGameStoreState(),
        dailyRecords: { '2026-12-21': { modern: makeRecord({ date: '2026-12-20' }) } },
      }),
    ],
    [
      'guessesCount 7',
      makeBackup({
        ...createInitialGameStoreState(),
        dailyRecords: {
          '2026-12-20': { modern: { ...makeRecord(), guessesCount: 7 as unknown as 1 } },
        },
      }),
    ],
    [
      'modo desconhecido',
      {
        ...makeBackup(),
        data: {
          ...createInitialGameStoreState(),
          dailyRecords: { '2026-12-20': { futuro: makeRecord() } },
        },
      },
    ],
  ])('rejeita backup inválido: %s — sem alterar o progresso atual', (_label, payload) => {
    addXp(42);
    const before = structuredClone(getGameStoreState());
    const persistedBefore = readPersisted();

    expect(validateBackupPayload(payload).valid).toBe(false);
    const result = importBackupJson(JSON.stringify(payload));
    expect(result.success).toBe(false);
    expect(result.errorPt).toBeTruthy();
    expect(getGameStoreState()).toEqual(before);
    expect(readPersisted()).toEqual(persistedBefore);
  });

  it('importa backup legado gerado pelo ChronoWorldle e exporta com identificação ChronoMundi', () => {
    const data = createInitialGameStoreState();
    data.xp = 420;
    data.streak.modern = { current: 2, max: 3, lastWinDate: '2026-12-20' };
    data.dailyRecords['2026-12-20'] = { modern: makeRecord() };

    const legacyBackup: ChronoMundiBackup = {
      app: 'ChronoWorldle',
      schemaVersion: 1,
      exportedAt: '2026-12-20T18:00:00.000Z',
      data,
    };

    const result = importBackupJson(JSON.stringify(legacyBackup));
    expect(result).toEqual({ success: true });
    expect(getGameStoreState()).toEqual(data);

    const exported = JSON.parse(exportBackupJson()) as ChronoMundiBackup;
    expect(exported.app).toBe('ChronoMundi');
    expect(exported.schemaVersion).toBe(1);
    expect(exported.data).toEqual(data);
  });

  it('aceita backup válido com registros nos dois modos', () => {
    const data = createInitialGameStoreState();
    data.xp = 500;
    data.streak.historical = { current: 2, max: 4, lastWinDate: '2026-12-20' };
    data.dailyRecords['2026-12-20'] = {
      modern: makeRecord(),
      historical: makeRecord({ mode: 'historical', entityId: 'urss', guessesCount: 'fail', won: false }),
    };
    const result = importBackupJson(JSON.stringify(makeBackup(data)));
    expect(result.success).toBe(true);
    expect(getGameStoreState().xp).toBe(500);
    expect(getGameStoreState().streak.historical.max).toBe(4);
  });

  it('sincroniza entre abas ao receber evento window storage na chave oficial', () => {
    const { result } = renderHook(() => useGameStore());
    expect(result.current.xp).toBe(0);

    const externalState = { ...createInitialGameStoreState(), xp: 940 };
    window.localStorage.setItem(GAME_STORE_STORAGE_KEY, JSON.stringify(externalState));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: GAME_STORE_STORAGE_KEY })
      );
    });

    expect(result.current.xp).toBe(940);
  });

  it('BackupModal fecha com Escape/backdrop, limpa feedback ao reabrir e restaura via texto/arquivo', async () => {
    const onClose = vi.fn();
    const { rerender, container } = render(
      createElement(BackupModal, { isOpen: true, onClose })
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Escape fecha o modal
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Clique no backdrop externo também fecha
    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(2);

    // Colar JSON inválido exibe erro sem alterar o store
    act(() => {
      addXp(80);
    });
    const textarea = screen.getByLabelText('Colar conteúdo JSON de backup');
    fireEvent.change(textarea, { target: { value: '{"app":"Invalido"}' } });
    fireEvent.click(screen.getByRole('button', { name: 'Validar e Restaurar JSON' }));
    expect(screen.getByRole('status')).toHaveTextContent(/ChronoMundi/);
    expect(getGameStoreState().xp).toBe(80);

    // Fechar e reabrir limpa feedback antigo e texto colado
    rerender(createElement(BackupModal, { isOpen: false, onClose }));
    rerender(createElement(BackupModal, { isOpen: true, onClose }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Colar conteúdo JSON de backup')).toHaveValue('');

    // Upload via <input type="file"> restaura o backup válido
    const validPayload = JSON.stringify(
      makeBackup({ ...createInitialGameStoreState(), xp: 333 })
    );
    const file = new File([validPayload], 'meu-backup.json', {
      type: 'application/json',
    });
    const fileInput = container.querySelector('input[type="file"]')!;
    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(getGameStoreState().xp).toBe(333);
    });
    expect(screen.getByRole('status')).toHaveTextContent(/restaurado com sucesso/i);
  });
});
