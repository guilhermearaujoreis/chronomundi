import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DailyChallengePage } from '../pages/DailyChallengePage';
import { getGameStoreState, resetGameStore } from '../store/useGameStore';
import { getDailyCountry, getDailyHistoricalTerritory, getLocalDateKey } from '../utils/dailySeed';
import { clearDailySessionsFromStorage } from '../utils/dailyRoundsEngine';

describe('DailyChallengePage UI (Fatia 2B)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearDailySessionsFromStorage();
    resetGameStore();
  });

  it('renderiza em PT-BR com rodadas bônus bloqueadas até concluir a Rodada 1 e alterna entre Mundo Atual e Modo Histórico', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <DailyChallengePage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Qual é este país pela silhueta\?/i)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Mundo Atual/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );

    // Rodada 2 deve estar bloqueada inicialmente
    const navBar = screen.getByLabelText('Progresso das 14 rodadas');
    const round2Btn = within(navBar).getByRole('button', { name: /2\. Vizinhos/i });
    expect(round2Btn).toBeDisabled();

    // Alternar para Modo Histórico
    fireEvent.click(screen.getByRole('tab', { name: /Modo Histórico/i }));
    expect(
      screen.getByText(/Qual é este território histórico pela silhueta\?/i)
    ).toBeInTheDocument();
  });

  it('suporta parâmetros de URL de arquivo (?date=YYYY-MM-DD&mode=historical) com selo claro e 50% XP', () => {
    const archiveDate = '2026-12-01';
    const expectedHistorical = getDailyHistoricalTerritory(archiveDate);

    render(
      <MemoryRouter initialEntries={[`/?date=${archiveDate}&mode=historical`]}>
        <DailyChallengePage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Jogando desafio do arquivo \(2026-12-01\)/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Modo Histórico/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );

    // Acertar o território histórico via AutocompleteInput
    const input = screen.getByLabelText('Palpite de território');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: expectedHistorical.namePt } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(
      screen.getByRole('button', { name: /Continuar para as rodadas bônus/i })
    ).toBeInTheDocument();

    // Replay de arquivo não altera sequência, mas registra XP na store
    const store = getGameStoreState();
    expect(store.dailyRecords[archiveDate]?.historical?.won).toBe(true);
    expect(store.dailyRecords[archiveDate]?.historical?.isArchiveReplay).toBe(true);
    expect(store.streak.historical.current).toBe(0);
    expect(store.xp).toBeGreaterThan(0);
  });

  it('desbloqueia as 14 rodadas após vencer a Rodada 1, sincroniza XP/sequência e retoma sessão ao recarregar', () => {
    const todayKey = getLocalDateKey();
    const targetCountry = getDailyCountry(todayKey);

    const { unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <DailyChallengePage />
      </MemoryRouter>
    );

    const input = screen.getByLabelText('Palpite de território');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: targetCountry.namePt } });
    fireEvent.keyDown(input, { key: 'Enter' });

    // Avança para a rodada 2 (Vizinhos / Países)
    fireEvent.click(
      screen.getByRole('button', { name: /Continuar para as rodadas bônus/i })
    );
    expect(screen.getByText(/100%|\d+ encontrados|mais próximo/i)).toBeInTheDocument();

    // Verifica atualização na store
    const store = getGameStoreState();
    expect(store.xp).toBeGreaterThan(0);
    expect(store.streak.modern.current).toBe(1);

    // Simula recarregamento desmontando e montando novamente
    unmount();
    render(
      <MemoryRouter initialEntries={['/']}>
        <DailyChallengePage />
      </MemoryRouter>
    );

    // Sessão retomada exatamente na Rodada 2, com Rodada 1 já marcada como vencida
    const navBar = screen.getByLabelText('Progresso das 14 rodadas');
    expect(
      within(navBar).getByRole('button', { name: /2\. Vizinhos/i })
    ).not.toBeDisabled();
    expect(
      within(navBar).getByRole('button', { name: /14\. Resumo Final/i })
    ).not.toBeDisabled();
  });
});
