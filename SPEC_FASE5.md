# Especificação — Fase 5: Modo Bilíngue (`pt-BR` ↔ `en`)

## 1. Escopo e Princípios
- **Idiomas suportados:** `Locale = 'pt-BR' | 'en'`.
- **Padrão universal:** `'pt-BR'` é o valor padrão em toda a store, helpers de i18n e motores (`dailyRoundsEngine`, `practiceEngine`, `knowledgeMapEngine`).
- **Divisão em fatias:**
  - **Fatia 5A:** Especificação, contrato de `locale` na `useGameStore`, infraestrutura `src/i18n/`, dataset completo `src/data/i18n/entities-en.json` (197 países + 50 territórios históricos), suporte opcional `locale` nos motores e testes unitários.
  - **Fatia 5B:** Tradução integral da interface React das páginas, componentes e seletor de idioma no cabeçalho.

## 2. Persistência na `useGameStore` (`schemaVersion: 1`)
- `GameStoreState` ganha o campo opcional `locale?: Locale`.
- Ações expostas pela store:
  - `locale: Locale` (resolvido com fallback `'pt-BR'` quando ausente).
  - `setLocale(locale: Locale): void` (valida `'pt-BR' | 'en'`, persiste em `chronomundi:store:v1` e notifica assinantes).
- **Retrocompatibilidade:** `validateGameStoreState` e `importBackupJson` aceitam payloads `schemaVersion: 1` sem o campo `locale` (assumindo `'pt-BR'`) e rejeitam valores inválidos caso `locale` esteja presente com tipo/valor desconhecido.

## 3. Estrutura de `src/i18n/`
- `src/i18n/types.ts`: tipos `Locale`, `I18nMessageKey`, `ModernEntityEnTranslation`, `HistoricalEntityEnTranslation` e `EntitiesEnDataset`.
- `src/i18n/messages.ts`: dicionário tipado `pt-BR` e `en` para rótulos estruturais de UI, níveis de jogador, direções cardeais, continentes, eras históricas e dimensões de conhecimento, além dos helpers:
  - `t(locale, key, params?)`
  - `formatNumber(value, locale, options?)`
  - `formatDateLabel(dateKey, locale)`
  - `formatHistoricalYear(year, locale)` / `formatHistoricalPeriod(startYear, endYear, locale)`
  - `getContinentLabel(continent, locale)` / `getHistoricalEraLabel(era, locale)`
- `src/i18n/localizeEntity.ts`:
  - `getLocalizedCountry(country, locale)` e `getLocalizedHistoricalTerritory(territory, locale)` (retornam cópia com campos textuais localizados mantendo IDs, coordenadas, `correctIndex` e ativos intactos).
  - `getLocalizedEntity(entity, mode, locale)`
  - `getEntitySearchTerms(entity, locale)` (retorna `name` + `aliases` no idioma ativo e também aliases bilíngues quando útil para busca tolerante).
- `src/i18n/useLocale.ts`: hook React conectado à `useGameStore` (`locale`, `setLocale`, `t`).

## 4. Dataset de Tradução das 247 Entidades (`src/data/i18n/entities-en.json`)
Separado em chunk dedicado (`data-entities-en` no `vite.config.ts`) para não inflar o carregamento inicial em `pt-BR`:
- **197 Países (`modern[id]`):** `name`, `aliases`, `capital`, `topCities`, `currencyName`, `topLanguages`, `samplePhrase` (`translation`, `language`), `emblemDescription`, `landmark` (`name`, `description`), `trivia` (`facts`, `general`, `history` com `question` e 4 `options`).
- **50 Territórios Históricos (`historical[id]`):** `name`, `aliases`, `capital`, `emblemDescription`, `historicalRivals`, `governmentAndCurrency` (`government`, `currency`), `landmark` (`name`, `description`), `trivia` (`facts`, `general`, `history` com `question` e 4 `options`).

## 5. Regra de Determinismo entre Idiomas
- `src/utils/dailySeed.ts` **permanece inalterado**.
- Para uma mesma data (`YYYY-MM-DD`) e modo (`modern` | `historical`):
  - A entidade-alvo sorteada (`targetId`), o gabarito (`correctEntityId`, `targetCountryIds`, `correctIndex` da trivia, `expectedDirection`) e a ordem determinística das alternativas permanecem **idênticos** em `'pt-BR'` e `'en'`.
  - O parâmetro `locale: Locale = 'pt-BR'` em `dailyRoundsEngine.ts`, `practiceEngine.ts` e `knowledgeMapEngine.ts` altera apenas os textos exibidos, formatação numérica/histórica, rótulos de rodadas/assuntos/dimensões e texto de compartilhamento.
