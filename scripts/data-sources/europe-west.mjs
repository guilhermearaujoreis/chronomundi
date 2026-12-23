// 23 Países Soberanos da Europa Ocidental, Meridional e Nórdica
export const EUROPE_WEST_COUNTRIES = [
  {
    id: 'AND', iso2: 'AD', numericId: '020',
    namePt: 'Andorra', aliases: ['Principado de Andorra'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Andorra-a-Velha', capitalCoords: [42.5063, 1.5218],
    neighbors: ['FRA', 'ESP'],
    areaKm2: 468, population: 80088, gdpPerCapita: 46545,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Andorra-a-Velha', 'Escaldes-Engordany', 'Encamp', 'Sant Julià de Lòria'],
    topLanguages: ['Catalão'],
    samplePhrase: ['Bon dia! Benvinguts a les valls d’Andorra.', 'Bom dia! Bem-vindos aos vales de Andorra.', 'Catalão'],
    fallbackColors: ['#0018a8', '#d0103a'],
    emblemDescription: 'Escudo esquartelado exibindo a mitra e o báculo do Bispo de Urgel, três barras de Foix, quatro barras da Catalunha e duas vacas vermelhas de Béarn, com lema "Virtus Unita Fortior".',
    landmark: ['Igreja Românica de Santa Coloma e Vale de Madriu-Perafita-Claror', 'Templo pré-românico com campanário circular lombardo do século XII em meio aos vales glaciais pirenaicos.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Santa_Coloma_d%27Andorra.jpg/800px-Santa_Coloma_d%27Andorra.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Andorra?',
        optionsPt: [
          'É o único Estado soberano do mundo cujo idioma oficial exclusivo na Constituição é o catalão.',
          'É banhada pelo Mar Mediterrâneo a leste.',
          'É uma república presidencialista que integra a União Europeia desde 1957.',
          'Sua capital situa-se abaixo do nível do mar.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual cadeia montanhosa fica encravado o Principado de Andorra, fazendo de Andorra-a-Velha a capital mais alta da Europa (1.023 m)?',
        optionsPt: ['Alpes Dináricos', 'Pireneus', 'Apeninos', 'Cárpatos'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Desde os acordos feudais ("Pareatges") de 1278, quais duas autoridades exercem conjuntamente o cargo de copríncipes chefes de Estado de Andorra?',
        optionsPt: [
          'O Rei da Espanha e o Papa',
          'O Bispo de Urgel e o Presidente da França',
          'O Grão-Duque de Luxemburgo e o Príncipe de Mônaco',
          'O Rei da Bélgica e o Arcebispo de Toledo'
        ],
        correctIndex: 1
      }
    }
  },
  {
    id: 'AUT', iso2: 'AT', numericId: '040',
    namePt: 'Áustria', aliases: ['República da Áustria', 'Austria'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Viena', capitalCoords: [48.2082, 16.3738],
    neighbors: ['DEU', 'CZE', 'SVK', 'HUN', 'SVN', 'ITA', 'CHE', 'LIE'],
    areaKm2: 83871, population: 9132383, gdpPerCapita: 56506,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Viena', 'Graz', 'Linz', 'Salzburgo'],
    topLanguages: ['Alemão'],
    samplePhrase: ['Servus! Grüß Gott in Österreich!', 'Olá! Saudações cordiais na Áustria!', 'Alemão'],
    fallbackColors: ['#ed2939', '#ffffff'],
    emblemDescription: 'Águia negra unicéfala coroada com muralha cívica, escudo vermelho-branco-vermelho no peito, segurando foice e martelo dourados com correntes rompidas nos pés.',
    landmark: ['Palácio de Schönbrunn', 'Antiga residência imperial barroca de verão da dinastia Habsburgo em Viena, cercada por jardins formais e a Gloriette.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Schloss_Sch%C3%B6nbrunn_Wien_2014.jpg/800px-Schloss_Sch%C3%B6nbrunn_Wien_2014.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Áustria?',
        optionsPt: [
          'Possui acesso direto ao Mar Adriático pelo porto de Trieste.',
          'Mais de 60% do seu território é ocupado pelas cadeias dos Alpes Orientais.',
          'Adotou o franco suíço como moeda oficial em 2002.',
          'Faz fronteira apenas com três países.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Em qual cidade austríaca nasceu o compositor clássico Wolfgang Amadeus Mozart em 1756?',
        optionsPt: ['Innsbruck', 'Klagenfurt', 'Salzburgo', 'Bregenz'],
        correctIndex: 2
      },
      history: {
        questionPt: 'O que simbolizam as correntes metálicas quebradas presas às garras da águia no brasão da Áustria, adicionadas em 1945?',
        optionsPt: [
          'O fim da servidão feudal na Idade Média.',
          'A libertação da Áustria da anexação nazista (Anschluss) após a Segunda Guerra Mundial.',
          'A separação amigável da Suíça.',
          'A abertura das rotas comerciais alpinas.'
        ],
        correctIndex: 1
      }
    }
  },
  {
    id: 'BEL', iso2: 'BE', numericId: '056',
    namePt: 'Bélgica', aliases: ['Reino da Bélgica', 'Belgica'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Bruxelas', capitalCoords: [50.8503, 4.3517],
    neighbors: ['NLD', 'DEU', 'LUX', 'FRA'],
    areaKm2: 30528, population: 11822592, gdpPerCapita: 53475,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Antuérpia', 'Gante', 'Charleroi', 'Bruxelas'],
    topLanguages: ['Neerlandês', 'Francês', 'Alemão'],
    samplePhrase: ['Goedendag! Bonjour et bienvenue chez nous!', 'Bom dia! Olá e bem-vindo à nossa terra!', 'Neerlandês e Francês'],
    fallbackColors: ['#000000', '#fae042'],
    emblemDescription: 'Escudo negro com o Leão de Brabante dourado rampante de garras e língua vermelhas sob manto real de arminho, coroa e a divisa "L’Union Fait La Force".',
    landmark: ['Grand-Place de Bruxelas e Atomium', 'Praça central gótica e barroca das antigas corporações mercantis de Bruxelas, Patrimônio Mundial da UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Brussels_Grand_Place_Town_Hall.jpg/800px-Brussels_Grand_Place_Town_Hall.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Bélgica?',
        optionsPt: [
          'Possui três línguas oficiais constitucionais (neerlandês, francês e alemão) e sedia instituições centrais da União Europeia e da OTAN.',
          'É uma república sem litoral cercada pela França e Alemanha.',
          'Não faz fronteira com Luxemburgo.',
          'Foi fundada após a Primeira Guerra Mundial em 1919.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cidade portuária belga na região de Flandres é historicamente o maior centro mundial de lapidação e comércio de diamantes?',
        optionsPt: ['Liège', 'Namur', 'Antuérpia', 'Mons'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em 1830, a Revolução Belga levou à independência do país ao separar-se de qual reino criado no Congresso de Viena?',
        optionsPt: ['Reino Unido dos Países Baixos', 'Império Austríaco', 'Reino da Dinamarca', 'Confederação Helvética'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CYP', iso2: 'CY', numericId: '196',
    namePt: 'Chipre', aliases: ['República de Chipre'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Nicósia', capitalCoords: [35.1856, 33.3823],
    neighbors: ['TUR', 'GRC', 'LBN', 'SYR'],
    areaKm2: 9251, population: 1260138, gdpPerCapita: 34701,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Nicósia', 'Limassol', 'Larnaca', 'Pafos'],
    topLanguages: ['Grego', 'Turco'],
    samplePhrase: ['Καλώς ορίσατε στην Κύπρο!', 'Sejam muito bem-vindos a Chipre!', 'Grego'],
    fallbackColors: ['#d47600', '#ffffff'],
    emblemDescription: 'Escudo amarelo-cobre (simbolizando os antigos depósitos de minério de cobre da ilha) com uma pomba branca segurando ramo de oliveira e o ano 1960.',
    landmark: ['Sítio Arqueológico de Pafos e Rocha de Afrodite', 'Ruínas greco-romanas com mosaicos preservados e os Túmulos dos Reis na costa sudoeste cipriota.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Petra_tou_Romiou_Cyprus.jpg/800px-Petra_tou_Romiou_Cyprus.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Chipre?',
        optionsPt: [
          'Junto com Kosovo, é um dos únicos dois países que exibem a silhueta geográfica de seu próprio território na bandeira nacional.',
          'É a menor ilha do Mar Egeu.',
          'Está ligada à Turquia por uma ponte rodoviária.',
          'Utiliza a libra esterlina como moeda oficial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual elemento químico da tabela periódica o nome latino ("cuprum") deriva diretamente do nome antigo da ilha de Chipre?',
        optionsPt: ['Cromo', 'Cobre', 'Cobalto', 'Cálcio'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que Nicósia é considerada a última capital dividida por uma zona tampão da ONU ("Linha Verde") na Europa?',
        optionsPt: [
          'Devido à divisão entre as partes greco-cipriota e turco-cipriota desde a crise e intervenção de 1974.',
          'Porque metade da cidade pertence legalmente ao Egito.',
          'Por causa de um muro construído pelos cruzados venezianos.',
          'Devido a um tratado franco-britânico de 1918.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'DNK', iso2: 'DK', numericId: '208',
    namePt: 'Dinamarca', aliases: ['Reino da Dinamarca'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Copenhague', capitalCoords: [55.6761, 12.5683],
    neighbors: ['DEU', 'SWE', 'NOR', 'CAN'],
    areaKm2: 42952, population: 5946952, gdpPerCapita: 67967,
    currency: ['Coroa dinamarquesa', 'DKK', 'kr'],
    topCities: ['Copenhague', 'Aarhus', 'Odense', 'Aalborg'],
    topLanguages: ['Dinamarquês'],
    samplePhrase: ['Hej og velkommen! Lad os hygge os.', 'Olá e bem-vindo! Vamos curtir um momento aconchegante.', 'Dinamarquês'],
    fallbackColors: ['#c8102e', '#ffffff'],
    emblemDescription: 'Escudo dourado com três leões azuis passantes coroados cercados por nove corações vermelhos (folhas de nenúfar), encimado pela coroa real de Cristiano V.',
    landmark: ['Porto de Nyhavn e Castelo de Kronborg', 'Canal histórico do século XVII com fachadas coloridas em Copenhague e a fortaleza renascentista de Elsinore celebrizada em Hamlet.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Nyhavn_Copenhagen.jpg/800px-Nyhavn_Copenhagen.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Dinamarca?',
        optionsPt: [
          'Sua bandeira vermelha e branca (Dannebrog) é reconhecida como a mais antiga bandeira nacional em uso contínuo por um Estado independente.',
          'A capital Copenhague fica na Península da Jutlândia, na fronteira com a Alemanha.',
          'Adotou o Euro em substituição à coroa em 1999.',
          'Possui montanhas acima de 2.000 metros na ilha de Zelândia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual ilha dinamarquesa situa-se a capital Copenhague, conectada à Suécia pela Ponte-Túnel de Øresund?',
        optionsPt: ['Funen', 'Bornholm', 'Zelândia (Sjælland)', 'Lolland'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em junho de 2022, Dinamarca e Canadá encerraram pacificamente a "Guerra do Uísque" ao dividir qual pequena ilha desabitada no Ártico, criando uma fronteira terrestre entre os dois países?',
        optionsPt: ['Ilha de Hans', 'Ilha Jan Mayen', 'Ilha de Baffin', 'Ilha Faroé Sul'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'FIN', iso2: 'FI', numericId: '246',
    namePt: 'Finlândia', aliases: ['República da Finlândia', 'Suomi', 'Finlandia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Helsinque', capitalCoords: [60.1699, 24.9384],
    neighbors: ['SWE', 'NOR', 'RUS', 'EST'],
    areaKm2: 338455, population: 5584264, gdpPerCapita: 53755,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Helsinque', 'Espoo', 'Tampere', 'Vantaa'],
    topLanguages: ['Finlandês', 'Sueco'],
    samplePhrase: ['Tervetuloa Suomeen! Mennään saunaan.', 'Bem-vindo à Finlândia! Vamos à sauna.', 'Finlandês'],
    fallbackColors: ['#003580', '#ffffff'],
    emblemDescription: 'Escudo vermelho com um leão dourado coroado empunhando uma espada reta e pisando sobre um sabre curvo oriental em meio a nove rosas prateadas.',
    landmark: ['Fortaleza Marítima de Suomenlinna', 'Fortaleza costeira do século XVIII distribuída por seis ilhas interligadas na entrada da baía de Helsinque.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Helsinki_Cathedral_in_July_2004.jpg/800px-Helsinki_Cathedral_in_July_2004.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Finlândia?',
        optionsPt: [
          'É conhecida como a "Terra dos Mil Lagos", possuindo na realidade cerca de 188.000 lagos em seu território.',
          'O idioma finlandês pertence ao mesmo ramo germânico do sueco e do norueguês.',
          'Não possui fronteira terrestre com a Rússia.',
          'Nunca fez parte da União Europeia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'A qual família linguística pertencem o finlandês e o estoniano, diferindo da maioria das línguas indo-europeias vizinhas?',
        optionsPt: ['Família céltica', 'Família urálica (fino-úgrica)', 'Família báltica', 'Família eslava'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Entre 1809 e a declaração de independência em dezembro de 1917, a Finlândia constituiu um Grão-Ducado autônomo vinculado a qual império?',
        optionsPt: ['Império Alemão', 'Império Russo', 'Império Britânico', 'Império Austro-Húngaro'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'FRA', iso2: 'FR', numericId: '250',
    namePt: 'França', aliases: ['República Francesa', 'Franca'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Paris', capitalCoords: [48.8566, 2.3522],
    neighbors: ['BEL', 'LUX', 'DEU', 'CHE', 'ITA', 'MCO', 'ESP', 'AND'],
    areaKm2: 551695, population: 68170228, gdpPerCapita: 44460,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Paris', 'Marselha', 'Lyon', 'Toulouse'],
    topLanguages: ['Francês'],
    samplePhrase: ['Bonjour! Enchanté de vous accueillir en France.', 'Bom dia! É um prazer recebê-lo na França.', 'Francês'],
    fallbackColors: ['#002395', '#ed2939'],
    emblemDescription: 'Emblema republicano dourado composto por um feixe de lictor (fasces) com machado, ramos de carvalho e oliveira e pelta com o monograma "RF" (République Française).',
    landmark: ['Torre Eiffel e Monte Saint-Michel', 'Torre de treliça de ferro de 330 metros erguida por Gustave Eiffel para a Exposição Universal de Paris em 1889.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/800px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a França?',
        optionsPt: [
          'Graças aos seus territórios ultramarinos espalhados por vários oceanos, a República Francesa abrange doze fusos horários diferentes.',
          'Seu território metropolitano não tem saída para o Mar Mediterrâneo.',
          'O Monte Branco (Mont Blanc) fica nos Pireneus, na fronteira com a Espanha.',
          'É uma monarquia constitucional desde 1870.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual apelido geométrico os franceses usam frequentemente para se referir ao formato da França Metropolitana?',
        optionsPt: ['O Pentágono', 'O Hexágono (L’Hexagone)', 'A Bota', 'O Trapézio'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual acontecimento em Paris em 14 de julho de 1789 tornou-se o marco simbólico da Revolução Francesa e data nacional do país?',
        optionsPt: ['A Queda da Bastilha', 'A Batalha de Austerlitz', 'O Tratado de Versalhes', 'A Comuna de Lyon'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'DEU', iso2: 'DE', numericId: '276',
    namePt: 'Alemanha', aliases: ['República Federal da Alemanha', 'Deutschland'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Berlim', capitalCoords: [52.52, 13.405],
    neighbors: ['DNK', 'POL', 'CZE', 'AUT', 'CHE', 'FRA', 'LUX', 'BEL', 'NLD'],
    areaKm2: 357588, population: 84482267, gdpPerCapita: 52745,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Berlim', 'Hamburgo', 'Munique', 'Colônia'],
    topLanguages: ['Alemão'],
    samplePhrase: ['Guten Tag! Herzlich willkommen in Deutschland!', 'Bom dia! Seja cordialmente bem-vindo à Alemanha!', 'Alemão'],
    fallbackColors: ['#000000', '#ffce00'],
    emblemDescription: 'Escudo amarelo-ouro exibindo a águia federal negra (Bundesadler) de asas abertas com bico, língua e garras vermelhas.',
    landmark: ['Portão de Brandemburgo e Castelo de Neuschwanstein', 'Arco neoclássico do século XVIII em Berlim que se tornou o símbolo máximo da reunificação alemã em 1989–1990.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/800px-Brandenburger_Tor_abends.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Alemanha?',
        optionsPt: [
          'Faz fronteira terrestre com nove países vizinhos e possui a maior economia nacional da União Europeia.',
          'Não possui litoral marítimo nem no Mar do Norte nem no Mar Báltico.',
          'Sua capital federal permanece em Bonn desde 1990.',
          'O rio Danúbio nasce na Áustria e nunca passa pela Alemanha.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual região montanhosa do sudoeste da Alemanha nasce o Rio Danúbio antes de cruzar dez países até o Mar Negro?',
        optionsPt: ['Floresta Negra (Schwarzwald)', 'Montes Harz', 'Ilha de Rügen', 'Vale do Ruhr'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que data ocorreu oficialmente a Reunificação da Alemanha, integrando os estados da antiga RDA à República Federal?',
        optionsPt: ['8 de maio de 1945', '13 de agosto de 1961', '3 de outubro de 1990', '1 de janeiro de 2000'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'GRC', iso2: 'GR', numericId: '300',
    namePt: 'Grécia', aliases: ['República Helênica', 'Grecia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Atenas', capitalCoords: [37.9838, 23.7275],
    neighbors: ['ALB', 'MKD', 'BGR', 'TUR'],
    areaKm2: 131957, population: 10361295, gdpPerCapita: 22990,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Atenas', 'Tessalônica', 'Patras', 'Heraclião'],
    topLanguages: ['Grego'],
    samplePhrase: ['Γεια σας! Καλημέρα από την Ελλάδα!', 'Olá! Bom dia direto da Grécia!', 'Grego'],
    fallbackColors: ['#0d5eaf', '#ffffff'],
    emblemDescription: 'Escudo azul-celeste com uma cruz grega branca cujos braços tocam as bordas, rodeado por uma coroa de dois ramos de louro.',
    landmark: ['Acrópole de Atenas e Partenon', 'Cidadela rochosa coroada pelo templo dórico em mármore dedicado à deusa Atena no século V a.C.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/The_Parthenon_in_Athens.jpg/800px-The_Parthenon_in_Athens.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Grécia?',
        optionsPt: [
          'As nove listras horizontais da bandeira grega correspondem às nove sílabas do lema histórico "Liberdade ou Morte" (Eleftheria i Thanatos).',
          'Creta é uma ilha independente que não faz parte da Grécia.',
          'O alfabeto latino é o único sistema de escrita oficial do país.',
          'Não possui montanhas acima de 800 metros.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual é a montanha mais alta da Grécia (2.917 m), célebre na mitologia antiga como a morada dos doze deuses?',
        optionsPt: ['Monte Parnaso', 'Monte Olimpo', 'Monte Athos', 'Monte Ida'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em que ano Atenas sediou os primeiros Jogos Olímpicos da Era Moderna, idealizados pelo Barão Pierre de Coubertin?',
        optionsPt: ['1821', '1896', '1924', '1952'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'ISL', iso2: 'IS', numericId: '352',
    namePt: 'Islândia', aliases: ['República da Islândia', 'Islandia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Reykjavík', capitalCoords: [64.1466, -21.9426],
    neighbors: ['NOR', 'GBR', 'DNK'],
    areaKm2: 103000, population: 393600, gdpPerCapita: 78837,
    currency: ['Coroa islandesa', 'ISK', 'kr'],
    topCities: ['Reykjavík', 'Kópavogur', 'Hafnarfjörður', 'Akureyri'],
    topLanguages: ['Islandês'],
    samplePhrase: ['Góðan daginn! Velkomin til Íslands!', 'Bom dia! Sejam bem-vindos à Islândia!', 'Islandês'],
    fallbackColors: ['#02529c', '#dc1e35'],
    emblemDescription: 'Escudo com a bandeira islandesa sustentado pelos quatro espíritos guardiões míticos da ilha (Landvættir): um touro, uma águia-grifo, um dragão e um gigante das rochas sobre basalto.',
    landmark: ['Parque Nacional Þingvellir e Cascata Gullfoss', 'Vale de rifte onde as placas tectônicas norte-americana e eurasiana se separam e onde reuniu-se o antigo parlamento viking.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Skogafoss_Iceland.jpg/800px-Skogafoss_Iceland.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Islândia?',
        optionsPt: [
          'Reykjavík é a capital de Estado soberano situada mais ao norte do planeta, e quase toda a energia elétrica do país vem de fontes geotérmicas e hidrelétricas.',
          'Possui vastas florestas tropicais e exército permanente de 200 mil soldados.',
          'Fica inteiramente acima do Círculo Polar Ártico.',
          'Faz parte da zona do Euro desde 2008.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como funcionam tradicionalmente a maioria dos sobrenomes islandeses (como Jónsson ou Jónsdóttir)?',
        optionsPt: [
          'São patronímicos formados pelo prenome do pai (ou mãe) seguido de "-son" (filho) ou "-dóttir" (filha).',
          'São escolhidos por sorteio estatal aos 18 anos.',
          'Indicam obrigatoriamente a profissão da pessoa.',
          'Deriva todos de cidades dinamarquesas.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Fundado em 930 d.C. nos campos de Þingvellir, como se chama o parlamento nacional da Islândia, um dos mais antigos do mundo?',
        optionsPt: ['Storting', 'Alþingi (Althing)', 'Riksdag', 'Folketing'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'IRL', iso2: 'IE', numericId: '372',
    namePt: 'Irlanda', aliases: ['República da Irlanda', 'Éire'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Dublin', capitalCoords: [53.3498, -6.2603],
    neighbors: ['GBR'],
    areaKm2: 70273, population: 5262382, gdpPerCapita: 103684,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Dublin', 'Cork', 'Limerick', 'Galway'],
    topLanguages: ['Inglês', 'Irlandês'],
    samplePhrase: ['Céad míle fáilte romhat!', 'Cem mil boas-vindas para você!', 'Irlandês'],
    fallbackColors: ['#169b62', '#ff883e'],
    emblemDescription: 'Escudo azul-real exibindo a harpa céltica dourada de Brian Boru com cordas prateadas — o único país do mundo que tem um instrumento musical como brasão oficial.',
    landmark: ['Falésias de Moher', 'Paredões costeiros escarpados que se elevam até 214 metros acima das ondas do Oceano Atlântico no Condado de Clare.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cliffs_of_Moher_Ireland.jpg/800px-Cliffs_of_Moher_Ireland.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Irlanda?',
        optionsPt: [
          'É o único país do mundo cujo símbolo heráldico oficial de Estado é um instrumento musical: a harpa gaélica.',
          'Continua integrando politicamente o Reino Unido da Grã-Bretanha.',
          'Utiliza a libra esterlina em todo o seu território.',
          'Não possui fronteira terrestre com nenhum território.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simboliza a faixa branca central entre o verde e o laranja na bandeira tricolor da Irlanda?',
        optionsPt: [
          'As geleiras eternas das montanhas de Wicklow.',
          'A paz duradoura entre a tradição nacionalista católica (verde) e a tradição unionista protestante (laranja).',
          'A espuma das ondas do Mar da Irlanda.',
          'A neutralidade comercial no Atlântico.'
        ],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual tragédia agrícola entre 1845 e 1849 causou a morte de cerca de um milhão de irlandeses e a emigração em massa de outro milhão?',
        optionsPt: ['A Grande Fome da Batata', 'A Peste da Cevada', 'A Enchente do Rio Shannon', 'O Inverno Sem Verão de 1789'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ITA', iso2: 'IT', numericId: '380',
    namePt: 'Itália', aliases: ['República Italiana', 'Italia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Roma', capitalCoords: [41.9028, 12.4964],
    neighbors: ['FRA', 'CHE', 'AUT', 'SVN', 'SMR', 'VAT'],
    areaKm2: 301340, population: 58761146, gdpPerCapita: 38373,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Roma', 'Milão', 'Nápoles', 'Turim'],
    topLanguages: ['Italiano'],
    samplePhrase: ['Ciao! Benvenuti nel Bel Paese!', 'Olá! Bem-vindos ao Belo País!', 'Italiano'],
    fallbackColors: ['#009246', '#ce2b37'],
    emblemDescription: 'Emblema republicano com a Estrela da Itália branca de cinco pontas sobre uma roda dentada de aço, rodeada por ramos de oliveira e carvalho atados por fita vermelha.',
    landmark: ['Coliseu de Roma', 'Anfiteatro flaviano inaugurado em 80 d.C. no coração de Roma, capaz de receber mais de 50 mil espectadores na Antiguidade.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/800px-Colosseo_2020.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Itália?',
        optionsPt: [
          'Envolve inteiramente dois microestados soberanos enclausurados dentro de seu território: San Marino e Cidade do Vaticano.',
          'A Córsega é a terceira maior ilha pertencente à República Italiana.',
          'Ainda é uma monarquia governada pela Casa de Saboia.',
          'Não possui vulcões ativos na Europa.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais são as duas maiores ilhas do Mar Mediterrâneo, ambas pertencentes à Itália?',
        optionsPt: ['Sicília e Sardenha', 'Creta e Chipre', 'Maiorca e Minorca', 'Elba e Capri'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como é chamado o movimento político e militar do século XIX liderado por figuras como Garibaldi, Cavour e Mazzini que unificou a Itália em 1861?',
        optionsPt: ['Reconquista', 'Risorgimento', 'Quattrocento', ' Belle Époque'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'LIE', iso2: 'LI', numericId: '438',
    namePt: 'Liechtenstein', aliases: ['Principado de Liechtenstein'],
    continent: 'Europa', difficulty: 'dificil',
    capital: 'Vaduz', capitalCoords: [47.141, 9.5209],
    neighbors: ['CHE', 'AUT'],
    areaKm2: 160, population: 39584, gdpPerCapita: 187267,
    currency: ['Franco suíço', 'CHF', 'CHF'],
    topCities: ['Schaan', 'Vaduz', 'Triesen', 'Balzers'],
    topLanguages: ['Alemão'],
    samplePhrase: ['Hoi zäme! Willkomme im Fürstentum!', 'Olá a todos! Bem-vindos ao Principado!', 'Alemão Alemânico'],
    fallbackColors: ['#002b7f', '#ce1126'],
    emblemDescription: 'Brasão principesco esquartelado com águia da Silésia, faixa da Saxônia, Troppau, Rietberg e caça de Jägerndorf, com escudete ouro e vermelho no centro sob manto e coroa.',
    landmark: ['Castelo de Vaduz', 'Fortaleza medieval do século XII empoleirada numa encosta rochosa acima da capital, residência oficial da família principesca de Liechtenstein.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Schloss_Vaduz.jpg/800px-Schloss_Vaduz.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Liechtenstein?',
        optionsPt: [
          'Junto com o Uzbequistão, é um dos únicos dois países "duplamente sem litoral" do mundo (cercado apenas por países que também não têm mar).',
          'Sua cidade mais populosa é Vaduz, com mais de 300 mil moradores.',
          'Utiliza o Euro como moeda oficial em união monetária com a Áustria.',
          'Faz fronteira direta com a Itália e a Alemanha.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual rio alpino forma toda a fronteira ocidental de Liechtenstein com a Suíça?',
        optionsPt: ['Rio Danúbio', 'Rio Reno', 'Rio Ródano', 'Rio Elba'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que Liechtenstein adicionou uma coroa dourada ao canto superior de sua bandeira azul e vermelha em 1937?',
        optionsPt: [
          'Ao descobrir nos Jogos Olímpicos de Berlim de 1936 que sua bandeira civil era idêntica à do Haiti.',
          'Para celebrar a coroação de Napoleão III.',
          'Por exigência da Liga das Nações.',
          'Para homenagear a união aduaneira com a Baviera.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'LUX', iso2: 'LU', numericId: '442',
    namePt: 'Luxemburgo', aliases: ['Grão-Ducado de Luxemburgo'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Luxemburgo', capitalCoords: [49.6116, 6.1319],
    neighbors: ['BEL', 'DEU', 'FRA'],
    areaKm2: 2586, population: 668606, gdpPerCapita: 128259,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Luxemburgo', 'Esch-sur-Alzette', 'Differdange', 'Dudelange'],
    topLanguages: ['Luxemburguês', 'Francês', 'Alemão'],
    samplePhrase: ['Moien! Wëllkomm zu Lëtzebuerg!', 'Olá! Bem-vindo a Luxemburgo!', 'Luxemburguês'],
    fallbackColors: ['#ef3340', '#00a3e0'],
    emblemDescription: 'Escudo listrado de branco e azul-celeste com um leão vermelho rampante de cauda bífida e coroa dourada, envolto por manto de arminho e coroa grão-ducal.',
    landmark: ['Casamatas do Bock e Bairros Antigos de Luxemburgo', 'Rede subterrânea de galerias defensivas escavadas nos penhascos do promontório do Bock acima do rio Alzette.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Luxembourg_Grund_view.jpg/800px-Luxembourg_Grund_view.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Luxemburgo?',
        optionsPt: [
          'É o único Grão-Ducado soberano existente no mundo atualmente e, em 2020, tornou todo o transporte público nacional gratuito.',
          'Possui um porto marítimo no Mar do Norte.',
          'Não é membro fundador da União Europeia.',
          'Tem o neerlandês como única língua oficial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual instituição judicial máxima da União Europeia tem sua sede oficial na cidade de Luxemburgo?',
        optionsPt: ['Banco Central Europeu', 'Tribunal de Justiça da União Europeia', 'Agência Espacial Europeia', 'Conselho Nórdico'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual cidade luxemburguesa deu nome ao acordo assinado em 1985 que aboliu os controles internos de fronteira entre a maioria dos países europeus?',
        optionsPt: ['Vianden', 'Schengen', 'Echternach', 'Clervaux'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'MLT', iso2: 'MT', numericId: '470',
    namePt: 'Malta', aliases: ['República de Malta'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Valeta', capitalCoords: [35.8989, 14.5146],
    neighbors: ['ITA', 'TUN', 'LBY'],
    areaKm2: 316, population: 553214, gdpPerCapita: 37882,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Birkirkara', 'Saint Paul’s Bay', 'Mosta', 'Sliema'],
    topLanguages: ['Maltês', 'Inglês'],
    samplePhrase: ['Merħba f’Malta! Il-ġurnata t-tajba!', 'Bem-vindo a Malta! Tenha um ótimo dia!', 'Maltês'],
    fallbackColors: ['#cf142b', '#ffffff'],
    emblemDescription: 'Escudo bipartido branco e vermelho com a Cruz de Jorge prateada no cantão, encimado por coroa mural de oito torres e ladeado por ramos de oliveira e palma.',
    landmark: ['Cidade Fortificada de Valeta e Templos Megalíticos de Ħaġar Qim', 'Capital barroca planejada pelos Cavaleiros de São João no século XVI e templos pré-históricos mais antigos que as pirâmides do Egito.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Valletta_Skyline_Malta.jpg/800px-Valletta_Skyline_Malta.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Malta?',
        optionsPt: [
          'O idioma maltês é a única língua semítica (aparentada ao árabe) oficial na União Europeia e escrita oficialmente no alfabeto latino.',
          'É uma península ligada ao sul da Sicília.',
          'Valeta é o maior município em população de todo o arquipélago.',
          'Pertenceu ao Império Japonês no século XIX.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais são as três principais ilhas habitadas que formam o arquipélago de Malta?',
        optionsPt: ['Malta, Gozo e Comino', 'Lampedusa, Pantelleria e Linosa', 'Rodes, Cós e Patmos', 'Ibiza, Formentera e Cabrera'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que o rei britânico Jorge VI condecorou coletivamente o povo de Malta com a Cruz de Jorge em 1942 — medalha que hoje estampa a bandeira nacional?',
        optionsPt: [
          'Pela bravura e resistência da população durante o intenso cerco aéreo e naval da Segunda Guerra Mundial.',
          'Pela vitória contra a frota de Cartago nas Guerras Púnicas.',
          'Pela abertura do Canal de Suez.',
          'Pela fundação da Ordem Templária.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MCO', iso2: 'MC', numericId: '492',
    namePt: 'Mônaco', aliases: ['Principado de Mônaco', 'Monaco'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Mônaco', capitalCoords: [43.7384, 7.4246],
    neighbors: ['FRA', 'ITA'],
    areaKm2: 2, population: 36297, gdpPerCapita: 240862,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Monte Carlo', 'La Condamine', 'Fontvieille', 'Monaco-Ville'],
    topLanguages: ['Francês'],
    samplePhrase: ['Bonjour! Bienvenue sur le Rocher de Monaco!', 'Bom dia! Bem-vindo ao Rochedo de Mônaco!', 'Francês'],
    fallbackColors: ['#ce1126', '#ffffff'],
    emblemDescription: 'Escudo fuselado de losangos vermelhos e brancos sustentado por dois frades franciscanos empunhando espadas sob manto de arminho com o lema "Deo Juvante".',
    landmark: ['Palácio do Príncipe e Cassino de Monte Carlo', 'Fortaleza genovesa do século XII transformada em residência dos Grimaldi e o célebre complexo Belle Époque à beira do Mediterrâneo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Monaco_Monte_Carlo_Casino.jpg/800px-Monaco_Monte_Carlo_Casino.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Mônaco?',
        optionsPt: [
          'Com cerca de 2 km², é o segundo menor Estado soberano do mundo (maior apenas que o Vaticano) e o país independente mais densamente povoado.',
          'Está encravado inteiramente dentro da Itália, perto de Gênova.',
          'Não possui saída para o Mar Mediterrâneo.',
          'Sua bandeira é azul-marinho e amarela.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Com qual país asiático Mônaco compartilha uma bandeira bicolor vermelha e branca quase idêntica, diferenciada apenas pela proporção?',
        optionsPt: ['Singapura', 'Indonésia', 'Japão', 'Bahrein'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual dinastia governa Mônaco desde que François Grimaldi capturou a fortaleza disfarçado de monge franciscano em 1297?',
        optionsPt: ['Casa de Bourbon', 'Casa de Grimaldi', 'Casa de Orange-Nassau', 'Casa de Wittelsbach'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'NLD', iso2: 'NL', numericId: '528',
    namePt: 'Países Baixos', aliases: ['Holanda', 'Reino dos Países Baixos', 'Paises Baixos'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Amsterdã', capitalCoords: [52.3676, 4.9041],
    neighbors: ['BEL', 'DEU'],
    areaKm2: 41850, population: 17879488, gdpPerCapita: 61769,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Amsterdã', 'Roterdã', 'Haia', 'Utrecht'],
    topLanguages: ['Neerlandês', 'Frísio'],
    samplePhrase: ['Goedemorgen! Wat gezellig dat je er bent!', 'Bom dia! Que agradável ter você aqui!', 'Neerlandês'],
    fallbackColors: ['#ae1c28', '#21468b'],
    emblemDescription: 'Escudo azul semeado de bilhetes dourados com leão coroado empunhando espada e sete flechas, amparado por dois leões sob manto real e lema "Je Maintiendrai".',
    landmark: ['Moinhos de Kinderdijk e Canais de Amsterdã', 'Conjunto de 19 moinhos de vento históricos do século XVIII construídos para drenar os pôlderes abaixo do nível do mar.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Kinderdijk_Windmills.jpg/800px-Kinderdijk_Windmills.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre os Países Baixos?',
        optionsPt: [
          'Cerca de um quarto do território europeu do país fica abaixo do nível do mar, e o governo e a Corte Internacional funcionam em Haia, embora a capital seja Amsterdã.',
          'Mais da metade do território é ocupada por montanhas acima de 1.500 metros.',
          'Não possui nenhum porto marítimo relevante.',
          'Faz fronteira terrestre na Europa com a Dinamarca.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que atletas e torcedores dos Países Baixos vestem tradicionalmente a cor laranja, embora a bandeira atual seja vermelha, branca e azul?',
        optionsPt: [
          'Em referência à Casa Real de Orange-Nassau e à antiga bandeira histórica (Prinsenvlag).',
          'Em homenagem à produção de laranjas cítricas do norte.',
          'Por exigência do Comitê Olímpico Internacional em 1928.',
          'Para imitar as cores da Flandres belga.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual grande projeto de engenharia hidráulica concluído no século XX fechou o antigo golfo Zuiderzee com o dique Afsluitdijk, criando a província artificial de Flevolândia?',
        optionsPt: ['Obras do Zuiderzee (Zuiderzeewerken)', 'Canal de Kiel', 'Túnel da Mancha', 'Barragem de Assuã'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'NOR', iso2: 'NO', numericId: '578',
    namePt: 'Noruega', aliases: ['Reino da Noruega'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Oslo', capitalCoords: [59.9139, 10.7522],
    neighbors: ['SWE', 'FIN', 'RUS', 'DNK'],
    areaKm2: 385207, population: 5519594, gdpPerCapita: 87925,
    currency: ['Coroa norueguesa', 'NOK', 'kr'],
    topCities: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger'],
    topLanguages: ['Norueguês'],
    samplePhrase: ['Hei og velkommen til Norge! God tur!', 'Olá e bem-vindo à Noruega! Boa viagem!', 'Norueguês'],
    fallbackColors: ['#ba0c2f', '#00205b'],
    emblemDescription: 'Escudo triangular vermelho com um leão dourado coroado erguido segurando o machado prateado de Santo Olavo, encimado pela coroa real.',
    landmark: ['Fiorde de Geiranger (Geirangerfjord)', 'Fiorde profundo em formato de "S" cercado por paredões íngremes e as cachoeiras das Sete Irmãs no oeste norueguês.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Geirangerfjord_Norway.jpg/800px-Geirangerfjord_Norway.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Noruega?',
        optionsPt: [
          'É o país onde é entregue anualmente o Prêmio Nobel da Paz (em Oslo), enquanto os demais prêmios Nobel são entregues em Estocolmo.',
          'É membro pleno da União Europeia e utiliza o Euro desde 1995.',
          'Não possui fronteira terrestre com a Rússia no extremo norte.',
          'Seu território é inteiramente plano, sem fiordes nem montanhas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual arquipélago ártico administrado pela Noruega abriga o Cofre Global de Sementes (Banco Mundial de Sementes), escavado no permafrost?',
        optionsPt: ['Svalbard', 'Lofoten', 'Shetland', 'Nova Zembla'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1905, a Noruega dissolveu pacificamente por plebiscito sua união monárquica pessoal com qual país vizinho?',
        optionsPt: ['Suécia', 'Alemanha', 'Escócia', 'Finlândia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'PRT', iso2: 'PT', numericId: '620',
    namePt: 'Portugal', aliases: ['República Portuguesa'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Lisboa', capitalCoords: [38.7223, -9.1393],
    neighbors: ['ESP', 'MAR'],
    areaKm2: 92212, population: 10525347, gdpPerCapita: 27275,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Lisboa', 'Porto', 'Vila Nova de Gaia', 'Amadora'],
    topLanguages: ['Português'],
    samplePhrase: ['Olá, bom dia! Seja muito bem-vindo a terras lusitanas!', 'Olá, bom dia! Seja muito bem-vindo a terras lusitanas!', 'Português'],
    fallbackColors: ['#006600', '#ff0000'],
    emblemDescription: 'Esfera armilar dourada das navegações sob o escudo branco com cinco quinas azuis e bordadura vermelha com sete castelos dourados, cercada por ramos de louro.',
    landmark: ['Torre de Belém e Mosteiro dos Jerónimos', 'Bastião manuelino do século XVI erguido às margens do rio Tejo em Lisboa, ponto de partida das caravelas dos Descobrimentos.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/800px-Torre_Bel%C3%A9m_April_2009-4a.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Portugal?',
        optionsPt: [
          'Possui uma das fronteiras terrestres mais antigas e estáveis do mundo (Tratado de Alcanizes de 1297) e seu ponto mais alto fica na Ilha do Pico, nos Açores.',
          'É banhado pelo Mar Mediterrâneo ao sul e a leste.',
          'Os arquipélagos da Madeira e dos Açores pertencem à Espanha.',
          'Tornou-se uma república apenas em 1974.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual gênero musical tradicional português, cantado ao som da guitarra portuguesa, foi reconhecido como Patrimônio Imaterial da Humanidade?',
        optionsPt: ['Flamenco', 'Fado', 'Tarantela', 'Chanson'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Como ficou conhecido o movimento militar pacífico de 25 de abril de 1974 que restaurou a democracia em Portugal após décadas do Estado Novo?',
        optionsPt: ['Revolução dos Cravos', 'Revolução do Porto', 'Restauração da Independência', 'Primavera de Coimbra'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SMR', iso2: 'SM', numericId: '674',
    namePt: 'San Marino', aliases: ['Sereníssima República de San Marino', 'São Marinho'],
    continent: 'Europa', difficulty: 'dificil',
    capital: 'Cidade de San Marino', capitalCoords: [43.9366, 12.4463],
    neighbors: ['ITA'],
    areaKm2: 61, population: 33642, gdpPerCapita: 54265,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Dogana', 'Borgo Maggiore', 'Cidade de San Marino', 'Serravalle'],
    topLanguages: ['Italiano'],
    samplePhrase: ['Buongiorno! Benvenuti nella più antica Repubblica!', 'Bom dia! Bem-vindos à mais antiga República!', 'Italiano'],
    fallbackColors: ['#5eb6e4', '#ffffff'],
    emblemDescription: 'Escudo azul exibindo três torres brancas ameada sobre os três picos verdes do Monte Titano com plumas de avestruz, coroa fechada e faixa "Libertas".',
    landmark: ['Três Torres de San Marino no Monte Titano (Guaita, Cesta e Montale)', 'Fortalezas medievais erguidas nos três picos calcários do Monte Titano, retratadas no brasão e na bandeira nacional.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Guaita_Tower_San_Marino.jpg/800px-Guaita_Tower_San_Marino.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre San Marino?',
        optionsPt: [
          'Tradicionalmente fundada em 301 d.C. por um canteiro dálmata, reivindica ser a república constitucional soberana mais antiga do mundo.',
          'Fica encravada dentro do município de Roma, ao lado do Vaticano.',
          'Possui um porto pesqueiro no Mar Adriático.',
          'É governada por um príncipe hereditário vitalício.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como são chamados os dois chefes de Estado eleitos conjuntamente a cada seis meses para presidir San Marino?',
        optionsPt: ['Cônsules do Adriático', 'Capitães-Regentes', 'Doges do Titano', 'Tribunos da Plebe'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que Giuseppe Garibaldi e o movimento de unificação italiana respeitaram a independência de San Marino no século XIX?',
        optionsPt: [
          'Porque a pequena república deu refúgio seguro a Garibaldi e seus seguidores perseguidos em 1849.',
          'Porque San Marino pertencia ao Império Britânico.',
          'Porque possuía uma marinha mercante superior.',
          'Por imposição do Império Otomano.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ESP', iso2: 'ES', numericId: '724',
    namePt: 'Espanha', aliases: ['Reino da Espanha'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Madri', capitalCoords: [40.4168, -3.7038],
    neighbors: ['PRT', 'FRA', 'AND', 'MAR'],
    areaKm2: 505990, population: 48373336, gdpPerCapita: 32677,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Madri', 'Barcelona', 'Valência', 'Sevilha'],
    topLanguages: ['Espanhol', 'Catalão', 'Galego', 'Basco'],
    samplePhrase: ['¡Hola! ¿Qué tal? ¡Bienvenidos a España!', 'Olá! Tudo bem? Bem-vindos à Espanha!', 'Espanhol'],
    fallbackColors: ['#aa151b', '#f1bf00'],
    emblemDescription: 'Escudo esquartelado dos antigos reinos de Castela, Leão, Aragão e Navarra com a romã de Granada na ponta e flores-de-lis no centro, ladeado pelas Colunas de Hércules ("Plus Ultra").',
    landmark: ['Alhambra de Granada e Basílica da Sagrada Família', 'Complexo palaciano mouro nasrida em Granada e o monumental templo modernista projetado por Antoni Gaudí em Barcelona.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg/800px-Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Espanha?',
        optionsPt: [
          'Além da parte peninsular, inclui as Ilhas Baleares no Mediterrâneo, as Ilhas Canárias no Atlântico e as cidades autônomas de Ceuta e Melilha no norte da África.',
          'É uma república federal desde 1978.',
          'O idioma basco (euskera) é um dialeto direto do latim vulgar.',
          'Madri localiza-se na costa mediterrânea.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual montanha vulcânica na ilha de Tenerife (Canárias) é o ponto mais alto de todo o território espanhol (3.715 m)?',
        optionsPt: ['Mulhacén', 'Pico Aneto', 'Pico do Teide', 'Montserrat'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em que ano marcante ocorreu a queda do Reino de Granada pelos Reis Católicos Fernando e Isabel, no mesmo ano da primeira viagem de Colombo às Américas?',
        optionsPt: ['1212', '1492', '1580', '1714'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'SWE', iso2: 'SE', numericId: '752',
    namePt: 'Suécia', aliases: ['Reino da Suécia', 'Suecia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Estocolmo', capitalCoords: [59.3293, 18.0686],
    neighbors: ['NOR', 'FIN', 'DNK'],
    areaKm2: 450295, population: 10536632, gdpPerCapita: 56305,
    currency: ['Coroa sueca', 'SEK', 'kr'],
    topCities: ['Estocolmo', 'Gotemburgo', 'Malmö', 'Uppsala'],
    topLanguages: ['Sueco'],
    samplePhrase: ['Hej! Ska vi ta en fika tillsammans?', 'Olá! Vamos fazer uma pausa para café e doce juntos?', 'Sueco'],
    fallbackColors: ['#006aa7', '#fecc02'],
    emblemDescription: 'Escudo azul com três coroas reais abertas douradas dispostas duas sobre uma ("Tre Kronor"), encimado pela coroa real da Suécia.',
    landmark: ['Cidade Velha de Estocolmo (Gamla Stan) e Museu Vasa', 'Centro histórico insular da capital sueca, construída sobre 14 ilhas onde o Lago Mälaren encontra o Mar Báltico.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Stockholm_Gamla_Stan.jpg/800px-Stockholm_Gamla_Stan.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Suécia?',
        optionsPt: [
          'É o maior e mais populoso dos países nórdicos, e Estocolmo sedia a entrega dos Prêmios Nobel de Física, Química, Medicina, Literatura e Economia.',
          'Adotou o Euro como moeda única em 2002.',
          'Não possui acesso ao Mar Báltico.',
          'Faz fronteira terrestre direta com a Rússia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que é a tradição social sueca chamada "fika", parte essencial do cotidiano do país?',
        optionsPt: [
          'Uma corrida anual de esqui na Lapônia.',
          'Uma pausa social para tomar café acompanhado de pães doces como o kanelbulle (rolinho de canela).',
          'Uma dança de inverno sobre lagos congelados.',
          'Um imposto ecológico sobre automóveis.'
        ],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual rei eleito em 1523 retirou definitivamente a Suécia da União de Kalmar e consolidou o Estado moderno sueco?',
        optionsPt: ['Gustavo I Vasa', 'Carlos XII', 'Olavo Haraldsson', 'Cristiano IV'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CHE', iso2: 'CH', numericId: '756',
    namePt: 'Suíça', aliases: ['Confederação Suíça', 'Confederação Helvética', 'Suica'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Berna', capitalCoords: [46.948, 7.4474],
    neighbors: ['DEU', 'AUT', 'LIE', 'ITA', 'FRA'],
    areaKm2: 41285, population: 8849852, gdpPerCapita: 99994,
    currency: ['Franco suíço', 'CHF', 'CHF'],
    topCities: ['Zurique', 'Genebra', 'Basileia', 'Lausana'],
    topLanguages: ['Alemão', 'Francês', 'Italiano', 'Romanche'],
    samplePhrase: ['Grüezi mitenand! Bienvenue en Suisse!', 'Saudações a todos! Bem-vindos à Suíça!', 'Alemão Suíço e Francês'],
    fallbackColors: ['#da291c', '#ffffff'],
    emblemDescription: 'Escudo vermelho carregado com uma cruz grega branca equilátera cujos braços são um sexto mais longos que largos e não tocam as bordas.',
    landmark: ['Monte Matterhorn (Cervino) e Cidade Antiga de Berna', 'Icônico pico piramidal de 4.478 metros nos Alpes Peninos, na fronteira entre o cantão suíço de Valais e a Itália.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg/800px-Matterhorn_from_Domh%C3%BCtte_-_2.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Suíça?',
        optionsPt: [
          'Ao lado do Vaticano, é um dos únicos dois Estados soberanos do mundo cuja bandeira oficial tem formato perfeitamente quadrado.',
          'Zurique é a sede oficial do governo federal e parlamento suíço.',
          'É membro pleno da União Europeia desde 1992.',
          'Possui apenas dois idiomas nacionais.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o código ISO de internet e placas automotivas da Suíça é "CH"?',
        optionsPt: [
          'Vem do nome oficial em latim "Confoederatio Helvetica", adotado para não privilegiar nenhuma das quatro línguas nacionais.',
          'Significa "Cantões Helênicos".',
          'É uma homenagem à cidade de Chur.',
          'Vem do alemão "Centrale Hochalpen".'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual organização humanitária internacional foi fundada em Genebra em 1863 por Henry Dunant, inspirando sua bandeira nas cores invertidas da bandeira suíça?',
        optionsPt: ['Médicos Sem Fronteiras', 'Comitê Internacional da Cruz Vermelha', 'UNESCO', 'Ordem de Malta'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'GBR', iso2: 'GB', numericId: '826',
    namePt: 'Reino Unido', aliases: ['Grã-Bretanha', 'Reino Unido da Grã-Bretanha e Irlanda do Norte'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Londres', capitalCoords: [51.5072, -0.1276],
    neighbors: ['IRL', 'FRA', 'BEL', 'NLD'],
    areaKm2: 242495, population: 68350000, gdpPerCapita: 48866,
    currency: ['Libra esterlina', 'GBP', '£'],
    topCities: ['Londres', 'Birmingham', 'Manchester', 'Glasgow'],
    topLanguages: ['Inglês', 'Galês'],
    samplePhrase: ['Lovely to meet you! Fancy a cuppa tea?', 'Prazer em conhecê-lo! Aceita uma xícara de chá?', 'Inglês'],
    fallbackColors: ['#012169', '#c8102e'],
    emblemDescription: 'Real Brasão de Armas esquartelado com os três leões da Inglaterra, o leão rampante da Escócia e a harpa da Irlanda, sustentado pelo leão inglês coroado e o unicórnio escocês acorrentado.',
    landmark: ['Palácio de Westminster, Big Ben e Stonehenge', 'Sede neogótica do Parlamento britânico às margens do rio Tâmisa em Londres, ao lado da famosa Torre Elizabeth.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Clock_Tower_-_Palace_of_Westminster%2C_London_-_May_2007.jpg/800px-Clock_Tower_-_Palace_of_Westminster%2C_London_-_May_2007.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Reino Unido?',
        optionsPt: [
          'É formado por quatro nações constituintes: Inglaterra, Escócia, País de Gales e Irlanda do Norte.',
          'A bandeira Union Jack inclui o dragão vermelho do País de Gales no centro.',
          'Não possui nenhuma ligação ferroviária física com a Europa continental.',
          'Adotou o Euro entre 2002 e 2016.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o País de Gales não tem sua cruz ou dragão representado separadamente na bandeira Union Jack criada em 1606/1801?',
        optionsPt: [
          'Porque já estava legalmente unido ao Reino da Inglaterra desde o século XVI quando a primeira Union Flag foi criada.',
          'Porque Gales só entrou no Reino Unido em 1949.',
          'Porque a bandeira galesa não possui cores primárias.',
          'Por veto do Parlamento escocês.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual documento assinado pelo Rei João Sem Terra em Runnymede em 1215 limitou o poder real e tornou-se um marco histórico do constitucionalismo?',
        optionsPt: ['Tratado de Edimburgo', 'Magna Carta', 'Ato de Supremacia', 'Estatuto de Dover'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'VAT', iso2: 'VA', numericId: '336',
    namePt: 'Vaticano', aliases: ['Cidade do Vaticano', 'Santa Sé'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Cidade do Vaticano', capitalCoords: [41.9029, 12.4534],
    neighbors: ['ITA'],
    areaKm2: 0.49, population: 764, gdpPerCapita: 21000,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Cidade do Vaticano'],
    topLanguages: ['Italiano', 'Latim'],
    samplePhrase: ['Pax vobiscum! Benvenuti in Vaticano!', 'A paz esteja convosco! Bem-vindos ao Vaticano!', 'Latim e Italiano'],
    fallbackColors: ['#ffe000', '#ffffff'],
    emblemDescription: 'Escudo vermelho com as duas Chaves de São Pedro cruzadas (uma de ouro e outra de prata) atadas por cordão vermelho e encimadas pela tiara papal de três coroas.',
    landmark: ['Basílica e Praça de São Pedro', 'O maior templo da cristandade, coroado pela cúpula projetada por Michelangelo e abraçado pelas colunatas barrocas de Bernini.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/800px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Vaticano?',
        optionsPt: [
          'Com cerca de 0,49 km² encravados em Roma, é o menor Estado soberano internacionalmente reconhecido do mundo em área e população.',
          'Fica localizado na costa da região italiana da Campânia.',
          'Sua guarda cerimonial oficial é formada por fuzileiros espanhóis.',
          'É uma república parlamentarista com eleições gerais a cada quatro anos.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual corpo militar fundado em 1506 pelo Papa Júlio II é responsável até hoje pela segurança pessoal do Pontífice no Vaticano?',
        optionsPt: ['Guarda Palatina Veneziana', 'Guarda Suíça Pontifícia', 'Legião de Latrão', 'Cavaleiros Teutônicos'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual tratado assinado em 11 de fevereiro de 1929 entre a Santa Sé e o Reino da Itália reconheceu a soberania do moderno Estado da Cidade do Vaticano?',
        optionsPt: ['Tratado de Latrão', 'Concordata de Worms', 'Paz de Vestfália', 'Tratado de Tordesilhas'],
        correctIndex: 0
      }
    }
  }
];
