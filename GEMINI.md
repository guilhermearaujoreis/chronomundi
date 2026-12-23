# Diretrizes Permanentes do Projeto — ChronoWorldle

Este documento estabelece as regras obrigatórias e inegociáveis que devem ser seguidas em **todas as sessões e fases de desenvolvimento** do **ChronoWorldle** (Fases 1 a 4 e manutenções futuras).

---

## 1. Idioma 100% Português do Brasil (PT-BR)
- **Toda a interface do usuário** deve estar integralmente em **Português do Brasil (PT-BR)**.
- Isso inclui títulos, subtítulos, botões, placeholders, dicas, perguntas de trivia, alternativas, nomes de países/impérios, capitais, moedas, marcos históricos, mensagens de erro, tooltips, rótulos de gráficos, filtros de período (`7 dias`, `30 dias`, `3 meses`, `Todo o período`), dias da semana e datas formatadas (`pt-BR`).
- **Proibido texto residual em inglês** na UI (ex.: nunca usar `GUESS 1/3`, `Show all`, `NEIGHBOUR 1`, `All Time`, `AVG GUESSES`, `Facts/General/History`).

## 2. Identidade Visual e Dark Mode (Fiel a `Refs/`)
- **Paleta de Cores Oficial:**
  - Fundo principal (azul-marinho profundo): `#0b1120` e `#0f172a`
  - Superfícies e cards: `#162032` (hover/variações sutis: `#1e293b`)
  - Bordas sutis e divisores: `#2a3852`
  - Sucesso, acertos e barras de progresso (verde-limão / esmeralda): `#84cc16` e `#22c55e`
  - Opções de quiz, botões primários e ações principais (azul royal): `#1e3a8a` e `#2563eb`
  - Anéis de domínio e destaques do Mapa de Conhecimento (roxo): `#7c3aed`
  - Avisos, strikes, sequências (streaks), XP e modo/destaques históricos (âmbar / laranja): `#f59e0b` e `#ea580c`
  - Erros e desistências: `#ef4444`
- **Resiliência Visual (Zero Imagens Quebradas):**
  - Nunca renderizar `<img>` crua para bandeiras, brasões/emblemas ou marcos sem fallback elegante em SVG (`FlagImage`, `EmblemImage`, `LandmarkImage`).

## 3. Tipografia e Números Tabulares
- Utilizar fonte sem serifa nítida (`Plus Jakarta Sans` / `Inter`, com fallback `system-ui, sans-serif`).
- Aplicar obrigatoriamente `tabular-nums` (`font-variant-numeric: tabular-nums`) em:
  - Distâncias em quilômetros (`km`)
  - Porcentagens de proximidade e taxas de vitória (`%`)
  - Cronômetros, durações e contadores de tentativas
  - Pontuações de XP, sequências e datas/anos históricos (incluindo `a.C.` e `d.C.`)

## 4. Acessibilidade e Autocomplete
- **Normalização Universal:** Todo campo de busca/autocomplete (países, territórios históricos, vizinhos, capitais, cidades) deve ignorar acentos, cedilha (`ç`), til, hifens, apóstrofos, pontuação e diferenças entre maiúsculas/minúsculas (via `normalizeSearchText`), além de pesquisar tanto em `namePt` quanto em `aliases`.
- **Navegação Completa por Teclado:** Todo autocomplete deve suportar:
  - `↑` e `↓` para percorrer sugestões com destaque visual claro e scroll automático;
  - `Enter` para selecionar o item destacado (ou submeter quando aplicável);
  - `Esc` para fechar a lista de sugestões.

## 5. Geometria e Projeção Cartográfica
- Ao renderizar silhuetas via `d3-geo` (`SilhouetteSVG`), **sempre tratar o antimeridiano** rotacionando o meridiano central da projeção (`projection.rotate([-centerLng, 0])`) antes de calcular `fitExtent`. Países e impérios transcontinentais ou próximos a ±180° (Rússia, EUA, Fiji, Kiribati, Império Mongol, URSS, Império Russo) jamais devem aparecer rasgados ou achatados.
- Pontos clicáveis sobre a silhueta (ex.: sub-etapa `2. LOCALIZAR` da Capital) devem usar **exatamente a mesma instância de projeção** da silhueta renderizada.

## 6. Estabilidade, Não-Regressão e Controle de Fases
- **Nunca quebrar, remover ou enfraquecer** rotas, componentes, contratos de dados no `localStorage`, backups `.json`, testes automatizados (Vitest) ou funcionalidades já validadas em fases anteriores.
- Sempre validar `npm run test` e `npm run build` sem erros antes de encerrar qualquer fase.
- **Atualizar `PROGRESSO.md` ao final de cada fase**, documentando arquitetura, arquivos criados/alterados, contagens da base de dados, cobertura de testes e instruções claras para a fase seguinte.
