import React from 'react';
import { AlertTriangle, Home, RotateCcw, ShieldCheck } from 'lucide-react';
import { t } from '../../i18n/messages';
import type { Locale } from '../../types/game';

function getActiveLocale(): Locale {
  if (
    typeof document !== 'undefined' &&
    document.documentElement.lang === 'en'
  ) {
    return 'en';
  }
  return 'pt-BR';
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

/**
 * Limite de erro global em PT-BR para proteger a aplicação contra falhas
 * inesperadas em runtime sem comprometer o progresso salvo no navegador.
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const locale = getActiveLocale();
    return {
      hasError: true,
      errorMessage: error?.message || t(locale, 'error.fallbackMsg'),
    };
  }

  override componentDidCatch(_error: Error, _errorInfo: React.ErrorInfo): void {
    // Mantém o erro contido na interface amigável sem poluir o console em produção.
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleGoHome = (): void => {
    this.setState({ hasError: false, errorMessage: null });
    window.location.assign('/');
  };

  override render(): React.ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const locale = getActiveLocale();

      return (
        <div
          role="alert"
          className="flex min-h-screen items-center justify-center bg-[#0b1120] px-4 py-10 text-slate-100"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ef4444]/15 text-[#ef4444]">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-white sm:text-xl">
                  {t(locale, 'error.title')}
                </h1>
                <p className="text-xs text-slate-400">
                  {t(locale, 'error.subtitle')}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/10 p-3.5 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#84cc16]" />
                <p>{t(locale, 'error.safeData')}</p>
              </div>
            </div>

            {this.state.errorMessage && (
              <p className="mt-4 rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-xs text-slate-400">
                {t(locale, 'error.technicalDetail', {
                  message: this.state.errorMessage,
                })}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
              >
                <RotateCcw className="h-4 w-4" />
                {t(locale, 'error.reload')}
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#2a3852] bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-[#1e293b]"
              >
                <Home className="h-4 w-4" />
                {t(locale, 'error.goHome')}
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
