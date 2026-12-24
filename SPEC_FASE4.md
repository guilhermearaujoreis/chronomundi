# SPEC_FASE4 — Mapa de Conhecimento (`/mapa`)

Especificação enxuta e contrato do motor puro do **Mapa de Conhecimento** (`src/utils/knowledgeMapEngine.ts`), preservando 100% de compatibilidade com `schemaVersion: 1` (`chronoworldle:store:v1`) e com os parâmetros de URL de `PracticePage.tsx`.

---

## 1. Modos e Escopo de Dados
- **Mundo Atual (`modern`):** **197 países** agrupados em **6 continentes** (`América do Norte`, `América do Sul`, `Europa`, `África`, `Ásia`, `Oceania`).
- **Modo Histórico (`historical`):** **50 territórios/impérios** agrupados em **5 eras históricas** (`Antiguidade`, `Idade Média`, `Era Moderna`, `Século XIX`, `Século XX`), com filtro por era específica ou **Todas as Eras (`all`)**.

---

## 2. Classificação de Domínio por Entidade
A partir de `knowledgeById[entityId]` (`EntityKnowledge` da `useGameStore`):
- **Percentual agregado (`0–100%`):** média arredondada das 6 dimensões (`silhouette`, `flag`, `emblem`, `capital`, `neighborsOrSuccessors`, `facts`) via `calculateEntityMasteryPercent`. Entidades sem registro retornam `0%`.
- **Nível visual (`KnowledgeMasteryLevel`):**
  1. `nao_explorado`: sem registro em `knowledgeById` ou (`masteryPercent === 0` e `!needsReview`).
  2. `revisao_necessaria`: `needsReview === true` (prioritário sobre o percentual).
  3. `dominado`: `!needsReview` e `masteryPercent >= 75`.
  4. `em_progresso`: `!needsReview` e `1 <= masteryPercent < 75`.
- **Paleta Dark Mode Acessível:**
  - `nao_explorado`: `#1e293b` (borda `#334155`, texto `text-slate-300`) — *"Não explorado"*
  - `em_progresso`: `#2563eb` (borda `#60a5fa`, texto `text-blue-200`) — *"Em progresso"*
  - `revisao_necessaria`: `#f59e0b` (borda `#fbbf24`, texto `text-amber-200`) — *"Revisão necessária"*
  - `dominado`: `#22c55e` (borda `#84cc16`, texto `text-emerald-200`) — *"Dominado"*
- **Escala Contínua de Heatmap (`0%–100%`):** 8 degraus de `#1e293b` (0%) até `#84cc16` (100%).

---

## 3. Agregações por Continente e por Era Histórica
Para cada continente (6) e para cada era histórica (5), bem como para o resumo global do modo:
- `totalCount`: total de entidades do grupo (soma = `197` no Moderno, `50` no Histórico).
- `exploredCount`: entidades com nível diferente de `nao_explorado`.
- `masteredCount`: entidades em `dominado`.
- `inProgressCount`: entidades em `em_progresso`.
- `needsReviewCount`: entidades em `revisao_necessaria` (`needsReview === true`).
- `unexploredCount`: entidades em `nao_explorado`.
- `avgMasteryPercent`: média arredondada (`0–100%`) de `masteryPercent` no grupo.
- `practiceUrl` e `reviewPracticeUrl`: deep-links prontos para `/treino`.

---

## 4. Deep-Links para `/treino`
Função pura `buildPracticeDeepLink(options)` gerando URLs compatíveis com `parseInitialStateFromParams` em `src/pages/PracticePage.tsx`:
- Query params suportados: `mode` (`modern` | `historical`), `region` (continente válido no Moderno ou era válida no Histórico; omitido quando `all`), `personalized` (`1` quando ativo), `tab` (`pairs` | `flashcards`), `subject1` e `subject2` (validados por `isSubjectSupportedInMode` e sempre distintos).
- Suporte a `focusDimension` (`KnowledgeDimension`), mapeando automaticamente para o par de assuntos correspondente quando `subject1`/`subject2` não forem informados.

---

## 5. Painel de Inspeção da Entidade Selecionada
Função pura `buildEntityInspectionData(entityId, mode, knowledgeById)` retornando dados prontos para o drawer/card lateral:
- Identificação (`id`, `namePt`, `subtitlePt` com continente/capital ou era/período histórico, `centroid`).
- Status geral (`masteryPercent`, `level`, `levelMeta`, `needsReview`, `updatedAt`).
- Detalhamento das **6 dimensões** (`silhouette`, `flag`, `emblem`, `capital`, `neighborsOrSuccessors`, `facts`) com rótulo em PT-BR, nota `0–100` e nível individual.
- `weakestDimension` (dimensão mais fraca para sugestão de revisão) e `strongestDimension`.
- Links diretos: `practiceRegionUrl` (treinar região/era) e `practiceWeakestUrl` (treino personalizado focado na dimensão mais fraca).
