import React, { Suspense, lazy } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { Compass, Loader2 } from 'lucide-react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppShell } from './components/layout/AppShell';
import { useLocale } from './i18n/useLocale';

const DailyChallengePage = lazy(() =>
  import('./pages/DailyChallengePage').then((m) => ({
    default: m.DailyChallengePage,
  }))
);

const ArchiveStatsPage = lazy(() =>
  import('./pages/ArchiveStatsPage').then((m) => ({
    default: m.ArchiveStatsPage,
  }))
);

const PracticePage = lazy(() =>
  import('./pages/PracticePage').then((m) => ({
    default: m.PracticePage,
  }))
);

const KnowledgeMapPage = lazy(() =>
  import('./pages/KnowledgeMapPage').then((m) => ({
    default: m.KnowledgeMapPage,
  }))
);

const DiagnosticsPage = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/DiagnosticsPage').then((m) => ({
        default: m.DiagnosticsPage,
      }))
    )
  : null;

const PageLoader: React.FC = () => {
  const { t } = useLocale();
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[45vh] max-w-md flex-col items-center justify-center gap-3 rounded-2xl border border-[#2a3852] bg-[#162032]/70 p-8 text-center"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#2563eb]" />
      <p className="text-sm font-medium text-slate-300">
        {t('common.loadingPage')}
      </p>
    </div>
  );
};

const NotFoundPage: React.FC = () => {
  const { t } = useLocale();
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#2a3852] bg-[#162032] p-8 text-center shadow-xl">
      <p className="tabular-nums text-4xl font-extrabold text-[#f59e0b]">404</p>
      <h1 className="mt-2 text-lg font-bold text-white">
        {t('notFound.title')}
      </h1>
      <p className="mt-1.5 text-sm text-slate-300">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
      >
        <Compass className="h-4 w-4" />
        {t('notFound.backHome')}
      </Link>
    </div>
  );
};

const App: React.FC = () => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DailyChallengePage />} />
          <Route path="arquivo" element={<ArchiveStatsPage />} />
          <Route path="treino" element={<PracticePage />} />
          <Route path="mapa" element={<KnowledgeMapPage />} />
          {import.meta.env.DEV && DiagnosticsPage ? (
            <Route path="diagnostico" element={<DiagnosticsPage />} />
          ) : (
            <Route path="diagnostico" element={<Navigate to="/" replace />} />
          )}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  </ErrorBoundary>
);

export default App;
