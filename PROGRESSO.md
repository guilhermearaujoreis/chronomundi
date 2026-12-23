# Progresso de Desenvolvimento — ChronoWorldle

Registro oficial de arquitetura, entregas, auditoria de dados, cobertura de testes e roteiro entre fases, em conformidade com o [`GEMINI.md`](./GEMINI.md).

---

## Status das Fases

| Fase | Escopo Principal | Status |
| :--- | :--- | :--- |
| **Fase 1** | Fundação de Dados (197 países + 50 entidades históricas), Geometria `d3-geo`, Ativos SVG/GeoJSON, Store/`localStorage`/Backup, Shell de Rotas, `/diagnostico` e Suíte Vitest | **Concluída (100%)** |
| **Fase 2** | Motor Completo do Desafio Diário (Modos Mundo Atual & Histórico, Semente Diária Determinística e Fluxo das 14 Rodadas Bônus) | Pronta para iniciar |
| **Fase 3** | Arquivo Interativo (Calendário + Replay), Estatísticas Completas (Gráficos/Heatmap) e Modo Treino Jogável (Pares entre 11 Assuntos & Fichas) | Planejada |
| **Fase 4** | Mapa de Conhecimento Interativo com Leaflet, Filtros por Dimensão/Era, Polimento Final de Acessibilidade e Performance | Planejada |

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
  - Store reativo via `useSyncExternalStore` sincronizado na chave `chronoworldle:store:v1` (com listener `storage` entre abas e fallback seguro para estado inicial em caso de JSON corrompido).
  - Sequências (`streak.modern` e `streak.historical`) independentes, cálculo de virada de calendário, proteção para replays do Arquivo (`isArchiveReplay`), XP acumulado e matriz de domínio em 6 dimensões (`silhouette`, `flag`, `emblem`, `capital`, `neighborsOrSuccessors`, `facts`).
  - Exportação e importação de backup `.json` (`app: "ChronoWorldle"`, `schemaVersion: 1`) via download/upload de arquivo ou colagem manual de JSON, rejeitando payloads inválidos sem sobrescrever o progresso atual.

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

## Gancho e Instruções para a Fase 2 — Motor do Desafio Diário (14 Rodadas)

Na **Fase 2**, toda a fundação de dados, projeções e persistência já está pronta e testada. **Não reescreva os datasets nem quebre os contratos existentes** (`GameStoreState`, `ChronoWorldleBackup`, rotas ou componentes visuais).

### O que implementar na Fase 2:

1. **Seleção Diária Determinística (`src/utils/dailySeed.ts`):**
   - Gerar o alvo diário determinístico a partir de uma chave de data `YYYY-MM-DD` (fuso local do jogador, preparado também para receber uma data arbitrária do Arquivo na Fase 3) tanto para `mode: 'modern'` (entre os 197 países de `COUNTRIES`) quanto para `mode: 'historical'` (entre as 50 entidades de `HISTORICAL_TERRITORIES`), evitando repetições em janelas consecutivas.

2. **Estado de Sessão Diária em Andamento:**
   - Persistir o progresso parcial da partida do dia em `localStorage` (ex.: `chronoworldle:daily-session:v1`, separado de `chronoworldle:store:v1` para não quebrar o schema v1 de backup!) permitindo recarregar a página no meio das 14 rodadas sem perder os palpites já feitos.
   - Ao concluir ou desistir da Rodada 1 e avançar pelas rodadas bônus, registrar/atualizar o resultado consolidado via `recordDailyGame` e atualizar as 6 dimensões correspondentes de `knowledgeById` via `updateEntityKnowledge`.

3. **Fluxo Completo das 14 Rodadas em `DailyChallengePage.tsx` (e subcomponentes em `src/components/game/`):**
   - Seguir fielmente o layout em `Refs/` (`refs02-rodadas.png`, `refs03-silhueta.png`, `refs05-vizinhos.png`, `refs06-emblema.png`, `refs07-linguas.png`, `refs14-trivia.png`, `refs15-marco.png`, `refs16-capital-nome.png`, `refs17-capital-localizar.png`, `refs18-bandeira.png`) e 100% em PT-BR:
     1. **País / Território Principal:** até 6 tentativas via `AutocompleteInput` sobre `SilhouetteSVG`, exibindo distância (`km` com `tabular-nums`), seta direcional (`getCardinalArrow`) e `%` de proximidade (`calculateProximityPercent`), além de opção de dica/desistência.
     2. **Vizinhos (Moderno) / Países Sucessores Atuais (Histórico):** identificação dos vizinhos (`country.neighbors`, com tratamento gracioso/rodada adaptada para países insulares sem vizinhos) ou países atuais sucessores (`territory.successorCountryIds`).
     3. **Capital (Duas Sub-etapas — `1. NOME` e `2. LOCALIZAR`):** escolha/digitação do nome da capital seguida pelo clique sobre um dos 4 pontos em `SilhouetteSVG` gerados por `getCapitalClickablePoints(mode, entityId)` (embaralhados de forma determinística).
     4. **Orientação / Direção Cardeal (ou Rivais Históricos):** localizar direção/alvo relativo conforme modo.
     5. **Bandeira:** quiz visual com `FlagImage` entre 4 opções plausíveis do mesmo continente/era.
     6. **Trivia em 3 Camadas (`Fatos`, `Geral`, `História`):** usando `entity.trivia.facts`, `entity.trivia.general` e `entity.trivia.history`.
     7. **Marco Histórico / Natural:** exibição resiliente com `LandmarkImage` + pergunta contextual.
     8. **Emblema / Brasão:** identificação visual com `EmblemImage` e `emblemDescription`.
     9. **Línguas & Frase de Exemplo (Moderno) / Rivais & Contexto Cultural (Histórico):** `topLanguages` + `samplePhrase` / `historicalRivals`.
     10. **PIB per Capita (Moderno) / Forma de Governo (Histórico):** faixas comparativas ou múltipla escolha (`gdpPerCapita` vs. `governmentAndCurrency.governmentPt`).
     11. **População & Moeda (Moderno) / Período Histórico & Moeda (Histórico):** `population` + `currency` vs. `startYear`/`endYear` (`a.C.`/`d.C.`) + `governmentAndCurrency.currencyPt`.
     12. **Cidade Mais Populosa / Principais Cidades:** validar `topCities[0]` / capitais e centros históricos.
     13. **Tamanho Territorial / Extensão:** comparação de `areaKm2` (ou extensão em países sucessores no modo histórico).
     14. **Resumo Final da Partida:** placar visual das rodadas, XP ganho, sequência atualizada, botão **Compartilhar Resultado** (texto em PT-BR com emojis para a área de transferência) e atalhos para alternar entre **Mundo Atual** e **Modo Histórico**.

4. **Qualidade e Não-Regressão na Fase 2:**
   - Adicionar testes Vitest dedicados para a semente diária determinística e para a máquina de estados das 14 rodadas.
   - Garantir `npm run test` e `npm run build` 100% verdes e atualizar este `PROGRESSO.md` ao encerrar a Fase 2.
