// 14 Países Soberanos da Oceania
export const OCEANIA_COUNTRIES = [
  {
    id: 'AUS', iso2: 'AU', numericId: '036',
    namePt: 'Austrália', aliases: ['Comunidade da Austrália', 'Australia'],
    continent: 'Oceania', difficulty: 'facil',
    capital: 'Camberra', capitalCoords: [-35.2809, 149.13],
    neighbors: ['PNG', 'IDN', 'TLS', 'NZL'],
    areaKm2: 7692024, population: 26638544, gdpPerCapita: 64711,
    currency: ['Dólar australiano', 'AUD', 'A$'],
    topCities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'],
    topLanguages: ['Inglês'],
    samplePhrase: ['G’day mate, how are you going down under?', 'Olá amigo, como estão as coisas por aqui?', 'Inglês'],
    fallbackColors: ['#00008b', '#ff0000'],
    emblemDescription: 'Escudo com as insígnias dos seis estados australianos, sustentado por um canguru-vermelho e um emu sob a Estrela da Federação de sete pontas e ramos de acácia-dourada.',
    landmark: ['Ópera de Sydney e Uluru', 'Ícone arquitetônico de velas brancas na baía de Sydney (1973) e o sagrado monólito de arenito vermelho no coração do Outback.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Sydney_Opera_House_Sails.jpg/800px-Sydney_Opera_House_Sails.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Austrália?',
        optionsPt: [
          'Camberra foi projetada e construída como capital federal para resolver a rivalidade histórica entre Sydney e Melbourne.',
          'Sydney é a capital oficial do país desde 1901.',
          'Faz fronteira terrestre com Papua-Nova Guiné por uma ponte natural.',
          'Não possui marsupiais nativos em estado selvagem.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual estrutura marinha ao largo de Queensland é o maior sistema de recifes de coral do planeta, visível até do espaço?',
        optionsPt: ['Atol de Bikini', 'Grande Barreira de Coral', 'Recife de Ningaloo', 'Banco de Sahul'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em que ano as seis colônias britânicas australianas uniram-se formalmente para criar a Federação da Austrália?',
        optionsPt: ['1788', '1851', '1901', '1945'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'FJI', iso2: 'FJ', numericId: '242',
    namePt: 'Fiji', aliases: ['República de Fiji', 'Ilhas Fiji'],
    continent: 'Oceania', difficulty: 'medio',
    capital: 'Suva', capitalCoords: [-18.1416, 178.4419],
    neighbors: ['TON', 'WSM', 'VUT', 'TUV'],
    areaKm2: 18272, population: 936375, gdpPerCapita: 5868,
    currency: ['Dólar fijiano', 'FJD', 'FJ$'],
    topCities: ['Suva', 'Lautoka', 'Nadi', 'Labasa'],
    topLanguages: ['Inglês', 'Fijiano', 'Hindi de Fiji'],
    samplePhrase: ['Bula vinaka! Mai kana!', 'Olá e boa saúde! Venha compartilhar a refeição!', 'Fijiano'],
    fallbackColors: ['#68bfe5', '#ce1126'],
    emblemDescription: 'Escudo branco dividido pela cruz vermelha de São Jorge com leão dourado no topo, cana-de-açúcar, coqueiro, pomba da paz e cacho de bananas, amparado por dois guerreiros fijianos.',
    landmark: ['Arquipélago de Mamanuca e Ilha Viti Levu', 'Cadeia de ilhas vulcânicas e recifes cristalinos que circundam a baía de Nadi, no oeste de Fiji.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Mamanuca_Islands_Fiji.jpg/800px-Mamanuca_Islands_Fiji.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Fiji?',
        optionsPt: [
          'Seu arquipélago é atravessado pelo meridiano de 180° (antimeridiano), no encontro entre os hemisférios oriental e ocidental.',
          'É constituído por uma única ilha vulcânica árida sem vegetação.',
          'Fica localizado no Oceano Índico, ao sul do Sri Lanka.',
          'Sua capital Suva fica na ilha de Taveuni.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais são as duas maiores ilhas de Fiji, que juntas concentram quase 90% da população nacional?',
        optionsPt: ['Viti Levu e Vanua Levu', 'Upolu e Savai’i', 'Espírito Santo e Efate', 'Guadalcanal e Malaita'],
        correctIndex: 0
      },
      history: {
        questionPt: 'No final do século XIX e início do século XX, trabalhadores contratados de qual região da Ásia migraram em massa para os canaviais de Fiji, formando hoje mais de um terço da população?',
        optionsPt: ['Coreia', 'Subcontinente Indiano', 'Mongólia', 'Península Arábica'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'KIR', iso2: 'KI', numericId: '296',
    namePt: 'Kiribati', aliases: ['República de Kiribati', 'Quiribati'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Tarawa do Sul', capitalCoords: [1.329, 172.979],
    neighbors: ['TUV', 'NRU', 'MHL'],
    areaKm2: 811, population: 133515, gdpPerCapita: 2090,
    currency: ['Dólar australiano', 'AUD', 'A$'],
    topCities: ['Tarawa do Sul', 'Betio', 'Bikenibeu', 'Teaoraereke'],
    topLanguages: ['Gilbertês', 'Inglês'],
    samplePhrase: ['Mauri! Ko rabwa n roko!', 'Saudações! Muito obrigado por vir!', 'Gilbertês'],
    fallbackColors: ['#ce1126', '#003f87'],
    emblemDescription: 'Escudo vermelho com uma ave fragata dourada voando sobre o sol nascente e ondas brancas e azuis do Pacífico, com o lema "Te Mauri, Te Raoi ao Te Tabomoa".',
    landmark: ['Ilha Kiritimati (Ilha Christmas)', 'O maior atol de coral em área terrestre do planeta, famoso por ser um dos primeiros lugares habitados a celebrar o Ano-Novo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/South_Tarawa_from_air.jpg/800px-South_Tarawa_from_air.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Kiribati?',
        optionsPt: [
          'É o único país do mundo cujo território espalha-se simultaneamente pelos quatro hemisférios (Norte, Sul, Leste e Oeste).',
          'Possui cordilheiras nevadas com mais de 2.500 metros.',
          'É um enclave sem litoral dentro da Austrália.',
          'Pronuncia-se exatamente "Kiribati", pois o "ti" em gilbertês não tem som de "s".'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se pronuncia corretamente o nome "Kiribati" na língua nativa gilbertesa (adaptação local de "Gilberts")?',
        optionsPt: ['"Kiribás"', '"Tchiribô"', '"Quiribáti-leste"', '"Guilibér"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1995, que medida geopolítica singular o governo de Kiribati adotou em relação à Linha Internacional de Data?',
        optionsPt: [
          'Deslocou a linha para leste para que todas as suas ilhas tivessem o mesmo dia do calendário.',
          'Adotou o fuso horário de Londres em todo o país.',
          'Criou um calendário próprio de 10 meses.',
          'Dividiu a capital Tarawa em dois dias diferentes da semana.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MHL', iso2: 'MH', numericId: '584',
    namePt: 'Ilhas Marshall', aliases: ['República das Ilhas Marshall', 'Marshall'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Majuro', capitalCoords: [7.0897, 171.3803],
    neighbors: ['FSM', 'KIR', 'NRU'],
    areaKm2: 181, population: 41996, gdpPerCapita: 6762,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['Majuro', 'Ebeye', 'Arno', 'Jabor'],
    topLanguages: ['Marshalês', 'Inglês'],
    samplePhrase: ['Iakwe! Kommol tata!', 'Olá (você é um arco-íris)! Muito obrigado!', 'Marshalês'],
    fallbackColors: ['#003893', '#dd7500'],
    emblemDescription: 'Selo circular azul com anjo da paz de asas abertas sob estrela de 24 pontas, ladeado por canoa com vela tradicional, coqueiro, rede de pesca e carta náutica de varetas.',
    landmark: ['Atol de Bikini', 'Atol coralino micronésio cercado por lagoa turquesa, declarado Patrimônio Mundial da UNESCO como testemunho histórico da era nuclear.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Majuro_Atoll_aerial.jpg/800px-Majuro_Atoll_aerial.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre as Ilhas Marshall?',
        optionsPt: [
          'Suas duas cadeias paralelas de atóis (Ratak, "nascer do sol", e Ralik, "pôr do sol") são representadas pelas faixas laranja e branca da bandeira.',
          'Ficam localizadas no Mar Mediterrâneo.',
          'Possuem grandes reservas terrestres de carvão mineral e ferro.',
          'Sua capital é Honiara.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Que artefato tradicional os antigos navegadores marshaleses criaram com nervuras de coqueiro e conchas para mapear padrões de ondas oceânicas?',
        optionsPt: ['Astrolábio de bronze', 'Cartas de varetas (stick charts)', 'Bússola de jade', 'Quipus de cordas'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Com qual potência as Ilhas Marshall mantêm desde 1986 um Tratado de Livre Associação para defesa e cooperação econômica?',
        optionsPt: ['França', 'Estados Unidos', 'Países Baixos', 'Rússia'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'FSM', iso2: 'FM', numericId: '583',
    namePt: 'Micronésia', aliases: ['Estados Federados da Micronésia', 'Micronesia'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Palikir', capitalCoords: [6.9147, 158.161],
    neighbors: ['PLW', 'MHL', 'PNG'],
    areaKm2: 702, population: 115224, gdpPerCapita: 3992,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['Weno', 'Palikir', 'Kolonia', 'Tofol'],
    topLanguages: ['Inglês', 'Chuukês', 'Pohnpeiano'],
    samplePhrase: ['Kaselehlie maing! Mwahu!', 'Saudações cordiais! Tudo de bom!', 'Pohnpeiano'],
    fallbackColors: ['#75b2dd', '#ffffff'],
    emblemDescription: 'Selo circular azul-celeste e azul-marinho com um coqueiro germinando sobre ondas sob quatro estrelas brancas e a faixa "Peace, Unity, Liberty".',
    landmark: ['Ruínas de Nan Madol', 'Cidade cerimonial megalítica construída com colunas prismáticas de basalto sobre 92 ilhotas artificiais na lagoa de Pohnpei.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Nan_Madol_Pohnpei.jpg/800px-Nan_Madol_Pohnpei.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre os Estados Federados da Micronésia?',
        optionsPt: [
          'As quatro estrelas brancas de sua bandeira representam os quatro estados da federação: Yap, Chuuk, Pohnpei e Kosrae.',
          'Engloba politicamente todas as ilhas de Guam, Palau e Kiribati.',
          'Fica situada ao sul da Nova Zelândia, perto da Antártida.',
          'Sua capital Palikir tem mais de 3 milhões de habitantes.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual estado da Micronésia é célebre pelas gigantescas moedas tradicionais de pedra calcária em forma de disco chamadas "Pedras Rai"?',
        optionsPt: ['Yap', 'Kosrae', 'Truk Sul', 'Nukuoro'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual lagoa da Micronésia (antiga Truk) foi uma grande base naval japonesa na Segunda Guerra Mundial e hoje abriga dezenas de naufrágios históricos?',
        optionsPt: ['Lagoa de Chuuk', 'Baía de Manila', 'Golfo de Carpentária', 'Estreito de Torres'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'NRU', iso2: 'NR', numericId: '520',
    namePt: 'Nauru', aliases: ['República de Nauru'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Yaren', capitalCoords: [-0.5477, 166.9209],
    neighbors: ['KIR', 'MHL', 'SLB'],
    areaKm2: 21, population: 12780, gdpPerCapita: 12060,
    currency: ['Dólar australiano', 'AUD', 'A$'],
    topCities: ['Denigomodu', 'Yaren', 'Meneng', 'Aiwo'],
    topLanguages: ['Nauruano', 'Inglês'],
    samplePhrase: ['Ekiek! Omo yoran!', 'Olá! Desejo a você um bom dia!', 'Nauruano'],
    fallbackColors: ['#002b7f', '#ffc61e'],
    emblemDescription: 'Escudo oval com o símbolo alquímico do fósforo sobre trama dourada, uma ave fragata pousada e ramo de flores de tamanu, encimado por estrela branca de doze pontas.',
    landmark: ['Lagoa de Buada e Pináculos de Coral', 'Pequeno lago de água doce cercado por vegetação tropical no interior calcário elevado da ilha de Nauru.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nauru_satellite.jpg/800px-Nauru_satellite.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Nauru?',
        optionsPt: [
          'Com apenas 21 km², é a menor república independente e a menor nação insular do planeta.',
          'Possui três grandes rios navegáveis que cortam a ilha.',
          'Fica situada exatamente sobre o Trópico de Capricórnio.',
          'É governada pelo rei de Tonga.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simboliza a posição da estrela branca logo abaixo da faixa amarela horizontal na bandeira de Nauru?',
        optionsPt: [
          'A localização geográfica da ilha apenas um grau ao sul da Linha do Equador.',
          'A profundidade das minas submarinas.',
          'O pôr do sol no solstício de inverno.',
          'A subordinação ao hemisfério norte.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'A exploração intensiva de qual recurso mineral natural deu a Nauru uma das maiores rendas per capita do mundo na década de 1970 antes de se esgotar?',
        optionsPt: ['Diamantes aluviais', 'Fosfato (originado de guano marinho)', 'Prata nativa', 'Lítio vulcânico'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'NZL', iso2: 'NZ', numericId: '554',
    namePt: 'Nova Zelândia', aliases: ['Aotearoa', 'Nova Zelandia'],
    continent: 'Oceania', difficulty: 'facil',
    capital: 'Wellington', capitalCoords: [-41.2865, 174.7762],
    neighbors: ['AUS', 'FJI', 'TON'],
    areaKm2: 268838, population: 5228100, gdpPerCapita: 48527,
    currency: ['Dólar neozelandês', 'NZD', 'NZ$'],
    topCities: ['Auckland', 'Christchurch', 'Wellington', 'Hamilton'],
    topLanguages: ['Inglês', 'Maori'],
    samplePhrase: ['Kia ora! Nau mai, haere mai ki Aotearoa.', 'Saudações! Bem-vindo à Nova Zelândia.', 'Maori'],
    fallbackColors: ['#00247d', '#cc142b'],
    emblemDescription: 'Escudo com o Cruzeiro do Sul, velo de ouro, feixe de trigo, martelos cruzados e três galés, sustentado por mulher europeia e chefe guerreiro Maori sob a coroa real.',
    landmark: ['Fiorde de Milford Sound (Piopiotahi)', 'Fiorde dramático esculpido por geleiras com paredões verticais de mais de 1.200 m e cachoeiras no Parque Nacional de Fiordland.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Milford_Sound_New_Zealand.jpg/800px-Milford_Sound_New_Zealand.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Nova Zelândia?',
        optionsPt: [
          'Em 1893, tornou-se o primeiro país autogovernado do mundo a garantir o direito de voto às mulheres em eleições nacionais.',
          'Sua cidade mais populosa é a capital Wellington, na Ilha Sul.',
          'É ligada à Austrália por um túnel ferroviário submarino.',
          'Possui dezenas de espécies nativas de cobras terrestres venenosas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual é o nome tradicional em língua maori da Nova Zelândia, frequentemente traduzido como "Terra da Longa Nuvem Branca"?',
        optionsPt: ['Rapa Nui', 'Aotearoa', 'Hawaiki', 'Tahiti Nui'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual documento assinado em 6 de fevereiro de 1840 entre representantes da Coroa Britânica e chefes Maori é considerado o pacto fundador do país?',
        optionsPt: ['Tratado de Waitangi', 'Carta de Christchurch', 'Pacto de Tasman', 'Acordo de Rotorua'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'PLW', iso2: 'PW', numericId: '585',
    namePt: 'Palau', aliases: ['República de Palau'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Ngerulmud', capitalCoords: [7.5004, 134.6243],
    neighbors: ['FSM', 'PHL', 'IDN'],
    areaKm2: 459, population: 18058, gdpPerCapita: 14565,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['Koror', 'Airai', 'Meyuns', 'Kloulklubed'],
    topLanguages: ['Palauano', 'Inglês'],
    samplePhrase: ['Alii! Ungil tutau!', 'Olá! Tenha uma excelente manhã!', 'Palauano'],
    fallbackColors: ['#0099ff', '#ffff00'],
    emblemDescription: 'Selo circular azul e branco retratando uma casa tradicional de reuniões (Bai) sobre dezoito pedras e a inscrição "Republic of Palau - Olbiil Era Kelulau".',
    landmark: ['Ilhas Rochosas (Rock Islands) da Lagoa Sul', 'Labirinto de mais de 400 ilhotas calcárias em forma de cogumelo cobertas de selva esmeralda sobre lagoas marinhas e o famoso Lago das Águas-Vivas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Palau_Rock_Islands.jpg/800px-Palau_Rock_Islands.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Palau?',
        optionsPt: [
          'O círculo amarelo sobre fundo azul-celeste em sua bandeira representa a lua cheia sobre o oceano, e não o sol.',
          'Sua capital Ngerulmud é uma metrópole com mais de 500 mil habitantes.',
          'Fica localizado a leste do Havaí.',
          'Não possui recifes de coral.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual pioneira iniciativa ambiental Palau criou em 2009 em suas águas territoriais, cobrindo cerca de 600.000 km²?',
        optionsPt: [
          'O primeiro santuário nacional de tubarões do mundo.',
          'A primeira fazenda de icebergs artificiais.',
          'A maior barragem de marés do Pacífico.',
          'Uma reserva exclusiva para pinguins imperadores.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 2006, Palau transferiu sua sede governamental da movimentada ilha de Koror para Ngerulmud, localizada em qual ilha maior do país?',
        optionsPt: ['Peleliu', 'Babeldaob', 'Angaur', 'Kayangel'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'PNG', iso2: 'PG', numericId: '598',
    namePt: 'Papua-Nova Guiné', aliases: ['Estado Independente da Papua-Nova Guiné', 'Papua Nova Guiné'],
    continent: 'Oceania', difficulty: 'medio',
    capital: 'Port Moresby', capitalCoords: [-9.4438, 147.1803],
    neighbors: ['IDN', 'AUS', 'SLB', 'FSM'],
    areaKm2: 462840, population: 10329931, gdpPerCapita: 3116,
    currency: ['Kina papuásia', 'PGK', 'K'],
    topCities: ['Port Moresby', 'Lae', 'Arawa', 'Mount Hagen'],
    topLanguages: ['Tok Pisin', 'Inglês', 'Hiri Motu'],
    samplePhrase: ['Gude tru! Yu orait?', 'Muito bom dia! Tudo bem com você?', 'Tok Pisin'],
    fallbackColors: ['#ce1126', '#000000'],
    emblemDescription: 'Uma ave-do-paraíso Raggiana com plumagem aberta pousada sobre uma lança cerimonial tradicional e um tambor kundu em formato de ampulheta.',
    landmark: ['Sítio Agrícola Antigo de Kuk e Trilha de Kokoda', 'Pântanos das terras altas onde a agricultura independente surgiu há mais de 7.000 anos e a lendária trilha nas montanhas Owen Stanley.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tavurvur_volcano_edit.jpg/800px-Tavurvur_volcano_edit.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Papua-Nova Guiné?',
        optionsPt: [
          'É o país linguisticamente mais diverso do planeta, com mais de 800 línguas vivas catalogadas.',
          'Ocupa a totalidade da ilha da Nova Guiné sem fronteiras terrestres.',
          'É um território plano onde nenhuma montanha passa de 500 metros.',
          'Sua moeda oficial é o Rupia indonésia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Com qual país a Papua-Nova Guiné divide a ilha da Nova Guiné ao longo do meridiano 141° Leste?',
        optionsPt: ['Malásia', 'Filipinas', 'Indonésia', 'Timor-Leste'],
        correctIndex: 2
      },
      history: {
        questionPt: 'De qual país vizinho a Papua-Nova Guiné obteve formalmente sua independência pacífica em 16 de setembro de 1975?',
        optionsPt: ['Austrália', 'Nova Zelândia', 'Japão', 'França'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'WSM', iso2: 'WS', numericId: '882',
    namePt: 'Samoa', aliases: ['Estado Independente de Samoa', 'Samoa Ocidental'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Apia', capitalCoords: [-13.8507, -171.7514],
    neighbors: ['TON', 'FJI', 'TUV'],
    areaKm2: 2842, population: 225681, gdpPerCapita: 4139,
    currency: ['Tala samoano', 'WST', 'WS$'],
    topCities: ['Apia', 'Vaitele', 'Faleasiu', 'Vailele'],
    topLanguages: ['Samoano', 'Inglês'],
    samplePhrase: ['Talofa lava! Afio mai i Samoa!', 'Saudações calorosas! Seja bem-vindo a Samoa!', 'Samoano'],
    fallbackColors: ['#ce1126', '#002b7f'],
    emblemDescription: 'Escudo azul e branco com o Cruzeiro do Sul sob um coqueiro diante de ondas verdes, encimado por cruz cristã radiante e cercado por ramos de oliveira.',
    landmark: ['Fossa Oceânica de To Sua (To Sua Ocean Trench)', 'Piscina natural vulcânica de águas cristalinas com 30 metros de profundidade cercada por jardins exuberantes na costa sul da ilha de Upolu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/To_Sua_Ocean_Trench_Samoa.jpg/800px-To_Sua_Ocean_Trench_Samoa.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Samoa?',
        optionsPt: [
          'Em dezembro de 2011, Samoa pulou um dia inteiro no calendário para alinhar seu fuso comercial com Austrália e Nova Zelândia.',
          'É um território não incorporado governado pelo Congresso dos EUA.',
          'Fica localizada na Melanésia ocidental, colada à Indonésia.',
          'Não possui ilhas de origem vulcânica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual célebre escritor escocês, autor de "A Ilha do Tesouro", viveu seus últimos anos em Vailima, perto de Apia, onde foi chamado de "Tusitala" (contador de histórias)?',
        optionsPt: ['Arthur Conan Doyle', 'Robert Louis Stevenson', 'Walter Scott', 'Rudyard Kipling'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em 1º de janeiro de 1962, Samoa (então Samoa Ocidental) tornou-se a primeira pequena nação insular da Polinésia a conquistar independência no século XX, separando-se da administração de qual país?',
        optionsPt: ['Nova Zelândia', 'Espanha', 'Canadá', 'Países Baixos'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SLB', iso2: 'SB', numericId: '090',
    namePt: 'Ilhas Salomão', aliases: ['Salomão', 'Ilhas Salomao'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Honiara', capitalCoords: [-9.4456, 159.9729],
    neighbors: ['PNG', 'VUT', 'NRU'],
    areaKm2: 28896, population: 740424, gdpPerCapita: 2203,
    currency: ['Dólar das Ilhas Salomão', 'SBD', 'SI$'],
    topCities: ['Honiara', 'Auki', 'Gizo', 'Buala'],
    topLanguages: ['Inglês', 'Pijin das Ilhas Salomão'],
    samplePhrase: ['Halo olketa! Yu stap gud?', 'Olá a todos! Vocês estão bem?', 'Pijin'],
    fallbackColors: ['#0051ba', '#215b33'],
    emblemDescription: 'Escudo dourado e azul com águia, tartaruga, arco e flechas e aves fragatas, sustentado por um crocodilo-de-água-salgada e um tubarão sob sol estilizado.',
    landmark: ['Atol de Rennell Oriental', 'O maior atol de coral elevado do mundo, abrigando o Lago Tegano de água salobra no sul do arquipélago das Ilhas Salomão.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Guadalcanal_coast.jpg/800px-Guadalcanal_coast.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre as Ilhas Salomão?',
        optionsPt: [
          'Sua capital Honiara localiza-se na ilha de Guadalcanal, palco de uma campanha decisiva da Segunda Guerra Mundial.',
          'É uma ilha solitária situada no Atlântico Sul.',
          'Foi colonizada pelo Império Russo no século XVIII.',
          'Seu território é inteiramente desértico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual navegador espanhol vindo do Vice-Reino do Peru batizou as ilhas em 1568 acreditando ter encontrado a fonte das lendárias riquezas bíblicas do Rei Salomão?',
        optionsPt: ['Álvaro de Mendaña', 'Vasco Núñez de Balboa', 'Juan Sebastián Elcano', 'Hernán Cortés'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que o canal marítimo ao norte de Guadalcanal recebeu o apelido histórico de "Ironbottom Sound" (Estreito do Fundo de Ferro)?',
        optionsPt: [
          'Devido às dezenas de navios e aviões aliados e japoneses afundados ali entre 1942 e 1943.',
          'Porque seu leito é formado por meteoritos metálicos puros.',
          'Porque abrigava a maior siderúrgica colonial britânica.',
          'Por causa da cor ferruginosa dos rios da ilha.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TON', iso2: 'TO', numericId: '776',
    namePt: 'Tonga', aliases: ['Reino de Tonga'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Nuku’alofa', capitalCoords: [-21.1393, -175.2049],
    neighbors: ['FJI', 'WSM', 'NZL'],
    areaKm2: 747, population: 107773, gdpPerCapita: 4682,
    currency: ['Pa’anga tonganesa', 'TOP', 'T$'],
    topCities: ['Nuku’alofa', 'Neiafu', 'Haveluloto', 'Vaini'],
    topLanguages: ['Tonganês', 'Inglês'],
    samplePhrase: ['Mālō e lelei! Talitali fiefia ki Tonga!', 'Olá e boa saúde! Bem-vindo com alegria a Tonga!', 'Tonganês'],
    fallbackColors: ['#c10000', '#ffffff'],
    emblemDescription: 'Escudo esquartelado com três estrelas, coroa real, pomba com ramo de oliveira e três espadas cruzadas, com estrela e cruz vermelha no centro sob coroa e bandeiras.',
    landmark: ['Trilito de Ha’amonga ’a Maui', 'Portal megalítico de pedra coralina de 12 toneladas erguido no século XIII na ilha principal de Tongatapu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Ha%27amonga_%27a_Maui.jpg/800px-Ha%27amonga_%27a_Maui.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Tonga?',
        optionsPt: [
          'É a única monarquia indígena soberana remanescente da Polinésia e nunca perdeu formalmente seu governo monárquico nativo.',
          'Foi uma colônia portuguesa durante trezentos anos.',
          'Fica localizada no Mar da China Meridional.',
          'Sua bandeira é inteiramente verde e amarela.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual vulcão submarino de Tonga protagonizou em janeiro de 2022 a maior erupção explosiva registrada por instrumentos modernos no século XXI?',
        optionsPt: ['Hunga Tonga-Hunga Ha’apai', 'Krakatoa', 'Monte Yasur', 'Monte Ruapehu'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual navegador britânico apelidou Tonga de "Ilhas Amigáveis" (Friendly Islands) após a calorosa recepção recebida em 1773?',
        optionsPt: ['James Cook', 'Matthew Flinders', 'George Vancouver', 'Henry Hudson'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TUV', iso2: 'TV', numericId: '798',
    namePt: 'Tuvalu', aliases: ['Ilhas Ellice'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Funafuti', capitalCoords: [-8.5211, 179.1962],
    neighbors: ['FJI', 'KIR', 'WSM'],
    areaKm2: 26, population: 11396, gdpPerCapita: 5465,
    currency: ['Dólar australiano / Dólar tuvaluano', 'AUD', 'A$'],
    topCities: ['Vaiaku', 'Fongafale', 'Asau', 'Lolua'],
    topLanguages: ['Tuvaluano', 'Inglês'],
    samplePhrase: ['Talofa! Fakafetai lasi!', 'Olá! Muito obrigado de coração!', 'Tuvaluano'],
    fallbackColors: ['#009cde', '#fedd00'],
    emblemDescription: 'Escudo dourado orlado por oito mexilhões e oito folhas de bananeira, exibindo uma casa tradicional de assembleia (maneapa) sob céu azul sobre ondas oceânicas.',
    landmark: ['Área de Conservação Marinha de Funafuti', 'Vasta lagoa azul-turquesa protegida por ilhotas coralinas estreitas onde nidificam tartarugas-verdes e aves marinhas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Funafuti_atoll_aerial.jpg/800px-Funafuti_atoll_aerial.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Tuvalu?',
        optionsPt: [
          'Uma importante fonte de receita pública do país provém do licenciamento de seu domínio de internet ".tv".',
          'Seu ponto mais alto atinge 3.400 metros de altitude.',
          'É o país mais populoso da Polinésia.',
          'Faz fronteira terrestre com a Austrália.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa literalmente a palavra polinésia "Tuvalu", adotada após a separação das Ilhas Gilbert?',
        optionsPt: ['"Oito juntos" (referindo-se às oito ilhas tradicionalmente habitadas)', '"Montanha sagrada"', '"Vento do sul"', '"Estrela da manhã"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial de Tuvalu antes de separar-se das Ilhas Gilbert (atual Kiribati) e tornar-se independente em 1978?',
        optionsPt: ['Ilhas Ellice', 'Novas Hébridas', 'Ilhas Sandwich', 'Ilhas Sociedade'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'VUT', iso2: 'VU', numericId: '548',
    namePt: 'Vanuatu', aliases: ['República de Vanuatu', 'Novas Hébridas'],
    continent: 'Oceania', difficulty: 'dificil',
    capital: 'Port Vila', capitalCoords: [-17.7333, 168.3273],
    neighbors: ['FJI', 'SLB'],
    areaKm2: 12189, population: 334506, gdpPerCapita: 3367,
    currency: ['Vatu de Vanuatu', 'VUV', 'VT'],
    topCities: ['Port Vila', 'Luganville', 'Norsup', 'Isangel'],
    topLanguages: ['Bislama', 'Inglês', 'Francês'],
    samplePhrase: ['Halo! Mi glad blong mitim yu!', 'Olá! Fico feliz em conhecer você!', 'Bislama'],
    fallbackColors: ['#d21034', '#009543'],
    emblemDescription: 'Um guerreiro melanésio segurando lança em pé sobre montanha vulcânica diante de uma presa curva de javali e duas folhas cruzadas de samambaia namele, com lema "Long God Yumi Stanap".',
    landmark: ['Vulcão Monte Yasur na Ilha de Tanna', 'Um dos vulcões estrombolianos mais acessíveis e continuamente ativos do mundo, apelidado de "Farol do Pacífico".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Mount_Yasur_eruption.jpg/800px-Mount_Yasur_eruption.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Vanuatu?',
        optionsPt: [
          'O salto ritual com cipós amarrados aos tornozelos (Nagol) na Ilha de Pentecostes inspirou a invenção moderna do bungee jumping.',
          'Possui apenas um único idioma oficial: o espanhol.',
          'É formado por planícies geladas subantárticas.',
          'Nunca sofreu atividade sísmica nem vulcânica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que representa o símbolo amarelo em espiral que envolve duas folhas de samambaia no triângulo preto da bandeira de Vanuatu?',
        optionsPt: ['Uma presa curva de javali, símbolo tradicional de prosperidade', 'Um chifre de carneiro alpino', 'Um anzol de osso de baleia', 'Uma lua minguante'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Sob qual raro regime colonial conjunto chamadas "Novas Hébridas" as ilhas de Vanuatu foram governadas simultaneamente por Reino Unido e França de 1906 a 1980?',
        optionsPt: ['Condomínio Anglo-Francês', 'Protetorado Tripartite', 'União da Oceania', 'Mandato Belga'],
        correctIndex: 0
      }
    }
  }
];
