import React from 'react';
import { ArrowRight, Flag } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import type { RoundStatus } from '../../types/game';

interface RoundFooterActionsProps {
  status: RoundStatus;
  onGiveUp: () => void;
  onNextRound: () => void;
  nextLabelPt?: string;
}

export const RoundFooterActions: React.FC<RoundFooterActionsProps> = ({
  status,
  onGiveUp,
  onNextRound,
  nextLabelPt,
}) => {
  const { t } = useLocale();
  const isFinished = status !== 'pending';
  const resolvedNextLabel = nextLabelPt ?? t('daily.nextRound');

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-[#2a3852] pt-4">
      {!isFinished && (
        <button
          type="button"
          onClick={onGiveUp}
          className="inline-flex items-center gap-2 rounded-xl border border-[#2a3852] bg-[#0f172a] px-4 py-2.5 text-xs font-bold text-slate-300 transition-colors hover:border-[#ef4444]/60 hover:bg-[#ef4444]/10 hover:text-[#ef4444]"
        >
          <Flag className="h-3.5 w-3.5" />
          <span>{t('daily.giveUpOrSkip')}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onNextRound}
        className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-colors ${
          isFinished
            ? 'bg-[#84cc16] text-[#0b1120] hover:bg-[#a3e635]'
            : 'border border-[#2a3852] bg-[#162032] text-slate-200 hover:bg-[#1e293b]'
        }`}
      >
        <span>{resolvedNextLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
};
