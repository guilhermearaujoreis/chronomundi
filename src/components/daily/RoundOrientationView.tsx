import React from 'react';
import { Compass } from 'lucide-react';
import type { CardinalDirection, GameMode } from '../../types/game';
import type {
  OrientationRoundSpec,
  OrientationRoundState,
} from '../../utils/dailyRoundsEngine';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';
import { RoundFooterActions } from './RoundFooterActions';

interface RoundOrientationViewProps {
  mode: GameMode;
  targetId: string;
  spec: OrientationRoundSpec;
  state: OrientationRoundState;
  onGuessDirection: (dir: CardinalDirection) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

const COMPASS_CELLS: Array<{
  dir: CardinalDirection | 'CENTER';
  arrow: string;
  shortPt: string;
  fullPt: string;
}> = [
  { dir: 'NW', arrow: '↖️', shortPt: 'NO', fullPt: 'Noroeste' },
  { dir: 'N', arrow: '⬆️', shortPt: 'N', fullPt: 'Norte' },
  { dir: 'NE', arrow: '↗️', shortPt: 'NE', fullPt: 'Nordeste' },
  { dir: 'W', arrow: '⬅️', shortPt: 'O', fullPt: 'Oeste' },
  { dir: 'CENTER', arrow: '🧭', shortPt: 'Alvo', fullPt: 'Ponto de partida' },
  { dir: 'E', arrow: '➡️', shortPt: 'L', fullPt: 'Leste' },
  { dir: 'SW', arrow: '↙️', shortPt: 'SO', fullPt: 'Sudoeste' },
  { dir: 'S', arrow: '⬇️', shortPt: 'S', fullPt: 'Sul' },
  { dir: 'SE', arrow: '↘️', shortPt: 'SE', fullPt: 'Sudeste' },
];

export const RoundOrientationView: React.FC<RoundOrientationViewProps> = ({
  mode,
  targetId,
  spec,
  state,
  onGuessDirection,
  onGiveUp,
  onNextRound,
}) => {
  const isFinished = state.status !== 'pending';
  const remainingAttempts = Math.max(
    0,
    spec.maxAttempts - state.guessedDirections.length
  );

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {spec.promptPt}
        </h2>
        <p className="mt-1 text-xs tabular-nums text-slate-400">
          Distância aproximada até {spec.referenceNamePt}:{' '}
          <strong className="text-slate-200">
            {spec.distanceKm.toLocaleString('pt-BR')} km
          </strong>{' '}
          • Tentativas restantes: {remainingAttempts} de {spec.maxAttempts}
        </p>
      </div>

      {/* Silhueta do território de origem */}
      <div className="flex justify-center">
        <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-3">
          <SilhouetteSVG
            mode={mode}
            entityId={targetId}
            width={140}
            height={140}
            ariaLabelPt="Silhueta do território de referência"
            className="h-full w-full"
          />
        </div>
      </div>

      {/* Rosa dos ventos 3x3 */}
      <div className="mx-auto grid max-w-xs grid-cols-3 gap-2.5">
        {COMPASS_CELLS.map((cell) => {
          if (cell.dir === 'CENTER') {
            return (
              <div
                key="CENTER"
                className="flex flex-col items-center justify-center rounded-xl border border-[#2a3852] bg-[#0b1120] p-3 text-center"
              >
                <Compass className="h-6 w-6 text-[#f59e0b]" />
                <span className="mt-1 text-[10px] font-bold uppercase text-slate-400">
                  Partida
                </span>
              </div>
            );
          }

          const direction = cell.dir;
          const wasGuessed = state.guessedDirections.includes(direction);
          const isCorrect = direction === spec.expectedDirection;

          let btnClass =
            'border-[#2a3852] bg-[#1e3a8a]/70 text-white hover:bg-[#2563eb]';
          if (wasGuessed && isCorrect) {
            btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
          } else if (wasGuessed && !isCorrect) {
            btnClass =
              'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444] opacity-75';
          } else if (isFinished && isCorrect) {
            btnClass = 'border-[#22c55e] bg-[#22c55e]/15 text-[#84cc16]';
          }

          return (
            <button
              key={direction}
              type="button"
              disabled={isFinished || wasGuessed}
              onClick={() => onGuessDirection(direction)}
              aria-label={`Direção ${cell.fullPt}`}
              className={`flex flex-col items-center justify-center rounded-xl border p-3 transition-colors disabled:cursor-default ${btnClass}`}
            >
              <span className="text-xl leading-none" aria-hidden="true">
                {cell.arrow}
              </span>
              <span className="mt-1 text-xs font-extrabold">{cell.shortPt}</span>
              <span className="text-[10px] text-slate-300">{cell.fullPt}</span>
            </button>
          );
        })}
      </div>

      {isFinished && (
        <div className="text-center text-xs font-bold text-slate-300">
          Direção correta:{' '}
          <span className="text-[#84cc16]">
            {spec.expectedArrow.arrow} {spec.expectedArrow.labelPt}
          </span>
        </div>
      )}

      <RoundFooterActions
        status={state.status}
        onGiveUp={onGiveUp}
        onNextRound={onNextRound}
      />
    </div>
  );
};
