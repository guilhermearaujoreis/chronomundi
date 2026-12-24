import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { KnowledgeMapPage } from '../pages/KnowledgeMapPage';
import { resetGameStore, updateEntityKnowledge } from '../store/useGameStore';

const LocationDisplay = () => {
  const location = useLocation();
  return (
    <div data-testid="navigated-location">
      {`${location.pathname}${location.search}`}
    </div>
  );
};

function renderKnowledgeMap(initialEntry: string = '/mapa') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/mapa" element={<KnowledgeMapPage />} />
        <Route path="/treino" element={<LocationDisplay />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('KnowledgeMapPage UI (Fatia 4B)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetGameStore();
  });

  it('renderiza cabeçalho, legenda e cards dos 6 continentes em PT-BR no Mundo Atual', () => {
    renderKnowledgeMap();

    expect(
      screen.getByRole('heading', { name: 'Mapa de Conhecimento' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('tab', { name: /Mundo Atual \(197\)/i })
    ).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('img', { name: 'Mapa mundi interativo de domínio' })
    ).toBeInTheDocument();

    expect(screen.getAllByText('Não explorado').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Revisão necessária').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Em progresso').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Dominado').length).toBeGreaterThanOrEqual(1);

    const continentSection = screen.getByRole('region', {
      name: 'Progresso por Continente',
    });
    expect(within(continentSection).getByText('América do Sul')).toBeInTheDocument();
    expect(within(continentSection).getByText('Europa')).toBeInTheDocument();
    expect(within(continentSection).getByText('África')).toBeInTheDocument();
  });

  it('alterna para Modo Histórico, exibe seletor de Era e filtra territórios', () => {
    renderKnowledgeMap();

    fireEvent.click(
      screen.getByRole('tab', { name: /Modo Histórico \(100\)/i })
    );

    expect(
      screen.getByRole('tab', { name: /Modo Histórico \(100\)/i })
    ).toHaveAttribute('aria-selected', 'true');

    const eraSelect = screen.getByLabelText('Selecionar Era Histórica');
    expect(eraSelect).toBeInTheDocument();

    fireEvent.change(eraSelect, { target: { value: 'Antiguidade' } });

    const listSection = screen.getByRole('region', {
      name: 'Busca e lista de territórios',
    });
    expect(within(listSection).getByText('20 territórios')).toBeInTheDocument();
    expect(within(listSection).getByText('Império Romano')).toBeInTheDocument();
  });

  it('filtra por busca e status, abre painel de inspeção com as 6 dimensões e navega para /treino', () => {
    updateEntityKnowledge('BRA', {
      silhouette: 90,
      flag: 80,
      emblem: 20,
      capital: 85,
      neighborsOrSuccessors: 70,
      facts: 60,
      needsReview: true,
    });

    renderKnowledgeMap();

    expect(screen.getByTestId('overall-needs-review')).toHaveTextContent('1');

    // Busca sem acento / normalizada e filtro por status
    const searchInput = screen.getByLabelText('Buscar território no mapa');
    fireEvent.change(searchInput, { target: { value: 'brasil' } });
    fireEvent.change(screen.getByLabelText('Filtrar por status de domínio'), {
      target: { value: 'revisao_necessaria' },
    });

    const brazilItem = screen.getByTestId('entity-list-item-BRA');
    expect(brazilItem).toBeInTheDocument();
    fireEvent.click(brazilItem);

    const panel = screen.getByTestId('entity-inspection-panel');
    expect(within(panel).getByText('Brasil')).toBeInTheDocument();
    expect(within(panel).getByText('68%')).toBeInTheDocument();
    expect(within(panel).getByText('Prioridade de revisão')).toBeInTheDocument();

    // Verifica todas as 6 dimensões no painel de inspeção
    expect(within(panel).getAllByText('Silhueta').length).toBeGreaterThanOrEqual(1);
    expect(within(panel).getAllByText('Bandeira').length).toBeGreaterThanOrEqual(1);
    expect(within(panel).getByText('Brasão / Emblema')).toBeInTheDocument();
    expect(within(panel).getByText('Capital')).toBeInTheDocument();
    expect(within(panel).getByText('Vizinhos')).toBeInTheDocument();
    expect(within(panel).getByText('Fatos e Dados')).toBeInTheDocument();

    // Navega pelo deep-link de revisão da dimensão mais fraca (emblem) para /treino
    const reviewLink = within(panel).getByRole('link', {
      name: /Revisar Brasão \/ Emblema em Pares/i,
    });
    fireEvent.click(reviewLink);

    const navigated = screen.getByTestId('navigated-location').textContent ?? '';
    expect(navigated).toContain('/treino?');
    expect(navigated).toContain('mode=modern');
    expect(navigated).toContain('region=Am%C3%A9rica+do+Sul');
    expect(navigated).toContain('personalized=1');
    expect(navigated).toContain('subject2=emblem');
  });
});
