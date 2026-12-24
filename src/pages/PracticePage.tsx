import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FlashcardsPracticeView } from '../components/practice/FlashcardsPracticeView';
import { PairsPracticeView } from '../components/practice/PairsPracticeView';
import {
  PracticeConfigPanel,
  type PracticeActivityTab,
} from '../components/practice/PracticeConfigPanel';
import { useLocale } from '../i18n/useLocale';
import { useGameStore } from '../store/useGameStore';
import type {
  Continent,
  GameMode,
  HistoricalEra,
  PracticeConfig,
  PracticeDifficultyFilter,
  PracticeRegionFilter,
  PracticeSubjectId,
} from '../types/game';
import {
  createFlashcardSession,
  createPairsSession,
  filterBasePracticeEntities,
  getEntitySubjectDisplay,
  getPoolByMode,
  isSubjectSupportedInMode,
  normalizePracticeDifficulty,
  validatePracticeSubjectPair,
  type FlashcardSession,
  type PairsSession,
} from '../utils/practiceEngine';

const VALID_CONTINENTS: ReadonlySet<string> = new Set<Continent>([
  'África',
  'América do Norte',
  'América do Sul',
  'Ásia',
  'Europa',
  'Oceania',
]);

const VALID_ERAS: ReadonlySet<string> = new Set<HistoricalEra>([
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
]);

const VALID_SUBJECTS: ReadonlySet<string> = new Set<PracticeSubjectId>([
  'name',
  'silhouette',
  'flag',
  'emblem',
  'capital',
  'language',
  'population',
  'currency',
  'topCity',
  'neighborsOrSuccessors',
  'area',
]);

function parseInitialStateFromParams(searchParams: URLSearchParams): {
  config: PracticeConfig;
  tab: PracticeActivityTab;
} {
  const modeParam = searchParams.get('mode');
  const mode: GameMode = modeParam === 'historical' ? 'historical' : 'modern';

  const regionParam = searchParams.get('region');
  let regionOrEra: PracticeRegionFilter = 'all';
  if (regionParam && regionParam !== 'all') {
    if (mode === 'modern' && VALID_CONTINENTS.has(regionParam)) {
      regionOrEra = regionParam as Continent;
    } else if (mode === 'historical' && VALID_ERAS.has(regionParam)) {
      regionOrEra = regionParam as HistoricalEra;
    }
  }

  const diffParam = searchParams.get('difficulty');
  let difficulty: PracticeDifficultyFilter = 'all';
  if (
    diffParam === 'facil' ||
    diffParam === 'medio' ||
    diffParam === 'media' ||
    diffParam === 'dificil'
  ) {
    difficulty = normalizePracticeDifficulty(diffParam);
  }

  const persParam = searchParams.get('personalized');
  const personalized = persParam === '1' || persParam === 'true';

  const tabParam = searchParams.get('tab');
  const tab: PracticeActivityTab =
    tabParam === 'flashcards' ? 'flashcards' : 'pairs';

  const s1Param = searchParams.get('subject1');
  const s2Param = searchParams.get('subject2');

  let subject1: PracticeSubjectId =
    s1Param &&
    VALID_SUBJECTS.has(s1Param) &&
    isSubjectSupportedInMode(s1Param as PracticeSubjectId, mode)
      ? (s1Param as PracticeSubjectId)
      : 'name';

  let subject2: PracticeSubjectId =
    s2Param &&
    VALID_SUBJECTS.has(s2Param) &&
    isSubjectSupportedInMode(s2Param as PracticeSubjectId, mode)
      ? (s2Param as PracticeSubjectId)
      : 'silhouette';

  if (subject1 === subject2) {
    subject2 = subject1 === 'silhouette' ? 'capital' : 'silhouette';
  }

  return {
    config: {
      mode,
      regionOrEra,
      difficulty,
      subject1,
      subject2,
      personalized,
    },
    tab,
  };
}

export const PracticePage: React.FC = () => {
  const { locale } = useLocale();
  const [searchParams] = useSearchParams();
  const { knowledgeById, recordPracticeOutcome } = useGameStore();

  const initialFromUrl = useMemo(
    () => parseInitialStateFromParams(searchParams),
    [searchParams]
  );

  const [config, setConfig] = useState<PracticeConfig>(initialFromUrl.config);
  const [activeTab, setActiveTab] = useState<PracticeActivityTab>(
    initialFromUrl.tab
  );
  const [timerEnabled, setTimerEnabled] = useState(false);

  const [pairsSession, setPairsSession] = useState<PairsSession | null>(null);
  const [flashcardSession, setFlashcardSession] =
    useState<FlashcardSession | null>(null);
  const [sessionSeed, setSessionSeed] = useState<number>(() => Date.now());

  const reviewQueueCount = useMemo(() => {
    const pool = getPoolByMode(config.mode);
    return pool.filter((entity) => knowledgeById[entity.id]?.needsReview)
      .length;
  }, [config.mode, knowledgeById]);

  const eligibleCount = useMemo(() => {
    const base = filterBasePracticeEntities(
      config.mode,
      config.regionOrEra,
      config.difficulty
    );
    if (activeTab === 'flashcards') {
      return base.length;
    }
    const pairCheck = validatePracticeSubjectPair(
      config.mode,
      config.subject1,
      config.subject2
    );
    if (!pairCheck.valid) return 0;

    return base.filter(
      (entity) =>
        getEntitySubjectDisplay(entity, config.mode, config.subject1, locale) !==
          null &&
        getEntitySubjectDisplay(entity, config.mode, config.subject2, locale) !==
          null
    ).length;
  }, [config, activeTab, locale]);

  const handleChangeMode = (nextMode: GameMode) => {
    setConfig((prev) => {
      if (prev.mode === nextMode) return prev;
      let nextS1 = isSubjectSupportedInMode(prev.subject1, nextMode)
        ? prev.subject1
        : 'name';
      let nextS2 = isSubjectSupportedInMode(prev.subject2, nextMode)
        ? prev.subject2
        : 'silhouette';
      if (nextS1 === nextS2) {
        nextS2 = nextS1 === 'silhouette' ? 'capital' : 'silhouette';
      }
      return {
        ...prev,
        mode: nextMode,
        regionOrEra: 'all',
        subject1: nextS1,
        subject2: nextS2,
      };
    });
  };

  const handleStartSession = (explicitSeed?: number) => {
    const seed = explicitSeed ?? sessionSeed + 1;
    setSessionSeed(seed);

    if (activeTab === 'pairs') {
      const nextPairs = createPairsSession(config, knowledgeById, {
        seed,
        locale,
      });
      setPairsSession(nextPairs);
      setFlashcardSession(null);
    } else {
      const nextCards = createFlashcardSession(config, knowledgeById, {
        seed,
        locale,
      });
      setFlashcardSession(nextCards);
      setPairsSession(null);
    }
  };

  const handleExitToConfig = () => {
    setPairsSession(null);
    setFlashcardSession(null);
  };

  if (pairsSession) {
    return (
      <PairsPracticeView
        initialSession={pairsSession}
        timerEnabled={timerEnabled}
        knowledgeById={knowledgeById}
        onRecordOutcome={recordPracticeOutcome}
        onRestartSession={() => handleStartSession(sessionSeed + 1)}
        onExitToConfig={handleExitToConfig}
      />
    );
  }

  if (flashcardSession) {
    return (
      <FlashcardsPracticeView
        initialSession={flashcardSession}
        subject1={config.subject1}
        subject2={config.subject2}
        knowledgeById={knowledgeById}
        onRecordOutcome={recordPracticeOutcome}
        onRestartSession={() => handleStartSession(sessionSeed + 1)}
        onExitToConfig={handleExitToConfig}
      />
    );
  }

  return (
    <PracticeConfigPanel
      config={config}
      activeTab={activeTab}
      timerEnabled={timerEnabled}
      eligibleCount={eligibleCount}
      reviewQueueCount={reviewQueueCount}
      onChangeMode={handleChangeMode}
      onChangeTab={setActiveTab}
      onChangeRegionOrEra={(regionOrEra) =>
        setConfig((prev) => ({ ...prev, regionOrEra }))
      }
      onChangeDifficulty={(difficulty) =>
        setConfig((prev) => ({ ...prev, difficulty }))
      }
      onChangeSubject1={(subject1) =>
        setConfig((prev) => ({ ...prev, subject1 }))
      }
      onChangeSubject2={(subject2) =>
        setConfig((prev) => ({ ...prev, subject2 }))
      }
      onTogglePersonalized={() =>
        setConfig((prev) => ({ ...prev, personalized: !prev.personalized }))
      }
      onToggleTimer={() => setTimerEnabled((prev) => !prev)}
      onStartSession={() => handleStartSession()}
    />
  );
};
