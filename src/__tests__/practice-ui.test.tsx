import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PracticePage } from '../pages/PracticePage';
import { getGameStoreState, resetGameStore } from '../store/useGameStore';

function renderPracticePage(initialEntry: string = '/treino') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/treino" element={<PracticePage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('PracticePage UI (Fatia 3B)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetGameStore();
  });

  it('exibe configurador em PT-BR, contagem de elegíveis e impede combinação redundante de assuntos', () => {
    renderPracticePage();

    expect(
      screen.getByRole('heading', { name: /Bem-vindo ao Modo Treino!/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId('eligible-count')).toHaveTextContent(
      '197 países'
    );

    // O assunto selecionado no Assunto 1 ("name") deve estar desabilitado no Assunto 2
    const subject2Select = screen.getByLabelText('Assunto 2');
    const nameOptionInSubject2 = within(subject2Select).getByRole('option', {
      name: /Nome do país/i,
    }) as HTMLOptionElement;
    expect(nameOptionInSubject2.disabled).toBe(true);

    // Alternar para Modo Histórico atualiza contagem para 100 e remove assuntos exclusivos de Mundo Atual
    fireEvent.click(screen.getByRole('tab', { name: 'Modo Histórico' }));
    expect(screen.getByTestId('eligible-count')).toHaveTextContent(
      '100 territórios históricos'
    );
    expect(screen.getByLabelText('Era Histórica')).toBeInTheDocument();
    expect(
      within(subject2Select).queryByRole('option', {
        name: /Língua mais falada/i,
      })
    ).not.toBeInTheDocument();
  });

  it('lê parâmetros de URL opcionais para pré-filtrar modo, região, personalizada e aba', () => {
    renderPracticePage(
      '/treino?mode=historical&region=Antiguidade&personalized=1&tab=flashcards'
    );

    expect(screen.getByRole('tab', { name: 'Modo Histórico' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(
      screen.getByRole('tab', { name: 'Fichas (Flashcards)' })
    ).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('switch', { name: /Prática personalizada/i })
    ).toHaveAttribute('aria-checked', 'true');
    expect(
      (screen.getByLabelText('Era Histórica') as HTMLSelectElement).value
    ).toBe('Antiguidade');
    expect(screen.getByTestId('eligible-count')).toHaveTextContent(
      '20 territórios históricos'
    );
  });

  it('executa uma rodada jogável na Prática por Pares com acerto, erro e atualização de placar', () => {
    renderPracticePage('/treino?region=América+do+Sul&difficulty=facil');

    // Mudar Assunto 2 para Capital para facilitar leitura textual no teste
    fireEvent.change(screen.getByLabelText('Assunto 2'), {
      target: { value: 'capital' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Iniciar prática/i }));

    const leftCol = screen.getByLabelText('Coluna Assunto 1');
    const rightCol = screen.getByLabelText('Coluna Assunto 2');

    const leftButtons = within(leftCol).getAllByRole('button');
    const rightButtons = within(rightCol).getAllByRole('button');
    expect(leftButtons.length).toBeGreaterThanOrEqual(2);
    expect(rightButtons.length).toBe(leftButtons.length);

    const firstLeftTestId = leftButtons[0].getAttribute('data-testid')!;
    const entityId = firstLeftTestId.replace('pair-left-', '');

    // 1. Tentar par errado propositalmente
    const wrongRight = rightButtons.find(
      (btn) => btn.getAttribute('data-testid') !== `pair-right-${entityId}`
    )!;
    fireEvent.click(leftButtons[0]);
    fireEvent.click(wrongRight);

    expect(
      screen.getByText(/Combinação incorreta — combo zerado/i)
    ).toBeInTheDocument();

    // 2. Tentar par correto
    const matchingRight = within(rightCol).getByTestId(
      `pair-right-${entityId}`
    );
    fireEvent.click(leftButtons[0]);
    fireEvent.click(matchingRight);

    expect(screen.getByText('+10 XP')).toBeInTheDocument();
    expect(screen.getByText(/Combo 1/i)).toBeInTheDocument();
    expect(matchingRight).toBeDisabled();
  });

  it('vira e avalia uma Ficha (Flashcard) persistindo XP e domínio na store', () => {
    renderPracticePage('/treino?tab=flashcards&region=Oceania');

    fireEvent.click(screen.getByRole('button', { name: /Iniciar fichas/i }));

    expect(screen.getByText(/Ficha 1 de/i)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Bom/i })
    ).not.toBeInTheDocument();

    // Virar ficha
    fireEvent.click(screen.getByRole('button', { name: /Virar ficha/i }));

    expect(screen.getByText(/Como foi sua lembrança\?/i)).toBeInTheDocument();

    // Avaliar como "Bom" (+15 XP)
    fireEvent.click(screen.getByRole('button', { name: /Bom/i }));

    const state = getGameStoreState();
    expect(state.xp).toBe(15);
    expect(Object.keys(state.knowledgeById).length).toBe(1);
    expect(screen.getByText(/Ficha 2 de/i)).toBeInTheDocument();
  });
});
