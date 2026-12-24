# Progresso de Desenvolvimento — ChronoMundi

Registro oficial de arquitetura, entregas, auditoria de dados, cobertura de testes e roteiro entre fases, em conformidade com o [`GEMINI.md`](./GEMINI.md).

---

## Status das Fases

| Fase | Escopo Principal | Status |
| :--- | :--- | :--- |
| **Fase 1** | Fundação de Dados (197 países + 50 entidades históricas), Geometria `d3-geo`, Ativos SVG/GeoJSON, Store/`localStorage`/Backup, Shell de Rotas, `/diagnostico` e Suíte Vitest | **Concluída (100%)** |
| **Fase 2** | Motor Completo do Desafio Diário (2A: Semente Diária & Engine das 14 Rodadas; 2B: UI Completa do Desafio Diário em `/`; 2C: Arquivo & Estatísticas em `/arquivo`) | **Concluída (100%)** |
| **Fase 3** | Modo Treino Jogável em `/treino` (3A: Motor de Pares, Fichas & Priorização `needsReview`; 3B: UI Completa de Configurador, Pares, Fichas & URL Params) | **Concluída (100%)** |
| **Fase 4** | Mapa de Conhecimento Interativo em `/mapa` (4A: Motor de Classificação, Agregações & Deep-Links; 4B: Mapa SVG Choropleth `d3-geo`, Busca/Filtros, Inspeção das 6 Dimensões & Cards de Progresso) | **Concluída (100%)** |
| **Polimento Técnico** | Code Splitting (`React.lazy` + `manualChunks`), `ErrorBoundary`, Higiene HTML/Acessibilidade/Mobile 360px+ | **Concluída (100%)** |
| **Fase 5** | Modo Bilíngue `pt-BR` ↔ `en` (5A: Store, `src/i18n/`, `entities-en.json` para 247 entidades e engines; 5B: Seletor `PT \| EN` no cabeçalho, tradução integral das páginas/modais e testes de UI) | **Concluída (100%)** |

---

## Fase 1 — Fundação de Dados, Geometria Cartográfica e Persistência (Concluída)

### 1. Arquitetura Implementada

- **Roteamento Principal (`React Router v7`):**
  - `/` (`DailyChallengePage`): Casca do Desafio Diário com alternador **Mundo Atual** / **Modo Histórico**, prévia interativa de silhueta + autocomplete + cálculo geodésico (distância em `km`, seta cardeal e `%` de proximidade) e visão das 14 rodadas preparadas para a Fase 2.
  - `/arquivo` (`ArchiveStatsPage`): Painel de estatísticas sincronizado ao store com filtros 100% PT-BR (`7 dias`, `30 dias`, `3 meses`, `Todo o período`) e números tabulares (`tabular-nums`).
  - `/treino` (`PracticePage`): Estrutura do Modo Treino conectada à fila `needsReview` do store e aos 11 assuntos combináveis suportados pela base.
  - `/mapa` (`KnowledgeMapPage`): Anéis SVG roxos (`#7c3aed`) de domínio por continente (6 continentes), escala `0%–100%` e cartões por era histórica (5 eras).
  - `/diagnostico` (`DiagnosticsPage`): Painel técnico completo com contadores auditados, galeria de 15 casos difíceis de antimeridiano e territórios ultramarinos com os 4 pontos da capital, inspetor interativo de qualquer uma das 247 entidades, auditoria geométrica em tempo real dos 988 pontos clicáveis, verificação de carregamento das 50 bandeiras + 50 emblemas + 50 GeoJSONs locais e bateria não destrutiva de testes de `localStorage` e backup `.json`.
  - `*` (`NotFoundPage` em `App.tsx`): Página 404 integralmente em PT-BR.

- **Geometria Cartográfica e Antimeridiano (`src/utils/atlas.ts` + `SilhouetteSVG.tsx`):**
  - Projeção `geoMercator` rotacionando sempre o meridiano central (`projection.rotate([-centerLng, 0])`) antes de `fitExtent`, impedindo rasgos ou achatamentos próximos a `±180°` (Rússia, EUA, Fiji, Kiribati, Tuvalu, Império Mongol, URSS, Império Russo).
  - Deduplicação por maior área esférica (`geoArea`) para IDs numéricos repetidos no `world-atlas` (ex.: `"036"` Austrália vs. Ilhas Ashmore e Cartier) e suporte nativo a Kosovo (`"983"`) e Tuvalu (`"798"`, extraído de `10m`).
  - Silhuetas metropolitanas/arquipélago principal em `supplemental-countries.json` para França (`250-silhouette`), Países Baixos (`528-silhouette`), Nova Zelândia (`554-silhouette`), Palau (`585-silhouette`), Tonga (`776-silhouette`) e Maldivas (`462-silhouette`), evitando que ilhas remotas encolham o território principal ou que a simplificação `1:50m` provoque sobreposição dos círculos clicáveis.
  - Os 4 pontos clicáveis da sub-etapa **2. LOCALIZAR** da Capital (`getCapitalClickablePoints`) utilizam **a mesma instância de projeção** da silhueta renderizada, aplicando ajuste radial (`snapCoordsInsideFeature`) quando capitais costeiras/insulares caem a poucos quilômetros fora da linha costeira simplificada `1:50m`.

- **Geodésia, Busca Normalizada e Acessibilidade (`src/utils/geo.ts` + `AutocompleteInput.tsx`):**
  - `normalizeSearchText` remove acentos, cedilha, til, hifens, apóstrofos e pontuação; `filterEntitiesBySearch` pontua correspondências em `namePt` e `aliases`.
  - `AutocompleteInput` com `role="combobox"`, `aria-activedescendant`, scroll automático do item focado e suporte completo a teclado (`↑`, `↓`, `Enter`, `Esc`).
  - Distância esférica por Haversine (`haversineDistanceKm`), azimute inicial e 8 direções cardeais em PT-BR (`getCardinalArrow`), proximidade Worldle (`calculateProximityPercent`) e formatação histórica (`a.C.` / `d.C.`).

- **Resiliência Visual e Identidade Dark Mode (`src/components/visuals/`):**
  - Paleta oficial aplicada em Tailwind e CSS (`#0b1120`, `#0f172a`, `#162032`, `#1e293b`, `#2a3852`, `#2563eb`, `#1e3a8a`, `#84cc16`, `#22c55e`, `#7c3aed`, `#f59e0b`, `#ea580c`, `#ef4444`).
  - Zero `<img>` crua: `FlagImage`, `EmblemImage` e `LandmarkImage` gerenciam estado de carregamento, cache instantâneo e fallback vetorial SVG customizado com as cores e iniciais da entidade.

- **Persistência Local e Backup Versionado (`src/store/useGameStore.ts` + `BackupModal.tsx`):**
  - Store reativo via `useSyncExternalStore` sincronizado na chave `chronomundi:store:v1` (com listener `storage` entre abas e fallback seguro para estado inicial em caso de JSON corrompido).
  - Sequências (`streak.modern` e `streak.historical`) independentes, cálculo de virada de calendário, proteção para replays do Arquivo (`isArchiveReplay`), XP acumulado e matriz de domínio em 6 dimensões (`silhouette`, `flag`, `emblem`, `capital`, `neighborsOrSuccessors`, `facts`).
  - Exportação e importação de backup `.json` (`app: "ChronoMundi"`, `schemaVersion: 1`) via download/upload de arquivo ou colagem manual de JSON, rejeitando payloads inválidos sem sobrescrever o progresso atual.

---

### 2. Contagens Auditadas da Base de Dados

- **197 Países Soberanos (`src/data/countries.json`):**
  - África: **54** | Ásia: **48** | Europa: **46** | América do Norte: **23** | Oceania: **14** | América do Sul: **12**
  - Todos com ISO-3, ISO-2, `numericId`, `namePt`, `aliases`, `centroid`, `neighbors` válidos e recíprocos, `capital`, `capitalCoords`, 3 `distractorPoints` internos, `areaKm2`, `population`, `gdpPerCapita`, `topCities` (`topCities[0]` = cidade mais populosa), `currency`, `topLanguages`, `samplePhrase`, `landmark`, `emblemDescription`, `fallbackColors` e `trivia` em 3 camadas (`facts`, `general`, `history`) com 4 alternativas únicas em PT-BR.
- **50 Entidades Históricas (`src/data/historical.json`):**
  - Antiguidade: **10** | Idade Média: **10** | Era Moderna: **10** | Século XIX: **11** | Século XX: **9**
  - Todas com período histórico (`startYear < endYear`), `capital`, `capitalCoords`, 3 `distractorPoints` internos, `successorCountryIds` mapeados para IDs ISO-3 reais, `historicalRivals`, `governmentAndCurrency`, `landmark`, `trivia` em 3 camadas e ativos locais dedicados.
- **Ativos Locais Verificados:**
  - `public/flags/historical/*.svg`: **50** bandeiras vetoriais locais (XML SVG estrito validado).
  - `public/emblems/historical/*.svg`: **50** brasões/emblemas heráldicos locais (XML SVG estrito validado).
  - `public/geo/historical/*.geo.json`: **50** arquivos GeoJSON públicos + índice pré-compilado em `src/data/geo/historical-polygons.json`.
  - `src/data/geo/supplemental-countries.json`: **8** feições suplementares/overrides (`798` Tuvalu, `983` Kosovo, `250-silhouette` França Metropolitana, `528-silhouette` Países Baixos Europeus, `554-silhouette` Nova Zelândia Principal, `585-silhouette` Arquipélago Principal de Palau, `776-silhouette` Arquipélago Principal de Tonga e `462-silhouette` Atóis Principais das Maldivas).
  - Auditoria geométrica total: **247/247** polígonos resolvidos e **988/988** pontos clicáveis estritamente contidos no polígono com separação visual mínima `≥ 19 px` (`20,3 px` real) em `300×300` (zero sobreposição de círculos).

---

### 3. Arquivos Criados e Mantidos na Fase 1

- **Entrada, Rotas e Estilos:**
  - `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/vite-env.d.ts`, `index.html`, `tailwind.config.js`
- **Tipagens, Dados e Utilitários Cartográficos:**
  - `src/types/game.ts`
  - `src/data/index.ts`, `src/data/countries.json`, `src/data/historical.json`
  - `src/data/geo/supplemental-countries.json`, `src/data/geo/historical-polygons.json`
  - `src/utils/geo.ts`, `src/utils/atlas.ts`
- **Store e Componentes Base:**
  - `src/store/useGameStore.ts`
  - `src/components/layout/AppShell.tsx`, `src/components/layout/BackupModal.tsx`
  - `src/components/ui/AutocompleteInput.tsx`
  - `src/components/visuals/SilhouetteSVG.tsx`, `src/components/visuals/FlagImage.tsx`, `src/components/visuals/EmblemImage.tsx`, `src/components/visuals/LandmarkImage.tsx`
- **Páginas:**
  - `src/pages/DailyChallengePage.tsx`
  - `src/pages/ArchiveStatsPage.tsx`
  - `src/pages/PracticePage.tsx`
  - `src/pages/KnowledgeMapPage.tsx`
  - `src/pages/DiagnosticsPage.tsx`
- **Scripts de Compilação de Dados e Ativos:**
  - `scripts/build-datasets.mjs`, `scripts/build-geo-polygons.mjs`, `scripts/generate-historical-svgs.mjs`, `scripts/lib/polygon-points.mjs`, `scripts/data-sources/*.mjs`
- **Testes Automatizados (Vitest + Testing Library):**
  - `src/test/setup.ts`
  - `src/__tests__/data-integrity.test.ts` (16 testes)
  - `src/__tests__/geo.test.ts` (37 testes)
  - `src/__tests__/store-backup.test.ts` (35 testes)

---

### 4. Cobertura de Testes e Validação

- `npm run test`: **3 suítes aprovadas, 88/88 testes passando** (`data-integrity.test.ts`, `geo.test.ts`, `store-backup.test.ts`).
- `npm run build`: **`tsc -b && vite build` concluído sem erros** de tipagem ou empacotamento.
- **Validação em Navegador Real (`/`, `/arquivo`, `/treino`, `/mapa`, `/diagnostico`):**
  - `0` erros de console e `0` exceções de página.
  - `50/50` bandeiras locais, `50/50` emblemas locais (`naturalWidth > 0`) e `50/50` GeoJSONs carregados via HTTP.
  - `15/15` cartões da galeria de casos difíceis com `4/4 pontos dentro`.
  - Auditoria completa executada na UI: `247/247` polígonos resolvidos e `0 de 988` pontos fora do polígono.
  - Testes de persistência executados na UI: `6/6` verificações aprovadas.

---

## Fase 2 — Motor do Desafio Diário, 14 Rodadas e Arquivo & Estatísticas (Concluída)

A **Fase 2** foi concluída integralmente em três fatias (**2A + 2B + 2C**), mantendo 100% de compatibilidade com os contratos de `schemaVersion: 1` (`chronomundi:store:v1`) e com a base de 247 entidades (197 países + 50 territórios históricos).

### 1. Fatia 2A — Semente Determinística e Motor das 14 Rodadas
- **`src/utils/dailySeed.ts`:** Semente diária determinística baseada em chave UTC `YYYY-MM-DD`, hash FNV-1a 32-bit, PRNG Mulberry32 e particionamento em 4 blocos disjuntos (cobertura de 100% do pool por ciclo e distância mínima estrita entre repetições: `≥ 148 dias` no Moderno e `≥ 38 dias` no Histórico).
- **`src/utils/dailyRoundsEngine.ts`:** Máquina de estados completa das 14 rodadas (`pais`, `vizinhos`, `capital`, `orientacao`, `bandeira`, `trivia`, `marco`, `emblema`, `linguas`, `economia`, `populacao`, `cidades`, `tamanho`, `resumo`) para os modos **Mundo Atual** e **Modo Histórico**, com persistência de sessão parcial em `chronomundi:daily-session:v1`, cálculo de XP com multiplicador de dificuldade e regra de 50% no replay de Arquivo, atualização idempotente em `recordDailyGame` e atualização progressiva das 6 dimensões de `knowledgeById`.
- **Testes:** `src/__tests__/daily-seed.test.ts` (9 testes) e `src/__tests__/daily-rounds-engine.test.ts` (10 testes, incluindo auditoria de todas as 247 entidades).

### 2. Fatia 2B — Interface Completa do Desafio Diário (`/`)
- **`src/pages/DailyChallengePage.tsx` e `src/components/daily/`:**
  - `RoundNavigator.tsx`, `RoundPrimaryView.tsx`, `RoundNeighborsView.tsx`, `RoundCapitalView.tsx`, `RoundOrientationView.tsx`, `RoundVisualQuizView.tsx`, `RoundTriviaAndChoiceViews.tsx`, `RoundFooterActions.tsx` e `RoundSummaryView.tsx`.
  - Alternância fluida entre **Mundo Atual** e **Modo Histórico**, suporte a parâmetros de replay `/?date=YYYY-MM-DD&mode=modern|historical`, bloqueio das rodadas `2..13` até conclusão da Rodada 1, compartilhamento em PT-BR e 100% de conformidade visual Dark Mode.
- **Testes:** `src/__tests__/daily-challenge-ui.test.tsx` (3 testes).

### 3. Fatia 2C — Arquivo & Estatísticas (`/arquivo`)
- **`src/pages/ArchiveStatsPage.tsx` e `src/components/archive/`:**
  - **Visão Consolidada de XP & Nível:** Card superior conectado a `calculatePlayerLevel(xp)` com nível, título em PT-BR, XP total e barra de progresso para o próximo nível.
  - **Alternância de Modo e Período:** Filtros de modo (`Todos os modos`, `Mundo Atual`, `Modo Histórico`) e período (`7 dias`, `30 dias`, `3 meses`, `Todo o período`) com métricas em `tabular-nums` (partidas/vitórias, taxa de acerto, acertos de 1ª, média de tentativas, sequências atuais/recordes, média de distância e jogos de arquivo).
  - **`StatsBreakdown.tsx`:** Gráfico horizontal de distribuição de palpites da Rodada 1 (`1ª` a `6ª tentativa` + `Derrotas`) e resumo de desempenho por **Continente** (6 continentes no Moderno) e por **Era Histórica** (5 eras no Histórico).
  - **`ArchiveCalendar.tsx`:** Calendário/Heatmap mensal com navegação entre meses, indicadores visuais de status (Acerto de 1ª, Concluído, Derrota, Não jogado, Data futura bloqueada) e clique em qualquer data passada/hoje abrindo `/?date=YYYY-MM-DD&mode=modern|historical`.
  - **Últimos Desafios Concluídos:** Lista ordenada por data decrescente com atalho de abertura para replay e estado vazio amigável em PT-BR quando não há partidas.
- **Testes:** `src/__tests__/archive-stats-ui.test.tsx` (3 testes).

### 4. Validação Final da Fase 2
- `npm run test`: **7 suítes aprovadas, 113/113 testes passando**.
- `npm run build`: **`tsc -b && vite build` concluído sem erros**.

---

## Fase 3 — Modo Treino em `/treino` (Concluída)

A **Fase 3** foi concluída integralmente em duas fatias (**3A + 3B**), mantendo 100% de compatibilidade com `schemaVersion: 1` (`chronomundi:store:v1`) e sem alterar o motor ou sequências do Desafio Diário (`dailySeed.ts`, `dailyRoundsEngine.ts`).

### 1. Fatia 3A — Motor de Treino (`src/utils/practiceEngine.ts`)
- **Configuração e Validação:** `validatePracticeSubjectPair`, `getAvailableSubjectsForMode` (11 assuntos no Mundo Atual; 7 assuntos comuns no Modo Histórico), `filterBasePracticeEntities` (continente/era e dificuldade) e `sortEntitiesForPersonalizedPractice` (priorização por `needsReview` e menor domínio nas dimensões).
- **Prática por Pares:** `createPairsSession` (lotes determinísticos sem duplicatas ou chaves ambíguas), `submitPairSelection` (combo, multiplicador até `2.5x`, precisão e avanço de lote) e `buildPairsKnowledgeUpdates`.
- **Fichas (Flashcards):** `createFlashcardSession` e `rateFlashcard` (`errei` `+2 XP`, `dificil` `+8 XP`, `bom` `+15 XP`), integrados a `recordPracticeOutcome` em `src/store/useGameStore.ts`.
- **Testes:** `src/__tests__/practice-engine.test.ts` (7 testes).

### 2. Fatia 3B — Interface Completa do Modo Treino (`/treino`)
- **`src/pages/PracticePage.tsx` e `src/components/practice/`:**
  - `PracticeConfigPanel.tsx`: Alternância **Mundo Atual** / **Modo Histórico**, filtros por Continente/Era e Dificuldade, seletores de **Assunto 1 ↔ Assunto 2** com bloqueio de pares inválidos/redundantes, toggle **Prática Personalizada** (com contador `needsReview`), toggle **Cronômetro**, seleção entre **Prática por Pares** e **Fichas (Flashcards)** e exibição prévia da contagem de entidades elegíveis.
  - **Parâmetros de URL:** Suporte a `/treino?mode=modern|historical&region=...&difficulty=...&personalized=1&tab=pairs|flashcards&subject1=...&subject2=...` para integração direta com o Mapa de Conhecimento na Fase 4.
  - `PairsPracticeView.tsx` & `PracticeSubjectCard.tsx`: Duas colunas interativas renderizando `SilhouetteSVG`, `FlagImage`, `EmblemImage` e textos com `tabular-nums`, destaque visual para seleção, acerto e erro temporário, placar em tempo real (combo, multiplicador, precisão, XP), avanço entre lotes e resumo final persistido via `recordPracticeOutcome`.
  - `FlashcardsPracticeView.tsx`: Cartão interativo frente (Assunto 1) e verso revelável (Assunto 2 + contexto completo com bandeira, emblema, marco e moeda), progresso da fila, botões `Errei`, `Difícil`, `Bom` persistindo XP e domínio na store e resumo final.
- **Testes:** `src/__tests__/practice-ui.test.tsx` (4 testes).

---

## Fase 4 — Mapa de Conhecimento Interativo em `/mapa` (Concluída)

A **Fase 4** foi concluída integralmente em duas fatias (**4A + 4B**), encerrando as 4 fases centrais do **ChronoMundi** com 100% de compatibilidade com `schemaVersion: 1` (`chronomundi:store:v1`) e integração direta com `/treino`.

### 1. Fatia 4A — Motor do Mapa de Conhecimento (`src/utils/knowledgeMapEngine.ts`)
- **Classificação & Escala:** `classifyEntityMastery`, `classifyScoreLevel`, `getKnowledgeScaleColor` (8 degraus de `0%` a `100%`) e `MASTERY_LEVEL_META` (`nao_explorado`, `em_progresso`, `revisao_necessaria` prioritário quando `needsReview === true`, `dominado`).
- **Agregações & Filtros:** `computeContinentSummaries` (6 continentes = 197 países), `computeHistoricalEraSummaries` (5 eras = 50 territórios), `computeModeOverallSummary`, `getFilteredKnowledgeEntities` (busca normalizada, filtro por região/era, nível, dimensão e ordenação) e `buildEntityInspectionData` (detalhamento das 6 dimensões + dimensão mais fraca/mais forte).
- **Deep-Links para `/treino`:** `buildPracticeDeepLink` gerando URLs compatíveis com `PracticePage.tsx` (`mode`, `region`, `personalized`, `tab`, `subject1`, `subject2`, `focusDimension`).
- **Testes:** `src/__tests__/knowledge-map-engine.test.ts` (13 testes).

### 2. Fatia 4B — Interface Completa e Interativa (`/mapa`)
- **`src/pages/KnowledgeMapPage.tsx` e `src/components/knowledge-map/`:**
  - **Cabeçalho e Resumo Global:** Alternância **Mundo Atual (197)** / **Modo Histórico (50)** com seletor de Era Histórica (`Todas as Eras` ou era específica), métricas globais em `tabular-nums` (`Domínio Médio`, `Dominados`, `Em progresso`, `Para revisar`) e botão de ação rápida para `/treino`.
  - **`KnowledgeWorldMap.tsx`:** Mapa Choropleth SVG interativo via `d3-geo` (`geoNaturalEarth1`) usando os polígonos locais de `atlas.ts`, zoom (`+`, `-`, reset), alternância de coloração (`Por status` / `Escala %`), legenda acessível em PT-BR, tooltip ao passar o mouse, pontos clicáveis para microestados e seleção direta de territórios.
  - **`KnowledgeEntityList.tsx`:** Busca normalizada, filtros por status, dimensão e ordenação sincronizados em tempo real com o mapa (essencial para microestados, territórios históricos sobrepostos e mobile).
  - **`EntityInspectionPanel.tsx`:** Painel lateral exibindo `SilhouetteSVG`, `FlagImage`, `EmblemImage`, domínio geral, barras individuais das **6 dimensões** (`Silhueta`, `Bandeira`, `Brasão / Emblema`, `Capital`, `Vizinhos` / `Países sucessores`, `Fatos e Dados`) e atalhos diretos para `/treino` (Pares e Fichas).
  - **`KnowledgeGroupCards.tsx`:** Cards de progresso com anéis roxos/âmbar por Continente (6) e Era Histórica (5), barras de progresso, contagem de dominados/pendentes e links diretos para treinar ou revisar a região/era.
- **Testes:** `src/__tests__/knowledge-map-ui.test.tsx` (3 testes de integração).

### 3. Validação Final das 4 Fases Centrais
- `npm run test`: **11 suítes aprovadas, 141/141 testes passando**.
- `npm run build`: **`tsc -b && vite build` concluído sem erros**.

---

## Polimento Técnico e Otimização (Pré-Bilíngue — Concluída)

Passada de otimização e resiliência concluída antes do início do suporte bilíngue (PT-BR / EN), preservando 100% das regras de jogo, sementes diárias (`dailySeed.ts`), motores (`dailyRoundsEngine.ts`, `practiceEngine.ts`, `knowledgeMapEngine.ts`), ativos em `public/` e o contrato `schemaVersion: 1` da store.

### 1. Code Splitting e Otimização de Bundle
- **`src/App.tsx`:** Rotas principais (`/`, `/arquivo`, `/treino`, `/mapa`, `/diagnostico`) convertidas para carregamento sob demanda via `React.lazy` + `Suspense` com fallback escuro discreto em PT-BR (`PageLoader`), evitando flash branco.
- **`vite.config.ts`:** Configuração de `build.rollupOptions.output.manualChunks` separando `vendor-react`, `vendor-geo` (`d3-geo`, `topojson-client`, `world-atlas`), `vendor-leaflet`, `vendor-icons` (`lucide-react`), `data-entities` (`countries.json`, `historical.json`, `supplemental-countries.json`) e `data-historical-geo` (`historical-polygons.json`).
- **Comparação do tamanho do bundle (antes vs. depois):**
  - **Antes:** chunk único `index-*.js` de **5.752,16 kB** (`gzip: 1.946,82 kB`).
  - **Depois:** chunk de entrada `index-*.js` reduzido para **29,18 kB** (`gzip: 9,42 kB`), com páginas sob demanda (`19,64 kB` a `82,04 kB`) e chunks dedicados para bibliotecas e dados (`vendor-react` `263,36 kB`, `data-entities` `694,34 kB`, `vendor-geo` `787,59 kB`, `data-historical-geo` `3.745,09 kB`).

### 2. Resiliência, HTML, Acessibilidade e Mobile (360px+)
- **`src/components/common/ErrorBoundary.tsx`:** Limite de erro global envolvendo a árvore principal em `src/App.tsx`, exibindo tela amigável em PT-BR no tema escuro com botões de recarregar/voltar ao início e garantia explícita de que o progresso salvo no navegador permanece protegido.
- **`index.html` e `src/index.css`:** Adicionado `<meta name="theme-color" content="#0b1120" />` e estilos globais de `focus-visible` para navegação por teclado.
- **`src/components/layout/AppShell.tsx`:** Ajustes pontuais para telas de 360px+ (`overflow-x-clip`, `min-w-0` na marca, espaçamento compacto no cabeçalho e alvos de toque `min-h-[44px]` na barra móvel). Zero `console.log` residuais em `src/`.

### 3. Testes e Próxima Etapa
- **`src/__tests__/error-boundary.test.tsx`:** 3 novos testes cobrindo `ErrorBoundary` e carregamento lazy em `App` com `Suspense`.
- `npm run test`: **12 suítes aprovadas, 144/144 testes passando**.
- `npm run build`: **`tsc -b && vite build` concluído sem erros**.
- **Próximo passo:** Implementação do suporte bilíngue (**PT-BR / EN**), partindo desta base modularizada e otimizada.

---

## Fase 5 — ChronoMundi Bilíngue (`pt-BR` ↔ `en`) (Concluída)

A **Fase 5** foi concluída integralmente em duas fatias (**5A + 5B**), adicionando suporte completo a **Inglês (`en`)** ao lado do padrão **Português do Brasil (`pt-BR`)**, mantendo `dailySeed.ts`, assets em `public/`, polígonos GeoJSON e retrocompatibilidade de `schemaVersion: 1` (`chronomundi:store:v1`) 100% preservados.

### 1. Fatia 5A — Infraestrutura i18n, Dataset EN e Motores
- **`src/store/useGameStore.ts` e `src/types/game.ts`:** Campo opcional `locale?: Locale` (`'pt-BR' | 'en'`), fallback padrão `'pt-BR'`, ação `setLocale` e validação retrocompatível de backups `schemaVersion: 1`.
- **`src/i18n/` (`types.ts`, `messages.ts`, `localizeEntity.ts`, `useLocale.ts`):** Dicionário tipado `pt-BR` e `en`, formatação numérica/histórica (`a.C.`/`d.C.` ↔ `BC`/`AD`), rótulos de continentes, eras e dimensões, localização de entidades e termos de busca bilíngues (`getEntitySearchTerms`).
- **`src/data/i18n/entities-en.json`:** Dataset dedicado (em chunk separado `data-entities-en` no `vite.config.ts`) cobrindo **197 países** e **50 territórios históricos** sem resíduos em português.
- **Motores (`dailyRoundsEngine.ts`, `practiceEngine.ts`, `knowledgeMapEngine.ts`):** Suporte ao parâmetro `locale` preservando determinismo idêntico de alvos, gabaritos e ordem das alternativas entre `pt-BR` e `en`, além de `localizeDailySession` para troca de idioma em tempo real sem perder a sessão.
- **Testes:** `src/__tests__/i18n-engine.test.ts` (9 testes).

### 2. Fatia 5B — Seletor de Idioma e Interface Completa
- **`src/components/layout/AppShell.tsx`:** Toggle compacto e acessível `PT | EN` no cabeçalho (protegido para layout mobile 360px+ sem truncar `CHRONOMUNDI` e sem overflow horizontal) com sincronização automática de `document.documentElement.lang` e `document.title`.
- **Páginas e Componentes Conectados ao `useLocale()`:**
  - Layout e comuns: `AppShell.tsx`, `BackupModal.tsx`, `ErrorBoundary.tsx`, `App.tsx`, `AutocompleteInput.tsx`.
  - Desafio Diário (`/`): `DailyChallengePage.tsx` e `src/components/daily/*`.
  - Modo Treino (`/treino`): `PracticePage.tsx` e `src/components/practice/*`.
  - Mapa de Conhecimento (`/mapa`): `KnowledgeMapPage.tsx` e `src/components/knowledge-map/*`.
  - Arquivo & Estatísticas (`/arquivo`): `ArchiveStatsPage.tsx` e `src/components/archive/*`.
- **Testes:** `src/__tests__/i18n-ui.test.tsx` (5 testes de integração cobrindo alternância `PT ↔ EN`, preservação da sessão diária, busca em inglês e renderização das rotas principais).

---

## Expansão Histórica — Lote 2 (`75 → 100` Entidades / `297` Totais)

- **25 novas entidades históricas (5 por era):**
  - **Antiguidade:** Dinastia Qin, Reino de Cuxe, Império Selêucida, Reino da Armênia (Artáxida), Atenas Clássica (Liga de Delos)
  - **Idade Média:** Califado Fatímida, Império Chola, Império Majapahit, Sultanato de Délhi, Grão-Ducado da Lituânia
  - **Era Moderna:** Império Marata, República de Gênova, Reino de Ayutthaya, Império Ashanti, Estados Papais
  - **Século XIX:** Reino da Baviera, República Federal da América Central, Califado de Sokoto, Reino do Havaí, República do Transvaal
  - **Século XX:** Reino de Sikkim, Estado Imperial do Irã (Pahlavi), Domínio de Terra Nova, Federação das Índias Ocidentais, República de Biafra (1967–1970)
- **Ativos Oficiais Wikimedia Commons (`scripts/fetch-official-assets.mjs`):** 50 novos SVGs reais baixados, validados (XML estrito, unicidade, zero `<text>`/`<tspan>` spoiler) e ajuste de contraste escuro em `EmblemImage.tsx` (`dinastia-qin`, `imperio-chola`, `imperio-ashanti`) e `FlagImage.tsx` (`imperio-chola`).
- **Polígonos GeoJSON (`scripts/build-geo-polygons.mjs`):** 100 polígonos simplificados via Ramer-Douglas-Peucker, com 4 pontos clicáveis por entidade estritamente internos e sem sobreposição (`>= 19 px` em `300×300`).
- **Retrocompatibilidade em 3 faixas (`src/utils/dailySeed.ts`):** `< 2026-12-25` (50 originais), `2026-12-25` a `2026-12-26` (75 do Lote 1) e `>= 2026-12-27` (100 completas).
- **Paridade Bilíngue (`src/data/historical.json` + `src/data/i18n/entities-en.json` + `src/i18n/messages.ts`):** 100% traduzido e atualizado para `100` / `297`.

