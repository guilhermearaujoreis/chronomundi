import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { ArchiveStatsPage } from '../pages/ArchiveStatsPage';
import { DailyChallengePage } from '../pages/DailyChallengePage';
import { KnowledgeMapPage } from '../pages/KnowledgeMapPage';
import { PracticePage } from '../pages/PracticePage';
import { getGameStoreState, resetGameStore, setLocale } from '../store/useGameStore';
import { clearDailySessionsFromStorage } from '../utils/dailyRoundsEngine';

function renderWithShell(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DailyChallengePage />} />
          <Route path="arquivo" element={<ArchiveStatsPage />} />
          <Route path="treino" element={<PracticePage />} />
          <Route path="mapa" element={<KnowledgeMapPage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe('Modo Bilíngue PT-BR ↔ EN (Fatia 5B)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearDailySessionsFromStorage();
    resetGameStore();
    document.documentElement.lang = 'pt-BR';
  });

  it('alterna PT ↔ EN no cabeçalho, sincroniza document.documentElement.lang e preserva andamento do Desafio Diário', () => {
    renderWithShell('/');

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(screen.getByText(/Qual é este país pela silhueta\?/i)).toBeInTheDocument();

    // Faz um palpite na Rodada 1 antes de trocar de idioma
    const inputPt = screen.getByLabelText('Palpite de território');
    fireEvent.focus(inputPt);
    fireEvent.change(inputPt, { target: { value: 'Brasil' } });
    fireEvent.mouseDown(screen.getByRole('option', { name: /Brasil/i }));

    // Alternar para EN no cabeçalho
    const enBtn = screen.getByRole('button', { name: 'EN' });
    fireEvent.click(enBtn);

    expect(getGameStoreState().locale).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toMatch(/World Geography & History/i);

    // UI principal e Desafio Diário atualizados para inglês sem perder o palpite
    expect(screen.getByText(/Which country is this silhouette\?/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Practice Mode/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Knowledge Map/i })).toBeInTheDocument();
    expect(screen.getByText(/^Brazil$/i)).toBeInTheDocument();

    // Alternar de volta para PT
    fireEvent.click(screen.getByRole('button', { name: 'PT' }));
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(screen.getByText(/Qual é este país pela silhueta\?/i)).toBeInTheDocument();
  });

  it('permite busca e exibição em inglês no Desafio Diário', () => {
    setLocale('en');
    renderWithShell('/');

    const inputEn = screen.getByLabelText('Territory guess');
    fireEvent.focus(inputEn);
    fireEvent.change(inputEn, { target: { value: 'Germany' } });

    const option = screen.getByRole('option', { name: /Germany/i });
    expect(option).toBeInTheDocument();
    fireEvent.mouseDown(option);

    expect(screen.getByText(/^Germany$/i)).toBeInTheDocument();
  });

  it('renderiza /treino integralmente em inglês sem vazamentos óbvios de PT-BR', () => {
    setLocale('en');
    renderWithShell('/treino');
    expect(screen.getByText(/Welcome to Practice Mode!/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start practice/i })).toBeInTheDocument();
    expect(screen.queryByText(/Bem-vindo ao Modo Treino/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Mundo Atual/i)).not.toBeInTheDocument();
  });

  it('renderiza /mapa integralmente em inglês sem vazamentos óbvios de PT-BR', () => {
    setLocale('en');
    renderWithShell('/mapa');
    expect(screen.getByRole('heading', { name: /Knowledge Map/i })).toBeInTheDocument();
    expect(screen.getByText(/Progress by Continent/i)).toBeInTheDocument();
    expect(screen.queryByText(/Mapa de Conhecimento/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Explorar Territórios/i)).not.toBeInTheDocument();
  });

  it('renderiza /arquivo integralmente em inglês sem vazamentos óbvios de PT-BR', () => {
    setLocale('en');
    renderWithShell('/arquivo');
    expect(screen.getByRole('heading', { name: /Archive & Stats/i })).toBeInTheDocument();
    expect(screen.getByText(/Guess Distribution \(Round 1\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/Arquivo & Estatísticas/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Todo o período/i)).not.toBeInTheDocument();
  });
});
