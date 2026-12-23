# Especificação Técnica — Fase 3: Modo Treino (`/treino`)

Contrato funcional e arquitetural do **Modo Treino** do ChronoWorldle, garantindo 100% de compatibilidade com `schemaVersion: 1` (`chronoworldle:store:v1`), sem alterar `dailySeed.ts`, `dailyRoundsEngine.ts` nem as sequências (`streak`) do Desafio Diário.

---

## 1. Filtros e Configuração (`PracticeConfig`)

- **Conteúdo (`mode`):** `'modern' | 'historical'`
  - `'modern'`: utiliza os 197 países de `COUNTRIES`.
  - `'historical'`: utiliza os 50 territórios de `HISTORICAL_TERRITORIES`.
- **Região / Era (`regionOrEra`):** `'all' | Continent | HistoricalEra`
  - No modo `'modern'`, aceita `'all'` ou um dos 6 continentes.
  - No modo `'historical'`, aceita `'all'` ou uma das 5 eras históricas.
- **Dificuldade (`difficulty`):** `'all' | 'facil' | 'medio' | 'dificil'`
  - Aceita `'media'` como alias normalizado para `'medio'`.
- **Combinação de Assuntos (`subject1` ↔ `subject2`):**
  - Assuntos suportados:
    - Comuns (`modern` e `historical`): `name` (Nome do País/Entidade), `silhouette` (Silhueta/Mapa), `capital` (Capital), `flag` (Bandeira), `emblem` (Brasão/Emblema), `currency` (Moeda), `neighborsOrSuccessors` (Vizinhos/Sucessores).
    - Exclusivos de `modern`: `language` (Língua mais falada), `population` (População), `topCity` (Cidade mais populosa), `area` (Área territorial).
  - **Regras de Validação (`validatePracticeSubjectPair`):**
    1. `subject1 !== subject2` (proibido par redundante).
    2. Ambos os assuntos devem ser compatíveis com o `mode` selecionado.
    3. Entidades sem dado válido para `subject1` ou `subject2` são filtradas do pool elegível.
- **Prática Personalizada (`personalized: boolean`):**
  - Quando ativa, ordena e prioriza entidades do pool elegível com:
    1. `needsReview === true` em `knowledgeById`;
    2. Menor pontuação média nas dimensões de conhecimento associadas a `subject1` e `subject2` (ou menor domínio geral quando em modo Fichas).

---

## 2. Modo Prática por Pares (`pairs`)

- **Geração de Lotes (`createPairsSession`):**
  - Constrói uma sessão determinística (com `seed` opcional) dividida em lotes de até `batchSize` pares (padrão `4` pares por lote, até `targetPairs` pares totais, padrão `20`).
  - **Sem duplicatas ou ambiguidades:** dentro de um mesmo lote, nenhuma entidade se repete e os valores normalizados de `subject1` e de `subject2` são estritamente únicos (impedindo, por exemplo, dois países com a mesma moeda ou mesma língua principal no mesmo lote).
  - As colunas `leftItems` e `rightItems` do lote são embaralhadas de forma independente e determinística.
- **Validação de Par (`submitPairSelection`):**
  - **Acerto (`left.entityId === right.entityId`):**
    - Marca o par como resolvido;
    - Incrementa `combo` e atualiza `maxCombo`;
    - Calcula multiplicador: `min(2.5, 1 + floor(combo / 3) * 0.25)` (ex.: combo 1–2 = `1.0x`, combo 3–5 = `1.25x`, combo 6–8 = `1.5x`, etc.);
    - Soma `xpDelta = round(BASE_PAIR_XP * multiplier)` (`BASE_PAIR_XP = 10`);
    - Avança automaticamente para o próximo lote quando todos os pares do lote atual forem resolvidos.
  - **Erro (`left.entityId !== right.entityId`):**
    - Zera `combo` (`0`);
    - Incrementa `wrongCount` e registra o erro na entidade para atualização de conhecimento.
- **Precisão (`accuracyPercent`):**
  - `0` se `totalAttempts === 0`; caso contrário `round((correctCount / totalAttempts) * 100)`.

---

## 3. Modo Fichas / Flashcards (`flashcards`)

- **Fila de Revisão (`createFlashcardSession`):**
  - Ordena o pool filtrado priorizando itens com `needsReview: true`, seguidos pelos de menor domínio geral (`calculateEntityMasteryPercent`), com desempate determinístico por `seed`.
- **Avaliação (`rateFlashcard`):**
  - `'errei'`: reduz domínio das dimensões principais (`-15`, piso `0`), marca `needsReview = true`, concede `+2 XP`.
  - `'dificil'`: ganho moderado (`+10`, mínimo `35`, teto `100`), mantém `needsReview = true` se a média das dimensões permanecer `< 60`, concede `+8 XP`.
  - `'bom'`: ganho sólido (`+25`, mínimo `65`, teto `100`), limpa `needsReview = false` se a média atingir `>= 60`, concede `+15 XP`.

---

## 4. Integração com `useGameStore`

- O Modo Treino atualiza apenas `xp` e `knowledgeById` via `recordPracticeOutcome` (em `useGameStore.ts`).
- **Nunca** altera `streak`, `dailyRecords` ou `chronoworldle:daily-session:v1`.
