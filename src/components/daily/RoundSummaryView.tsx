import React, { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  Flame,
  Globe2,
  Minus,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import { getLocalizedEntity } from '../../i18n/localizeEntity';
import {
  formatHistoricalPeriod,
  formatNumber,
  getContinentLabel,
  getHistoricalEraLabel,
  type I18nMessageKey,
} from '../../i18n/messages';
import { useLocale } from '../../i18n/useLocale';
import {
  calculatePlayerLevel,
  useGameStore,
} from '../../store/useGameStore';
import type { DailyRoundId, GameMode, RoundStatus } from '../../types/game';
import {
  PLAYABLE_ROUND_IDS,
  calculateDailySessionXp,
  formatDailyShareText,
  getRoundLabel,
  type DailyGameSession,
} from '../../utils/dailyRoundsEngine';
import { FlagImage } from '../visuals/FlagImage';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';

interface RoundSummaryViewProps {
  session: DailyGameSession;
  onJumpToRound: (roundId: DailyRoundId) => void;
  onSwitchMode: (mode: GameMode) => void;
}

const STATUS_BADGE_META: Record<
  RoundStatus,
  { labelKey: I18nMessageKey; className: string; icon: React.ReactNode }
> = {
  won: {
    labelKey: 'daily.summary.status.won',
    className: 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]',
    icon: <Check className="h-3.5 w-3.5" />,
  },
  lost: {
    labelKey: 'daily.summary.status.lost',
    className: 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]',
    icon: <X className="h-3.5 w-3.5" />,
  },
  skipped: {
    labelKey: 'daily.summary.status.skipped',
    className: 'border-[#2a3852] bg-[#1e293b] text-slate-400',
    icon: <Minus className="h-3.5 w-3.5" />,
  },
  pending: {
    labelKey: 'daily.summary.status.pending',
    className: 'border-[#f59e0b]/50 bg-[#f59e0b]/10 text-[#f59e0b]',
    icon: <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />,
  },
};

export const RoundSummaryView: React.FC<RoundSummaryViewProps> = ({
  session,
  onJumpToRound,
  onSwitchMode,
}) => {
  const { locale, t } = useLocale();
  const { xp, streak } = useGameStore();
  const [copied, setCopied] = useState(false);

  const rawEntity =
    session.mode === 'modern'
      ? COUNTRY_BY_ID.get(session.targetId)
      : HISTORICAL_BY_ID.get(session.targetId);
  const entity = rawEntity
    ? getLocalizedEntity(rawEntity, session.mode, locale)
    : undefined;

  const sessionXp = calculateDailySessionXp(session);
  const levelInfo = calculatePlayerLevel(xp, locale);
  const modeStreak = streak[session.mode];
  const shareText = formatDailyShareText(session, locale);

  const wonBonusCount = PLAYABLE_ROUND_IDS.slice(1).filter(
    (id) => session.rounds[id].status === 'won'
  ).length;

  const handleCopyShare = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const otherMode: GameMode =
    session.mode === 'modern' ? 'historical' : 'modern';

  return (
    <div className="space-y-6">
      {/* Cartão de Identidade do Alvo */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#2a3852] bg-[#0b1120] p-5 sm:flex-row">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#2a3852] bg-[#162032] p-2">
          <SilhouetteSVG
            mode={session.mode}
            entityId={session.targetId}
            width={96}
            height={96}
            ariaLabelPt={
              entity?.namePt ?? t('daily.summary.territoryFallback')
            }
            className="h-full w-full"
          />
        </div>

        {entity && (
          <FlagImage
            src={'flagUrl' in entity ? entity.flagUrl : entity.flagPath}
            altPt={entity.namePt}
            fallbackColors={entity.fallbackColors}
            initials={'iso2' in entity ? entity.iso2 : undefined}
            className="h-16 w-24 shrink-0"
          />
        )}

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-[#2563eb]/20 px-2.5 py-0.5 text-[11px] font-bold text-blue-300">
              {session.mode === 'modern'
                ? t('mode.modern')
                : t('mode.historical')}
            </span>
            {session.isArchiveReplay && (
              <span className="rounded-full bg-[#f59e0b]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#f59e0b]">
                {t('daily.summary.archiveXpTag')}
              </span>
            )}
          </div>
          <h2 className="mt-1.5 text-xl font-extrabold text-white">
            {entity?.namePt ?? session.specs.pais.targetNamePt}
          </h2>
          {entity && (
            <p className="mt-0.5 text-xs text-slate-400">
              {t('daily.summary.capitalLabel')}{' '}
              <strong className="text-slate-200">{entity.capital}</strong> •{' '}
              {'continent' in entity
                ? getContinentLabel(entity.continent, locale)
                : `${getHistoricalEraLabel(entity.era, locale)} (${formatHistoricalPeriod(
                    entity.startYear,
                    entity.endYear,
                    locale
                  )})`}
            </p>
          )}
        </div>
      </div>

      {/* Métricas consolidadas */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            {t('daily.summary.primaryRound')}
          </p>
          <p
            className={`mt-1 text-lg font-extrabold tabular-nums ${
              session.rounds.pais.status === 'won'
                ? 'text-[#84cc16]'
                : 'text-[#ef4444]'
            }`}
          >
            {session.rounds.pais.status === 'won'
              ? `${session.rounds.pais.guesses.length}/6`
              : 'X/6'}
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            {t('daily.summary.bonusRounds')}
          </p>
          <p className="mt-1 text-lg font-extrabold tabular-nums text-white">
            {wonBonusCount}/12
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            {t('daily.summary.matchXp')}
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold tabular-nums text-[#84cc16]">
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            <span>+{formatNumber(sessionXp, locale)}</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <p className="text-[11px] font-semibold uppercase text-slate-400">
            {t('daily.summary.streakLabel', {
              mode:
                session.mode === 'modern'
                  ? t('daily.summary.modeShortModern')
                  : t('daily.summary.modeShortHistorical'),
            })}
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold tabular-nums text-[#f59e0b]">
            <Flame className="h-4 w-4 fill-[#ea580c]" />
            <span>{modeStreak.current}</span>
          </p>
        </div>
      </div>

      {/* Nível do Jogador */}
      <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-4">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-1.5 text-white">
            <Trophy className="h-4 w-4 text-[#f59e0b]" />
            <span>
              {t('daily.summary.levelLine', {
                level: levelInfo.level,
                title: levelInfo.titlePt,
              })}
            </span>
          </span>
          <span className="tabular-nums text-slate-400">
            {t('daily.summary.totalXp', { xp: formatNumber(xp, locale) })}
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#162032]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#84cc16] transition-all"
            style={{ width: `${levelInfo.progressPercent}%` }}
          />
        </div>
      </div>

      {/* Desempenho por Rodada */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
          {t('daily.summary.roundsBreakdown')}
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PLAYABLE_ROUND_IDS.map((id) => {
            const st = session.rounds[id].status;
            const badge = STATUS_BADGE_META[st];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onJumpToRound(id)}
                className="flex items-center justify-between rounded-xl border border-[#2a3852] bg-[#0f172a] px-3 py-2 text-left text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-[#1e293b]"
              >
                <span className="truncate">
                  {getRoundLabel(id, session.mode, locale)}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${badge.className}`}
                >
                  {badge.icon}
                  <span>{t(badge.labelKey)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compartilhar resultado */}
      <div className="rounded-2xl border border-[#2a3852] bg-[#0b1120] p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          {t('daily.summary.shareTitle')}
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 font-sans text-xs leading-relaxed text-slate-200">
          {shareText}
        </pre>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyShare}
            className="inline-flex items-center gap-2 rounded-xl bg-[#84cc16] px-4 py-2.5 text-xs font-extrabold text-[#0b1120] transition-colors hover:bg-[#a3e635]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>{t('daily.summary.copied')}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>{t('daily.summary.copy')}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSwitchMode(otherMode)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2a3852] bg-[#1e3a8a] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2563eb]"
          >
            {otherMode === 'historical' ? (
              <Crown className="h-4 w-4 text-[#f59e0b]" />
            ) : (
              <Globe2 className="h-4 w-4 text-[#84cc16]" />
            )}
            <span>
              {t('daily.summary.playOther', {
                mode:
                  otherMode === 'historical'
                    ? t('mode.historical')
                    : t('mode.modern'),
              })}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
