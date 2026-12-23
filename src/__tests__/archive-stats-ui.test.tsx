import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ArchiveStatsPage } from '../pages/ArchiveStatsPage';
import { recordDailyGame, resetGameStore } from '../store/useGameStore';
import { addDaysToDateKey, getLocalDateKey } from '../utils/dailySeed';

const LocationSpy: React.FC = () => {
  const location = useLocation();
  return (
    <div data-testid="navigated-location">
      {location.pathname}
      {location.search}
    </div>
  );
};

function renderArchivePage() {
  return render(
    <MemoryRouter initialEntries={['/arquivo']}>
      <Routes>
        <Route path="/arquivo" element={<ArchiveStatsPage />} />
        <Route path="/" element={<LocationSpy />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ArchiveStatsPage UI (Fatia 2C)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetGameStore();
  });

  it('exibe estado vazio amigável em PT-BR e nível inicial quando não há partidas', () => {
    renderArchivePage();

    expect(
      screen.getByRole('heading', { name: /Arquivo & Estatísticas/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Nível 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Explorador Iniciante/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Nenhum desafio concluído neste filtro ainda/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Jogar Desafio Diário/i })
    ).toHaveAttribute('href', '/');
  });

  it('renderiza métricas, distribuição de palpites, alternância de modo e lista de partidas', () => {
    const today = getLocalDateKey();
    const yesterday = addDaysToDateKey(today, -1);

    recordDailyGame({
      date: yesterday,
      mode: 'modern',
      entityId: 'BRA',
      won: true,
      guessesCount: 1,
      firstTryStrike: true,
      bestDistanceKm: 0,
      roundsStatus: { pais: 'won' },
      durationSec: 32,
      xpEarned: 120,
      isArchiveReplay: false,
      playedAt: `${yesterday}T14:00:00.000Z`,
    });

    recordDailyGame({
      date: today,
      mode: 'historical',
      entityId: 'imperio-romano',
      won: true,
      guessesCount: 3,
      firstTryStrike: false,
      bestDistanceKm: 0,
      roundsStatus: { pais: 'won' },
      durationSec: 65,
      xpEarned: 85,
      isArchiveReplay: false,
      playedAt: `${today}T10:00:00.000Z`,
    });

    renderArchivePage();

    // XP consolidado (120 + 85 = 205 XP -> Nível 2 Cartógrafo)
    expect(screen.getByText(/205 XP/i)).toBeInTheDocument();
    expect(screen.getByText(/Nível 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Cartógrafo/i)).toBeInTheDocument();

    // Lista de desafios concluídos
    const recentSection = screen.getByLabelText('Últimos desafios concluídos');
    expect(within(recentSection).getByText('Brasil')).toBeInTheDocument();
    expect(within(recentSection).getByText('Império Romano')).toBeInTheDocument();

    // Distribuição de palpites
    const distSection = screen.getByLabelText(
      'Distribuição de palpites da Rodada 1'
    );
    expect(within(distSection).getByText('2 partidas')).toBeInTheDocument();

    // Alternar para Modo Histórico filtra para 1 partida e exibe apenas Eras
    fireEvent.click(screen.getByRole('tab', { name: 'Modo Histórico' }));
    expect(within(distSection).getByText('1 partida')).toBeInTheDocument();
    expect(within(recentSection).queryByText('Brasil')).not.toBeInTheDocument();
    expect(within(recentSection).getByText('Império Romano')).toBeInTheDocument();
    expect(screen.getByText(/Desempenho por Era Histórica/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/Desempenho por Continente/i)
    ).not.toBeInTheDocument();
  });

  it('bloqueia datas futuras no calendário e navega para /?date=YYYY-MM-DD&mode=... ao clicar em data válida', () => {
    const today = getLocalDateKey();
    const [yearStr, monthStr, dayStr] = today.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

    renderArchivePage();

    const calendar = screen.getByLabelText('Calendário do Arquivo');

    // Se houver algum dia futuro neste mês, ele deve estar desabilitado
    if (day < daysInMonth) {
      const futureKey = addDaysToDateKey(today, 1);
      const futureBtn = within(calendar).getByRole('button', {
        name: new RegExp(`Desafio de ${futureKey}: Data futura bloqueada`),
      });
      expect(futureBtn).toBeDisabled();
    }

    // Selecionar Modo Histórico antes de clicar na data de hoje
    fireEvent.click(screen.getByRole('tab', { name: 'Modo Histórico' }));

    const todayBtn = within(calendar).getByRole('button', {
      name: new RegExp(`Desafio de ${today}:`),
    });
    expect(todayBtn).toBeEnabled();
    fireEvent.click(todayBtn);

    expect(screen.getByTestId('navigated-location')).toHaveTextContent(
      `/?date=${today}&mode=historical`
    );
  });
});
