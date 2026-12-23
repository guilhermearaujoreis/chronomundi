# Especificação Técnica — Fase 2 (`SPEC_FASE2.md`)

Contrato enxuto do motor determinístico do Desafio Diário do **ChronoWorldle** (Modos **Mundo Atual** e **Histórico**), 100% compatível com os contratos da Fase 1 (`schemaVersion: 1`).

---

## 1. Semente Diária Determinística (`src/utils/dailySeed.ts`)

- **Chave canônica:** string `YYYY-MM-DD` validada no calendário gregoriano UTC (`isValidDateKey`).
- **Independência de fuso e recarregamento:**
  - Todo cálculo parte exclusivamente dos inteiros `(ano, mês, dia)` da string `YYYY-MM-DD` via `epochDay = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)`.
  - A mesma data `YYYY-MM-DD` gera **exatamente o mesmo alvo, distratores e ordem de pontos/alternativas** em qualquer fuso horário (`UTC-12` a `UTC+14`) ou recarregamento.
  - `getLocalDateKey(now?)` é usada apenas para descobrir a data civil local quando nenhuma chave `YYYY-MM-DD` explícita é fornecida.
- **PRNG e Embaralhamento:**
  - Hash `FNV-1a 32-bit` → gerador `Mulberry32` (`createSeededRng`) → Fisher-Yates puro (`deterministicShuffle`).
- **Seleção sem repetição em janelas consecutivas (Particionamento em 4 Blocos Disjuntos):**
  - O pool ordenado por `id` (`197` países em `modern`, `50` territórios em `historical`) sofre uma permutação-mestra fixa e é dividido em **4 blocos disjuntos** `B0..B3`.
  - Para `cycleIndex = Math.floor(epochDay / N)` e `offset = ((epochDay % N) + N) % N`, cada bloco `Bq` é embaralhado independentemente com a semente `chronoworldle:daily:v1:${mode}:cycle:${cycleIndex}:bucket:${q}` e concatenado `[B0', B1', B2', B3']`.
  - **Garantias matemáticas (`O(N)` sem recursão):**
    - Cobertura de **100%** das entidades a cada ciclo (`197` dias no Moderno; `50` dias no Histórico).
    - Distância mínima estrita entre duas aparições da mesma entidade (inclusive na virada entre ciclos): **≥ 148 dias** no Modo Moderno e **≥ 38 dias** no Modo Histórico.

---

## 2. Ordem e Regras das 14 Rodadas (`src/utils/dailyRoundsEngine.ts`)

As rodadas `2..14` ficam bloqueadas enquanto a Rodada `1` (`pais`) estiver `'pending'` e são liberadas assim que a Rodada `1` termina (`'won'` ou `'lost'`). Palpites inválidos ou duplicados são rejeitados sem consumir tentativa.

| # | ID (`DailyRoundId`) | Modo Moderno (`modern`) | Modo Histórico (`historical`) | Tentativas / Vitória |
| :- | :--- | :--- | :--- | :--- |
| **1** | `pais` | Silhueta do país (`COUNTRIES`) | Silhueta do território (`HISTORICAL_TERRITORIES`) | Até **6** tentativas; vitória ao acertar `targetId` (`firstTryStrike` se `1ª`) |
| **2** | `vizinhos` | Até **6** vizinhos (`neighbors`); se insular sem vizinhos (`0`), sub-modo `island-nearest` (país mais próximo por Haversine entre 4 opções) | Até **6** países atuais sucessores (`successorCountryIds`) | `alvos + 3` tentativas (`2` no sub-modo insular) |
| **3** | `capital` | `1. NOME` (capital normalizada) → `2. LOCALIZAR` (4 pontos de `getCapitalClickablePoints` embaralhados) | Idem (`territory.capital` + 4 pontos na silhueta histórica) | `3` em `NOME` + `2` em `LOCALIZAR`; `won` ao acertar ambas |
| **4** | `orientacao` | Direção cardeal (`8` setores) do alvo até um país de referência (`≥ 300 km`) | Direção cardeal (`8` setores) do alvo até outro território histórico | Até **2** tentativas |
| **5** | `bandeira` | Quiz visual entre **4** bandeiras do mesmo continente | Quiz visual entre **4** bandeiras da mesma era | Até **2** tentativas |
| **6** | `trivia` | 3 camadas sequenciais: `Fatos`, `Geral`, `História` (4 opções cada) | Idem (`territory.trivia.facts/general/history`) | **1** por camada; `won` com **≥ 2/3** acertos |
| **7** | `marco` | Identificar o marco do país entre **4** marcos do continente | Identificar o marco histórico entre **4** marcos da era | Até **2** tentativas |
| **8** | `emblema` | Identificar o brasão/emblema entre **4** opções do continente | Identificar o emblema histórico entre **4** opções da era | Até **2** tentativas |
| **9** | `linguas` | `1. IDIOMAS` (`topLanguages[0..1]` entre 6 opções, máx. 2 erros) → `2. FRASE` (idioma de `samplePhrase` entre 4 opções, 1 tentativa) | Identificar até **2** `historicalRivals` reais entre **6** opções (máx. 2 erros) | `won` ao concluir sub-etapa(s) sem estourar limite |
| **10** | `economia` | Faixa/valor de `gdpPerCapita` entre **4** opções espaçadas | `governmentAndCurrency.governmentPt` entre **4** opções | **1** tentativa |
| **11** | `populacao` | `1. POPULAÇÃO` (4 opções espaçadas) → `2. MOEDA` (`currency`, 4 opções) | `1. PERÍODO` (`startYear–endYear` em `a.C./d.C.`, 4 opções) → `2. MOEDA` (`currencyPt`, 4 opções) | **1** por sub-etapa; `won` ao acertar ambas |
| **12** | `cidades` | Identificar `topCities[0]` (cidade mais populosa) entre **4** cidades | Identificar grande cidade atual situada em país sucessor entre **4** opções (3 não sucessores) | **1** tentativa |
| **13** | `tamanho` | Identificar `areaKm2` entre **4** áreas com razão mínima `≥ 1,8×` | Identificar extensão combinada dos países sucessores mapeados (`km²`) entre **4** opções espaçadas `≥ 1,8×` | **1** tentativa |
| **14** | `resumo` | Placar consolidado, XP, nível, sequência e texto PT-BR de compartilhamento | Idem para o Modo Histórico | Etapa de encerramento |

---

## 3. Distância, Direção e Proximidade (Rodada 1 e Orientação)

- **Distância:** `haversineDistanceKm(guessed.centroid, target.centroid)` em `km` inteiros (`0 km` quando `guessed.id === target.id`).
- **Direção:** `getCardinalArrow(from, to)` em 8 setores de `45°` (`N`, `NE`, `E`, `SE`, `S`, `SW`, `W`, `NW`) com seta e rótulo em PT-BR.
- **Proximidade:** `100%` apenas quando `guessed.id === target.id`; para palpites incorretos com centroides muito próximos (`distKm === 0` por arredondamento), limita-se a `99%` para jamais indicar acerto falso; nos demais casos, `calculateProximityPercent(distanceKm)` sobre `20.000 km`.

---

## 4. XP, Nível, Sequência e Domínio na Store (`src/store/useGameStore.ts`)

- **XP da Sessão (`calculateDailySessionXp`):**
  - Rodada 1 (`pais`): `1ª = 120 XP` (inclui bônus *Strike*), `2ª = 90`, `3ª = 75`, `4ª = 60`, `5ª = 45`, `6ª = 30`, `fail = 0`.
  - Rodadas bônus (`2..13`): `25 XP` por rodada vencida (`trivia`: `10 XP` por camada acertada, até `30 XP`); rodadas de 2 sub-etapas (`capital`, `linguas` moderno, `populacao`) concedem `12 XP` de crédito parcial se apenas 1 sub-etapa for vencida.
  - Multiplicador de dificuldade do alvo: `facil = 1,0×`, `medio = 1,1×`, `dificil = 1,2×`.
  - Replay de Arquivo (`isArchiveReplay = true`): `50%` do XP calculado (`Math.round`), sem alterar `streak`.
  - **Delta de XP Idempotente em `recordDailyGame`:** atualizar o `DailyRecord` do mesmo `(date, mode)` após jogar rodadas bônus soma apenas `Math.max(0, novoXp - xpAnteriorRegistrado)`, impedindo inflação/duplicação de XP.
- **Nível Derivado (`calculatePlayerLevel(xp)`):**
  - Calculado puramente a partir de `store.xp` (sem alterar `schemaVersion: 1`). Nível `1` em `0 XP`; custo do nível `L → L+1` igual a `200 + (L - 1) * 100 XP`, retornando título 100% PT-BR e progresso percentual.
- **Sequência (`streak.modern` / `streak.historical`):**
  - Independente por modo; incrementa `+1` apenas quando `lastWinDate` é o dia civil anterior em UTC; reinicia em `1` após lacuna de dias; zera `current` em derrota (`won = false`); ignora replays (`isArchiveReplay = true`) e regravações da mesma data.
- **Domínio em 6 Dimensões (`EntityKnowledge`):**
  - `silhouette` (`pais` + bônus `orientacao`/`tamanho`), `flag` (`bandeira`), `emblem` (`emblema`), `capital` (`capital`), `neighborsOrSuccessors` (`vizinhos`), `facts` (média das rodadas factuais jogadas: `trivia`, `marco`, `linguas`, `economia`, `populacao`, `cidades`).
  - Dimensões não jogadas preservam a nota anterior; dimensões jogadas aplicam nota direta se o histórico era `0` ou média ponderada `Math.round(prev * 0.35 + atual * 0.65)`.
  - `needsReview`: `true` se perdeu a Rodada 1 ou média da sessão `< 50`; `false` ao vencer a Rodada 1 com média da sessão `≥ 60`.
- **Persistência de Sessão em Andamento:**
  - Salva em `chronoworldle:daily-session:v1` (separada de `chronoworldle:store:v1` para manter intacto o contrato de backup v1), retendo as sessões recentes por chave `${date}:${mode}`.

---

## 5. Casos de Borda Tratados

1. **Datas inválidas** (`2026-02-30`, formato fora de `YYYY-MM-DD`) lançam erro explícito em PT-BR.
2. **Anos bissextos e viradas de mês/ano** (`2024-02-29`, `2026-12-31 → 2027-01-01`) operam em UTC puro sem desvio de horário de verão.
3. **Países insulares com `0` vizinhos** ativam automaticamente o sub-modo `island-nearest` na Rodada 2.
4. **Países com `< 4` cidades em `topCities` ou `1` único idioma em `topLanguages`** completam distratores deterministicamente a partir do mesmo continente/pool global sem colisões normalizadas.
5. **Opções numéricas (`gdpPerCapita`, `population`, `areaKm2`)** garantem espaçamento mínimo para nunca gerar alternativas ambíguas ou duplicadas.
6. **JSON corrompido em `chronoworldle:daily-session:v1`** é descartado com fallback seguro sem afetar `chronoworldle:store:v1`.
