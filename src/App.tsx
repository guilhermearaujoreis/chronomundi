import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { ArchiveStatsPage } from './pages/ArchiveStatsPage';
import { PracticePage } from './pages/PracticePage';
import { KnowledgeMapPage } from './pages/KnowledgeMapPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';

const NotFoundPage: React.FC = () => (
  <div className="mx-auto max-w-md rounded-2xl border border-[#2a3852] bg-[#162032] p-8 text-center shadow-xl">
    <p className="tabular-nums text-4xl font-extrabold text-[#f59e0b]">404</p>
    <h1 className="mt-2 text-lg font-bold text-white">Página não encontrada</h1>
    <p className="mt-1.5 text-sm text-slate-300">
      O endereço acessado não existe no ChronoWorldle.
    </p>
    <Link
      to="/"
      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
    >
      <Compass className="h-4 w-4" />
      Voltar ao Desafio Diário
    </Link>
  </div>
);

const App: React.FC = () => (
  <Routes>
    <Route element={<AppShell />}>
      <Route index element={<DailyChallengePage />} />
      <Route path="arquivo" element={<ArchiveStatsPage />} />
      <Route path="treino" element={<PracticePage />} />
      <Route path="mapa" element={<KnowledgeMapPage />} />
      <Route path="diagnostico" element={<DiagnosticsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
