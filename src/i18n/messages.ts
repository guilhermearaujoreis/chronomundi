import type {
  CardinalDirection,
  Continent,
  GameMode,
  HistoricalEra,
  KnowledgeDimension,
  Locale,
} from '../types/game';

const PT_BR_MESSAGES = {
  'app.name': 'ChronoMundi',
  'app.title': 'ChronoMundi — Geografia & História Mundial',
  'app.subtitle': 'Geografia & História Mundial',
  'app.footer': 'ChronoMundi — Geografia Contemporânea & Impérios Históricos',
  'mode.modern': 'Mundo Atual',
  'mode.historical': 'Modo Histórico',
  'mode.all': 'Todos os modos',
  'nav.daily': 'Desafio Diário',
  'nav.dailyShort': 'Desafio',
  'nav.archive': 'Arquivo & Estatísticas',
  'nav.archiveShort': 'Estatísticas',
  'nav.practice': 'Modo Treino',
  'nav.practiceShort': 'Treino',
  'nav.map': 'Mapa de Conhecimento',
  'nav.mapShort': 'Mapa',
  'nav.diagnostics': 'Painel de Diagnóstico',
  'nav.desktopAria': 'Navegação principal',
  'nav.mobileAria': 'Navegação móvel',
  'header.streakTitle':
    'Sequência atual — Moderno: {modern} dia(s) | Histórico: {historical} dia(s)',
  'header.daySingular': 'dia',
  'header.dayPlural': 'dias',
  'header.xpTitle': 'Pontos de experiência acumulados',
  'header.backupAria': 'Exportar ou importar backup em JSON',
  'header.backupLabel': 'Backup',
  'header.langAria': 'Selecionar idioma (Português ou Inglês)',
  'common.loading': 'Carregando...',
  'common.loadingPage': 'Carregando página...',
  'common.back': 'Voltar',
  'common.save': 'Salvar',
  'common.cancel': 'Cancelar',
  'common.confirm': 'Confirmar',
  'common.search': 'Buscar',
  'common.clearSearch': 'Limpar busca',
  'common.noResultsFor': 'Nenhum resultado encontrado para "{query}".',
  'common.all': 'Todos',
  'common.archiveTag': 'Arquivo',
  'common.km': 'km',
  'common.km2': 'km²',
  'common.hab': 'hab.',
  'common.xp': 'XP',
  'share.territory': 'Território',
  'share.bonus': 'Bônus',
  'unit.yearBC': '{year} a.C.',
  'unit.yearAD': '{year} d.C.',

  // 404 & ErrorBoundary
  'notFound.title': 'Página não encontrada',
  'notFound.description': 'O endereço acessado não existe no ChronoMundi.',
  'notFound.backHome': 'Voltar ao Desafio Diário',
  'error.title': 'Ops! Algo inesperado aconteceu',
  'error.subtitle': 'ChronoMundi encontrou uma falha temporária nesta tela.',
  'error.safeData':
    'Seu progresso salvo no navegador (XP, sequências, histórico e Mapa de Conhecimento) permanece protegido.',
  'error.technicalDetail': 'Detalhe técnico: {message}',
  'error.reload': 'Recarregar página',
  'error.goHome': 'Voltar ao início',
  'error.fallbackMsg': 'Erro inesperado na renderização.',

  // Backup Modal
  'backup.title': 'Backup de Progresso (.json)',
  'backup.subtitle':
    'Exporte ou restaure seu histórico, XP, sequências e mapa de conhecimento',
  'backup.closeAria': 'Fechar janela de backup',
  'backup.totalXp': 'Experiência total',
  'backup.daysPlayed': 'Datas registradas',
  'backup.territoriesOnMap': 'Territórios no mapa',
  'backup.streaksSummary':
    'Sequências atuais — Moderno: {mCur} (máx. {mMax}) · Histórico: {hCur} (máx. {hMax})',
  'backup.exportSection': '1. Exportar progresso atual',
  'backup.exportBtn': 'Exportar Backup (.json)',
  'backup.importSection': '2. Importar backup salvo',
  'backup.selectFileBtn': 'Selecionar arquivo .json do dispositivo',
  'backup.pasteSummary': 'Ou colar conteúdo JSON manualmente',
  'backup.pasteAria': 'Colar conteúdo JSON de backup',
  'backup.restoreBtn': 'Validar e Restaurar JSON',
  'backup.exportSuccess':
    'Backup exportado com sucesso (chronomundi-backup-{date}.json).',
  'backup.exportError':
    'Não foi possível gerar o arquivo de download neste navegador.',
  'backup.importFileSuccess':
    'Backup "{name}" validado e restaurado com sucesso!',
  'backup.importFileDefaultError': 'Erro ao validar o arquivo de backup.',
  'backup.importReadError': 'Falha ao ler o arquivo selecionado.',
  'backup.importTextSuccess':
    'Backup em texto JSON validado e restaurado com sucesso!',
  'backup.importTextDefaultError': 'Erro na validação do JSON informado.',

  // Difficulty
  'difficulty.facil': 'Fácil',
  'difficulty.medio': 'Médio',
  'difficulty.dificil': 'Difícil',

  // Daily Challenge
  'daily.titlePrefix': 'Desafio Diário',
  'daily.modeTabsAria': 'Modo de jogo',
  'daily.archiveBanner':
    'Jogando desafio do arquivo ({date}) — concede 50% de XP e não altera sua sequência.',
  'daily.returnToday': 'Voltar para hoje',
  'daily.invalidDateBanner':
    'A data informada na URL é inválida ou futura. Exibindo o desafio de hoje.',
  'daily.actionError': 'Não foi possível concluir esta ação.',
  'daily.prevRoundAria': 'Rodada anterior',
  'daily.nextRoundAria': 'Próxima rodada',
  'daily.selectRoundAria': 'Selecionar rodada',
  'daily.roundsProgressAria': 'Progresso das 14 rodadas',
  'daily.roundStatus.locked': 'Bloqueada',
  'daily.roundStatus.won': 'Vencida',
  'daily.roundStatus.lost': 'Perdida',
  'daily.roundStatus.skipped': 'Pulada',
  'daily.giveUpOrSkip': 'Desistir / Pular',
  'daily.nextRound': 'Próxima rodada',
  'daily.giveUp': 'Desistir',

  // Round 1 (Primary)
  'daily.primary.promptModern': 'Qual é este país pela silhueta?',
  'daily.primary.promptHistorical':
    'Qual é este território histórico pela silhueta?',
  'daily.primary.subtitlePrefix': 'Você tem até',
  'daily.primary.subtitleMiddle': 'tentativas para desbloquear as',
  'daily.primary.subtitleSuffix': 'rodadas bônus.',
  'daily.primary.silhouetteAria': 'Silhueta do desafio diário',
  'daily.primary.countryLabel': 'País:',
  'daily.primary.territoryLabel': 'Território:',
  'daily.primary.placeholderModern': 'Digite o nome do país...',
  'daily.primary.placeholderHistorical':
    'Digite o nome do território histórico...',
  'daily.primary.inputAria': 'Palpite de território',
  'daily.primary.exactHit': 'Acerto exato!',
  'daily.primary.directionTitle': 'Direção: {label}',
  'daily.primary.attemptOf': 'Tentativa {num} de {max}',
  'daily.primary.slotNum': 'Espaço {num}',
  'daily.primary.continueBonus': 'Continuar para as rodadas bônus',

  // Round 2 (Neighbors / Successors)
  'daily.neighbors.islandBadge': 'Território Insular',
  'daily.neighbors.attemptsRemaining': 'Tentativas restantes: {rem} de {max}',
  'daily.neighbors.attemptsRemainingShort': 'Tentativas restantes: {rem}',
  'daily.neighbors.foundCount': '{found} / {total} encontrados',
  'daily.neighbors.silhouetteAria': 'Silhueta do território alvo',
  'daily.neighbors.placeholder': 'Digite o nome de um país...',
  'daily.neighbors.inputAria': 'Palpite de país vizinho ou sucessor',
  'daily.neighbors.slotSuccessor': 'Sucessor',
  'daily.neighbors.slotNeighbor': 'Vizinho',
  'daily.neighbors.found': 'Encontrado',
  'daily.neighbors.notFound': 'Não encontrado',
  'daily.neighbors.wrongGuesses': 'Palpites incorretos',

  // Round 3 (Capital)
  'daily.capital.tabName': '1. Nome',
  'daily.capital.tabLocate': '2. Localizar',
  'daily.capital.namePrompt': 'Qual é a capital de {target}?',
  'daily.capital.silhouetteAria': 'Silhueta de {target}',
  'daily.capital.placeholder': 'Digite o nome da capital...',
  'daily.capital.inputAria': 'Palpite de capital',
  'daily.capital.locateFinished': 'Localização da capital: {capital}',
  'daily.capital.locatePrompt': 'Onde fica {capital} em {target}?',
  'daily.capital.locateHint':
    'Clique no ponto exato no mapa • Tentativas restantes: {rem} de {max}',
  'daily.capital.locateMapAria': 'Mapa clicável para localizar {capital}',
  'daily.capital.nameBadge': 'Nome ({capital}): {result}',
  'daily.capital.locateBadge': 'Localização: {result}',
  'daily.capital.hit': 'Acertou',
  'daily.capital.miss': 'Errou',

  // Round 4 (Orientation)
  'daily.orientation.distanceLine': 'Distância aproximada até {ref}:',
  'daily.orientation.silhouetteAria': 'Silhueta do território de referência',
  'daily.orientation.startPoint': 'Partida',
  'daily.orientation.startPointFull': 'Ponto de partida',
  'daily.orientation.targetShort': 'Alvo',
  'daily.orientation.directionAria': 'Direção {label}',
  'daily.orientation.correctDirection': 'Direção correta:',

  // Visual Quiz (Flag / Landmark / Emblem)
  'daily.visual.optionAria': 'Opção {kind}',
  'daily.visual.mysteryFlag': 'Bandeira misteriosa',
  'daily.visual.mysteryEmblem': 'Emblema misterioso',

  // Trivia & Languages & Choice
  'daily.trivia.scoreLine': 'Acertos:',
  'daily.trivia.minToWin': '(mínimo 2 para vencer)',
  'daily.trivia.backToCurrent': 'Voltar para a pergunta atual ({layer})',
  'daily.languages.tabPrimary': '1. Idiomas',
  'daily.languages.tabPhrase': '2. Frase',
  'daily.languages.foundCount': 'Encontrados: {found} / {total}',
  'daily.languages.mistakesCount': 'Erros: {mistakes} / {max}',
  'daily.languages.silhouetteAria': 'Silhueta do território',
  'daily.languages.translationPrefix': 'Tradução: "{translation}"',
  'daily.languages.expectedAnswers': 'Respostas esperadas:',
  'daily.choice.pickOne': 'Escolha 1 alternativa correta.',

  // Summary
  'daily.summary.territoryFallback': 'Território do dia',
  'daily.summary.archiveXpTag': 'Arquivo (50% XP)',
  'daily.summary.capitalLabel': 'Capital:',
  'daily.summary.primaryRound': 'Rodada Principal',
  'daily.summary.bonusRounds': 'Rodadas Bônus',
  'daily.summary.matchXp': 'XP da Partida',
  'daily.summary.streakLabel': 'Sequência ({mode})',
  'daily.summary.modeShortModern': 'Moderno',
  'daily.summary.modeShortHistorical': 'Histórico',
  'daily.summary.levelLine': 'Nível {level} — {title}',
  'daily.summary.totalXp': '{xp} XP totais',
  'daily.summary.roundsBreakdown':
    'Desempenho por rodada (clique para revisar ou jogar pendentes)',
  'daily.summary.shareTitle': 'Compartilhar resultado',
  'daily.summary.copied': 'Resultado copiado!',
  'daily.summary.copy': 'Copiar resultado',
  'daily.summary.playOther': 'Jogar {mode}',
  'daily.summary.status.won': 'Venceu',
  'daily.summary.status.lost': 'Errou',
  'daily.summary.status.skipped': 'Pulou',
  'daily.summary.status.pending': 'Pendente',

  // Practice Mode
  'practice.welcomeTitle': 'Bem-vindo ao Modo Treino!',
  'practice.welcomeDesc':
    'Combine pares entre os assuntos disponíveis ou revise com fichas para fortalecer seu domínio e ganhar XP — sem afetar sua sequência diária.',
  'practice.startPairs': 'Iniciar prática',
  'practice.startFlashcards': 'Iniciar fichas',
  'practice.modeTabAria': 'Modo de conteúdo do treino',
  'practice.activityTabAria': 'Tipo de atividade do treino',
  'practice.tabPairs': 'Prática por Pares',
  'practice.tabFlashcards': 'Fichas (Flashcards)',
  'practice.regionLabel': 'Continente / Região',
  'practice.eraLabel': 'Era Histórica',
  'practice.allRegions': 'Todas as regiões',
  'practice.allEras': 'Todas as eras',
  'practice.difficultyLabel': 'Dificuldade',
  'practice.allDifficulties': 'Todas as dificuldades',
  'practice.subject1Pairs': 'Assunto 1 (Estímulo)',
  'practice.subject1Cards': 'Frente da Ficha (Assunto 1)',
  'practice.subject1Aria': 'Assunto 1',
  'practice.subject2Pairs': 'Assunto 2 (Resposta)',
  'practice.subject2Cards': 'Verso da Ficha (Assunto 2)',
  'practice.subject2Aria': 'Assunto 2',
  'practice.alreadySelectedS1': ' (já selecionado no Assunto 1)',
  'practice.alreadySelectedS2': ' (já selecionado no Assunto 2)',
  'practice.personalizedTitle': 'Prática personalizada',
  'practice.personalizedPrioritizes': 'Prioriza',
  'practice.reviewItemSingular': 'item para revisar',
  'practice.reviewItemPlural': 'itens para revisar',
  'practice.timerTitle': 'Cronômetro',
  'practice.timerDesc': 'Acompanhe o tempo da sessão',
  'practice.eligibleLabel': 'Entidades elegíveis: ',
  'practice.countrySingular': 'país',
  'practice.countryPlural': 'países',
  'practice.territorySingular': 'território histórico',
  'practice.territoryPlural': 'territórios históricos',
  'practice.noEligibleError':
    'Nenhuma entidade atende a todos os filtros atuais. Ajuste a região, dificuldade ou assuntos.',

  // Pairs Practice View
  'practice.pairs.doneTitle': 'Sessão de Pares Concluída!',
  'practice.pairs.doneDesc':
    'Seu XP e domínio das entidades praticadas foram atualizados.',
  'practice.pairs.xpEarned': 'XP Ganho',
  'practice.pairs.accuracy': 'Precisão',
  'practice.pairs.maxCombo': 'Combo Máximo',
  'practice.pairs.time': 'Tempo',
  'practice.pairs.pairsLabel': 'Pares',
  'practice.pairs.markedForReview': 'Itens marcados para revisão',
  'practice.pairs.newSession': 'Nova sessão',
  'practice.pairs.reconfigureLong': 'Reconfigurar treino',
  'practice.pairs.reconfigureShort': 'Reconfigurar',
  'practice.pairs.pairsCount': '{correct}/{total} pares',
  'practice.pairs.batchCount': 'Lote {current}/{total}',
  'practice.pairs.comboLabel': 'Combo {combo} ({mult}x)',
  'practice.pairs.accuracyPill': 'Precisão {accuracy}%',
  'practice.pairs.instruction': 'Toque nos pares correspondentes:',
  'practice.pairs.wrongFeedback': 'Combinação incorreta — combo zerado',
  'practice.pairs.col1Aria': 'Coluna Assunto 1',
  'practice.pairs.col2Aria': 'Coluna Assunto 2',
  'practice.card.silhouetteAria': 'Silhueta para identificar',

  // Flashcards View
  'practice.cards.doneTitle': 'Fila de Fichas Concluída!',
  'practice.cards.doneDesc':
    'Todas as fichas desta sessão foram revisadas e salvas no seu mapa de domínio.',
  'practice.cards.good': 'Bom',
  'practice.cards.hard': 'Difícil',
  'practice.cards.missed': 'Errei',
  'practice.cards.newQueue': 'Nova fila de fichas',
  'practice.cards.cardProgress': 'Ficha {current} de {total}',
  'practice.cards.toReview': 'Para revisar',
  'practice.cards.masteryPill': 'Domínio {percent}%',
  'practice.cards.front': 'Frente • {subject}',
  'practice.cards.flip': 'Virar ficha',
  'practice.cards.back': 'Verso • {subject}',
  'practice.cards.currency': 'Moeda: {currency}',
  'practice.cards.howWasRecall': 'Como foi sua lembrança?',

  // Knowledge Map
  'map.title': 'Mapa de Conhecimento',
  'map.subtitle':
    'Acompanhe seu domínio em 6 dimensões e revise territórios pendentes no Modo Treino',
  'map.modeTabsAria': 'Modo do Mapa de Conhecimento',
  'map.modernCount': 'Mundo Atual (197)',
  'map.historicalCount': 'Modo Histórico (100)',
  'map.eraLabel': 'Era Histórica:',
  'map.eraSelectAria': 'Selecionar Era Histórica',
  'map.allErasCount': 'Todas as Eras (100 territórios)',
  'map.eraTip':
    'Dica: filtre por era ou use a lista ao lado para acessar territórios históricos sobrepostos.',
  'map.avgMastery': 'Domínio Médio',
  'map.mastered': 'Dominados',
  'map.inProgress': 'Em progresso',
  'map.needsReview': 'Para revisar',
  'map.reviewPendingBtn': 'Revisar pendentes',
  'map.trainAllBtn': 'Treinar tudo',
  'map.worldTitleHistorical': 'Mapa Interativo (Territórios Históricos)',
  'map.worldTitleModern': 'Mapa Interativo (Países do Mundo)',
  'map.worldSubtitle':
    'Passe o mouse para ver detalhes ou clique em um território para inspecionar as 6 dimensões',
  'map.colorModeAria': 'Modo de coloração do mapa',
  'map.colorByStatus': 'Por status',
  'map.colorByScale': 'Escala %',
  'map.zoomInAria': 'Aumentar zoom do mapa',
  'map.zoomOutAria': 'Diminuir zoom do mapa',
  'map.zoomResetAria': 'Resetar zoom do mapa',
  'map.svgAria': 'Mapa mundi interativo de domínio',
  'map.scaleAria': 'Escala de conhecimento de 0% a 100%',
  'map.listAria': 'Busca e lista de territórios',
  'map.exploreTitle': 'Explorar Territórios',
  'map.countTerritorySingular': 'território',
  'map.countTerritoryPlural': 'territórios',
  'map.countCountrySingular': 'país',
  'map.countCountryPlural': 'países',
  'map.searchPlaceholderHistorical': 'Buscar território histórico...',
  'map.searchPlaceholderModern': 'Buscar país por nome...',
  'map.searchInputAria': 'Buscar território no mapa',
  'map.filterStatusAria': 'Filtrar por status de domínio',
  'map.filterAllStatus': 'Todos os status',
  'map.status.nao_explorado': 'Não explorado',
  'map.status.revisao_necessaria': 'Revisão necessária',
  'map.status.em_progresso': 'Em progresso',
  'map.status.dominado': 'Dominado',
  'map.filterDimAria': 'Filtrar por dimensão',
  'map.filterAllDims': 'Todas as dimensões',
  'map.sortAria': 'Ordenar territórios',
  'map.sort.name': 'Nome (A–Z)',
  'map.sort.review_first': 'Revisão primeiro',
  'map.sort.mastery_asc': 'Menor domínio',
  'map.sort.mastery_desc': 'Maior domínio',
  'map.listEmpty':
    'Nenhum território encontrado com os filtros selecionados.',
  'map.inspect.emptyAria': 'Painel de inspeção do território',
  'map.inspect.emptyTitle': 'Selecione um território',
  'map.inspect.emptyDesc':
    'Clique em qualquer país ou império no mapa ou na lista ao lado para inspecionar silhueta, bandeira, brasão e o domínio nas 6 dimensões.',
  'map.inspect.detailsAria': 'Detalhes de {name}',
  'map.inspect.closeAria': 'Fechar painel de inspeção',
  'map.inspect.overallMastery': 'Domínio Geral',
  'map.inspect.reviewPriority': 'Prioridade de revisão',
  'map.inspect.silhouette': 'Silhueta',
  'map.inspect.flag': 'Bandeira',
  'map.inspect.emblem': 'Brasão',
  'map.inspect.sixDimensions': '6 Dimensões de Domínio',
  'map.inspect.suggestedFocus': 'Foco sugerido: {label}',
  'map.inspect.reviewPairs': 'Revisar {label} em Pares',
  'map.inspect.flashcardsReview': 'Fichas (Revisão)',
  'map.inspect.trainRegion': 'Treinar {region}',
  'map.groups.titleHistorical': 'Progresso por Era Histórica',
  'map.groups.titleModern': 'Progresso por Continente',
  'map.groups.showAllEras': 'Mostrar todas as eras',
  'map.groups.showAllContinents': 'Mostrar todos os continentes',
  'map.groups.masteredCount': '{mastered}/{total} dominados',
  'map.groups.exploredCount': '{count} explorados',
  'map.groups.toReviewCount': '• {count} p/ revisar',
  'map.groups.trainRegion': 'Treinar região',
  'map.groups.review': 'Revisar',

  // Archive & Stats
  'archive.period.7d': '7 dias',
  'archive.period.30d': '30 dias',
  'archive.period.90d': '3 meses',
  'archive.period.all': 'Todo o período',
  'archive.levelAria': 'Progresso de XP e nível do jogador',
  'archive.levelBadge': 'Nível {level}',
  'archive.levelSubtitle':
    'Progresso consolidado entre Mundo Atual, Modo Histórico e Arquivo',
  'archive.nextLevelXp': '{current} / {next} XP para o próximo nível',
  'archive.currentLevelProgress': 'Progresso do nível atual',
  'archive.title': 'Arquivo & Estatísticas',
  'archive.dayPlayedSingular': 'dia jogado',
  'archive.dayPlayedPlural': 'dias jogados',
  'archive.filterModeAria': 'Filtrar modo das estatísticas',
  'archive.filterPeriodAria': 'Filtrar período das estatísticas',
  'archive.gamesLabel': 'Partidas ({wins} vit.)',
  'archive.winRateLabel': 'Taxa de Acerto',
  'archive.strikesLabel': 'Acertos de 1ª',
  'archive.avgGuessesLabel': 'Média de Tentativas',
  'archive.streakCurrentModern': 'Sequência Atual (Moderno)',
  'archive.streakMaxModern': 'Recorde (Moderno)',
  'archive.streakCurrentHist': 'Sequência Atual (Histórico)',
  'archive.streakMaxHist': 'Recorde (Histórico)',
  'archive.avgDistanceLabel': 'Média de Distância',
  'archive.archiveGamesLabel': 'Jogos de Arquivo',
  'archive.avgDistanceInline': 'Média de distância:',
  'archive.archiveGamesInline': 'Jogos de arquivo:',
  'archive.recentAria': 'Últimos desafios concluídos',
  'archive.recentTitle': 'Últimos Desafios Concluídos',
  'archive.showingOf': 'Exibindo {shown} de {total}',
  'archive.emptyTitle': 'Nenhum desafio concluído neste filtro ainda',
  'archive.emptyDesc':
    'Complete o Desafio Diário de hoje ou escolha uma data passada no calendário acima para começar seu histórico.',
  'archive.playDailyBtn': 'Jogar Desafio Diário',
  'archive.bestDistanceLine': '{date} · Melhor distância: {dist} km',
  'archive.firstTry': '1ª tentativa',
  'archive.wonIn': 'Acertou em {count}/6',
  'archive.lostLabel': 'Não acertou',
  'archive.openBtn': 'Abrir',

  // Archive Calendar
  'archive.cal.aria': 'Calendário do Arquivo',
  'archive.cal.title': 'Arquivo Mensal',
  'archive.cal.subtitlePrefix':
    'Clique em qualquer data passada ou de hoje para jogar ou rever o desafio no modo',
  'archive.cal.modeAria': 'Modo do calendário',
  'archive.cal.histShort': 'Histórico',
  'archive.cal.prevMonthAria': 'Mês anterior',
  'archive.cal.nextMonthAria': 'Próximo mês',
  'archive.cal.prev': 'Anterior',
  'archive.cal.next': 'Próximo',
  'archive.cal.playedSingular': 'jogado',
  'archive.cal.playedPlural': 'jogados',
  'archive.cal.victorySingular': 'vitória',
  'archive.cal.victoryPlural': 'vitórias',
  'archive.cal.strikesOf1': 'de 1ª',
  'archive.cal.statusNotPlayed': 'Não jogado',
  'archive.cal.statusFuture': 'Data futura bloqueada',
  'archive.cal.statusFirstTry': 'Acerto de 1ª tentativa',
  'archive.cal.statusWon': 'Concluído em {count} tentativas',
  'archive.cal.statusLost': 'Não acertou na Rodada 1',
  'archive.cal.dayAria': 'Desafio de {date}: {status}',
  'archive.cal.legendFirstTry': 'Acerto de 1ª',
  'archive.cal.legendCompleted': 'Concluído',
  'archive.cal.legendLost': 'Derrota',
  'archive.cal.legendNotPlayed': 'Não jogado',
  'archive.cal.legendFuture': 'Data futura bloqueada',

  // Stats Breakdown
  'archive.stats.guessDistAria': 'Distribuição de palpites da Rodada 1',
  'archive.stats.guessDistTitle': 'Distribuição de Palpites (Rodada 1)',
  'archive.stats.matchSingular': 'partida',
  'archive.stats.matchPlural': 'partidas',
  'archive.stats.attemptNth': '{n}ª tent.',
  'archive.stats.losses': 'Derrotas',
  'archive.stats.perfAria': 'Desempenho por continente e era histórica',
  'archive.stats.byContinent': 'Desempenho por Continente',
  'archive.stats.byEra': 'Desempenho por Era Histórica',
  'archive.stats.noMatches': 'Sem partidas',
} as const;

export type I18nMessageKey = keyof typeof PT_BR_MESSAGES;

const EN_MESSAGES: Record<I18nMessageKey, string> = {
  'app.name': 'ChronoMundi',
  'app.title': 'ChronoMundi — World Geography & History',
  'app.subtitle': 'World Geography & History',
  'app.footer': 'ChronoMundi — Contemporary Geography & Historical Empires',
  'mode.modern': 'Modern World',
  'mode.historical': 'Historical Mode',
  'mode.all': 'All modes',
  'nav.daily': 'Daily Challenge',
  'nav.dailyShort': 'Daily',
  'nav.archive': 'Archive & Stats',
  'nav.archiveShort': 'Stats',
  'nav.practice': 'Practice Mode',
  'nav.practiceShort': 'Practice',
  'nav.map': 'Knowledge Map',
  'nav.mapShort': 'Map',
  'nav.diagnostics': 'Diagnostics Panel',
  'nav.desktopAria': 'Main navigation',
  'nav.mobileAria': 'Mobile navigation',
  'header.streakTitle':
    'Current streak — Modern: {modern} day(s) | Historical: {historical} day(s)',
  'header.daySingular': 'day',
  'header.dayPlural': 'days',
  'header.xpTitle': 'Total experience points',
  'header.backupAria': 'Export or import JSON backup',
  'header.backupLabel': 'Backup',
  'header.langAria': 'Select language (Portuguese or English)',
  'common.loading': 'Loading...',
  'common.loadingPage': 'Loading page...',
  'common.back': 'Back',
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.confirm': 'Confirm',
  'common.search': 'Search',
  'common.clearSearch': 'Clear search',
  'common.noResultsFor': 'No results found for "{query}".',
  'common.all': 'All',
  'common.archiveTag': 'Archive',
  'common.km': 'km',
  'common.km2': 'sq km',
  'common.hab': 'pop.',
  'common.xp': 'XP',
  'share.territory': 'Territory',
  'share.bonus': 'Bonus',
  'unit.yearBC': '{year} BC',
  'unit.yearAD': '{year} AD',

  // 404 & ErrorBoundary
  'notFound.title': 'Page not found',
  'notFound.description': 'The requested address does not exist in ChronoMundi.',
  'notFound.backHome': 'Back to Daily Challenge',
  'error.title': 'Oops! Something unexpected happened',
  'error.subtitle': 'ChronoMundi encountered a temporary error on this screen.',
  'error.safeData':
    'Your progress saved in the browser (XP, streaks, history, and Knowledge Map) remains safe.',
  'error.technicalDetail': 'Technical detail: {message}',
  'error.reload': 'Reload page',
  'error.goHome': 'Back to home',
  'error.fallbackMsg': 'Unexpected rendering error.',

  // Backup Modal
  'backup.title': 'Progress Backup (.json)',
  'backup.subtitle':
    'Export or restore your history, XP, streaks, and knowledge map',
  'backup.closeAria': 'Close backup modal',
  'backup.totalXp': 'Total experience',
  'backup.daysPlayed': 'Recorded dates',
  'backup.territoriesOnMap': 'Territories on map',
  'backup.streaksSummary':
    'Current streaks — Modern: {mCur} (max {mMax}) · Historical: {hCur} (max {hMax})',
  'backup.exportSection': '1. Export current progress',
  'backup.exportBtn': 'Export Backup (.json)',
  'backup.importSection': '2. Import saved backup',
  'backup.selectFileBtn': 'Select .json file from device',
  'backup.pasteSummary': 'Or paste JSON content manually',
  'backup.pasteAria': 'Paste backup JSON content',
  'backup.restoreBtn': 'Validate & Restore JSON',
  'backup.exportSuccess':
    'Backup exported successfully (chronomundi-backup-{date}.json).',
  'backup.exportError':
    'Could not generate the download file in this browser.',
  'backup.importFileSuccess':
    'Backup "{name}" validated and restored successfully!',
  'backup.importFileDefaultError': 'Error validating backup file.',
  'backup.importReadError': 'Failed to read the selected file.',
  'backup.importTextSuccess':
    'JSON text backup validated and restored successfully!',
  'backup.importTextDefaultError': 'Error validating the provided JSON.',

  // Difficulty
  'difficulty.facil': 'Easy',
  'difficulty.medio': 'Medium',
  'difficulty.dificil': 'Hard',

  // Daily Challenge
  'daily.titlePrefix': 'Daily Challenge',
  'daily.modeTabsAria': 'Game mode',
  'daily.archiveBanner':
    'Playing archive challenge ({date}) — grants 50% XP and does not affect your streak.',
  'daily.returnToday': 'Back to today',
  'daily.invalidDateBanner':
    'The date in the URL is invalid or in the future. Showing today’s challenge.',
  'daily.actionError': 'Could not complete this action.',
  'daily.prevRoundAria': 'Previous round',
  'daily.nextRoundAria': 'Next round',
  'daily.selectRoundAria': 'Select round',
  'daily.roundsProgressAria': 'Progress across 14 rounds',
  'daily.roundStatus.locked': 'Locked',
  'daily.roundStatus.won': 'Won',
  'daily.roundStatus.lost': 'Lost',
  'daily.roundStatus.skipped': 'Skipped',
  'daily.giveUpOrSkip': 'Give up / Skip',
  'daily.nextRound': 'Next round',
  'daily.giveUp': 'Give up',

  // Round 1 (Primary)
  'daily.primary.promptModern': 'Which country is this silhouette?',
  'daily.primary.promptHistorical':
    'Which historical territory is this silhouette?',
  'daily.primary.subtitlePrefix': 'You have up to',
  'daily.primary.subtitleMiddle': 'attempts to unlock all',
  'daily.primary.subtitleSuffix': 'bonus rounds.',
  'daily.primary.silhouetteAria': 'Daily challenge silhouette',
  'daily.primary.countryLabel': 'Country:',
  'daily.primary.territoryLabel': 'Territory:',
  'daily.primary.placeholderModern': 'Type a country name...',
  'daily.primary.placeholderHistorical': 'Type a historical territory name...',
  'daily.primary.inputAria': 'Territory guess',
  'daily.primary.exactHit': 'Exact match!',
  'daily.primary.directionTitle': 'Direction: {label}',
  'daily.primary.attemptOf': 'Attempt {num} of {max}',
  'daily.primary.slotNum': 'Slot {num}',
  'daily.primary.continueBonus': 'Continue to bonus rounds',

  // Round 2 (Neighbors / Successors)
  'daily.neighbors.islandBadge': 'Island Territory',
  'daily.neighbors.attemptsRemaining': 'Attempts remaining: {rem} of {max}',
  'daily.neighbors.attemptsRemainingShort': 'Attempts remaining: {rem}',
  'daily.neighbors.foundCount': '{found} / {total} found',
  'daily.neighbors.silhouetteAria': 'Target territory silhouette',
  'daily.neighbors.placeholder': 'Type a country name...',
  'daily.neighbors.inputAria': 'Neighbor or successor country guess',
  'daily.neighbors.slotSuccessor': 'Successor',
  'daily.neighbors.slotNeighbor': 'Neighbor',
  'daily.neighbors.found': 'Found',
  'daily.neighbors.notFound': 'Not found',
  'daily.neighbors.wrongGuesses': 'Incorrect guesses',

  // Round 3 (Capital)
  'daily.capital.tabName': '1. Name',
  'daily.capital.tabLocate': '2. Locate',
  'daily.capital.namePrompt': 'What is the capital of {target}?',
  'daily.capital.silhouetteAria': 'Silhouette of {target}',
  'daily.capital.placeholder': 'Type the capital name...',
  'daily.capital.inputAria': 'Capital guess',
  'daily.capital.locateFinished': 'Capital location: {capital}',
  'daily.capital.locatePrompt': 'Where is {capital} in {target}?',
  'daily.capital.locateHint':
    'Click the exact point on the map • Attempts remaining: {rem} of {max}',
  'daily.capital.locateMapAria': 'Clickable map to locate {capital}',
  'daily.capital.nameBadge': 'Name ({capital}): {result}',
  'daily.capital.locateBadge': 'Location: {result}',
  'daily.capital.hit': 'Correct',
  'daily.capital.miss': 'Missed',

  // Round 4 (Orientation)
  'daily.orientation.distanceLine': 'Approximate distance to {ref}:',
  'daily.orientation.silhouetteAria': 'Reference territory silhouette',
  'daily.orientation.startPoint': 'Start',
  'daily.orientation.startPointFull': 'Starting point',
  'daily.orientation.targetShort': 'Target',
  'daily.orientation.directionAria': 'Direction {label}',
  'daily.orientation.correctDirection': 'Correct direction:',

  // Visual Quiz (Flag / Landmark / Emblem)
  'daily.visual.optionAria': '{kind} option',
  'daily.visual.mysteryFlag': 'Mystery flag',
  'daily.visual.mysteryEmblem': 'Mystery emblem',

  // Trivia & Languages & Choice
  'daily.trivia.scoreLine': 'Correct:',
  'daily.trivia.minToWin': '(minimum 2 to win)',
  'daily.trivia.backToCurrent': 'Back to current question ({layer})',
  'daily.languages.tabPrimary': '1. Languages',
  'daily.languages.tabPhrase': '2. Phrase',
  'daily.languages.foundCount': 'Found: {found} / {total}',
  'daily.languages.mistakesCount': 'Mistakes: {mistakes} / {max}',
  'daily.languages.silhouetteAria': 'Territory silhouette',
  'daily.languages.translationPrefix': 'Translation: "{translation}"',
  'daily.languages.expectedAnswers': 'Expected answers:',
  'daily.choice.pickOne': 'Choose 1 correct option.',

  // Summary
  'daily.summary.territoryFallback': 'Daily territory',
  'daily.summary.archiveXpTag': 'Archive (50% XP)',
  'daily.summary.capitalLabel': 'Capital:',
  'daily.summary.primaryRound': 'Main Round',
  'daily.summary.bonusRounds': 'Bonus Rounds',
  'daily.summary.matchXp': 'Match XP',
  'daily.summary.streakLabel': 'Streak ({mode})',
  'daily.summary.modeShortModern': 'Modern',
  'daily.summary.modeShortHistorical': 'Historical',
  'daily.summary.levelLine': 'Level {level} — {title}',
  'daily.summary.totalXp': '{xp} total XP',
  'daily.summary.roundsBreakdown':
    'Performance by round (click to review or play pending)',
  'daily.summary.shareTitle': 'Share result',
  'daily.summary.copied': 'Result copied!',
  'daily.summary.copy': 'Copy result',
  'daily.summary.playOther': 'Play {mode}',
  'daily.summary.status.won': 'Won',
  'daily.summary.status.lost': 'Lost',
  'daily.summary.status.skipped': 'Skipped',
  'daily.summary.status.pending': 'Pending',

  // Practice Mode
  'practice.welcomeTitle': 'Welcome to Practice Mode!',
  'practice.welcomeDesc':
    'Match pairs across available topics or review with flashcards to strengthen your mastery and earn XP — without affecting your daily streak.',
  'practice.startPairs': 'Start practice',
  'practice.startFlashcards': 'Start flashcards',
  'practice.modeTabAria': 'Practice content mode',
  'practice.activityTabAria': 'Practice activity type',
  'practice.tabPairs': 'Match Pairs',
  'practice.tabFlashcards': 'Flashcards',
  'practice.regionLabel': 'Continent / Region',
  'practice.eraLabel': 'Historical Era',
  'practice.allRegions': 'All regions',
  'practice.allEras': 'All eras',
  'practice.difficultyLabel': 'Difficulty',
  'practice.allDifficulties': 'All difficulties',
  'practice.subject1Pairs': 'Subject 1 (Prompt)',
  'practice.subject1Cards': 'Card Front (Subject 1)',
  'practice.subject1Aria': 'Subject 1',
  'practice.subject2Pairs': 'Subject 2 (Answer)',
  'practice.subject2Cards': 'Card Back (Subject 2)',
  'practice.subject2Aria': 'Subject 2',
  'practice.alreadySelectedS1': ' (already selected in Subject 1)',
  'practice.alreadySelectedS2': ' (already selected in Subject 2)',
  'practice.personalizedTitle': 'Personalized practice',
  'practice.personalizedPrioritizes': 'Prioritizes',
  'practice.reviewItemSingular': 'item to review',
  'practice.reviewItemPlural': 'items to review',
  'practice.timerTitle': 'Timer',
  'practice.timerDesc': 'Track your session time',
  'practice.eligibleLabel': 'Eligible entities: ',
  'practice.countrySingular': 'country',
  'practice.countryPlural': 'countries',
  'practice.territorySingular': 'historical territory',
  'practice.territoryPlural': 'historical territories',
  'practice.noEligibleError':
    'No entity matches all current filters. Adjust the region, difficulty, or subjects.',

  // Pairs Practice View
  'practice.pairs.doneTitle': 'Pairs Session Completed!',
  'practice.pairs.doneDesc':
    'Your XP and mastery for the practiced entities have been updated.',
  'practice.pairs.xpEarned': 'XP Earned',
  'practice.pairs.accuracy': 'Accuracy',
  'practice.pairs.maxCombo': 'Max Combo',
  'practice.pairs.time': 'Time',
  'practice.pairs.pairsLabel': 'Pairs',
  'practice.pairs.markedForReview': 'Items marked for review',
  'practice.pairs.newSession': 'New session',
  'practice.pairs.reconfigureLong': 'Reconfigure practice',
  'practice.pairs.reconfigureShort': 'Reconfigure',
  'practice.pairs.pairsCount': '{correct}/{total} pairs',
  'practice.pairs.batchCount': 'Batch {current}/{total}',
  'practice.pairs.comboLabel': 'Combo {combo} ({mult}x)',
  'practice.pairs.accuracyPill': 'Accuracy {accuracy}%',
  'practice.pairs.instruction': 'Tap the matching pairs:',
  'practice.pairs.wrongFeedback': 'Incorrect match — combo reset',
  'practice.pairs.col1Aria': 'Subject 1 column',
  'practice.pairs.col2Aria': 'Subject 2 column',
  'practice.card.silhouetteAria': 'Silhouette to identify',

  // Flashcards View
  'practice.cards.doneTitle': 'Flashcards Queue Completed!',
  'practice.cards.doneDesc':
    'All flashcards in this session have been reviewed and saved to your mastery map.',
  'practice.cards.good': 'Good',
  'practice.cards.hard': 'Hard',
  'practice.cards.missed': 'Missed',
  'practice.cards.newQueue': 'New flashcard queue',
  'practice.cards.cardProgress': 'Card {current} of {total}',
  'practice.cards.toReview': 'Needs review',
  'practice.cards.masteryPill': 'Mastery {percent}%',
  'practice.cards.front': 'Front • {subject}',
  'practice.cards.flip': 'Flip card',
  'practice.cards.back': 'Back • {subject}',
  'practice.cards.currency': 'Currency: {currency}',
  'practice.cards.howWasRecall': 'How well did you recall it?',

  // Knowledge Map
  'map.title': 'Knowledge Map',
  'map.subtitle':
    'Track your mastery across 6 dimensions and review pending territories in Practice Mode',
  'map.modeTabsAria': 'Knowledge Map mode',
  'map.modernCount': 'Modern World (197)',
  'map.historicalCount': 'Historical Mode (100)',
  'map.eraLabel': 'Historical Era:',
  'map.eraSelectAria': 'Select Historical Era',
  'map.allErasCount': 'All Eras (100 territories)',
  'map.eraTip':
    'Tip: filter by era or use the list alongside to access overlapping historical territories.',
  'map.avgMastery': 'Average Mastery',
  'map.mastered': 'Mastered',
  'map.inProgress': 'In progress',
  'map.needsReview': 'Needs review',
  'map.reviewPendingBtn': 'Review pending',
  'map.trainAllBtn': 'Train all',
  'map.worldTitleHistorical': 'Interactive Map (Historical Territories)',
  'map.worldTitleModern': 'Interactive Map (World Countries)',
  'map.worldSubtitle':
    'Hover for details or click a territory to inspect its 6 dimensions',
  'map.colorModeAria': 'Map color mode',
  'map.colorByStatus': 'By status',
  'map.colorByScale': 'Scale %',
  'map.zoomInAria': 'Zoom in map',
  'map.zoomOutAria': 'Zoom out map',
  'map.zoomResetAria': 'Reset map zoom',
  'map.svgAria': 'Interactive world mastery map',
  'map.scaleAria': 'Knowledge scale from 0% to 100%',
  'map.listAria': 'Territory search and list',
  'map.exploreTitle': 'Explore Territories',
  'map.countTerritorySingular': 'territory',
  'map.countTerritoryPlural': 'territories',
  'map.countCountrySingular': 'country',
  'map.countCountryPlural': 'countries',
  'map.searchPlaceholderHistorical': 'Search historical territory...',
  'map.searchPlaceholderModern': 'Search country by name...',
  'map.searchInputAria': 'Search territory on map',
  'map.filterStatusAria': 'Filter by mastery status',
  'map.filterAllStatus': 'All statuses',
  'map.status.nao_explorado': 'Unexplored',
  'map.status.revisao_necessaria': 'Needs review',
  'map.status.em_progresso': 'In progress',
  'map.status.dominado': 'Mastered',
  'map.filterDimAria': 'Filter by dimension',
  'map.filterAllDims': 'All dimensions',
  'map.sortAria': 'Sort territories',
  'map.sort.name': 'Name (A–Z)',
  'map.sort.review_first': 'Review first',
  'map.sort.mastery_asc': 'Lowest mastery',
  'map.sort.mastery_desc': 'Highest mastery',
  'map.listEmpty': 'No territories found with the selected filters.',
  'map.inspect.emptyAria': 'Territory inspection panel',
  'map.inspect.emptyTitle': 'Select a territory',
  'map.inspect.emptyDesc':
    'Click any country or empire on the map or in the list to inspect its silhouette, flag, emblem, and mastery across 6 dimensions.',
  'map.inspect.detailsAria': 'Details for {name}',
  'map.inspect.closeAria': 'Close inspection panel',
  'map.inspect.overallMastery': 'Overall Mastery',
  'map.inspect.reviewPriority': 'Review priority',
  'map.inspect.silhouette': 'Silhouette',
  'map.inspect.flag': 'Flag',
  'map.inspect.emblem': 'Emblem',
  'map.inspect.sixDimensions': '6 Mastery Dimensions',
  'map.inspect.suggestedFocus': 'Suggested focus: {label}',
  'map.inspect.reviewPairs': 'Review {label} in Pairs',
  'map.inspect.flashcardsReview': 'Flashcards (Review)',
  'map.inspect.trainRegion': 'Train {region}',
  'map.groups.titleHistorical': 'Progress by Historical Era',
  'map.groups.titleModern': 'Progress by Continent',
  'map.groups.showAllEras': 'Show all eras',
  'map.groups.showAllContinents': 'Show all continents',
  'map.groups.masteredCount': '{mastered}/{total} mastered',
  'map.groups.exploredCount': '{count} explored',
  'map.groups.toReviewCount': '• {count} to review',
  'map.groups.trainRegion': 'Train region',
  'map.groups.review': 'Review',

  // Archive & Stats
  'archive.period.7d': '7 days',
  'archive.period.30d': '30 days',
  'archive.period.90d': '3 months',
  'archive.period.all': 'All time',
  'archive.levelAria': 'Player XP and level progress',
  'archive.levelBadge': 'Level {level}',
  'archive.levelSubtitle':
    'Consolidated progress across Modern World, Historical Mode, and Archive',
  'archive.nextLevelXp': '{current} / {next} XP to next level',
  'archive.currentLevelProgress': 'Current level progress',
  'archive.title': 'Archive & Stats',
  'archive.dayPlayedSingular': 'day played',
  'archive.dayPlayedPlural': 'days played',
  'archive.filterModeAria': 'Filter stats mode',
  'archive.filterPeriodAria': 'Filter stats period',
  'archive.gamesLabel': 'Matches ({wins} won)',
  'archive.winRateLabel': 'Win Rate',
  'archive.strikesLabel': '1st Try Strikes',
  'archive.avgGuessesLabel': 'Avg. Attempts',
  'archive.streakCurrentModern': 'Current Streak (Modern)',
  'archive.streakMaxModern': 'Best Streak (Modern)',
  'archive.streakCurrentHist': 'Current Streak (Historical)',
  'archive.streakMaxHist': 'Best Streak (Historical)',
  'archive.avgDistanceLabel': 'Avg. Distance',
  'archive.archiveGamesLabel': 'Archive Games',
  'archive.avgDistanceInline': 'Avg. distance:',
  'archive.archiveGamesInline': 'Archive games:',
  'archive.recentAria': 'Recent completed challenges',
  'archive.recentTitle': 'Recent Completed Challenges',
  'archive.showingOf': 'Showing {shown} of {total}',
  'archive.emptyTitle': 'No completed challenges in this filter yet',
  'archive.emptyDesc':
    'Complete today’s Daily Challenge or pick a past date in the calendar above to start your history.',
  'archive.playDailyBtn': 'Play Daily Challenge',
  'archive.bestDistanceLine': '{date} · Best distance: {dist} km',
  'archive.firstTry': '1st attempt',
  'archive.wonIn': 'Solved in {count}/6',
  'archive.lostLabel': 'Missed',
  'archive.openBtn': 'Open',

  // Archive Calendar
  'archive.cal.aria': 'Archive Calendar',
  'archive.cal.title': 'Monthly Archive',
  'archive.cal.subtitlePrefix':
    'Click any past or today date to play or review the challenge in',
  'archive.cal.modeAria': 'Calendar mode',
  'archive.cal.histShort': 'Historical',
  'archive.cal.prevMonthAria': 'Previous month',
  'archive.cal.nextMonthAria': 'Next month',
  'archive.cal.prev': 'Previous',
  'archive.cal.next': 'Next',
  'archive.cal.playedSingular': 'played',
  'archive.cal.playedPlural': 'played',
  'archive.cal.victorySingular': 'win',
  'archive.cal.victoryPlural': 'wins',
  'archive.cal.strikesOf1': '1st-try',
  'archive.cal.statusNotPlayed': 'Not played',
  'archive.cal.statusFuture': 'Future date locked',
  'archive.cal.statusFirstTry': '1st-try strike',
  'archive.cal.statusWon': 'Solved in {count} attempts',
  'archive.cal.statusLost': 'Missed Round 1',
  'archive.cal.dayAria': 'Challenge on {date}: {status}',
  'archive.cal.legendFirstTry': '1st try',
  'archive.cal.legendCompleted': 'Completed',
  'archive.cal.legendLost': 'Lost',
  'archive.cal.legendNotPlayed': 'Not played',
  'archive.cal.legendFuture': 'Future date locked',

  // Stats Breakdown
  'archive.stats.guessDistAria': 'Round 1 guess distribution',
  'archive.stats.guessDistTitle': 'Guess Distribution (Round 1)',
  'archive.stats.matchSingular': 'match',
  'archive.stats.matchPlural': 'matches',
  'archive.stats.attemptNth': '{n} try',
  'archive.stats.losses': 'Losses',
  'archive.stats.perfAria': 'Performance by continent and historical era',
  'archive.stats.byContinent': 'Performance by Continent',
  'archive.stats.byEra': 'Performance by Historical Era',
  'archive.stats.noMatches': 'No matches',
};

export const UI_MESSAGES = {
  'pt-BR': PT_BR_MESSAGES,
  en: EN_MESSAGES,
} as const;

export function t(
  locale: Locale,
  key: I18nMessageKey,
  params?: Record<string, string | number>
): string {
  const dict = UI_MESSAGES[locale] ?? UI_MESSAGES['pt-BR'];
  let template: string = dict[key] ?? UI_MESSAGES['pt-BR'][key] ?? key;
  if (params) {
    for (const [paramKey, paramValue] of Object.entries(params)) {
      template = template.replace(
        new RegExp(`\\{${paramKey}\\}`, 'g'),
        String(paramValue)
      );
    }
  }
  return template;
}

export function formatNumber(
  value: number,
  locale: Locale = 'pt-BR',
  options?: Intl.NumberFormatOptions
): string {
  return value.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', options);
}

export function formatDateLabel(
  dateKey: string,
  locale: Locale = 'pt-BR'
): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString(locale === 'en' ? 'en-US' : 'pt-BR', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatHistoricalYear(
  year: number,
  locale: Locale = 'pt-BR'
): string {
  if (year < 0) {
    return locale === 'en'
      ? `${Math.abs(year)} BC`
      : `${Math.abs(year)} a.C.`;
  }
  if (year < 1000) {
    return locale === 'en' ? `${year} AD` : `${year} d.C.`;
  }
  return String(year);
}

export function formatHistoricalPeriod(
  startYear: number,
  endYear: number,
  locale: Locale = 'pt-BR'
): string {
  return `${formatHistoricalYear(startYear, locale)} – ${formatHistoricalYear(endYear, locale)}`;
}

const CONTINENT_LABELS: Record<Continent, Record<Locale, string>> = {
  'América do Norte': { 'pt-BR': 'América do Norte', en: 'North America' },
  'América do Sul': { 'pt-BR': 'América do Sul', en: 'South America' },
  Europa: { 'pt-BR': 'Europa', en: 'Europe' },
  África: { 'pt-BR': 'África', en: 'Africa' },
  Ásia: { 'pt-BR': 'Ásia', en: 'Asia' },
  Oceania: { 'pt-BR': 'Oceania', en: 'Oceania' },
};

export function getContinentLabel(
  continent: Continent,
  locale: Locale = 'pt-BR'
): string {
  return CONTINENT_LABELS[continent]?.[locale] ?? continent;
}

const HISTORICAL_ERA_LABELS: Record<HistoricalEra, Record<Locale, string>> = {
  Antiguidade: { 'pt-BR': 'Antiguidade', en: 'Antiquity' },
  'Idade Média': { 'pt-BR': 'Idade Média', en: 'Middle Ages' },
  'Era Moderna': { 'pt-BR': 'Era Moderna', en: 'Early Modern Era' },
  'Século XIX': { 'pt-BR': 'Século XIX', en: '19th Century' },
  'Século XX': { 'pt-BR': 'Século XX', en: '20th Century' },
};

export function getHistoricalEraLabel(
  era: HistoricalEra,
  locale: Locale = 'pt-BR'
): string {
  return HISTORICAL_ERA_LABELS[era]?.[locale] ?? era;
}

export function getRegionOrEraLabel(
  regionOrEra: string,
  mode: GameMode,
  locale: Locale = 'pt-BR'
): string {
  if (regionOrEra === 'all') {
    return locale === 'en' ? 'All' : 'Todos';
  }
  if (mode === 'historical') {
    return getHistoricalEraLabel(regionOrEra as HistoricalEra, locale);
  }
  return getContinentLabel(regionOrEra as Continent, locale);
}

const CARDINAL_LABELS: Record<CardinalDirection, Record<Locale, string>> = {
  N: { 'pt-BR': 'Norte', en: 'North' },
  NE: { 'pt-BR': 'Nordeste', en: 'Northeast' },
  E: { 'pt-BR': 'Leste', en: 'East' },
  SE: { 'pt-BR': 'Sudeste', en: 'Southeast' },
  S: { 'pt-BR': 'Sul', en: 'South' },
  SW: { 'pt-BR': 'Sudoeste', en: 'Southwest' },
  W: { 'pt-BR': 'Oeste', en: 'West' },
  NW: { 'pt-BR': 'Noroeste', en: 'Northwest' },
};

export function getCardinalLabel(
  direction: CardinalDirection,
  locale: Locale = 'pt-BR'
): string {
  return CARDINAL_LABELS[direction]?.[locale] ?? direction;
}

export function getKnowledgeDimensionLabel(
  dimension: KnowledgeDimension,
  mode: GameMode = 'modern',
  locale: Locale = 'pt-BR'
): string {
  if (locale === 'en') {
    switch (dimension) {
      case 'silhouette':
        return 'Silhouette';
      case 'flag':
        return 'Flag';
      case 'emblem':
        return 'Coat of Arms / Emblem';
      case 'capital':
        return 'Capital';
      case 'neighborsOrSuccessors':
        return mode === 'historical' ? 'Successor Countries' : 'Neighbors';
      case 'facts':
        return 'Facts & Data';
    }
  }
  switch (dimension) {
    case 'silhouette':
      return 'Silhueta';
    case 'flag':
      return 'Bandeira';
    case 'emblem':
      return 'Brasão / Emblema';
    case 'capital':
      return 'Capital';
    case 'neighborsOrSuccessors':
      return mode === 'historical' ? 'Países sucessores' : 'Vizinhos';
    case 'facts':
      return 'Fatos e Dados';
  }
}
