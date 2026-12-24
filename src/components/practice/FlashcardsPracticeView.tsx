import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type {
  Country,
  EntityKnowledge,
  FlashcardRating,
  HistoricalTerritory,
  PracticeSubjectId,
} from '../../types/game';
import { formatHistoricalPeriodPt } from '../../utils/geo';
import {
  FLASHCARD_XP,
  getEntitySubjectDisplay,
  getSubjectMeta,
  rateFlashcard,
  type FlashcardSession,
} from '../../utils/practiceEngine';
import { EmblemImage } from '../visuals/EmblemImage';
import { FlagImage } from '../visuals/FlagImage';
import { LandmarkImage } from '../visuals/LandmarkImage';
import { PracticeSubjectCard } from './PracticeSubjectCard';

export interface FlashcardsPracticeViewProps {
  initialSession: FlashcardSession;
  subject1: PracticeSubjectId;
  subject2: PracticeSubjectId;
  knowledgeById: Record<string, EntityKnowledge>;
  onRecordOutcome: (
    xpEarned: number,
    updates: Array<{
      entityId: string;
      updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>;
    }>
  ) => void;
  onRestartSession: () => void;
  onExitToConfig: () => void;
}

export const FlashcardsPracticeView: React.FC<FlashcardsPracticeViewProps> = ({
  initialSession,
  subject1,
  subject2,
  knowledgeById,
  onRecordOutcome,
  onRestartSession,
  onExitToConfig,
}) => {
  const [session, setSession] = useState<FlashcardSession>(initialSession);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setSession(initialSession);
    setIsFlipped(false);
  }, [initialSession]);

  const getSubjectLabel = (id: PracticeSubjectId): string => {
    const meta = getSubjectMeta(id);
    if (session.mode === 'historical' && meta.historicalLabelPt) {
      return meta.historicalLabelPt;
    }
    return meta.labelPt;
  };

  const handleRate = (rating: FlashcardRating) => {
    if (session.completed) return;
    const result = rateFlashcard(session, rating, knowledgeById);
    onRecordOutcome(result.xpDelta, [result.entityUpdate]);
    setSession(result.session);
    setIsFlipped(false);
  };

  if (session.completed) {
    const bomCount = session.reviews.filter((r) => r.rating === 'bom').length;
    const dificilCount = session.reviews.filter(
      (r) => r.rating === 'dificil'
    ).length;
    const erreiCount = session.reviews.filter(
      (r) => r.rating === 'errei'
    ).length;

    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <section className="rounded-2xl border border-[#84cc16]/40 bg-[#162032] p-6 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#84cc16]/15 text-[#84cc16]">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-white">
            Fila de Fichas Concluída!
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Todas as fichas desta sessão foram revisadas e salvas no seu mapa de
            domínio.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">XP Ganho</p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#f59e0b]">
                +{session.xpEarned} XP
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">Bom</p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#84cc16]">
                {bomCount}
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">Difícil</p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#f59e0b]">
                {dificilCount}
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">Errei</p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#ef4444]">
                {erreiCount}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onRestartSession}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Nova fila de fichas</span>
            </button>
            <button
              type="button"
              onClick={onExitToConfig}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2a3852] bg-[#0f172a] px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-[#1e293b]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Reconfigurar treino</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  const card = session.cards[session.currentIndex];
  const progressPercent = Math.round(
    ((session.currentIndex + 1) / session.cards.length) * 100
  );

  const frontDisplay =
    getEntitySubjectDisplay(card.entity, session.mode, subject1) ??
    getEntitySubjectDisplay(card.entity, session.mode, 'name');

  const backDisplay =
    getEntitySubjectDisplay(card.entity, session.mode, subject2) ??
    getEntitySubjectDisplay(card.entity, session.mode, 'capital');

  const isCountry = session.mode === 'modern' && 'iso2' in card.entity;
  const country = isCountry ? (card.entity as Country) : null;
  const historical = !isCountry
    ? (card.entity as HistoricalTerritory)
    : null;

  const flagSrc = country ? country.flagUrl : (historical?.flagPath ?? '');
  const emblemSrc = country
    ? country.emblemUrl
    : (historical?.emblemPath ?? '');

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Barra de Status */}
      <div className="space-y-2.5 rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToConfig}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a3852] bg-[#0f172a] px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:bg-[#1e293b] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Reconfigurar</span>
            </button>
            <span className="tabular-nums text-xs font-bold text-slate-200">
              Ficha {session.currentIndex + 1} de {session.cards.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {card.needsReview && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-2.5 py-1 text-xs font-bold text-[#f59e0b]">
                <Sparkles className="h-3.5 w-3.5" />
                Para revisar
              </span>
            )}
            <span className="rounded-lg border border-[#7c3aed]/40 bg-[#7c3aed]/15 px-2.5 py-1 tabular-nums text-xs font-bold text-[#c4b5fd]">
              Domínio {card.masteryPercent}%
            </span>
            <span className="rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-2.5 py-1 tabular-nums text-xs font-extrabold text-[#f59e0b]">
              +{session.xpEarned} XP
            </span>
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[#0f172a]">
          <div
            className="h-full rounded-full bg-[#84cc16] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Cartão da Ficha */}
      <article className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl">
        {/* Frente */}
        <div className="space-y-4 text-center">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Frente • {getSubjectLabel(subject1)}</span>
            <span>
              {country
                ? country.continent
                : historical
                  ? `${historical.era} (${formatHistoricalPeriodPt(historical.startYear, historical.endYear)})`
                  : ''}
            </span>
          </div>

          <div className="flex min-h-[160px] items-center justify-center rounded-2xl border border-[#2a3852] bg-[#0f172a] p-6">
            {frontDisplay && (
              <PracticeSubjectCard
                entityId={card.entityId}
                mode={session.mode}
                display={frontDisplay}
                fallbackColors={card.entity.fallbackColors}
                size="lg"
              />
            )}
          </div>
        </div>

        {!isFlipped ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1d4ed8]"
            >
              <Eye className="h-4 w-4" />
              <span>Virar ficha</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-5 border-t border-[#2a3852] pt-6">
            {/* Verso (Assunto 2) */}
            <div className="space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#84cc16]">
                Verso • {getSubjectLabel(subject2)}
              </p>
              <div className="flex min-h-[110px] items-center justify-center rounded-2xl border border-[#84cc16]/35 bg-[#0f172a] p-4">
                {backDisplay && (
                  <PracticeSubjectCard
                    entityId={card.entityId}
                    mode={session.mode}
                    display={backDisplay}
                    fallbackColors={card.entity.fallbackColors}
                    size="lg"
                  />
                )}
              </div>
            </div>

            {/* Contexto da Entidade */}
            <div className="rounded-2xl border border-[#2a3852] bg-[#0f172a] p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {card.entity.namePt}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Capital:{' '}
                    <strong className="text-slate-200">
                      {card.entity.capital}
                    </strong>
                    {' • '}
                    {country
                      ? `Moeda: ${country.currency.namePt}`
                      : historical
                        ? `Moeda: ${historical.governmentAndCurrency.currencyPt}`
                        : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <FlagImage
                    src={flagSrc}
                    altPt={card.entity.namePt}
                    fallbackColors={card.entity.fallbackColors}
                    className="h-12 w-18 shrink-0"
                  />
                  <EmblemImage
                    src={emblemSrc}
                    altPt={card.entity.namePt}
                    fallbackColors={card.entity.fallbackColors}
                    className="h-12 w-12 shrink-0"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-[#2a3852] pt-3">
                <LandmarkImage
                  src={card.entity.landmark.imageUrl}
                  landmarkNamePt={card.entity.landmark.namePt}
                  entityNamePt={card.entity.namePt}
                  fallbackColors={card.entity.fallbackColors}
                  className="h-16 w-24 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-200">
                    {card.entity.landmark.namePt}
                  </p>
                  <p className="line-clamp-2 text-xs text-slate-400">
                    {card.entity.landmark.descriptionPt}
                  </p>
                </div>
              </div>
            </div>

            {/* Botões de Avaliação */}
            <div className="space-y-2">
              <p className="text-center text-xs font-semibold text-slate-400">
                Como foi sua lembrança?
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleRate('errei')}
                  className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/15 px-3 py-3 text-sm font-bold text-[#fca5a5] transition hover:bg-[#ef4444]/25"
                >
                  <X className="h-4 w-4 text-[#ef4444]" />
                  <span>Errei</span>
                  <span className="tabular-nums text-[11px] font-semibold text-slate-300">
                    +{FLASHCARD_XP.errei} XP
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRate('dificil')}
                  className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#f59e0b]/50 bg-[#f59e0b]/15 px-3 py-3 text-sm font-bold text-[#fcd34d] transition hover:bg-[#f59e0b]/25"
                >
                  <HelpCircle className="h-4 w-4 text-[#f59e0b]" />
                  <span>Difícil</span>
                  <span className="tabular-nums text-[11px] font-semibold text-slate-300">
                    +{FLASHCARD_XP.dificil} XP
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRate('bom')}
                  className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#84cc16]/50 bg-[#84cc16]/15 px-3 py-3 text-sm font-bold text-[#bef264] transition hover:bg-[#84cc16]/25"
                >
                  <Check className="h-4 w-4 text-[#84cc16]" />
                  <span>Bom</span>
                  <span className="tabular-nums text-[11px] font-semibold text-slate-300">
                    +{FLASHCARD_XP.bom} XP
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
