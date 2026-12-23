// 25 Entidades Históricas — Parte 2 (Era Moderna [5], Século XIX [11] e Século XX [9])
export const HISTORICAL_PART2 = [
  // ================= ERA MODERNA — Últimos 5 (de 10) =================
  {
    id: 'uniao-iberica',
    namePt: 'União Ibérica',
    aliases: ['Monarquia Católica sob os Filipes', 'Dinastia Filipina', 'Uniao Iberica'],
    era: 'Era Moderna', startYear: 1580, endYear: 1640, difficulty: 'medio',
    capital: 'Madri (e Lisboa como corte do Reino de Portugal)', capitalCoords: [40.4168, -3.7038],
    fallbackColors: ['#dc2626', '#facc15'],
    emblemDescription: 'Brasão real combinado dos Habsburgos espanhóis carregando no ponto de honra central o escudete das cinco quinas do Reino de Portugal.',
    successorCountryIds: ['ESP', 'PRT'],
    historicalRivals: ['República das Províncias Unidas (Países Baixos)', 'Reino da Inglaterra', 'Reino da França'],
    governmentAndCurrency: { governmentPt: 'União Dinástica Pessoal ("Aeque Principaliter") sob os Habsburgo', currencyPt: 'Real português, Cruzado e Real / Escudo espanhol' },
    landmark: ['Torreão Filipino do Paço da Ribeira e Mosteiro de Tomar', 'Convento de Cristo em Tomar, onde as Cortes de Tomar aclamaram Filipe II da Espanha como Filipe I de Portugal em abril de 1581.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Convento_de_Cristo_Tomar_Portugal.jpg/800px-Convento_de_Cristo_Tomar_Portugal.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a União Ibérica (1580–1640)?',
        optionsPt: [
          'Uniu as coroas de Portugal e da Espanha sob três reis Habsburgo (Filipe I/II, Filipe II/III e Filipe III/IV), facilitando na prática o avanço dos bandeirantes luso-brasileiros para oeste da linha de Tordesilhas.',
          'Fundiu o português e o espanhol numa única língua oficial obrigatória no Brasil.',
          'Durou de 1492 até 1822.',
          'Resultou na vitória definitiva da Invencível Armada contra a Inglaterra em 1588.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual crise sucessória portuguesa abriu caminho para o início da União Ibérica em 1580?',
        optionsPt: [
          'O desaparecimento do jovem rei D. Sebastião na Batalha de Alcácer-Quibir (1578), no Marrocos, sem deixar herdeiros diretos.',
          'O Terremoto de Lisboa de 1755.',
          'A transferência da corte para o Rio de Janeiro.',
          'A abdicação de D. Pedro IV.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1º de dezembro de 1640, a Revolução da Restauração em Lisboa pôs fim à União Ibérica e aclamou qual nobre português como rei, inaugurando a Dinastia de Bragança?',
        optionsPt: ['D. João IV (Duque de Bragança)', 'D. Manuel I', 'D. Afonso Henriques', 'Marquês de Pombal'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'republica-das-duas-nacoes',
    namePt: 'República das Duas Nações',
    aliases: ['Comunidade Polaco-Lituana', 'Polônia-Lituânia', 'Rzeczpospolita', 'Republica das Duas Nacoes'],
    era: 'Era Moderna', startYear: 1569, endYear: 1795, difficulty: 'medio',
    capital: 'Cracóvia / Varsóvia', capitalCoords: [52.2479, 21.0142],
    fallbackColors: ['#dc2626', '#ffffff'],
    emblemDescription: 'Escudo esquartelado alternando a Águia Branca coroada do Reino da Polônia e o cavaleiro armado Vytis (Pahonia) do Grão-Ducado da Lituânia.',
    successorCountryIds: ['POL', 'LTU', 'BLR', 'UKR', 'LVA'],
    historicalRivals: ['Czarado e Império Russo', 'Império Sueco', 'Império Otomano', 'Reino da Prússia'],
    governmentAndCurrency: { governmentPt: 'Monarquia Eletiva Parlamentar Aristocrática ("Democracia dos Nobres" / Sejm)', currencyPt: 'Złoty polonês, Grosz de prata e Ducado de ouro' },
    landmark: ['Castelo Real de Varsóvia e Castelo de Wawel', 'Sede do parlamento (Sejm) onde foi aprovada a pioneira Constituição de 3 de Maio de 1791, a primeira constituição moderna codificada da Europa.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Royal_Castle_Warsaw_Poland.jpg/800px-Royal_Castle_Warsaw_Poland.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República das Duas Nações (Polônia-Lituânia)?',
        optionsPt: [
          'Criada pela União de Lublin em 1569, foi um dos maiores e mais populosos Estados da Europa dos séculos XVI e XVII, célebre pela tolerância religiosa, monarquia eletiva e pela cavalaria de elite dos Hussardos Alados.',
          'Era uma ditadura absolutista sem parlamento.',
          'Ficava localizada nos Balcãs meridionais.',
          'Nunca entrou em conflito com a Suécia ou o Império Otomano.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual famosa unidade de cavalaria pesada polaco-lituana usava grandes armações de penas nas costas e protagonizou a carga decisiva que salvou Viena do cerco otomano em 1683 sob o rei João III Sobieski?',
        optionsPt: ['Hussardos Alados (Husaria)', 'Cossacos do Don', 'Lansquenetes suíços', 'Dragões da Baviera'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como a República das Duas Nações desapareceu do mapa europeu entre 1772 e 1795 (só renascendo como Polônia e Lituânia em 1918)?',
        optionsPt: [
          'Por meio das três Partilhas da Polônia realizadas conjuntamente por seus três vizinhos absolutistas: Rússia, Prússia e Áustria.',
          'Uniu-se voluntariamente ao Reino da Dinamarca.',
          'Foi comprada pela França.',
          'Transformou-se no Império Bizantino.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-mogol',
    namePt: 'Império Mogol',
    aliases: ['Império Mughal', 'Gurkani', 'Imperio Mogol'],
    era: 'Era Moderna', startYear: 1526, endYear: 1857, difficulty: 'medio',
    capital: 'Agra / Fatehpur Sikri / Délhi', capitalCoords: [27.1795, 78.0211],
    fallbackColors: ['#15803d', '#facc15'],
    emblemDescription: 'Estandarte imperial verde-musgo (Alam) estampando um leão dourado reclinado diante do sol radiante nascente.',
    successorCountryIds: ['IND', 'PAK', 'BGD', 'AFG'],
    historicalRivals: ['Império Maratha', 'Império Safávida', 'Confederação Sikh', 'Companhia Britânica das Índias Orientais'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Islâmica Indo-Persa (Padishah e sistema Mansabdari)', currencyPt: 'Rupia de prata mogol e Mohur de ouro' },
    landmark: ['Forte Vermelho de Délhi e Taj Mahal em Agra', 'Monumentais palácios e mausoléus em arenito vermelho e mármore branco erguidos no século XVII sob o imperador Shah Jahan.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/800px-Taj_Mahal_%28Edited%29.jpeg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Mogol?',
        optionsPt: [
          'Fundado em 1526 por Babur (descendente de Tamerlão e Gengis Khan), governou grande parte do subcontinente indiano e chegou a responder por cerca de um quarto do PIB manufatureiro mundial no século XVII.',
          'É o mesmo Estado que o Império Mongol das estepes de Ulaanbaatar.',
          'Nunca construiu monumentos em Agra ou Délhi.',
          'Durou apenas vinte anos.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual imperador mogol do século XVI (neto de Babur) ficou célebre por abolir impostos discriminatórios, promover debates inter-religiosos em Fatehpur Sikri e consolidar a administração imperial?',
        optionsPt: ['Akbar, o Grande', 'Aurangzeb', 'Tipu Sultan', 'Ranjit Singh'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em memória de quem o quinto imperador mogol Shah Jahan mandou erguer o Taj Mahal em Agra a partir de 1632?',
        optionsPt: ['De sua esposa favorita, a imperatriz Mumtaz Mahal', 'De sua filha Jahanara', 'Do conquistador Alexandre', 'De um embaixador veneziano'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'xogunato-tokugawa',
    namePt: 'Xogunato Tokugawa',
    aliases: ['Período Edo', 'Bakufu de Edo'],
    era: 'Era Moderna', startYear: 1603, endYear: 1868, difficulty: 'medio',
    capital: 'Edo (atual Tóquio)', capitalCoords: [35.6852, 139.7528],
    fallbackColors: ['#f8fafc', '#1e293b'],
    emblemDescription: 'O emblema familiar (Mon) Mitsuba Aoi: três folhas estilizadas de malva-rosa (hollyhock) apontando para o centro dentro de um anel circular.',
    successorCountryIds: ['JPN'],
    historicalRivals: ['Clãs Ocidentais de Satsuma e Choshu (no Bakumatsu)', 'Esquadra Negra Estrangeira (Pressão por abertura)'],
    governmentAndCurrency: { governmentPt: 'Regime Feudal Militar Centralizado (Bakufu / Xogum e Daimiôs, com o Imperador em Quioto)', currencyPt: 'Koban de ouro, Ichibuban de prata e Mon de cobre (sistema Tokugawa)' },
    landmark: ['Castelo de Edo, Castelo de Himeji e Santuário Nikko Tosho-gu', 'A Fortaleza da Garça Branca de Himeji e o santuário dourado de Nikko dedicado ao fundador Tokugawa Ieyasu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Himeji_Castle_The_Keep_Towers.jpg/800px-Himeji_Castle_The_Keep_Towers.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Xogunato Tokugawa (Período Edo)?',
        optionsPt: [
          'Garantiu mais de 260 anos de paz interna no Japão, florescimento urbano (Edo ultrapassou 1 milhão de habitantes, teatro Kabuki e gravuras Ukiyo-e) e controle estrito do comércio externo pela política do Sakoku.',
          'Transferiu o governo militar para a Coreia.',
          'Aboliu completamente a classe dos samurais em 1603.',
          'Permitia comércio livre ilimitado em todos os portos com todas as potências europeias.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Durante os séculos da política de isolamento ("Sakoku"), qual foi a única nação europeia autorizada a manter um pequeno entreposto comercial vigiado na ilha artificial de Dejima, em Nagasaki?',
        optionsPt: ['Países Baixos (Companhia Neerlandesa das Índias Orientais)', 'Rússia', 'Itália', 'Suécia'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual vitória militar decisiva em outubro de 1600 abriu caminho para Tokugawa Ieyasu unificar o poder no Japão e receber o título de Xogum em 1603?',
        optionsPt: ['Batalha de Sekigahara', 'Batalha de Tsushima', 'Cerco de Port Arthur', 'Guerra de Genpei'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'republica-das-provincias-unidas',
    namePt: 'República das Sete Províncias Unidas',
    aliases: ['Províncias Unidas dos Países Baixos', 'República Neerlandesa', 'Império Neerlandês', 'Republica das Sete Provincias Unidas'],
    era: 'Era Moderna', startYear: 1581, endYear: 1795, difficulty: 'medio',
    capital: 'Haia (sede dos Estados Gerais) / Amsterdã', capitalCoords: [52.0799, 4.3113],
    fallbackColors: ['#f97316', '#3b82f6'],
    emblemDescription: 'O Leão da Generalidade dourado coroado sobre campo vermelho empunhando uma espada e um feixe de sete flechas (as sete províncias unidas).',
    successorCountryIds: ['NLD'],
    historicalRivals: ['Império Espanhol (Guerra dos Oitenta Anos)', 'Reino da Inglaterra (Guerras Anglo-Neerlandesas)', 'Reino da França de Luís XIV'],
    governmentAndCurrency: { governmentPt: 'República Confederada Mercantil (Estados Gerais e Stadhouder)', currencyPt: 'Florim neerlandês (Gulden) e Ducado de comércio' },
    landmark: ['Binnenhof em Haia e Antiga Bolsa e Canais de Amsterdã', 'Complexo parlamentar à beira do lago Hofvijver em Haia e os canais concêntricos do Século de Ouro Neerlandês em Amsterdã.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Binnenhof_The_Hague_Netherlands.jpg/800px-Binnenhof_The_Hague_Netherlands.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República das Sete Províncias Unidas?',
        optionsPt: [
          'Protagonizou o "Século de Ouro Neerlandês" (século XVII), criando a primeira bolsa de valores moderna e a primeira empresa de capital aberto do mundo (a VOC), além de abrigar Rembrandt, Vermeer e Spinoza.',
          'Era uma monarquia absoluta católica subordinada a Madri.',
          'Não possuía marinha mercante.',
          'Nunca atuou no Nordeste do Brasil nem na Ásia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual bandeira histórica tricolor (laranja, branco e azul-claro) inspirada em Guilherme, o Taciturno, de Orange foi o primeiro pavilhão naval da República Neerlandesa?',
        optionsPt: ['Prinsenvlag ("Bandeira do Príncipe")', 'Dannebrog', 'Oriflama', 'Tricolor Cisalpina'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Entre 1630 e 1654, a Companhia Neerlandesa das Índias Ocidentais (WIC), ligada às Províncias Unidas, administrou a chamada "Nova Holanda" com capital em Mauritsstad, correspondente a qual cidade brasileira?',
        optionsPt: ['Recife (Pernambuco)', 'Salvador', 'Porto Alegre', 'Belém'],
        correctIndex: 0
      }
    }
  },

  // ================= SÉCULO XIX (11) =================
  {
    id: 'imperio-austro-hungaro',
    namePt: 'Império Austro-Húngaro',
    aliases: ['Áustria-Hungria', 'Monarquia Dual', 'Império dos Habsburgos', 'Imperio Austro-Hungaro'],
    era: 'Século XIX', startYear: 1867, endYear: 1918, difficulty: 'facil',
    capital: 'Viena e Budapeste', capitalCoords: [48.2082, 16.3738],
    fallbackColors: ['#dc2626', '#15803d'],
    emblemDescription: 'Duplo brasão unido das terras austríacas (águia bicéfala dos Habsburgo) e das terras da Coroa de Santo Estêvão da Hungria sob o lema "Indivisibiliter ac Inseparabiliter".',
    successorCountryIds: ['AUT', 'HUN', 'CZE', 'SVK', 'SVN', 'HRV', 'BIH', 'ROU', 'POL', 'UKR', 'ITA'],
    historicalRivals: ['Império Russo', 'Reino da Sérvia', 'Reino da Itália', 'Reino da Prússia (até 1866)'],
    governmentAndCurrency: { governmentPt: 'Monarquia Constitucional Dual (Imperador da Áustria e Rei Apostólico da Hungria)', currencyPt: 'Florim austro-húngaro (até 1892) e Coroa austro-húngara (Krone / Korona)' },
    landmark: ['Avenida Ringstraße de Viena e Parlamento de Budapeste', 'Conjunto monumental imperial das duas capitais gêmeas banhadas pelo rio Danúbio no auge cultural da Belle Époque centro-europeia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Schloss_Sch%C3%B6nbrunn_Wien_2014.jpg/800px-Schloss_Sch%C3%B6nbrunn_Wien_2014.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Austro-Húngaro?',
        optionsPt: [
          'Criado pelo Compromisso (Ausgleich) de 1867, era um Estado multinacional com duas capitais (Viena e Budapeste), dois parlamentos e notas bancárias impressas em mais de oito idiomas.',
          'Era um Estado étnica e linguisticamente homogêneo onde só se falava alemão.',
          'Não possuía saída para o Mar Adriático (como Trieste e Pula).',
          'Sobreviveu intacto até 1945.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual longevo monarca da Casa de Habsburgo-Lorena reinou por 68 anos (1848–1916), personificando toda a história da Monarquia Dual Austro-Húngara ao lado da Imperatriz Elisabeth ("Sissi")?',
        optionsPt: ['Francisco José I', 'Fernando I', 'Maximiliano do México', 'José II'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quais dois tratados de paz assinados após a Primeira Guerra Mundial (em 1919 e 1920) formalizaram a partilha territorial da Áustria e da Hungria entre novos e vizinhos Estados nacionais?',
        optionsPt: ['Tratados de Saint-Germain-en-Laye e de Trianon', 'Tratados de Brest-Litovsk e Locarno', 'Paz de Praga e Viena', 'Acordos de Munique'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-alemao',
    namePt: 'Império Alemão',
    aliases: ['Segundo Reich', 'Deutsches Kaiserreich', 'Imperio Alemao'],
    era: 'Século XIX', startYear: 1871, endYear: 1918, difficulty: 'facil',
    capital: 'Berlim', capitalCoords: [52.5186, 13.3761],
    fallbackColors: ['#111827', '#dc2626'],
    emblemDescription: 'A Águia Imperial Negra (Reichsadler) encimada pela coroa do Kaiser e trazendo no peito o escudo da águia prussiana e dos Hohenzollern.',
    successorCountryIds: ['DEU', 'POL', 'FRA', 'RUS', 'DNK', 'LTU'],
    historicalRivals: ['Terceira República Francesa', 'Império Britânico', 'Império Russo'],
    governmentAndCurrency: { governmentPt: 'Monarquia Federal Constitucional liderada pelo Kaiser e pelo Chanceler (Reichstag)', currencyPt: 'Marco de ouro imperial (Goldmark)' },
    landmark: ['Edifício do Reichstag e Catedral de Berlim', 'Sede parlamentar inaugurada em 1894 em Berlim após a unificação que transformou a Alemanha na maior potência industrial e científica da Europa continental.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Reichstag_building_Berlin_view_from_west_before_sunset.jpg/800px-Reichstag_building_Berlin_view_from_west_before_sunset.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Alemão (1871–1918)?',
        optionsPt: [
          'Unificou 25 estados germânicos (reinos como Prússia, Baviera, Saxônia e Württemberg, grão-ducados e cidades livres), implantou sob Bismarck o primeiro sistema moderno de previdência social do mundo e liderou os prêmios Nobel científicos da época.',
          'Incluía a Áustria e Viena dentro de suas fronteiras.',
          'Era uma república parlamentar sem monarcas regionais.',
          'Usava a bandeira preta-vermelha-dourada atual como bandeira oficial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De onde vieram as três cores (preto, branco e vermelho) da bandeira adotada pelo Império Alemão em 1871?',
        optionsPt: [
          'Da combinação do preto e branco do Reino da Prússia com o vermelho e branco das antigas cidades comerciais da Liga Hanseática.',
          'Das cores da Casa de Saboia.',
          'Da bandeira do Sacro Império Romano.',
          'Do brasão da Baviera.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em qual inesperado local simbólico foi proclamada a fundação do Império Alemão em 18 de janeiro de 1871, coroando Guilherme I como Kaiser após a Guerra Franco-Prussiana?',
        optionsPt: [
          'Na Galeria dos Espelhos do Palácio de Versalhes, nos arredores de Paris.',
          'Na Catedral de Colônia.',
          'No Castelo de Schönbrunn, em Viena.',
          'Na Prefeitura de Frankfurt.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'reino-da-prussia',
    namePt: 'Reino da Prússia',
    aliases: ['Prússia', 'Königreich Preußen', 'Prussia', 'Reino da Prussia'],
    era: 'Século XIX', startYear: 1701, endYear: 1918, difficulty: 'medio',
    capital: 'Berlim (e coroação em Königsberg)', capitalCoords: [52.517, 13.3889],
    fallbackColors: ['#111827', '#ffffff'],
    emblemDescription: 'Águia Negra da Prússia coroada segurando o cetro real e o orbe azul sobre fundo branco, com o monograma "FR" (Fredericus Rex) no peito.',
    successorCountryIds: ['DEU', 'POL', 'RUS', 'LTU'],
    historicalRivals: ['Império Austríaco', 'França Napoleônica e Segundo Império Francês', 'Império Russo (Guerra dos Sete Anos)'],
    governmentAndCurrency: { governmentPt: 'Monarquia Dinástica Hohenzollern (Absolutismo Esclarecido e Constitucionalismo após 1848)', currencyPt: 'Táler prussiano de prata (Vereinstaler) e Marco' },
    landmark: ['Palácio de Sanssouci em Potsdam', 'Palácio rococó rodeado de terraços de vinhedos construído por Frederico II, o Grande, nos arredores de Berlim.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sanssouci_Palace_Potsdam_Germany.jpg/800px-Sanssouci_Palace_Potsdam_Germany.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Reino da Prússia?',
        optionsPt: [
          'Célebre pela disciplina militar, burocracia eficiente e ensino primário público obrigatório pioneiro, estendia-se do Reno até Königsberg no Báltico e liderou sob Bismarck as três guerras de unificação alemã (1864–1871).',
          'Ficava localizado no sul dos Alpes, correspondendo à atual Baviera e Áustria.',
          'Era governado pela Casa de Habsburgo.',
          'Nunca participou da derrota de Napoleão em Waterloo (1815).'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual célebre rei filósofo e estrategista militar transformou a Prússia em uma das cinco grandes potências europeias no século XVIII, tocava flauta e correspondia-se com Voltaire?',
        optionsPt: ['Frederico II, o Grande', 'Luís XIV', 'Carlos V', 'Gustavo Adolfo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'A qual cidade atual corresponde a histórica cidade portuária de Königsberg, capital original da Prússia Oriental onde os primeiros reis prussianos eram coroados e onde viveu o filósofo Immanuel Kant?',
        optionsPt: ['Kaliningrado (exclave da Rússia)', 'Munique (Alemanha)', 'Berna (Suíça)', 'Riga (Letônia)'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-do-brasil',
    namePt: 'Império do Brasil',
    aliases: ['Brasil Império', 'Brasil Imperial', 'Imperio do Brasil'],
    era: 'Século XIX', startYear: 1822, endYear: 1889, difficulty: 'facil',
    capital: 'Rio de Janeiro', capitalCoords: [-22.9068, -43.1729],
    fallbackColors: ['#15803d', '#facc15'],
    emblemDescription: 'Escudo verde com a esfera armilar dourada sobre a Cruz da Ordem de Cristo cercada por 19 (depois 20) estrelas prateadas das províncias, coroa imperial diamantina e ramos de café e tabaco.',
    successorCountryIds: ['BRA', 'URY'],
    historicalRivals: ['Províncias Unidas do Rio da Prata (Guerra da Cisplatina)', 'Governo de Rosas / Oribe', 'Paraguai de Solano López (Guerra da Tríplice Aliança)'],
    governmentAndCurrency: { governmentPt: 'Monarquia Constitucional Parlamentarista com quatro Poderes (incluindo o Poder Moderador)', currencyPt: 'Réis / Mil-réis imperial (Rs$)' },
    landmark: ['Paço de São Cristóvão (Quinta da Boa Vista) e Museu Imperial de Petrópolis', 'Residências da família imperial de D. Pedro I e D. Pedro II no Rio de Janeiro e na cidade serrana fluminense.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Museu_Imperial_Petropolis_Brasil.jpg/800px-Museu_Imperial_Petropolis_Brasil.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império do Brasil?',
        optionsPt: [
          'Foi a única monarquia constitucional duradoura e estável da América do Sul independente no século XIX, mantendo a unidade territorial das províncias sob D. Pedro I e os 49 anos de reinado efetivo de D. Pedro II.',
          'Tinha Salvador como capital imperial em 1889.',
          'Já incluía o território do atual estado do Acre desde 1822 (que na verdade só foi incorporado da Bolívia em 1903, na República).',
          'Nunca adotou o parlamentarismo.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simbolizavam os dois ramos vegetais entrelaçados na base do brasão e da bandeira do Império do Brasil?',
        optionsPt: [
          'Um ramo de café frutificado e um ramo de tabaco (fumo) florido, pilares da economia agroexportadora imperial.',
          'Trigo e oliveira mediterrâneos.',
          'Pau-brasil e araucária.',
          'Cacau e seringueira.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual lei assinada pela Princesa Regente Dona Isabel em 13 de maio de 1888 extinguiu legalmente a escravidão no Império do Brasil, dezoito meses antes da Proclamação da República em 15 de novembro de 1889?',
        optionsPt: ['Lei Áurea', 'Lei do Ventre Livre', 'Lei Eusébio de Queirós', 'Ato Adicional de 1834'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'gra-colombia',
    namePt: 'Grã-Colômbia',
    aliases: ['República da Colômbia (1819–1831)', 'Grande Colômbia', 'Gra-Colombia'],
    era: 'Século XIX', startYear: 1819, endYear: 1831, difficulty: 'medio',
    capital: 'Bogotá (proclamada inicialmente em Angostura / Cúcuta)', capitalCoords: [4.5981, -74.0758],
    fallbackColors: ['#facc15', '#1d4ed8'],
    emblemDescription: 'Duas cornucópias da abundância envolvendo o feixe republicano (fasces) com lanças, arco e flechas e estrelas representativas dos departamentos.',
    successorCountryIds: ['COL', 'VEN', 'ECU', 'PAN'],
    historicalRivals: ['Império Espanhol (guerras de independência)', 'República do Peru (Guerra Grã-Colombo-Peruana de 1828–1829)'],
    governmentAndCurrency: { governmentPt: 'República Presidencialista Unitária (Constituição de Cúcuta)', currencyPt: 'Peso colombiano de prata e Escudo de ouro' },
    landmark: ['Templo Histórico de Villa del Rosario de Cúcuta e Quinta de Bolívar', 'Igreja neoclássica na fronteira onde o Congresso de 1821 redigiu a Constituição da Grã-Colômbia sob Simón Bolívar e Francisco de Paula Santander.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Templo_Historico_Cucuta_Colombia.jpg/800px-Templo_Historico_Cucuta_Colombia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Grã-Colômbia?',
        optionsPt: [
          'Idealizada por Simón Bolívar no Congresso de Angostura (1819), uniu os atuais territórios da Colômbia, Venezuela, Equador e Panamá, legando a três deles suas bandeiras modernas amarela, azul e vermelha.',
          'Englobava também a Argentina, o Chile e o Uruguai.',
          'Era uma monarquia governada por um príncipe francês.',
          'Dissolveu-se apenas na década de 1920.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que os historiadores usam o termo "Grã-Colômbia", embora o país se chamasse oficialmente apenas "República da Colômbia" entre 1819 e 1831?',
        optionsPt: [
          'Para distingui-la historicamente da atual República da Colômbia (que readotou esse nome em 1863 após chamar-se Nova Granada).',
          'Por exigência da Coroa Britânica.',
          'Porque sua capital ficava na ilha de Granada.',
          'Por ser maior que o Império do Brasil.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quais tensões políticas internas levaram à fragmentação da Grã-Colômbia em 1830–1831, poucos meses antes da morte de Simón Bolívar?',
        optionsPt: [
          'O choque entre o projeto centralista de Bolívar e os movimentos autonomistas/federalistas regionais liderados por José Antonio Páez (Venezuela) e Juan José Flores (Equador).',
          'Uma invasão vitoriosa de tropas russas.',
          'A mudança da capital para Havana.',
          'A descoberta do Canal de Suez.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'dinastia-qing',
    namePt: 'Dinastia Qing',
    aliases: ['Império do Grande Qing', 'Dinastia Manchu'],
    era: 'Século XIX', startYear: 1644, endYear: 1912, difficulty: 'medio',
    capital: 'Pequim', capitalCoords: [39.9163, 116.3972],
    fallbackColors: ['#facc15', '#1e3a8a'],
    emblemDescription: 'O Dragão Imperial Azul-Celeste de cinco garras perseguindo a pérola vermelha flamejante sobre o campo amarelo imperial.',
    successorCountryIds: ['CHN', 'MNG', 'TWN', 'RUS'],
    historicalRivals: ['Império Britânico e França (Guerras do Ópio)', 'Império Japonês (Guerra Sino-Japonesa)', 'Império Russo', 'Rebelião Taiping'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Absolutista Manchu-Confucionista (Grande Conselho)', currencyPt: 'Tael de prata (Liang), moedas de cobre Wen e Yuan do Dragão' },
    landmark: ['Cidade Proibida e Palácio de Verão em Pequim', 'O maior complexo palaciano imperial antigo preservado do mundo, com 980 edifícios de telhados dourados no coração de Pequim.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Forbidden_City_Beijing_Shenwumen_Gate.jpg/800px-Forbidden_City_Beijing_Shenwumen_Gate.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Dinastia Qing?',
        optionsPt: [
          'Fundada pelos manchus da Manchúria, foi a última dinastia imperial da história milenar chinesa (1644–1912), duplicando o território em relação aos Ming e definindo grande parte das fronteiras modernas da China.',
          'Foi a primeira dinastia da China, fundada em 2000 a.C.',
          'Nunca entrou em conflito com potências ocidentais no século XIX.',
          'Adotava uma bandeira inteiramente verde com lua branca.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Sob quais três imperadores longevos do século XVIII ("Alta Era Qing") o império atingiu seu ápice demográfico, econômico e territorial antes das crises do século XIX?',
        optionsPt: ['Kangxi, Yongzheng e Qianlong', 'Qin Shi Huang, Liu Bang e Wu', 'Kublai, Temür e Toghon', 'Sun Yat-sen e Yuan Shikai'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual revolução republicana eclodida em outubro de 1911 (liderada intelectualmente por Sun Yat-sen) levou à abdicação do menino-imperador Puyi em fevereiro de 1912, encerrando mais de dois milênios de China Imperial?',
        optionsPt: ['Revolução Xinhai', 'Levante dos Turbantes Amarelos', 'Rebelião de An Lushan', 'Incidente de Mukden'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-britanico',
    namePt: 'Império Britânico',
    aliases: ['British Empire', 'Império Colonial Britânico', 'Imperio Britanico'],
    era: 'Século XIX', startYear: 1583, endYear: 1997, difficulty: 'facil',
    capital: 'Londres', capitalCoords: [51.5072, -0.1276],
    fallbackColors: ['#1e3a8a', '#dc2626'],
    emblemDescription: 'A bandeira Union Jack combinando as cruzes de São Jorge, Santo André e São Patrício e o Real Brasão coroado com o leão e o unicórnio.',
    successorCountryIds: ['GBR', 'CAN', 'AUS', 'NZL', 'IND', 'PAK', 'BGD', 'ZAF', 'EGY', 'NGA', 'KEN', 'SGP'],
    historicalRivals: ['França Napoleônica', 'Império Russo (Grande Jogo)', 'Império Alemão', 'Potências do Eixo'],
    governmentAndCurrency: { governmentPt: 'Monarquia Parlamentarista com Domínios, Protetorados, Colônias da Coroa e o Raj Indiano', currencyPt: 'Libra esterlina (£) em padrão-ouro e Rupia da Índia Britânica' },
    landmark: ['Palácio de Westminster em Londres e Portal da Índia (Gateway of India) em Mumbai', 'Centro parlamentar da metrópole vitoriana e os monumentais edifícios indo-sarracenos e ferroviários da "Joia da Coroa" na Índia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Gateway_of_India_Mumbai.jpg/800px-Gateway_of_India_Mumbai.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Britânico?',
        optionsPt: [
          'Em seu apogeu territorial por volta de 1920, governou cerca de 35,5 milhões de km² (quase um quarto de todas as terras emersas do planeta), sendo o maior império em área total de toda a história humana.',
          'Era um império puramente terrestre contíguo sem colônias além-mar.',
          'Nunca controlou o Canadá nem a Austrália.',
          'Dissolveu-se completamente antes da Primeira Guerra Mundial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual possessão asiática era considerada a "Joia da Coroa" do Império Britânico, levando a Rainha Vitória a assumir o título adicional de Imperatriz desse território em 1876?',
        optionsPt: ['Índia Britânica (Raj Britânico)', 'Bornéu do Norte', 'Ceilão', 'Chipre'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual vitória naval comandada pelo Almirante Horatio Nelson em outubro de 1805 garantiu à Marinha Real Britânica (Royal Navy) um século inteiro de supremacia oceânica incontestada ("Pax Britannica")?',
        optionsPt: ['Batalha de Trafalgar', 'Batalha da Jutlândia', 'Batalha de Lepanto', 'Batalha de Salamina'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-russo',
    namePt: 'Império Russo',
    aliases: ['Rússia Imperial', 'Rússia Czarista', 'Imperio Russo'],
    era: 'Século XIX', startYear: 1721, endYear: 1917, difficulty: 'facil',
    capital: 'São Petersburgo (Petrogrado)', capitalCoords: [59.9343, 30.3351],
    fallbackColors: ['#111827', '#facc15'],
    emblemDescription: 'Águia Bicéfala Negra da dinastia Romanov encimada por três coroas imperiais de diamantes, segurando cetro e orbe e cercada pelos brasões de Moscou, Kiev, Kazan, Polônia e Finlândia.',
    successorCountryIds: ['RUS', 'UKR', 'BLR', 'FIN', 'POL', 'EST', 'LVA', 'LTU', 'GEO', 'KAZ', 'UZB'],
    historicalRivals: ['Império Otomano', 'França Napoleônica', 'Império Britânico', 'Império Japonês', 'Império Alemão'],
    governmentAndCurrency: { governmentPt: 'Autocracia Czarista (com Duma Estatal após 1905)', currencyPt: 'Rublo imperial russo de prata e ouro' },
    landmark: ['Palácio de Inverno (Hermitage) em São Petersburgo', 'Suntuosa residência barroca verde-água e branca dos czares Romanov às margens do rio Neva, na capital imperial projetada por Pedro, o Grande.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Winter_Palace_Panorama_Saint_Petersburg.jpg/800px-Winter_Palace_Panorama_Saint_Petersburg.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Russo?',
        optionsPt: [
          'Proclamado em 1721, estendeu-se em três continentes (incluindo Finlândia, parte da Polônia, Cáucaso, Ásia Central e o Alasca na América do Norte até 1867) com capital em São Petersburgo.',
          'Teve Moscou como capital administrativa ininterrupta entre 1732 e 1917.',
          'Foi derrotado definitivamente por Napoleão Bonaparte no inverno de 1812.',
          'Nunca vendeu o Alasca aos Estados Unidos.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual colossal obra ferroviária de mais de 9.200 km iniciada em 1891 pelo czar Alexandre III e concluída sob Nicolau II conectou Moscou e São Petersburgo a Vladivostok, no Oceano Pacífico?',
        optionsPt: ['Ferrovia Transiberiana', 'Expresso do Oriente', 'Ferrovia Transandina', 'Linha Cairo-Cabo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1861, qual importante reforma social o czar Alexandre II ("o Libertador") promulgou no Império Russo?',
        optionsPt: [
          'A Emancipação dos Servos, libertando mais de 23 milhões de camponeses da servidão feudal.',
          'A adoção do calendário gregoriano.',
          'A proclamação da república parlamentar.',
          'A mudança da capital para Kiev.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-coreano',
    namePt: 'Império Coreano',
    aliases: ['Grande Império Coreano', 'Daehan Jeguk', 'Imperio Coreano'],
    era: 'Século XIX', startYear: 1897, endYear: 1910, difficulty: 'dificil',
    capital: 'Hanseong (atual Seul)', capitalCoords: [37.5658, 126.9751],
    fallbackColors: ['#ffffff', '#dc2626'],
    emblemDescription: 'A Flor de Ameixeira Imperial (Ihwa) dourada de cinco pétalas, emblema dinástico da Casa de Yi proclamado pelo Imperador Gojong.',
    successorCountryIds: ['KOR', 'PRK'],
    historicalRivals: ['Império Japonês', 'Pressões Imperiais na Guerra Russo-Japonesa'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Soberana (Reforma Gwangmu)', currencyPt: 'Yang coreano e Won do Império Coreano' },
    landmark: ['Palácio Deoksugung e Pavilhão Seokjojeon em Seul', 'Palácio imperial no centro de Seul de onde o Imperador Gojong proclamou o Império Coreano e construiu edifícios neoclássicos ocidentais ao lado de pavilhões tradicionais.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Deoksugung_Seokjojeon_Seoul.jpg/800px-Deoksugung_Seokjojeon_Seoul.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Coreano (1897–1910)?',
        optionsPt: [
          'Proclamado pelo rei Gojong de Joseon sob o nome "Daehan Jeguk" para afirmar a plena soberania da Coreia unificada e modernizar bondes, telégrafos e escolas, deu origem tanto ao nome nativo atual da Coreia do Sul ("Daehan Minguk") quanto à bandeira Taegeukgi.',
          'Abrangia apenas a metade sul da península.',
          'Existiu no século XII durante as invasões mongóis.',
          'Conquistou o arquipélago japonês em 1905.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual infraestrutura urbana pioneira na Ásia foi inaugurada em Hanseong (Seul) em 1899 durante a Reforma Gwangmu do Império Coreano (antes mesmo de Tóquio)?',
        optionsPt: [
          'Uma rede pública urbana de bondes elétricos e iluminação elétrica palaciana.',
          'Uma linha de metrô subterrâneo nuclear.',
          'Uma ponte até o Japão.',
          'Um aeroporto transpacífico.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'O que pôs fim ao Império Coreano em agosto de 1910?',
        optionsPt: [
          'O Tratado de Anexação Japão-Coreia imposto pelo Império Japonês, iniciando 35 anos de ocupação colonial até 1945.',
          'Uma revolução comunista interna.',
          'A anexação pela Dinastia Qing.',
          'A divisão voluntária em dois reinos.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'confederacao-peru-boliviana',
    namePt: 'Confederação Peru-Boliviana',
    aliases: ['Confederación Perú-Boliviana', 'Confederacao Peru-Boliviana'],
    era: 'Século XIX', startYear: 1836, endYear: 1839, difficulty: 'dificil',
    capital: 'Tacna / Lima', capitalCoords: [-18.0066, -70.2463],
    fallbackColors: ['#dc2626', '#15803d'],
    emblemDescription: 'Coroa de louros sobre campo escarlate encimada pelo sol radiante andino reunindo os três brasões das repúblicas federadas: Estado Nor-Peruano, Estado Sud-Peruano e Bolívia.',
    successorCountryIds: ['PER', 'BOL', 'CHL'],
    historicalRivals: ['Chile (Expedições Restauradoras)', 'Confederação Argentina de Juan Manuel de Rosas', 'Dissidentes Peruanos Restauradores'],
    governmentAndCurrency: { governmentPt: 'Confederação Republicana de Três Estados sob um Supremo Protetor', currencyPt: 'Peso peru-boliviano de prata e Escudo de ouro' },
    landmark: ['Catedral e Centro Histórico de Tacna e Porto de Arica', 'Cidade escolhida no Pacto de Tacna (1837) como sede do congresso confederado que uniu o Alto e o Baixo Peru.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Catedral_de_Tacna_Peru.jpg/800px-Catedral_de_Tacna_Peru.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Confederação Peru-Boliviana?',
        optionsPt: [
          'Liderada pelo marechal Andrés de Santa Cruz entre 1836 e 1839, uniu a Bolívia a dois Estados peruanos (Norte e Sul do Peru), despertando imediata reação militar do Chile e da Confederação Argentina.',
          'Durou sessenta anos até a Primeira Guerra Mundial.',
          'Incluía o Paraguai e o Uruguai.',
          'Era governada por um vice-rei espanhol.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais eram as três unidades federativas representadas nos três escudos do estandarte vermelho da Confederação Peru-Boliviana?',
        optionsPt: [
          'Estado Nor-Peruano, Estado Sud-Peruano e República da Bolívia',
          'Cusco, Quito e Santiago',
          'Lima, Assunção e Montevidéu',
          'Acre, Atacama e Chaco'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual batalha travada em 20 de janeiro de 1839 no Peru selou a derrota de Andrés de Santa Cruz diante do Exército Unido Restaurador chileno-peruano e dissolveu a Confederação?',
        optionsPt: ['Batalha de Yungay', 'Batalha de Ayacucho', 'Batalha de Junín', 'Batalha de Tuyutí'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'reino-da-sardenha',
    namePt: 'Reino da Sardenha',
    aliases: ['Piemonte-Sardenha', 'Reino Sardo-Piemontês'],
    era: 'Século XIX', startYear: 1720, endYear: 1861, difficulty: 'dificil',
    capital: 'Turim', capitalCoords: [45.0703, 7.6869],
    fallbackColors: ['#15803d', '#dc2626'],
    emblemDescription: 'Escudo vermelho com a cruz branca da Casa de Saboia orlado de azul-real sobre o tricolor verde, branco e vermelho adotado em 1848.',
    successorCountryIds: ['ITA', 'FRA'],
    historicalRivals: ['Império Austríaco', 'Reino das Duas Sicílias', 'Primeira República Francesa'],
    governmentAndCurrency: { governmentPt: 'Monarquia Dinástica da Casa de Saboia (Constitucional pelo Estatuto Albertino a partir de 1848)', currencyPt: 'Lira sarda (depois Lira italiana)' },
    landmark: ['Palácio Real e Palazzo Madama em Turim', 'Elegante capital barroca alpina no Piemonte que sediou o primeiro parlamento da Itália unificada em 1861.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Palazzo_Madama_Turin_Italy.jpg/800px-Palazzo_Madama_Turin_Italy.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Reino da Sardenha?',
        optionsPt: [
          'Apesar do nome insular, seu núcleo político, econômico e militar ficava em Turim (no Piemonte continental), e sob o rei Vítor Emanuel II e o primeiro-ministro Cavour liderou o Risorgimento que criou o Reino da Itália em 1861.',
          'Compreendia apenas a ilha da Sicília e Nápoles.',
          'Foi conquistado e anexado pela Suíça em 1861.',
          'Tinha Roma como capital desde 1720.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais duas regiões transalpinas históricas da Casa de Saboia o Reino da Sardenha cedeu à França de Napoleão III pelo Tratado de Turim (1860) em troca do apoio militar francês contra a Áustria?',
        optionsPt: ['Saboia e Nice', 'Córsega e Alsácia', 'Veneza e Trieste', 'Mônaco e Gênova'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual constituição liberal outorgada pelo rei sardo Carlos Alberto em 1848 tornou-se mais tarde a lei fundamental de todo o Reino da Itália unificado até 1946?',
        optionsPt: ['Estatuto Albertino', 'Carta de Milão', 'Código de Nápoles', 'Pacto do Pó'],
        correctIndex: 0
      }
    }
  },

  // ================= SÉCULO XX (9) =================
  {
    id: 'urss',
    namePt: 'União Soviética (URSS)',
    aliases: ['URSS', 'União das Repúblicas Socialistas Soviéticas', 'CCCP', 'Uniao Sovietica'],
    era: 'Século XX', startYear: 1922, endYear: 1991, difficulty: 'facil',
    capital: 'Moscou', capitalCoords: [55.7558, 37.6173],
    fallbackColors: ['#dc2626', '#facc15'],
    emblemDescription: 'Foice e martelo dourados cruzados sobre o globo terrestre iluminado pelo sol, emoldurados por espigas de trigo envoltas em quinze fitas vermelhas com o lema nas línguas das 15 repúblicas e estrela no topo.',
    successorCountryIds: ['RUS', 'UKR', 'BLR', 'MDA', 'EST', 'LVA', 'LTU', 'GEO', 'ARM', 'AZE', 'KAZ', 'UZB', 'TKM', 'KGZ', 'TJK'],
    historicalRivals: ['Alemanha Nazista (Segunda Guerra Mundial)', 'Estados Unidos e OTAN (Guerra Fria)'],
    governmentAndCurrency: { governmentPt: 'República Federal Socialista de Partido Único (Soviete Supremo e PCUS)', currencyPt: 'Rublo soviético (SUR / руб.)' },
    landmark: ['Kremlin de Moscou e Monumento aos Conquistadores do Espaço', 'Sede do governo soviético na Praça Vermelha e o obelisco de titânio de 107 metros celebrando o lançamento do Sputnik e o voo de Yuri Gagarin.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg/800px-Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a União Soviética (URSS)?',
        optionsPt: [
          'Cobrindo 22,4 milhões de km² (um sexto das terras emersas do globo) através de 15 repúblicas federadas, lançou o primeiro satélite artificial (Sputnik 1, 1957) e o primeiro ser humano ao espaço (Yuri Gagarin, 1961).',
          'Era formada por apenas cinco repúblicas.',
          'Incluía formalmente a Polônia, a Hungria e a Alemanha Oriental como repúblicas internas da URSS.',
          'Dissolveu-se em 1979.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em quantos Estados soberanos independentes a União Soviética se dividiu quando foi formalmente dissolvida em dezembro de 1991?',
        optionsPt: ['15 países independentes', '7 países independentes', '22 países independentes', '4 países independentes'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quais duas palavras russas definiram as políticas de "abertura/transparência" e "reestruturação" econômica introduzidas pelo último líder soviético Mikhail Gorbachev a partir de 1985?',
        optionsPt: ['Glasnost e Perestroika', 'Duma e Zemstvo', 'Sputnik e Mir', 'Kolkhoz e NEP'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'iugoslavia',
    namePt: 'Iugoslávia',
    aliases: ['República Socialista Federativa da Iugoslávia', 'Jugoslávia', 'Iugoslavia'],
    era: 'Século XX', startYear: 1918, endYear: 1992, difficulty: 'facil',
    capital: 'Belgrado', capitalCoords: [44.8125, 20.4612],
    fallbackColors: ['#1d4ed8', '#dc2626'],
    emblemDescription: 'Seis tochas ardentes unindo-se em uma única chama (representando as seis repúblicas federadas) cercadas por feixes de trigo com a data 29.XI.1943 sob estrela vermelha orlada de ouro.',
    successorCountryIds: ['SRB', 'HRV', 'BIH', 'SVN', 'MKD', 'MNE', 'XKX'],
    historicalRivals: ['Potências do Eixo (guerrilha Partisan 1941–1945)', 'Tensões com o Bloco Soviético após a ruptura Tito-Stalin de 1948'],
    governmentAndCurrency: { governmentPt: 'Monarquia (1918–1941) e República Socialista Federativa de seis repúblicas (1945–1992)', currencyPt: 'Dinar iugoslavo (YUD)' },
    landmark: ['Palácio da Federação em Nova Belgrado e Monumentos Brutalistas (Spomeniks)', 'Arquitetura modernista balcânica da capital federal na confluência do Sava e do Danúbio.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Palace_of_Serbia_New_Belgrade.jpg/800px-Palace_of_Serbia_New_Belgrade.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Iugoslávia?',
        optionsPt: [
          'Seu nome significa literalmente "Terra dos Eslavos do Sul"; sob o marechal Josip Broz Tito rompeu com Stalin em 1948, mantendo autonomia própria fora do Pacto de Varsóvia e liderando o Movimento dos Países Não Alinhados.',
          'Fazia parte integrante do Pacto de Varsóvia durante toda a Guerra Fria.',
          'Incluía a Bulgária e a Albânia como suas repúblicas.',
          'Nunca sediou Jogos Olímpicos de Inverno (sediou Sarajevo 1984!).'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais eram as seis repúblicas constituintes que formavam a República Socialista Federativa da Iugoslávia entre 1945 e 1991?',
        optionsPt: [
          'Sérvia, Croácia, Bósnia e Herzegovina, Eslovênia, Macedônia e Montenegro',
          'Sérvia, Bulgária, Romênia, Albânia, Croácia e Grécia',
          'Croácia, Eslováquia, Eslovênia, Hungria, Sérvia e Moldávia',
          'Bósnia, Dalmácia, Trácia, Valáquia, Sérvia e Kosovo'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome oficial do país entre sua fundação em dezembro de 1918 (após a Primeira Guerra Mundial) e a adoção oficial do nome "Reino da Iugoslávia" em 1929?',
        optionsPt: ['Reino dos Sérvios, Croatas e Eslovenos', 'Confederação do Adriático', 'Império Balcânico', 'República Ilíria'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'tchecoslovaquia',
    namePt: 'Tchecoslováquia',
    aliases: ['Checoslováquia', 'Československo', 'Tchecoslovaquia'],
    era: 'Século XX', startYear: 1918, endYear: 1992, difficulty: 'facil',
    capital: 'Praga', capitalCoords: [50.0755, 14.4378],
    fallbackColors: ['#1d4ed8', '#dc2626'],
    emblemDescription: 'O Leão Branco coroado de duas caudas da Boêmia carregando no peito o escudo eslovaco com a cruz patriarcal sobre o Monte Kriváň.',
    successorCountryIds: ['CZE', 'SVK'],
    historicalRivals: ['Alemanha Nazista (Acordo de Munique e ocupação 1938–1945)', 'Intervenção do Pacto de Varsóvia em 1968'],
    governmentAndCurrency: { governmentPt: 'República Parlamentarista (1918–1938; 1990–1992) e República Socialista (1948–1989)', currencyPt: 'Coroa tchecoslovaca (Kčs)' },
    landmark: ['Praça Venceslau e Castelo de Praga', 'Avenida histórica de Praga que foi palco da Primavera de Praga em 1968 e das manifestações pacíficas da Revolução de Veludo em 1989.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Wenceslas_Square_Prague.jpg/800px-Wenceslas_Square_Prague.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Tchecoslováquia?',
        optionsPt: [
          'Nascida em outubro de 1918 da dissolução do Império Austro-Húngaro sob Tomáš Garrigue Masaryk, foi a única democracia parlamentar ininterrupta da Europa Central no entreguerras e dissolveu-se pacificamente à meia-noite de 31 de dezembro de 1992.',
          'Separou-se por meio de uma guerra civil armada nos anos 1990.',
          'Tinha Bratislava como única capital federal.',
          'A bandeira tchecoslovaca foi abandonada por ambos os países sucessores (a Tchéquia manteve exatamente o mesmo desenho!).'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como ficou conhecido o movimento reformista de abertura política ("socialismo com face humana") liderado por Alexander Dubček em 1968, interrompido pelas tropas do Pacto de Varsóvia?',
        optionsPt: ['Primavera de Praga', 'Outono da Boêmia', 'Abertura dos Tatras', 'Pacto de Brno'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que a bandeira atual da Tchéquia é visualmente idêntica à histórica bandeira da Tchecoslováquia (criada em 1920 com o triângulo azul representando a Eslováquia)?',
        optionsPt: [
          'Embora o acordo de dissolução de 1992 vedasse que qualquer dos dois novos Estados usasse os símbolos comuns, a Tchéquia acabou mantendo a bandeira histórica enquanto a Eslováquia adotou seu próprio tricolor com brasão.',
          'Porque a Eslováquia nunca fez parte da união.',
          'Por exigência da ONU.',
          'Porque o triângulo azul representava o Mar Báltico.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'alemanha-oriental',
    namePt: 'Alemanha Oriental (RDA)',
    aliases: ['República Democrática Alemã', 'RDA', 'DDR'],
    era: 'Século XX', startYear: 1949, endYear: 1990, difficulty: 'facil',
    capital: 'Berlim Oriental', capitalCoords: [52.5219, 13.4132],
    fallbackColors: ['#111827', '#dc2626'],
    emblemDescription: 'Um martelo (operários) e um compasso (intelectuais e engenheiros) dourados cercados por uma coroa de espigas de centeio (camponeses) envolta pela fita preta, vermelha e dourada.',
    successorCountryIds: ['DEU'],
    historicalRivals: ['Alemanha Ocidental (RFA) e Bloco Ocidental da OTAN na Guerra Fria'],
    governmentAndCurrency: { governmentPt: 'República Socialista do Pacto de Varsóvia (Volkskammer e SED)', currencyPt: 'Marco da Alemanha Oriental (Ostmark / DDM)' },
    landmark: ['Torre de TV de Berlim (Fernsehturm) em Alexanderplatz e Portão de Brandemburgo', 'Torre de telecomunicações de 368 metros erguida pela RDA em 1969 em Berlim Oriental, até hoje a estrutura mais alta da Alemanha.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Berlin_Fernsehturm_Alexanderplatz.jpg/800px-Berlin_Fernsehturm_Alexanderplatz.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Alemanha Oriental (RDA)?',
        optionsPt: [
          'Existiu entre outubro de 1949 e outubro de 1990 na antiga zona de ocupação soviética; até 1959 usou a mesma bandeira tricolor da Alemanha Ocidental, adicionando depois o emblema do martelo, compasso e centeio no centro.',
          'Ficava localizada na região do Reno e da Baviera.',
          'Tinha Bonn como sua capital.',
          'O Muro de Berlim foi erguido em 1945 e derrubado em 1975.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual compacto automóvel feito com carroceria de plástico duro reforçado com algodão (Duroplast) e motor de dois tempos tornou-se o ícone cotidiano mais famoso da Alemanha Oriental?',
        optionsPt: ['Trabant ("Trabi")', 'Fusca de Wolfsburg', 'Fiat 500', 'Citroën 2CV'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que noite histórica de 1989 os postos de passagem do Muro de Berlim (construído pela RDA em agosto de 1961) foram abertos à população, precipitando o fim da Guerra Fria e a reunificação alemã onze meses depois?',
        optionsPt: ['9 de novembro de 1989', '1º de maio de 1985', '25 de dezembro de 1991', '17 de junho de 1953'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-etiope',
    namePt: 'Império Etíope',
    aliases: ['Abissínia', 'Império da Abissínia', 'Imperio Etiope'],
    era: 'Século XX', startYear: 1270, endYear: 1974, difficulty: 'medio',
    capital: 'Gondar / Adis Abeba', capitalCoords: [9.032, 38.7469],
    fallbackColors: ['#15803d', '#facc15'],
    emblemDescription: 'O Leão Conquistador da Tribo de Judá dourado usando a coroa imperial etíope e carregando um estandarte cruciforme com fitas verde, amarela e vermelha.',
    successorCountryIds: ['ETH', 'ERI'],
    historicalRivals: ['Reino da Itália (1895–1896 e invasão fascista 1935–1941)', 'Sultanato de Adal', 'Sudão Mahdista'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Salomônica (Negusa Nagast — "Rei dos Reis")', currencyPt: 'Táler de Maria Teresa de prata e Dólar / Birr imperial etíope' },
    landmark: ['Recinto Real de Fasil Ghebbi em Gondar', 'Conjunto de castelos e palácios amuralhados do século XVII fundado pelo imperador Fasilides ao norte do Lago Tana, apelidado de "Camelot da África".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fasil_Ghebbi_Gondar_Ethiopia.jpg/800px-Fasil_Ghebbi_Gondar_Ethiopia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Etíope (Abissínia)?',
        optionsPt: [
          'Governado pela Dinastia Salomônica de 1270 até 1974, foi o único Estado nativo africano (ao lado da Libéria) a resistir vitoriosamente à Partilha da África no século XIX e membro africano fundador da Liga das Nações e da ONU.',
          'Foi uma colônia alemã até 1918.',
          'Nunca teve representação na Liga das Nações.',
          'Foi abolido no século XVIII.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual foi o último imperador da Etiópia (coroado em 1930, nascido Tafari Makonnen), cujo discurso na Liga das Nações em 1936 tornou-se célebre e cujo título pré-coroação ("Ras Tafari") inspirou o movimento Rastafári na Jamaica?',
        optionsPt: ['Haile Selassie I', 'Tewodros II', 'Yohannes IV', 'Lalibela'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quem fundou a nova capital Adis Abeba ("Nova Flor" em amárico) em 1886 e modernizou as comunicações e diplomacia do Império Etíope na virada para o século XX?',
        optionsPt: ['Imperador Menelik II e Imperatriz Taytu Betul', 'Rei Ezana', 'Zera Yacob', 'Mengistu Haile Mariam'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-japones',
    namePt: 'Império Japonês',
    aliases: ['Império do Grande Japão', 'Dai Nippon Teikoku', 'Japão Imperial', 'Imperio Japones'],
    era: 'Século XX', startYear: 1868, endYear: 1947, difficulty: 'facil',
    capital: 'Tóquio', capitalCoords: [35.6852, 139.7528],
    fallbackColors: ['#ffffff', '#dc2626'],
    emblemDescription: 'O Crisântemo Imperial dourado de dezesseis pétalas (Kikumon) combinado ao pavilhão militar e naval do Sol Nascente de dezesseis raios vermelhos.',
    successorCountryIds: ['JPN', 'KOR', 'PRK', 'TWN', 'RUS'],
    historicalRivals: ['Dinastia Qing (1894–1895)', 'Império Russo (1904–1905)', 'Aliados da Segunda Guerra Mundial (EUA, China, Reino Unido, URSS)'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Constitucional Meiji / Militarismo Showa', currencyPt: 'Iene imperial japonês (¥)' },
    landmark: ['Palácio Imperial de Tóquio e Santuário Meiji', 'Antigo recinto do Castelo de Edo convertido na residência imperial após a transferência da corte de Quioto para Tóquio em 1868–1869.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tokyo_Imperial_Palace_Nijubashi.jpg/800px-Tokyo_Imperial_Palace_Nijubashi.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Japonês (1868–1947)?',
        optionsPt: [
          'Inaugurado pela Restauração Meiji, industrializou-se em poucas décadas, surpreendeu o mundo ao derrotar o Império Russo em 1905 e encerrou seu caráter imperial expansionista com a rendição de 1945 e a Constituição pacifista de 1947.',
          'Lutou ao lado da Alemanha na Primeira Guerra Mundial (na verdade, lutou ao lado dos Aliados em 1914–1918!).',
          'Nunca controlou Taiwan nem a Península Coreana.',
          'Aboliu a figura do Imperador em 1947.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais foram os três sucessivos reinados imperiais (eras) que abrangeram o período do Império do Japão entre 1868 e 1947?',
        optionsPt: ['Eras Meiji, Taisho e primeira metade da Era Showa', 'Eras Edo, Heisei e Reiwa', 'Eras Nara, Heian e Muromachi', 'Eras Asuka e Azuchi'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual batalha naval de maio de 1905 sob o comando do Almirante Togo Heihachiro aniquilou a Frota Russa do Báltico, marcando a primeira vitória contemporânea de uma potência asiática sobre um grande império europeu?',
        optionsPt: ['Batalha de Tsushima', 'Batalha de Midway', 'Batalha do Mar de Coral', 'Batalha de Leyte'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'vietna-do-sul',
    namePt: 'Vietnã do Sul',
    aliases: ['República do Vietnã', 'Vietname do Sul', 'Vietna do Sul'],
    era: 'Século XX', startYear: 1955, endYear: 1975, difficulty: 'medio',
    capital: 'Saigon (atual Cidade de Ho Chi Minh)', capitalCoords: [10.7769, 106.7009],
    fallbackColors: ['#facc15', '#dc2626'],
    emblemDescription: 'Escudo dourado com três faixas vermelhas verticais (as três regiões históricas Tonquim, Annam e Cochinchina) envolto pelo dragão azul imperial entre nuvens.',
    successorCountryIds: ['VNM'],
    historicalRivals: ['Vietnã do Norte (República Democrática do Vietnã) e Frente Nacional de Libertação (Viet Cong)'],
    governmentAndCurrency: { governmentPt: 'República Presidencialista Anticomunista', currencyPt: 'Dong sul-vietnamita' },
    landmark: ['Palácio da Independência (Palácio da Reunificação) em Saigon', 'Edifício modernista projetado pelo arquiteto Ngô Viết Thụ em Saigon, sede presidencial da República do Vietnã até abril de 1975.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Independence_Palace_Saigon_Vietnam.jpg/800px-Independence_Palace_Saigon_Vietnam.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Vietnã do Sul (1955–1975)?',
        optionsPt: [
          'Situado ao sul da zona desmilitarizada do Paralelo 17° Norte após os Acordos de Genebra de 1954, tinha capital em Saigon e usava a bandeira amarela com três listras horizontais vermelhas.',
          'Ficava ao norte do Paralelo 17, fazendo fronteira com a China.',
          'Tinha Hanói como sua capital.',
          'Unificou-se pacificamente sem conflito militar em 1960.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simbolizavam originalmente as três finas listras vermelhas sobre o campo amarelo da bandeira adotada pelo Estado/República do Vietnã?',
        optionsPt: [
          'O sangue comum unindo as três regiões históricas do Vietnã: Norte (Tonquim), Centro (Annam) e Sul (Cochinchina).',
          'Os três rios da Tailândia.',
          'As três dinastias francesas.',
          'As três colinas de Saigon.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que data ocorreu a Queda de Saigon, encerrando a Guerra do Vietnã e levando à reunificação formal do país no ano seguinte?',
        optionsPt: ['30 de abril de 1975', '2 de setembro de 1945', '7 de maio de 1954', '9 de novembro de 1989'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'republica-arabe-unida',
    namePt: 'República Árabe Unida',
    aliases: ['RAU', 'União Egito-Síria', 'Republica Arabe Unida'],
    era: 'Século XX', startYear: 1958, endYear: 1971, difficulty: 'dificil',
    capital: 'Cairo', capitalCoords: [30.0444, 31.2357],
    fallbackColors: ['#dc2626', '#15803d'],
    emblemDescription: 'A Águia Dourada de Saladino trazendo no peito o escudo tricolor vermelho, branco e preto com duas estrelas verdes verticais representando Egito e Síria.',
    successorCountryIds: ['EGY', 'SYR'],
    historicalRivals: ['Israel', 'Monarquias Conservadoras Regionais na Guerra Fria Árabe'],
    governmentAndCurrency: { governmentPt: 'República Presidencialista Pan-Arabista Unitária sob Gamal Abdel Nasser', currencyPt: 'Libra egípcia (Região Sul) e Libra síria (Região Norte)' },
    landmark: ['Torre do Cairo e Alta Barragem de Assuã', 'Torre em treliça de lótus de 187 metros inaugurada em 1961 na ilha de Gezira, símbolo arquitetônico da era Nasser e da República Árabe Unida.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Cairo_Tower_Egypt.jpg/800px-Cairo_Tower_Egypt.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República Árabe Unida (RAU)?',
        optionsPt: [
          'Proclamada em fevereiro de 1958 como união política soberana entre o Egito e a Síria no auge do pan-arabismo nasserista; mesmo após a saída da Síria em 1961, o Egito manteve oficialmente o nome "República Árabe Unida" até 1971.',
          'Uniu a Arábia Saudita, o Omã e o Catar.',
          'Tinha Beirute como capital federal.',
          'Existiu antes da Primeira Guerra Mundial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual país readotou em 1980 (até 2024) exatamente a bandeira vermelha, branca e preta com duas estrelas verdes criada originalmente para a República Árabe Unida em 1958?',
        optionsPt: ['Síria', 'Marrocos', 'Tunísia', 'Argélia'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual crise internacional de 1956, desencadeada pela nacionalização de uma via marítima vital, elevou enormemente o prestígio de Gamal Abdel Nasser no mundo árabe dois anos antes da criação da RAU?',
        optionsPt: ['Crise de Suez (nacionalização do Canal de Suez)', 'Guerra Irã-Iraque', 'Revolta Árabe de 1916', 'Acordos de Camp David'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'iemen-do-sul',
    namePt: 'Iêmen do Sul',
    aliases: ['República Democrática Popular do Iêmen', 'Iémen do Sul', 'RDPI'],
    era: 'Século XX', startYear: 1967, endYear: 1990, difficulty: 'dificil',
    capital: 'Áden', capitalCoords: [12.7855, 45.0187],
    fallbackColors: ['#38bdf8', '#dc2626'],
    emblemDescription: 'A Águia de Saladino trazendo no peito o escudo tricolor com o chevron azul-celeste e estrela vermelha da Revolução de Áden.',
    successorCountryIds: ['YEM'],
    historicalRivals: ['Iêmen do Norte (conflitos fronteiriços de 1972 e 1979 antes da unificação)', 'Sultanato de Omã (Rebelião de Dhofar)'],
    governmentAndCurrency: { governmentPt: 'República Socialista de Partido Único', currencyPt: 'Dinar sul-iemenita' },
    landmark: ['Cisternas de Tawila na Cratera de Áden e Shibam em Hadramaute', 'Antigo sistema hidráulico escavado na rocha vulcânica acima do porto estratégico de Áden, escala histórica entre Suez e Bombaim.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Shibam_Wadi_Hadhramaut_Yemen.jpg/800px-Shibam_Wadi_Hadhramaut_Yemen.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Iêmen do Sul (1967–1990)?',
        optionsPt: [
          'Nascido do fim do domínio colonial britânico em Áden em 1967, foi o único Estado oficialmente marxista-leninista da história do mundo árabe, unificando-se com o Iêmen do Norte em maio de 1990.',
          'Ficava localizado no norte da Península Arábica, fazendo fronteira com o Iraque.',
          'Tinha Sanaa como capital.',
          'Não possuía acesso ao mar nem ilhas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o porto natural de Áden, capital do Iêmen do Sul, teve enorme importância estratégica global entre 1839 e 1967?',
        optionsPt: [
          'Servia como principal estação de abastecimento naval de carvão e combustível na rota marítima entre a Europa (via Canal de Suez) e a Índia/Ásia.',
          'Era o único porto exportador de diamantes da Arábia.',
          'Controlava o Estreito de Gibraltar.',
          'Sediava o Parlamento Otomano.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em qual ano (o mesmo ano da reunificação da Alemanha!) o Iêmen do Sul e a República Árabe do Iêmen (Iêmen do Norte) fundiram-se para formar a atual República do Iêmen?',
        optionsPt: ['1990 (22 de maio de 1990)', '1975', '2003', '1962'],
        correctIndex: 0
      }
    }
  }
];
