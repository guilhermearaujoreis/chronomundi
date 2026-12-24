import React from 'react';
import {
  BookOpenCheck,
  Clock,
  Globe2,
  History,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  getContinentLabel,
  getHistoricalEraLabel,
  type I18nMessageKey,
} from '../../i18n/messages';
import { useLocale } from '../../i18n/useLocale';
import type {
  Continent,
  GameMode,
  HistoricalEra,
  PracticeConfig,
  PracticeDifficultyFilter,
  PracticeRegionFilter,
  PracticeSubjectId,
} from '../../types/game';
import {
  getAvailableSubjectsForMode,
  getSubjectLabel,
  validatePracticeSubjectPair,
} from '../../utils/practiceEngine';

export type PracticeActivityTab = 'pairs' | 'flashcards';

const CONTINENTS: readonly Continent[] = [
  'África',
  'América do Norte',
  'América do Sul',
  'Ásia',
  'Europa',
  'Oceania',
];

const HISTORICAL_ERAS: readonly HistoricalEra[] = [
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
];

const DIFFICULTY_OPTIONS: ReadonlyArray<{
  value: PracticeDifficultyFilter;
  labelKey: I18nMessageKey;
}> = [
  { value: 'all', labelKey: 'practice.allDifficulties' },
  { value: 'facil', labelKey: 'difficulty.facil' },
  { value: 'medio', labelKey: 'difficulty.medio' },
  { value: 'dificil', labelKey: 'difficulty.dificil' },
];

export interface PracticeConfigPanelProps {
  config: PracticeConfig;
  activeTab: PracticeActivityTab;
  timerEnabled: boolean;
  eligibleCount: number;
  reviewQueueCount: number;
  onChangeMode: (mode: GameMode) => void;
  onChangeTab: (tab: PracticeActivityTab) => void;
  onChangeRegionOrEra: (regionOrEra: PracticeRegionFilter) => void;
  onChangeDifficulty: (difficulty: PracticeDifficultyFilter) => void;
  onChangeSubject1: (subject: PracticeSubjectId) => void;
  onChangeSubject2: (subject: PracticeSubjectId) => void;
  onTogglePersonalized: () => void;
  onToggleTimer: () => void;
  onStartSession: () => void;
}

export const PracticeConfigPanel: React.FC<PracticeConfigPanelProps> = ({
  config,
  activeTab,
  timerEnabled,
  eligibleCount,
  reviewQueueCount,
  onChangeMode,
  onChangeTab,
  onChangeRegionOrEra,
  onChangeDifficulty,
  onChangeSubject1,
  onChangeSubject2,
  onTogglePersonalized,
  onToggleTimer,
  onStartSession,
}) => {
  const { locale, t } = useLocale();
  const availableSubjects = getAvailableSubjectsForMode(config.mode, locale);
  const pairValidation = validatePracticeSubjectPair(
    config.mode,
    config.subject1,
    config.subject2
  );

  const canStart =
    eligibleCount > 0 && (activeTab === 'flashcards' || pairValidation.valid);

  const getLocalizedSubjectLabel = (id: PracticeSubjectId): string =>
    getSubjectLabel(id, config.mode, locale);

  const regionOptions =
    config.mode === 'modern' ? CONTINENTS : HISTORICAL_ERAS;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Banner de boas-vindas */}
      <section className="rounded-2xl border border-[#f59e0b]/45 bg-[#162032] p-5 shadow-xl sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h1 className="text-xl font-extrabold text-[#f59e0b] sm:text-2xl">
              {t('practice.welcomeTitle')}
            </h1>
            <p className="text-sm text-slate-300">
              {t('practice.welcomeDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartSession}
            disabled={!canStart}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-950/50 transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>
              {activeTab === 'pairs'
                ? t('practice.startPairs')
                : t('practice.startFlashcards')}
            </span>
          </button>
        </div>
      </section>

      {/* Seletor de Modo (Mundo Atual / Modo Histórico) e Atividade (Pares / Fichas) */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          role="tablist"
          aria-label={t('practice.modeTabAria')}
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#2a3852] bg-[#162032] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={config.mode === 'modern'}
            onClick={() => onChangeMode('modern')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              config.mode === 'modern'
                ? 'bg-[#2563eb] text-white shadow-sm'
                : 'text-slate-300 hover:bg-[#1e293b] hover:text-white'
            }`}
          >
            <Globe2 className="h-4 w-4" />
            <span>{t('mode.modern')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={config.mode === 'historical'}
            onClick={() => onChangeMode('historical')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              config.mode === 'historical'
                ? 'bg-[#f59e0b] text-[#0b1120] shadow-sm'
                : 'text-slate-300 hover:bg-[#1e293b] hover:text-white'
            }`}
          >
            <History className="h-4 w-4" />
            <span>{t('mode.historical')}</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label={t('practice.activityTabAria')}
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#2a3852] bg-[#162032] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pairs'}
            onClick={() => onChangeTab('pairs')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              activeTab === 'pairs'
                ? 'bg-[#84cc16] text-[#0b1120] shadow-sm'
                : 'text-slate-300 hover:bg-[#1e293b] hover:text-white'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>{t('practice.tabPairs')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'flashcards'}
            onClick={() => onChangeTab('flashcards')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              activeTab === 'flashcards'
                ? 'bg-[#84cc16] text-[#0b1120] shadow-sm'
                : 'text-slate-300 hover:bg-[#1e293b] hover:text-white'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>{t('practice.tabFlashcards')}</span>
          </button>
        </div>
      </section>

      {/* Painel de Filtros e Assuntos */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5 shadow-lg sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Região / Era */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {config.mode === 'modern'
                ? t('practice.regionLabel')
                : t('practice.eraLabel')}
            </span>
            <select
              aria-label={
                config.mode === 'modern'
                  ? t('practice.regionLabel')
                  : t('practice.eraLabel')
              }
              value={config.regionOrEra}
              onChange={(e) =>
                onChangeRegionOrEra(e.target.value as PracticeRegionFilter)
              }
              className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/40"
            >
              <option value="all">
                {config.mode === 'modern'
                  ? t('practice.allRegions')
                  : t('practice.allEras')}
              </option>
              {regionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {config.mode === 'modern'
                    ? getContinentLabel(opt as Continent, locale)
                    : getHistoricalEraLabel(opt as HistoricalEra, locale)}
                </option>
              ))}
            </select>
          </label>

          {/* Dificuldade */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('practice.difficultyLabel')}
            </span>
            <select
              aria-label={t('practice.difficultyLabel')}
              value={config.difficulty === 'media' ? 'medio' : config.difficulty}
              onChange={(e) =>
                onChangeDifficulty(e.target.value as PracticeDifficultyFilter)
              }
              className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/40"
            >
              {DIFFICULTY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t(opt.labelKey)}
                </option>
              ))}
            </select>
          </label>

          {/* Assunto 1 */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {activeTab === 'pairs'
                ? t('practice.subject1Pairs')
                : t('practice.subject1Cards')}
            </span>
            <select
              aria-label={t('practice.subject1Aria')}
              value={config.subject1}
              onChange={(e) =>
                onChangeSubject1(e.target.value as PracticeSubjectId)
              }
              className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/40"
            >
              {availableSubjects.map((s) => {
                const disabled = s.id === config.subject2;
                return (
                  <option key={s.id} value={s.id} disabled={disabled}>
                    {getLocalizedSubjectLabel(s.id)}
                    {disabled ? t('practice.alreadySelectedS2') : ''}
                  </option>
                );
              })}
            </select>
          </label>

          {/* Assunto 2 */}
          <label className="block space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {activeTab === 'pairs'
                ? t('practice.subject2Pairs')
                : t('practice.subject2Cards')}
            </span>
            <select
              aria-label={t('practice.subject2Aria')}
              value={config.subject2}
              onChange={(e) =>
                onChangeSubject2(e.target.value as PracticeSubjectId)
              }
              className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/40"
            >
              {availableSubjects.map((s) => {
                const disabled = s.id === config.subject1;
                return (
                  <option key={s.id} value={s.id} disabled={disabled}>
                    {getLocalizedSubjectLabel(s.id)}
                    {disabled ? t('practice.alreadySelectedS1') : ''}
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        {/* Toggles: Prática Personalizada + Cronômetro */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#2a3852] pt-5 sm:grid-cols-2">
          <button
            type="button"
            role="switch"
            aria-checked={config.personalized}
            onClick={onTogglePersonalized}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
              config.personalized
                ? 'border-[#f59e0b]/60 bg-[#f59e0b]/10'
                : 'border-[#2a3852] bg-[#0f172a] hover:bg-[#1e293b]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles
                className={`h-5 w-5 shrink-0 ${
                  config.personalized ? 'text-[#f59e0b]' : 'text-slate-400'
                }`}
              />
              <div>
                <p className="text-sm font-bold text-white">
                  {t('practice.personalizedTitle')}
                </p>
                <p className="text-xs text-slate-400">
                  {t('practice.personalizedPrioritizes')}{' '}
                  <span className="tabular-nums font-semibold text-[#f59e0b]">
                    {reviewQueueCount}
                  </span>{' '}
                  {reviewQueueCount === 1
                    ? t('practice.reviewItemSingular')
                    : t('practice.reviewItemPlural')}
                </p>
              </div>
            </div>
            <span
              className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                config.personalized ? 'bg-[#f59e0b]' : 'bg-slate-700'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  config.personalized ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={timerEnabled}
            onClick={onToggleTimer}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
              timerEnabled
                ? 'border-[#2563eb]/60 bg-[#2563eb]/10'
                : 'border-[#2a3852] bg-[#0f172a] hover:bg-[#1e293b]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Clock
                className={`h-5 w-5 shrink-0 ${
                  timerEnabled ? 'text-[#60a5fa]' : 'text-slate-400'
                }`}
              />
              <div>
                <p className="text-sm font-bold text-white">
                  {t('practice.timerTitle')}
                </p>
                <p className="text-xs text-slate-400">
                  {t('practice.timerDesc')}
                </p>
              </div>
            </div>
            <span
              className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                timerEnabled ? 'bg-[#2563eb]' : 'bg-slate-700'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  timerEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Validação e Contagem de Elegíveis */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#2a3852] bg-[#0f172a] px-4 py-3 sm:flex-row sm:items-center">
          <div className="text-sm">
            <span className="text-slate-400">{t('practice.eligibleLabel')}</span>
            <strong
              data-testid="eligible-count"
              className={`tabular-nums font-extrabold ${
                eligibleCount > 0 ? 'text-[#84cc16]' : 'text-[#ef4444]'
              }`}
            >
              {eligibleCount}{' '}
              {config.mode === 'modern'
                ? eligibleCount === 1
                  ? t('practice.countrySingular')
                  : t('practice.countryPlural')
                : eligibleCount === 1
                  ? t('practice.territorySingular')
                  : t('practice.territoryPlural')}
            </strong>
          </div>

          {!pairValidation.valid && activeTab === 'pairs' && (
            <p role="alert" className="text-xs font-semibold text-[#ef4444]">
              {pairValidation.reasonPt}
            </p>
          )}
          {eligibleCount === 0 && (
            <p role="alert" className="text-xs font-semibold text-[#ef4444]">
              {t('practice.noEligibleError')}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
