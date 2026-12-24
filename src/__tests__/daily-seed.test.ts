import { describe, expect, it } from 'vitest';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import {
  addDaysToDateKey,
  createSeededRng,
  deterministicShuffle,
  epochDayToDateKey,
  getDailyCountry,
  getDailyHistoricalTerritory,
  getDailyRoundRng,
  getDailyTarget,
  getLocalDateKey,
  hashStringFNV1a,
  isValidDateKey,
  parseDateKeyToEpochDay,
} from '../utils/dailySeed';

describe('dailySeed: validação e aritmética de datas em UTC', () => {
  it('valida chaves YYYY-MM-DD reais, incluindo anos bissextos, e rejeita datas inválidas', () => {
    expect(isValidDateKey('2026-12-23')).toBe(true);
    expect(isValidDateKey('2024-02-29')).toBe(true);
    expect(isValidDateKey('2000-02-29')).toBe(true);

    expect(isValidDateKey('2026-02-29')).toBe(false);
    expect(isValidDateKey('2026-02-30')).toBe(false);
    expect(isValidDateKey('2100-02-29')).toBe(false);
    expect(isValidDateKey('2026-13-01')).toBe(false);
    expect(isValidDateKey('2026-00-10')).toBe(false);
    expect(isValidDateKey('23-12-2026')).toBe(false);
    expect(isValidDateKey('2026/12/23')).toBe(false);
    expect(isValidDateKey('')).toBe(false);
  });

  it('converte ida e volta entre YYYY-MM-DD e epochDay sem desvio de fuso ou horário de verão', () => {
    expect(parseDateKeyToEpochDay('1970-01-01')).toBe(0);
    expect(parseDateKeyToEpochDay('1969-12-31')).toBe(-1);
    expect(epochDayToDateKey(0)).toBe('1970-01-01');
    expect(epochDayToDateKey(-1)).toBe('1969-12-31');

    const start = '2026-10-15';
    for (let offset = -400; offset <= 400; offset += 17) {
      const shifted = addDaysToDateKey(start, offset);
      expect(
        parseDateKeyToEpochDay(shifted) - parseDateKeyToEpochDay(start)
      ).toBe(offset);
    }
  });

  it('lança erro em PT-BR para datas ou deslocamentos inválidos', () => {
    expect(() => parseDateKeyToEpochDay('2026-02-30')).toThrow(/Data inválida/i);
    expect(() => getDailyCountry('invalida')).toThrow(/Data inválida/i);
    expect(() => getDailyRoundRng('2026-99-99', 'modern', 'pais')).toThrow(
      /Data inválida/i
    );
    expect(() => addDaysToDateKey('2026-12-23', 1.5)).toThrow(/inválido/i);
    expect(() => epochDayToDateKey(Number.NaN)).toThrow(/inválido/i);
  });

  it('extrai a chave local YYYY-MM-DD a partir de uma instância Date', () => {
    const sample = new Date(2026, 11, 5, 23, 45, 0); // 5 de dezembro de 2026 local
    expect(getLocalDateKey(sample)).toBe('2026-12-05');
  });
});

describe('dailySeed: PRNG e embaralhamento determinístico', () => {
  it('gera hashes e sequências idênticas para a mesma semente e distintas para sementes diferentes', () => {
    expect(hashStringFNV1a('chronomundi:2026-12-23')).toBe(
      hashStringFNV1a('chronomundi:2026-12-23')
    );
    expect(hashStringFNV1a('chronomundi:2026-12-23')).not.toBe(
      hashStringFNV1a('chronomundi:2026-12-24')
    );

    const rngA = createSeededRng('semente-teste');
    const rngB = createSeededRng('semente-teste');
    const seqA = Array.from({ length: 12 }, () => rngA());
    const seqB = Array.from({ length: 12 }, () => rngB());
    expect(seqA).toEqual(seqB);
    expect(seqA.every((v) => v >= 0 && v < 1)).toBe(true);
  });

  it('deterministicShuffle não muta o array original e reproduz exatamente a mesma permutação', () => {
    const original = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const snapshot = [...original];
    const s1 = deterministicShuffle(original, 'shuffle-42');
    const s2 = deterministicShuffle(original, 'shuffle-42');
    const s3 = deterministicShuffle(original, 'shuffle-43');

    expect(original).toEqual(snapshot);
    expect(s1).toEqual(s2);
    expect(s1).not.toEqual(s3);
    expect([...s1].sort()).toEqual(snapshot);
  });
});

describe('dailySeed: seleção diária sem repetição em janelas consecutivas', () => {
  it('retorna sempre o mesmo alvo para a mesma data e modo em múltiplas chamadas (recarregamento)', () => {
    const d = '2026-12-23';
    const m1 = getDailyCountry(d);
    const m2 = getDailyTarget(d, 'modern');
    const h1 = getDailyHistoricalTerritory(d);
    const h2 = getDailyTarget(d, 'historical');

    expect(m1.id).toBe(m2.id);
    expect(h1.id).toBe(h2.id);
  });

  it('Modo Moderno (197 países): cobre 100% dos países por ciclo e garante janela mínima >= 148 dias sem repetição em 1.000 dias consecutivos', () => {
    const totalDays = 1000;
    const lastSeenDayById = new Map<string, number>();
    let minRepeatGap = Number.POSITIVE_INFINITY;
    const seenOverall = new Set<string>();

    // Encontra o início exato de um ciclo de 197 dias para auditar bijeção do ciclo
    const baseEpoch = parseDateKeyToEpochDay('2026-01-01');
    const rem = ((baseEpoch % 197) + 197) % 197;
    const cycleStartEpoch = baseEpoch - rem;

    const firstCycleSet = new Set<string>();
    for (let i = 0; i < 197; i++) {
      const c = getDailyCountry(epochDayToDateKey(cycleStartEpoch + i));
      firstCycleSet.add(c.id);
    }
    expect(firstCycleSet.size).toBe(COUNTRIES.length);

    for (let dayOffset = 0; dayOffset < totalDays; dayOffset++) {
      const dateKey = addDaysToDateKey('2025-01-01', dayOffset);
      const country = getDailyCountry(dateKey);
      seenOverall.add(country.id);

      const prevDay = lastSeenDayById.get(country.id);
      if (prevDay !== undefined) {
        const gap = dayOffset - prevDay;
        if (gap < minRepeatGap) minRepeatGap = gap;
      }
      lastSeenDayById.set(country.id, dayOffset);
    }

    expect(seenOverall.size).toBe(197);
    expect(minRepeatGap).toBeGreaterThanOrEqual(148);
  });

  it('Modo Histórico (corte < 2026-12-25): preserva 100% o sorteio original de 50 entidades e janela >= 38 dias (incluindo datas pré-1970)', () => {
    const legacyIds = new Set(HISTORICAL_TERRITORIES.slice(0, 50).map((h) => h.id));
    const baseEpoch = parseDateKeyToEpochDay('2026-01-01');
    const rem = ((baseEpoch % 50) + 50) % 50;
    const cycleStartEpoch = baseEpoch - rem;

    const cycleSet = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const h = getDailyHistoricalTerritory(
        epochDayToDateKey(cycleStartEpoch + i)
      );
      expect(legacyIds.has(h.id)).toBe(true);
      cycleSet.add(h.id);
    }
    expect(cycleSet.size).toBe(50);

    const lastSeenDayById = new Map<string, number>();
    let minRepeatGap = Number.POSITIVE_INFINITY;

    for (let dayOffset = 0; dayOffset < 358; dayOffset++) {
      const dateKey = addDaysToDateKey('2026-01-01', dayOffset); // até 2026-12-24
      const territory = getDailyHistoricalTerritory(dateKey);
      expect(legacyIds.has(territory.id)).toBe(true);
      const prevDay = lastSeenDayById.get(territory.id);
      if (prevDay !== undefined) {
        const gap = dayOffset - prevDay;
        if (gap < minRepeatGap) minRepeatGap = gap;
      }
      lastSeenDayById.set(territory.id, dayOffset);
    }

    expect(minRepeatGap).toBeGreaterThanOrEqual(38);

    // Verifica funcionamento também para datas anteriores a 1970 (epochDay negativo)
    const preEpochTarget = getDailyHistoricalTerritory('1965-07-20');
    expect(legacyIds.has(preEpochTarget.id)).toBe(true);
  });

  it('Modo Histórico (2026-12-25 <= data < 2026-12-27): restringe ao Lote 1 (75 entidades) com determinismo', () => {
    const batch1Ids = new Set(HISTORICAL_TERRITORIES.slice(0, 75).map((h) => h.id));
    const d1 = getDailyHistoricalTerritory('2026-12-25');
    const d2 = getDailyHistoricalTerritory('2026-12-26');
    expect(batch1Ids.has(d1.id)).toBe(true);
    expect(batch1Ids.has(d2.id)).toBe(true);
    expect(d1.id).toBe(getDailyHistoricalTerritory('2026-12-25').id);
    expect(d2.id).toBe(getDailyHistoricalTerritory('2026-12-26').id);
  });

  it('Modo Histórico (>= 2026-12-27): cobre 100% das 100 entidades disponíveis por ciclo sem repetição em janelas consecutivas', () => {
    const total = HISTORICAL_TERRITORIES.length;
    expect(total).toBe(100);
    const baseEpoch = parseDateKeyToEpochDay('2026-12-27');
    const rem = ((baseEpoch % total) + total) % total;
    const cycleStartEpoch = baseEpoch - rem;
    // Garante que todo o ciclo de teste está em >= 2026-12-27
    const safeStartEpoch = cycleStartEpoch < baseEpoch ? cycleStartEpoch + total : cycleStartEpoch;

    const cycleSet = new Set<string>();
    for (let i = 0; i < total; i++) {
      const h = getDailyHistoricalTerritory(
        epochDayToDateKey(safeStartEpoch + i)
      );
      cycleSet.add(h.id);
    }
    expect(cycleSet.size).toBe(total);

    const lastSeenDayById = new Map<string, number>();
    let minRepeatGap = Number.POSITIVE_INFINITY;

    for (let dayOffset = 0; dayOffset < total * 6; dayOffset++) {
      const dateKey = addDaysToDateKey('2026-12-27', dayOffset);
      const territory = getDailyHistoricalTerritory(dateKey);
      const prevDay = lastSeenDayById.get(territory.id);
      if (prevDay !== undefined) {
        const gap = dayOffset - prevDay;
        if (gap < minRepeatGap) minRepeatGap = gap;
      }
      lastSeenDayById.set(territory.id, dayOffset);
    }

    expect(minRepeatGap).toBeGreaterThanOrEqual(Math.floor(total * 0.75));
  });
});
