import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import App from '../App';

const BombComponent: React.FC<{ shouldThrow?: boolean }> = ({
  shouldThrow = true,
}) => {
  if (shouldThrow) {
    throw new Error('Falha simulada de renderização');
  }
  return <div>Conteúdo saudável</div>;
};

describe('ErrorBoundary e Code Splitting em App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('exibe fallback amigável em PT-BR quando ocorre erro em runtime e protege o progresso', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <BombComponent />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(
      screen.getByText(/Ops! Algo inesperado aconteceu/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/permanece protegido/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Falha simulada de renderização/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Recarregar página/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Voltar ao início/i })
    ).toBeInTheDocument();
  });

  it('renderiza filhos normalmente quando não há erro', () => {
    render(
      <ErrorBoundary>
        <BombComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Conteúdo saudável')).toBeInTheDocument();
  });

  it('carrega rota lazy via App com Suspense em PT-BR', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(
        /Qual é este país pela silhueta\?/i,
        {},
        { timeout: 5000 }
      )
    ).toBeInTheDocument();
  });
});
