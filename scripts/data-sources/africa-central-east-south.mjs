// 27 Países Soberanos da África Central, Oriental e Austral
export const AFRICA_CENTRAL_EAST_SOUTH_COUNTRIES = [
  {
    id: 'CAF', iso2: 'CF', numericId: '140',
    namePt: 'República Centro-Africana', aliases: ['RCA', 'Republica Centro-Africana'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Bangui', capitalCoords: [4.3947, 18.5582],
    neighbors: ['TCD', 'SDN', 'SSD', 'COD', 'COG', 'CMR'],
    areaKm2: 622984, population: 5742315, gdpPerCapita: 445,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['Bangui', 'Bimbo', 'Berbérati', 'Carnot'],
    topLanguages: ['Sango', 'Francês'],
    samplePhrase: ['Bara ala! Nzoni gango!', 'Saudações a vocês! Sejam muito bem-vindos!', 'Sango'],
    fallbackColors: ['#003082', '#d21034'],
    emblemDescription: 'Escudo esquartelado com cabeça de elefante, baobá, três estrelas diamantinas e uma mão escura apontando, com o mapa da África e estrela no centro sob sol nascente.',
    landmark: ['Reserva Especial de Dzanga-Sangha e Cataratas de Boali', 'Santuário florestal no extremo sudoeste célebre pela clareira Dzanga Bai, onde dezenas de elefantes-da-floresta e gorilas se reúnem diariamente.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Dzanga_Bai_forest_elephants.jpg/800px-Dzanga_Bai_forest_elephants.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República Centro-Africana?',
        optionsPt: [
          'É um país sem litoral no coração geográfico do continente, onde quase toda a população fala a língua nacional veicular Sango (ao lado do francês) e cuja bandeira combina cinco cores vibrantes.',
          'Possui extenso litoral no Oceano Índico.',
          'Sua capital Bangui fica na foz marítima do rio Congo.',
          'Faz fronteira direta com o Egito.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual grande rio forma a fronteira sul da República Centro-Africana (passando pela capital Bangui) e deu ao território seu antigo nome colonial de "Ubangui-Chari"?',
        optionsPt: ['Rio Ubangui', 'Rio Zambeze', 'Rio Limpopo', 'Rio Orange'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Entre 1976 e 1979, sob o governo extravagante de Jean-Bédel Bokassa, qual denominação monárquica temporária a República Centro-Africana adotou?',
        optionsPt: ['Império Centro-Africano', 'Reino de Bangui', 'Grão-Ducado Equatorial', 'Principado do Congo'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'COG', iso2: 'CG', numericId: '178',
    namePt: 'República do Congo', aliases: ['Congo-Brazzaville', 'Republica do Congo'],
    continent: 'África', difficulty: 'medio',
    capital: 'Brazzaville', capitalCoords: [-4.2634, 15.2429],
    neighbors: ['GAB', 'CMR', 'CAF', 'COD', 'AGO'],
    areaKm2: 342000, population: 6106869, gdpPerCapita: 2508,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['Brazzaville', 'Pointe-Noire', 'Dolisie', 'Nkayi'],
    topLanguages: ['Francês', 'Lingala', 'Kituba'],
    samplePhrase: ['Mbote! Boyei bolamu na Brazza!', 'Olá! Sejam bem-vindos a Brazzaville!', 'Lingala'],
    fallbackColors: ['#009543', '#dc241f'],
    emblemDescription: 'Escudo dourado cortado por faixa verde ondulada com um leão vermelho rampante segurando uma tocha acesa, amparado por dois elefantes negros e coroa florestal.',
    landmark: ['Parque Nacional Nouabalé-Ndoki e Gargantas de Diosso', 'Vasta floresta equatorial intocada no norte do país habitada por gorilas-das-terras-baixas e os penhascos avermelhados erodidos perto de Pointe-Noire.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Brazzaville_Nabemba_Tower.jpg/800px-Brazzaville_Nabemba_Tower.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República do Congo?',
        optionsPt: [
          'Brazzaville e Kinshasa (capital da vizinha RD Congo), situadas em margens opostas do Rio Congo, são as duas capitais nacionais mais próximas do mundo (excetuando Roma/Vaticano).',
          'É um país sem saída para o Oceano Atlântico.',
          'É muito maior em área e população do que a vizinha República Democrática do Congo.',
          'Sua capital é Pointe-Noire.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual movimento cultural e estético urbano nascido em Brazzaville e Kinshasa celebra a elegância sartorial, ternos coloridos e refinamento social ("Sapeurs")?',
        optionsPt: ['La SAPE (Sociedade dos Ambientadores e Pessoas Elegantes)', 'Negritude do Sahel', 'Afrobeat Dourado', 'Tropicália Equatorial'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Durante a Segunda Guerra Mundial (1940–1943), qual papel histórico surpreendente a cidade de Brazzaville desempenhou para o movimento da França Livre de Charles de Gaulle?',
        optionsPt: [
          'Serviu como capital simbólica da França Livre e da África Equatorial Francesa livre contra o regime de Vichy.',
          'Sediou a Conferência de Yalta.',
          'Foi anexada pelo Império Japonês.',
          'Tornou-se território neutro suíço.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'COD', iso2: 'CD', numericId: '180',
    namePt: 'República Democrática do Congo', aliases: ['RDC', 'RD Congo', 'Congo-Kinshasa', 'Zaire', 'Republica Democratica do Congo'],
    continent: 'África', difficulty: 'facil',
    capital: 'Kinshasa', capitalCoords: [-4.4419, 15.2663],
    neighbors: ['COG', 'CAF', 'SSD', 'UGA', 'RWA', 'BDI', 'TZA', 'ZMB', 'AGO'],
    areaKm2: 2344858, population: 102262808, gdpPerCapita: 649,
    currency: ['Franco congolês', 'CDF', 'FC'],
    topCities: ['Kinshasa', 'Mbuji-Mayi', 'Lubumbashi', 'Kananga'],
    topLanguages: ['Francês', 'Lingala', 'Suaíli', 'Kikongo', 'Tshiluba'],
    samplePhrase: ['Mbote na bino! Boyei malamu na Kongo!', 'Olá a todos! Sejam bem-vindos ao Congo!', 'Lingala'],
    fallbackColors: ['#007fff', '#f7d618'],
    emblemDescription: 'Cabeça de leopardo rugindo ladeada por uma presa de marfim de elefante à esquerda e uma lança à direita sobre rocha com a divisa "Justice, Paix, Travail".',
    landmark: ['Parque Nacional de Virunga', 'O parque nacional mais antigo da África (1925), lar dos ameaçados gorilas-das-montanhas e do vulcão ativo Nyiragongo com seu lago de lava.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mount_Nyiragongo_lava_lake.jpg/800px-Mount_Nyiragongo_lava_lake.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República Democrática do Congo?',
        optionsPt: [
          'É o segundo maior país da África em área, o país francófono mais populoso do planeta e possui uma estreita saída de apenas 37 km para o Oceano Atlântico na foz do Rio Congo.',
          'Não possui nenhum acesso ao Oceano Atlântico.',
          'É o mesmo Estado soberano que o Congo-Brazzaville.',
          'Não possui florestas tropicais.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual primata endêmico e pacífico (Pan paniscus), um dos parentes genéticos mais próximos do ser humano, vive na natureza exclusivamente ao sul do Rio Congo, na RDC?',
        optionsPt: ['Bonobo (chimpanzé-pigmeu)', 'Orangotango', 'Lêmure-de-cauda-anelada', 'Mico-leão'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por qual nome oficial a República Democrática do Congo foi conhecida internacionalmente entre 1971 e 1997, durante o regime de Mobutu Sese Seko?',
        optionsPt: ['Zaire', 'Katanga Unida', 'Abissínia Ocidental', 'Rodésia Equatorial'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'AGO', iso2: 'AO', numericId: '024',
    namePt: 'Angola', aliases: ['República de Angola'],
    continent: 'África', difficulty: 'facil',
    capital: 'Luanda', capitalCoords: [-8.839, 13.2894],
    neighbors: ['COD', 'COG', 'ZMB', 'NAM'],
    areaKm2: 1246700, population: 36684202, gdpPerCapita: 2309,
    currency: ['Kwanza angolano', 'AOA', 'Kz'],
    topCities: ['Luanda', 'Lubango', 'Huambo', 'Benguela'],
    topLanguages: ['Português', 'Umbundo', 'Quimbundo'],
    samplePhrase: ['Mwangolé! Tudo fixe consigo? Seja bem-vindo!', 'Irmão angolano! Tudo ótimo com você? Seja bem-vindo!', 'Português de Angola'],
    fallbackColors: ['#cc092f', '#000000'],
    emblemDescription: 'Emblema circular com catana (facão) e enxada cruzadas sob estrela dourada e sol nascente sobre livro aberto, emoldurado por meia roda dentada e ramos de milho, café e algodão.',
    landmark: ['Quedas de Kalandula e Fenda da Tundavala', 'Impressionantes cataratas em ferradura de 105 metros de altura no rio Lucala (Malanje) e o abismo escarpado de mais de 1.000 metros na Serra da Leba.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Kalandula_falls_Angola.jpg/800px-Kalandula_falls_Angola.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Angola?',
        optionsPt: [
          'É o maior país lusófono da África em extensão territorial e inclui a província exclave de Cabinda ao norte, separada do restante do país pela foz do Rio Congo (RDC).',
          'É banhada pelo Oceano Índico na costa oriental.',
          'Sua moeda oficial chama-se Metical.',
          'Não faz fronteira com a Namíbia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual planta milenar única do Deserto do Namibe angolano produz apenas duas folhas fibrosas que crescem continuamente por mais de mil anos?',
        optionsPt: ['Welwitschia mirabilis', 'Vitória-régia', 'Sequoia-gigante', 'Papiro-do-nilo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual lendária soberana dos reinos do Ndongo e da Matamba no século XVII liderou por décadas a resistência diplomática e militar contra o avanço colonial em Angola?',
        optionsPt: ['Rainha Nzinga (Njinga Mbandi)', 'Rainha Cleópatra', 'Rainha Ranavalona', 'Yaa Asantewaa'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BDI', iso2: 'BI', numericId: '108',
    namePt: 'Burundi', aliases: ['República do Burundi'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Gitega', capitalCoords: [-3.4271, 29.9246],
    neighbors: ['RWA', 'TZA', 'COD'],
    areaKm2: 27834, population: 13238559, gdpPerCapita: 200,
    currency: ['Franco burundiano', 'BIF', 'FBu'],
    topCities: ['Bujumbura', 'Gitega', 'Ngozi', 'Rumonge'],
    topLanguages: ['Kirundi', 'Francês', 'Inglês'],
    samplePhrase: ['Amahoro! Kaze mu Burundi!', 'Paz! Seja muito bem-vindo ao Burundi!', 'Kirundi'],
    fallbackColors: ['#ce1126', '#1eb53a'],
    emblemDescription: 'Escudo vermelho orlado de ouro com a cabeça de um leão dourado, cruzado por trás por três lanças tradicionais africanas sobre faixa "Unité, Travail, Progrès".',
    landmark: ['Margens do Lago Tanganica e Tambores Sagrados de Gishora', 'O segundo lago mais profundo e volumoso de água doce da Terra (após o Baikal) e o santuário real dos percussionistas tradicionais burundianos (Patrimônio da UNESCO).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lake_Tanganyika_Burundi.jpg/800px-Lake_Tanganyika_Burundi.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Burundi?',
        optionsPt: [
          'Em 2018–2019, transferiu oficialmente sua capital política de Bujumbura (às margens do Lago Tanganica) para Gitega, no centro montanhoso do país.',
          'É um país costeiro banhado pelo Oceano Índico.',
          'Gitega tem dez vezes mais habitantes que Bujumbura.',
          'Fica localizado na África Ocidental.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual aspecto hidrográfico notável ocorre na localidade de Rutovu, no sul montanhoso do Burundi?',
        optionsPt: [
          'Abriga o riacho Kasumo, considerado a nascente meridional mais distante de toda a bacia do Rio Nilo.',
          'É o local onde o Rio Zambeze deságua no mar.',
          'Fica abaixo do nível do mar.',
          'É o único gêiser de gelo da África.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Após ser integrado à África Oriental Alemã no final do século XIX, sob mandato de qual país europeu ficou o território de Ruanda-Urundi até a independência em 1962?',
        optionsPt: ['Bélgica', 'Espanha', 'Suécia', 'Países Baixos'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'RWA', iso2: 'RW', numericId: '646',
    namePt: 'Ruanda', aliases: ['República de Ruanda'],
    continent: 'África', difficulty: 'medio',
    capital: 'Kigali', capitalCoords: [-1.9441, 30.0619],
    neighbors: ['UGA', 'TZA', 'BDI', 'COD'],
    areaKm2: 26338, population: 14094683, gdpPerCapita: 1000,
    currency: ['Franco ruandês', 'RWF', 'RF'],
    topCities: ['Kigali', 'Butare', 'Gisenyi', 'Ruhengeri'],
    topLanguages: ['Kinyarwanda', 'Francês', 'Inglês', 'Suaíli'],
    samplePhrase: ['Muraho! Murakaza neza mu Rwanda!', 'Olá! Sejam bem-vindos a Ruanda!', 'Kinyarwanda'],
    fallbackColors: ['#00a1de', '#fad201'],
    emblemDescription: 'Selo circular envolto por um nó de corda verde exibindo um cesto tradicional agaseke, roda dentada, sol dourado, hastes de sorgo e café e dois escudos laterais.',
    landmark: ['Parque Nacional dos Vulcões (Montanhas Virunga)', 'Cadeia de vulcões cobertos por florestas de bambu e neblina no noroeste de Ruanda, santuário mundial dos gorilas-das-montanhas estudados por Dian Fossey.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Virunga_Mountains_Rwanda.jpg/800px-Virunga_Mountains_Rwanda.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Ruanda?',
        optionsPt: [
          'Conhecida como a "Terra das Mil Colinas", possui a maior proporção mundial de mulheres eleitas na câmara baixa do parlamento nacional (mais de 60%) e proibiu sacolas plásticas descartáveis desde 2008.',
          'Possui extenso litoral no Oceano Índico.',
          'É o país menos densamente povoado da África.',
          'Sua capital Kigali fica ao nível do mar.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chama o mutirão comunitário tradicional realizado no último sábado de cada mês em Ruanda, contribuindo para fazer de Kigali uma das capitais mais limpas da África?',
        optionsPt: ['Umuganda', 'Harambee', 'Indaba', 'Kgotla'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano Ruanda adotou sua atual bandeira azul-celeste, amarela e verde com um sol dourado de 24 raios, simbolizando esperança, unidade e reconstrução nacional após a tragédia de 1994?',
        optionsPt: ['2001', '1962', '1918', '1975'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'UGA', iso2: 'UG', numericId: '800',
    namePt: 'Uganda', aliases: ['República de Uganda'],
    continent: 'África', difficulty: 'medio',
    capital: 'Campala', capitalCoords: [0.3476, 32.5825],
    neighbors: ['SSD', 'KEN', 'TZA', 'RWA', 'COD'],
    areaKm2: 241038, population: 48582334, gdpPerCapita: 1014,
    currency: ['Xelim ugandense', 'UGX', 'USh'],
    topCities: ['Campala', 'Nansana', 'Kira', 'Mbarara'],
    topLanguages: ['Inglês', 'Suaíli', 'Luganda'],
    samplePhrase: ['Oli otya! Tukusanyukidde mu Uganda!', 'Como vai? Temos alegria em recebê-lo em Uganda!', 'Luganda'],
    fallbackColors: ['#fcdc04', '#d90000'],
    emblemDescription: 'Escudo tradicional africano com ondas do Lago Vitória, sol radiante e tambor real, cruzado por duas lanças e amparado por um antílope kob e um grou-coroado.',
    landmark: ['Cataratas Murchison e Montanhas Rwenzori ("Montanhas da Lua")', 'Garganta estreita de 7 metros pela qual todo o volume do Nilo Vitória despenca com força estrondosa e os picos glaciais equatoriais de Rwenzori.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Murchison_Falls_Uganda.jpg/800px-Murchison_Falls_Uganda.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Uganda?',
        optionsPt: [
          'É cortada pela Linha do Equador, compartilha quase metade do Lago Vitória (o maior lago da África) e estampa o grou-coroado-cinzento no centro de sua bandeira.',
          'É banhada pelo Mar Vermelho a leste.',
          'Não possui parques nacionais nem primatas.',
          'Faz fronteira direta com a Etiópia e a Somália.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual cidade ugandense na margem norte do Lago Vitória começa oficialmente o curso do Nilo Branco (Nilo Vitória)?',
        optionsPt: ['Jinja', 'Mombasa', 'Dodoma', 'Asmara'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual estadista britânico descreveu Uganda em seu livro de 1908 ("My African Journey") com o famoso epíteto de "A Pérola da África"?',
        optionsPt: ['Winston Churchill', 'David Livingstone', 'Benjamin Disraeli', 'Cecil Rhodes'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SSD', iso2: 'SS', numericId: '728',
    namePt: 'Sudão do Sul', aliases: ['República do Sudão do Sul', 'Sudao do Sul'],
    continent: 'África', difficulty: 'medio',
    capital: 'Juba', capitalCoords: [4.8594, 31.5713],
    neighbors: ['SDN', 'ETH', 'KEN', 'UGA', 'COD', 'CAF'],
    areaKm2: 619745, population: 11088796, gdpPerCapita: 1072,
    currency: ['Libra sul-sudanesa', 'SSP', '£'],
    topCities: ['Juba', 'Wau', 'Malakal', 'Yei'],
    topLanguages: ['Inglês', 'Dinka', 'Árabe de Juba'],
    samplePhrase: ['Kudual! Welcome to South Sudan!', 'Saudações! Seja bem-vindo ao Sudão do Sul!', 'Dinka e Inglês'],
    fallbackColors: ['#078930', '#0f47af'],
    emblemDescription: 'Uma águia-pescadora-africana de asas abertas diante de uma lança e uma pá cruzadas, carregando um escudo tradicional e o lema "Justice, Liberty, Prosperity".',
    landmark: ['Pantanal do Sudd no Nilo Branco e Parque Nacional de Boma', 'Uma das maiores áreas úmidas de água doce do planeta, formada pelo Nilo Branco, e cenário de uma das maiores migrações terrestres de antílopes da África.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/White_Nile_Juba_South_Sudan.jpg/800px-White_Nile_Juba_South_Sudan.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Sudão do Sul?',
        optionsPt: [
          'Proclamado independente em 9 de julho de 2011, é atualmente o Estado soberano membro da ONU mais jovem do mundo.',
          'Possui um porto marítimo no Mar Vermelho.',
          'Tornou-se independente em 1960 junto com o Chade.',
          'Sua capital é Cartum.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chama o gigantesco pântano fluvial formado pelo Nilo Branco no centro do Sudão do Sul, uma das maiores zonas alagadas tropicais da Terra?',
        optionsPt: ['Sudd', 'Pantanal do Kalahari', 'Pântano de Pripyat', ' Bacia do Rif'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Aproximadamente qual percentual dos eleitores sul-sudaneses votou a favor da independência no histórico referendo de autodeterminação de janeiro de 2011?',
        optionsPt: ['Quase 99% (98,83%)', 'Cerca de 51%', 'Cerca de 62%', 'Exatos 75%'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ETH', iso2: 'ET', numericId: '231',
    namePt: 'Etiópia', aliases: ['República Democrática Federal da Etiópia', 'Abissínia', 'Etiopia'],
    continent: 'África', difficulty: 'facil',
    capital: 'Adis Abeba', capitalCoords: [9.032, 38.7469],
    neighbors: ['ERI', 'DJI', 'SOM', 'KEN', 'SSD', 'SDN'],
    areaKm2: 1104300, population: 126527060, gdpPerCapita: 1293,
    currency: ['Birr etíope', 'ETB', 'Br'],
    topCities: ['Adis Abeba', 'Dire Dawa', 'Mekelle', 'Gondar'],
    topLanguages: ['Amárico', 'Oromo', 'Tigrínia'],
    samplePhrase: ['ሰላም! እንኳን ደህና መጡ!', 'Selam! Sejam muito bem-vindos!', 'Amárico'],
    fallbackColors: ['#078930', '#fcdd09'],
    emblemDescription: 'Disco circular azul-real exibindo um pentagrama dourado entrelaçado com raios luminosos iguais, simbolizando a igualdade das nações, nacionalidades e povos etíopes.',
    landmark: ['Igrejas Escavadas na Rocha de Lalibela e Montes Simien', 'Onze igrejas monolíticas medievais do século XII esculpidas de cima para baixo em rocha vulcânica viva nas montanhas etíopes.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bete_Giyorgis_Lalibela_Ethiopia.jpg/800px-Bete_Giyorgis_Lalibela_Ethiopia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Etiópia?',
        optionsPt: [
          'É o país sem litoral mais populoso do mundo, berço botânico do café arábica, sede da União Africana em Adis Abeba e utiliza um calendário próprio de 13 meses e o alfabeto Ge’ez.',
          'Possui extenso litoral no Oceano Índico.',
          'Foi colonizada pelos britânicos durante todo o século XIX.',
          'Usa o mesmo calendário gregoriano e está exatamente no mesmo ano que a Europa.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que as cores verde, amarela e vermelha da bandeira da Etiópia são conhecidas mundialmente como as "cores pan-africanas", adotadas por mais de uma dezena de países africanos?',
        optionsPt: [
          'Porque a Etiópia manteve sua soberania contra o colonialismo europeu, tornando-se o grande símbolo inspirador para as independências africanas do século XX.',
          'Porque foram escolhidas na Conferência de Berlim.',
          'Por determinação da ONU em 1948.',
          'Porque representam o Saara, o Congo e o Cabo.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em qual célebre batalha de março de 1896 as forças etíopes do Imperador Menelik II e da Imperatriz Taytu derrotaram decisivamente o exército invasor italiano?',
        optionsPt: ['Batalha de Adwa', 'Batalha de Isandlwana', 'Batalha de Omdurman', 'Batalha de El Alamein'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ERI', iso2: 'ER', numericId: '232',
    namePt: 'Eritreia', aliases: ['Estado da Eritreia'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Asmara', capitalCoords: [15.3229, 38.9251],
    neighbors: ['SDN', 'ETH', 'DJI'],
    areaKm2: 117600, population: 3748901, gdpPerCapita: 689,
    currency: ['Nakfa eritreia', 'ERN', 'Nfk'],
    topCities: ['Asmara', 'Keren', 'Massawa', 'Assab'],
    topLanguages: ['Tigrínia', 'Árabe', 'Inglês'],
    samplePhrase: ['ሰላም! እንቋዕ ብደሓን መጻእኩም!', 'Selam! Que bom que chegaram em paz!', 'Tigrínia'],
    fallbackColors: ['#ea0437', '#12ad2b'],
    emblemDescription: 'Emblema circular azul-claro exibindo um dromedário natural caminhando no deserto, cercado por uma coroa de dois ramos dourados de oliveira.',
    landmark: ['Arquitetura Modernista de Asmara e Arquipélago de Dahlak', 'Centro urbano Art Déco e racionalista preservado a 2.325 m de altitude (Patrimônio da UNESCO) e as ilhas coralinas do Mar Vermelho.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fiat_Tagliero_Asmara_Eritrea.jpg/800px-Fiat_Tagliero_Asmara_Eritrea.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Eritreia?',
        optionsPt: [
          'Seu nome deriva de "Mare Erythraeum" (nome greco-latino do Mar Vermelho, que banha toda a sua costa), e sua capital Asmara é Patrimônio da UNESCO por sua arquitetura modernista.',
          'É um país sem litoral no sul da África.',
          'Ainda forma uma federação com a Etiópia desde 1993.',
          'Fica situada na costa do Atlântico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual famoso edifício futurista de 1938 em Asmara foi projetado como um posto de combustível com marquises de concreto de 15 metros sem pilares, imitando as asas de um avião?',
        optionsPt: ['Edifício Fiat Tagliero', 'Torre de Massawa', 'Palácio de Axum', 'Estação de Assab'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano a Eritreia tornou-se formalmente um Estado soberano independente após trinta anos de conflito e um referendo supervisionado pela ONU?',
        optionsPt: ['1993', '1960', '1945', '2011'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'DJI', iso2: 'DJ', numericId: '262',
    namePt: 'Djibuti', aliases: ['República do Djibuti', 'Jibuti'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Djibuti', capitalCoords: [11.5721, 43.1456],
    neighbors: ['ERI', 'ETH', 'SOM', 'YEM'],
    areaKm2: 23200, population: 1136455, gdpPerCapita: 3606,
    currency: ['Franco do Djibuti', 'DJF', 'Fdj'],
    topCities: ['Djibuti', 'Ali Sabieh', 'Tadjoura', 'Obock'],
    topLanguages: ['Francês', 'Árabe', 'Somali', 'Afar'],
    samplePhrase: ['Soo dhowow! Bienvenue à Djibouti!', 'Seja bem-vindo ao Djibuti!', 'Somali e Francês'],
    fallbackColors: ['#6ab2e7', '#12ad2b'],
    emblemDescription: 'Emblema com uma lança vertical atrás de um escudo tradicional sob uma estrela vermelha, ladeado por duas mãos segurando facões cerimoniais afars e somalis e ramos de louro.',
    landmark: ['Lago Assal e Lago Abbe', 'Cratera vulcânica hipersalina situada a 155 metros abaixo do nível do mar (o ponto mais baixo de toda a África) cercada por campos brancos de sal e águas turquesa.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lake_Assal_Djibouti.jpg/800px-Lake_Assal_Djibouti.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Djibuti?',
        optionsPt: [
          'Guarda a margem africana do estratégico Estreito de Bab el-Mandeb (entre o Mar Vermelho e o Golfo de Áden) e abriga o Lago Assal, ponto terrestre mais baixo da África (-155 m).',
          'É um país sem litoral nas montanhas da África Central.',
          'Sua capital tem um nome diferente do nome do país.',
          'Faz fronteira direta com o Quênia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o porto de Djibuti tem importância vital para o comércio exterior de seu vizinho de mais de 120 milhões de habitantes, a Etiópia?',
        optionsPt: [
          'Porque a Etiópia não tem litoral e escoa a maior parte de suas importações e exportações pelo porto e pela ferrovia Adis Abeba–Djibuti.',
          'Porque é o único porto de água doce do Índico.',
          'Porque fica ligado ao Rio Nilo por um canal.',
          'Por produzir 80% do trigo africano.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por quais nomes coloniais o Djibuti foi conhecido antes de sua independência da França em junho de 1977?',
        optionsPt: [
          'Costa Francesa dos Somalis e Território Francês dos Afars e dos Issas',
          'Somalilândia Britânica',
          'África Oriental Portuguesa',
          'Protetorado de Socotra'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SOM', iso2: 'SO', numericId: '706',
    namePt: 'Somália', aliases: ['República Federal da Somália', 'Somalia'],
    continent: 'África', difficulty: 'facil',
    capital: 'Mogadíscio', capitalCoords: [2.0469, 45.3182],
    neighbors: ['DJI', 'ETH', 'KEN'],
    areaKm2: 637657, population: 18143378, gdpPerCapita: 644,
    currency: ['Xelim somali', 'SOS', 'Sh.So.'],
    topCities: ['Mogadíscio', 'Hargeisa', 'Kismayo', 'Bosaso'],
    topLanguages: ['Somali', 'Árabe'],
    samplePhrase: ['Assalamu calaykum! Soo dhowow!', 'A paz esteja convosco! Seja muito bem-vindo!', 'Somali'],
    fallbackColors: ['#4189dd', '#ffffff'],
    emblemDescription: 'Escudo azul-celeste orlado de ouro com uma estrela branca de cinco pontas ao centro, sustentado por dois leopardos naturais erguidos sobre duas lanças e folhas de palmeira.',
    landmark: ['Arte Rupestre de Laas Geel e Cabo Guardafui', 'Abrigos rochosos neolíticos com pinturas policromáticas de até 5.000 anos extraordinariamente preservadas e o promontório extremo da ponta do Chifre da África.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Laas_Geel_Somalia.jpg/800px-Laas_Geel_Somalia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Somália?',
        optionsPt: [
          'Ocupa a ponta oriental do Chifre da África ( formato de número "7") e possui a linha costeira mais longa de toda a África continental, com mais de 3.000 km entre o Golfo de Áden e o Oceano Índico.',
          'É um país sem saída para o mar.',
          'Fica inteiramente no hemisfério norte, sem tocar a Linha do Equador.',
          'Usa uma bandeira preta e amarela com três estrelas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simbolizam as cinco pontas da estrela branca ("Estrela da Unidade") sobre o campo azul da bandeira da Somália?',
        optionsPt: [
          'As cinco regiões históricas habitadas pelo povo somali no Chifre da África.',
          'Os cinco grandes lagos do Rift.',
          'Os cinco portos do Mar Vermelho.',
          'As cinco dinastias egípcias.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como os antigos egípcios provavelmente chamavam a região costeira do Chifre da África (atual Somália/Eritreia), famosa nas expedições da faraó Hatshepsut pelo comércio de mirra e incenso?',
        optionsPt: ['Terra de Punt', 'Reino de Cartago', 'Cirenaica', ' Mauritânia Tingitana'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'KEN', iso2: 'KE', numericId: '404',
    namePt: 'Quênia', aliases: ['República do Quênia', 'Quenia'],
    continent: 'África', difficulty: 'facil',
    capital: 'Nairóbi', capitalCoords: [-1.2921, 36.8219],
    neighbors: ['ETH', 'SOM', 'TZA', 'UGA', 'SSD'],
    areaKm2: 580367, population: 55100586, gdpPerCapita: 1950,
    currency: ['Xelim queniano', 'KES', 'KSh'],
    topCities: ['Nairóbi', 'Mombaça', 'Kisumu', 'Nakuru'],
    topLanguages: ['Suaíli', 'Inglês'],
    samplePhrase: ['Jambo! Karibu sana Kenya! Hakuna matata!', 'Olá! Seja muito bem-vindo ao Quênia! Sem problemas!', 'Suaíli'],
    fallbackColors: ['#000000', '#bb0000'],
    emblemDescription: 'Escudo tradicional guerreiro Maasai preto, vermelho e verde com um galo branco segurando machado sobre duas lanças cruzadas, amparado por dois leões sobre a silhueta do Monte Quênia e lema "Harambee".',
    landmark: ['Reserva Nacional de Maasai Mara e Monte Quênia', 'Savanas célebres pela Grande Migração anual de milhões de gnus e zebras e o segundo pico mais alto da África (Monte Quênia, 5.199 m), cortado pela Linha do Equador.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mount_Kenya_view.jpg/800px-Mount_Kenya_view.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Quênia?',
        optionsPt: [
          'Nairóbi é uma das únicas capitais do mundo que abriga um parque nacional de vida selvagem (com leões, girafas e rinocerontes) dentro de seus limites urbanos, e o país é potência mundial nas corridas de longa distância.',
          'O Monte Kilimanjaro fica localizado dentro do território do Quênia.',
          'É um país sem litoral na África Oriental.',
          'Mombaça é a capital federal do país.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa a palavra suaíli "Harambee", inscrita na base do brasão nacional do Quênia?',
        optionsPt: ['"Puxemos todos juntos" (trabalho comunitário solidário)', '"Terra da neve equatorial"', '"Estrela do Índico"', '"Vitória pela lança"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual ambientalista queniana fundou o Movimento Cinturão Verde (plantando dezenas de milhões de árvores) e tornou-se em 2004 a primeira mulher africana laureada com o Prêmio Nobel da Paz?',
        optionsPt: ['Wangari Maathai', 'Nadine Gordimer', 'Chimamanda Adichie', 'Graça Machel'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TZA', iso2: 'TZ', numericId: '834',
    namePt: 'Tanzânia', aliases: ['República Unida da Tanzânia', 'Tanzania'],
    continent: 'África', difficulty: 'facil',
    capital: 'Dodoma', capitalCoords: [-6.163, 35.7516],
    neighbors: ['KEN', 'UGA', 'RWA', 'BDI', 'COD', 'ZMB', 'MWI', 'MOZ'],
    areaKm2: 947303, population: 67438106, gdpPerCapita: 1211,
    currency: ['Xelim tanzaniano', 'TZS', 'TSh'],
    topCities: ['Dar es Salaam', 'Mwanza', 'Arusha', 'Dodoma'],
    topLanguages: ['Suaíli', 'Inglês'],
    samplePhrase: ['Habari yako! Karibu Tanzania!', 'Como vai você? Bem-vindo à Tanzânia!', 'Suaíli'],
    fallbackColors: ['#1eb53a', '#00a3dd'],
    emblemDescription: 'Escudo guerreiro africano dividido em quatro seções com tocha da liberdade (Uhuru), bandeira nacional, lanças cruzadas e ondas do mar, amparado por um homem e uma mulher segurando presas de elefante.',
    landmark: ['Monte Kilimanjaro e Parque Nacional do Serengeti', 'O ponto culminante de todo o continente africano (5.895 m), vulcão adormecido de topo nevado, junto às vastas planícies do Serengeti e Cratera de Ngorongoro.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Mount_Kilimanjaro.jpg/800px-Mount_Kilimanjaro.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Tanzânia?',
        optionsPt: [
          'Seu território faz limite com os três maiores lagos da África (Vitória, Tanganica e Niassa/Malaui), abriga o Monte Kilimanjaro e tem Dodoma como capital oficial, embora Dar es Salaam seja a maior cidade.',
          'Zanzibar é um país soberano separado com assento próprio na ONU.',
          'É um país sem saída para o Oceano Índico.',
          'Faz fronteira direta com a África do Sul.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Da fusão dos nomes de quais dois territórios recém-independentes nasceu em 1964 o nome "Tanzânia" (sob a presidência de Julius Nyerere)?',
        optionsPt: ['Tanganica + Zanzibar', 'Tana + Zambeze', 'Tanga + Niassalândia', 'Tabora + Zululândia'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual famoso desfiladeiro arqueológico no norte da Tanzânia é conhecido como um "Berço da Humanidade" pelas descobertas paleoantropológicas do casal Louis e Mary Leakey?',
        optionsPt: ['Garganta de Olduvai', 'Vale dos Reis', 'Caverna de Lascaux', 'Cânion de Fish River'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SYC', iso2: 'SC', numericId: '690',
    namePt: 'Seicheles', aliases: ['República das Seicheles', 'Seychelles'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Victoria', capitalCoords: [-4.6191, 55.4513],
    neighbors: ['MDG', 'COM', 'MUS'],
    areaKm2: 459, population: 107660, gdpPerCapita: 17879,
    currency: ['Rupia seichelense', 'SCR', 'SR'],
    topCities: ['Victoria', 'Anse Boileau', 'Bel Ombre', 'Beau Vallon'],
    topLanguages: ['Crioulo Seichelense', 'Inglês', 'Francês'],
    samplePhrase: ['Bonzour! Mon kontan vwar ou Sesel!', 'Bom dia! Estou feliz em ver você nas Seicheles!', 'Crioulo Seichelense'],
    fallbackColors: ['#003f87', '#d62828'],
    emblemDescription: 'Escudo mostrando uma tartaruga-gigante de Aldabra sob uma palmeira coco-do-mar diante do oceano e ave tropical, amparado por dois espadartes prateados.',
    landmark: ['Reserva Natural do Vallée de Mai e Atol de Aldabra', 'Floresta primitiva na ilha de Praslin onde cresce o endêmico coco-do-mar (a maior semente do reino vegetal) e o atol de Aldabra com mais de 100.000 tartarugas-gigantes.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Anse_Source_d%27Argent_2-La_Digue.jpg/800px-Anse_Source_d%27Argent_2-La_Digue.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre as Seicheles?',
        optionsPt: [
          'Com cerca de 107 mil habitantes e 115 ilhas graníticas e coralinas no Oceano Índico, é o menor e menos populoso Estado soberano pertencente à África, e sua bandeira irradia cinco faixas oblíquas a partir do canto inferior.',
          'Fica localizada no Oceano Atlântico, perto das Canárias.',
          'É uma península ligada ao litoral da Tanzânia.',
          'Não possui espécies endêmicas de tartarugas ou palmeiras.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que as ilhas centrais das Seicheles (como Mahé, Praslin e La Digue) são geologicamente raras entre as pequenas ilhas oceânicas do mundo?',
        optionsPt: [
          'São as únicas ilhas oceânicas de alto-mar compostas por granito continental antigo (fragmento de Gondwana), e não apenas por vulcões ou coral.',
          'São feitas inteiramente de sal-gema.',
          'Flutuam sobre calotas de gelo submarino.',
          'Emergiram apenas no século XIX.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Até o final do século XVIII, quando colonos franceses estabeleceram plantações de especiarias e batizaram o arquipélago em homenagem ao ministro Jean Moreau de Séchelles, quem habitava permanentemente as ilhas?',
        optionsPt: [
          'As ilhas eram desabitadas permanentemente (embora visitadas ocasionalmente por navegadores árabes, austronésios e portugueses como Vasco da Gama em 1502).',
          'Uma dinastia de reis persas.',
          'Mercadores vikings.',
          'O Império Inca.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'COM', iso2: 'KM', numericId: '174',
    namePt: 'Comores', aliases: ['União das Comores'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Moroni', capitalCoords: [-11.7172, 43.2473],
    neighbors: ['MDG', 'MOZ', 'TZA', 'SYC'],
    areaKm2: 1861, population: 852075, gdpPerCapita: 1587,
    currency: ['Franco comorense', 'KMF', 'CF'],
    topCities: ['Moroni', 'Mutsamudu', 'Fomboni', 'Domoni'],
    topLanguages: ['Comorense (Shikomori)', 'Árabe', 'Francês'],
    samplePhrase: ['Bariza djioni! Karibu Komori!', 'Boa tarde! Seja bem-vindo às Comores!', 'Shikomori'],
    fallbackColors: ['#3a75c4', '#3d8e33'],
    emblemDescription: 'Selo circular com crescente lunar voltado para cima contendo quatro estrelas sobre sol radiante de oito pontas, emoldurado por ramos verdes de oliveira.',
    landmark: ['Vulcão Monte Karthala na Grande Comore', 'Um dos maiores vulcões ativos em escudo do mundo (2.361 m), cuja imensa caldeira domina a ilha principal de Ngazidja (Grande Comore).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Moroni_Old_Friday_Mosque_Comoros.jpg/800px-Moroni_Old_Friday_Mosque_Comoros.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre as Comores?',
        optionsPt: [
          'Situa-se na entrada norte do Canal de Moçambique (entre Moçambique e Madagascar), é o único Estado-membro da Liga Árabe inteiramente localizado no Hemisfério Sul e é apelidada de "Ilhas Perfumadas" pelo ylang-ylang.',
          'Fica localizada no Golfo da Guiné, no Atlântico.',
          'Não possui vulcões ativos.',
          'Faz fronteira terrestre com o Quênia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual célebre "fóssil vivo" marinho (um peixe de nadadeiras lobadas que se acreditava extinto há 65 milhões de anos) tem nas águas profundas das Comores uma de suas principais populações conhecidas?',
        optionsPt: ['Celacanto', 'Nautilus gigante do Ártico', 'Trilobita', 'Ictiossauro'],
        correctIndex: 0
      },
      history: {
        questionPt: 'De qual essência floral amplamente utilizada na alta perfumaria mundial (como no Chanel Nº 5) as Comores são o maior produtor e exportador global?',
        optionsPt: ['Ylang-ylang (além de cravo e baunilha)', 'Rosa-alpina', 'Eucalipto polar', 'Tulipa holandesa'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MDG', iso2: 'MG', numericId: '450',
    namePt: 'Madagascar', aliases: ['República de Madagascar', 'Madagáscar'],
    continent: 'África', difficulty: 'facil',
    capital: 'Antananarivo', capitalCoords: [-18.8792, 47.5079],
    neighbors: ['MOZ', 'COM', 'MUS', 'SYC'],
    areaKm2: 587041, population: 30325732, gdpPerCapita: 529,
    currency: ['Ariary malgaxe', 'MGA', 'Ar'],
    topCities: ['Antananarivo', 'Toamasina', 'Antsirabe', 'Mahajanga'],
    topLanguages: ['Malgaxe', 'Francês'],
    samplePhrase: ['Manao ahoana! Tongasoa eto Madagasikara!', 'Como vai você? Bem-vindo a Madagascar!', 'Malgaxe'],
    fallbackColors: ['#fc3d32', '#007e3a'],
    emblemDescription: 'Selo dourado com o mapa da ilha ao centro, cabeça estilizada de zebu vermelho na base e leque de folhas da árvore-do-viajante (Ravinala) irradiando no topo.',
    landmark: ['Avenida dos Baobás e Floresta de Pedra de Tsingy de Bemaraha', 'Alameda monumental de baobás gigantes centenários em Menabe e o labirinto de agulhas calcárias afiadas de Tsingy.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Avenue_of_the_Baobabs_Madagascar.jpg/800px-Avenue_of_the_Baobabs_Madagascar.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Madagascar?',
        optionsPt: [
          'É a quarta maior ilha do mundo (e a segunda maior nação insular após a Indonésia), onde cerca de 90% da vida selvagem — incluindo todas as mais de 100 espécies nativas de lêmures — é endêmica.',
          'O idioma malgaxe pertence à família banta da África Austral.',
          'Está ligada a Moçambique por um istmo terrestre.',
          'Não produz baunilha.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'A qual família linguística pertence surpreendentemente o idioma malgaxe, revelando a travessia oceânica de seus primeiros povoadores vindos de Bornéu há mais de 1.500 anos?',
        optionsPt: ['Família Austronésia (mesma família do malaio, indonésio e polinésio)', 'Família Semítica', 'Família Celta', 'Família Uto-Asteca'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual reino das terras altas centrais unificou grande parte de Madagascar no século XIX a partir do complexo palaciano real do Rova de Antananarivo antes da colonização francesa em 1896?',
        optionsPt: ['Reino de Imerina (Merina)', 'Reino Zulu', 'Império Ashanti', 'Sultanato de Kilwa'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MUS', iso2: 'MU', numericId: '480',
    namePt: 'Maurício', aliases: ['República de Maurício', 'Ilhas Maurício', 'Maurícia', 'Mauricio'],
    continent: 'África', difficulty: 'medio',
    capital: 'Port Louis', capitalCoords: [-20.1609, 57.5012],
    neighbors: ['MDG', 'SYC', 'COM'],
    areaKm2: 2040, population: 1300557, gdpPerCapita: 11417,
    currency: ['Rupia mauriciana', 'MUR', '₨'],
    topCities: ['Port Louis', 'Vacoas-Phoenix', 'Beau Bassin-Rose Hill', 'Curepipe'],
    topLanguages: ['Inglês', 'Francês', 'Crioulo Mauriciano'],
    samplePhrase: ['Ki manier? Bienveni dan Moris!', 'Como vai? Bem-vindo a Maurício!', 'Crioulo Mauriciano'],
    fallbackColors: ['#ea2839', '#1a206d'],
    emblemDescription: 'Escudo esquartelado com veleiro, três palmeiras, chave vermelha e estrela sobre monte, amparado pelo extinto pássaro Dodô à esquerda e um cervo Sambar à direita com canas-de-açúcar.',
    landmark: ['Montanha Le Morne Brabant e Terras de Sete Cores de Chamarel', 'Península basáltica monolítica de 556 m que serviu de refúgio a escravizados fugitivos (maroons) no século XIX e as dunas vulcânicas multicoloridas de Chamarel.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Le_Morne_Brabant_Mauritius.jpg/800px-Le_Morne_Brabant_Mauritius.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Maurício?',
        optionsPt: [
          'Situada nas Ilhas Mascarenhas no Oceano Índico, foi o único habitat natural do extinto pássaro Dodô, que até hoje figura como suporte oficial no brasão nacional.',
          'Fica localizada na costa atlântica da África Ocidental (confundida com a Mauritânia).',
          'Sua bandeira tem apenas duas cores.',
          'É um território ultramarino neerlandês.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em homenagem a qual príncipe holandês navegadores da Companhia das Índias Orientais batizaram a ilha de "Mauritius" em 1598?',
        optionsPt: ['Príncipe Maurício de Nassau', 'Imperador Maurício de Bizâncio', 'Rei Maurício da Saboia', 'Dom Maurício de Avis'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1847, a colônia britânica de Maurício emitiu dois selos postais ("Post Office" laranja e azul) que se tornaram lendários por qual razão?',
        optionsPt: [
          'São alguns dos selos filatélicos mais raros e valiosos da história mundial, os primeiros emitidos no Império Britânico fora da Grã-Bretanha.',
          'Foram impressos em folhas de ouro maciço.',
          'Tinham formato esférico.',
          'Retratavam Napoleão Bonaparte.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MWI', iso2: 'MW', numericId: '454',
    namePt: 'Malaui', aliases: ['República do Malaui', 'Malawi', 'Maláui'],
    continent: 'África', difficulty: 'medio',
    capital: 'Lilongwe', capitalCoords: [-13.9626, 33.7741],
    neighbors: ['TZA', 'MOZ', 'ZMB'],
    areaKm2: 118484, population: 20931751, gdpPerCapita: 673,
    currency: ['Kwacha malauiano', 'MWK', 'MK'],
    topCities: ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba'],
    topLanguages: ['Chichewa', 'Inglês'],
    samplePhrase: ['Muli bwanji! Takulandirani ku Malawi!', 'Como vai você? Recebemos você de braços abertos no Malaui!', 'Chichewa'],
    fallbackColors: ['#000000', '#ce1126'],
    emblemDescription: 'Escudo com ondas do Lago Malaui, leão dourado e sol nascente no horizonte negro, sustentado por um leão e um leopardo sobre a silhueta do Monte Mulanje com lema "Unity and Freedom".',
    landmark: ['Parque Nacional do Lago Malaui (Lago Niassa) e Maciço de Mulanje', 'Terceiro maior lago da África, que ocupa quase um quinto da área total do país e abriga mais espécies endêmicas de peixes ciclídeos que qualquer outro lago do planeta.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lake_Malawi_Cape_Maclear.jpg/800px-Lake_Malawi_Cape_Maclear.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Malaui?',
        optionsPt: [
          'Apelidado de "O Coração Quente da África", é um país alongado sem saída para o mar cuja fronteira oriental é ocupada pelas águas cristalinas do imenso Lago Malaui (Niassa).',
          'Possui portos marítimos no Oceano Índico.',
          'Faz fronteira direta com a África do Sul.',
          'Sua capital atual é Zomba.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa a palavra chichewa "Maravi" (da qual se origina o nome "Malaui"), representada pelo sol vermelho nascente na faixa superior preta de sua bandeira?',
        optionsPt: ['"Raios de luz refletidos / Chamas" (sobre as águas do lago ao amanhecer)', '"Montanha de gelo"', '"Rio subterrâneo"', '"Escudo de bronze"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial do Malaui durante o protetorado britânico entre 1907 e a independência em julho de 1964?',
        optionsPt: ['Niassalândia (Nyasaland)', 'Bechuanalândia', 'Basutolândia', 'Rodésia do Sul'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ZMB', iso2: 'ZM', numericId: '894',
    namePt: 'Zâmbia', aliases: ['República da Zâmbia', 'Zambia'],
    continent: 'África', difficulty: 'medio',
    capital: 'Lusaka', capitalCoords: [-15.3875, 28.3228],
    neighbors: ['COD', 'TZA', 'MWI', 'MOZ', 'ZWE', 'BWA', 'NAM', 'AGO'],
    areaKm2: 752618, population: 20569737, gdpPerCapita: 1369,
    currency: ['Kwacha zambiano', 'ZMW', 'ZK'],
    topCities: ['Lusaka', 'Kitwe', 'Ndola', 'Kabwe'],
    topLanguages: ['Inglês', 'Bemba', 'Nyanja'],
    samplePhrase: ['Muli shani! Mwaiseni mu Zambia!', 'Como está? Seja muito bem-vindo à Zâmbia!', 'Bemba'],
    fallbackColors: ['#198a00', '#ef7d00'],
    emblemDescription: 'Escudo de linhas onduladas pretas e brancas (as Cataratas Vitória), cruzado por picareta e enxada sob uma águia-pescadora dourada e amparado por um homem e uma mulher zambianos.',
    landmark: ['Cataratas Vitória (Mosi-oa-Tunya — "A Fumaça que Troveja")', 'A maior cortina contínua de queda-d’água do mundo (1.708 m de largura e 108 m de altura) no Rio Zambeze, na fronteira com o Zimbábue.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Victoria_Falls_Zambia_Zimbabwe.jpg/800px-Victoria_Falls_Zambia_Zimbabwe.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Zâmbia?',
        optionsPt: [
          'É um país sem litoral com oito vizinhos terrestres, cujo nome deriva do Rio Zambeze e cuja faixa laranja na bandeira simboliza a enorme riqueza mineral de seu Cinturão do Cobre (Copperbelt).',
          'É banhada pelo Oceano Atlântico a oeste.',
          'Não faz fronteira com Angola nem com Moçambique.',
          'As Cataratas Vitória ficam na fronteira norte com a Tanzânia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual raro ponto geográfico fluvial (Quádrupla Fronteira de Kazungula, agora cruzada por uma ponte curva) a Zâmbia encontra-se a poucos metros de outros três países?',
        optionsPt: ['Encontro entre Zâmbia, Botsuana, Zimbábue e Namíbia no Rio Zambeze', 'Encontro no Lago Vitória', 'Foz do Rio Limpopo', 'Estreito de Moçambique'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial da Zâmbia antes de conquistar sua independência do Reino Unido em outubro de 1964 sob a liderança de Kenneth Kaunda?',
        optionsPt: ['Rodésia do Norte', 'África do Sudoeste', 'Transvaal Oriental', 'Ubangui Austral'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ZWE', iso2: 'ZW', numericId: '716',
    namePt: 'Zimbábue', aliases: ['República do Zimbábue', 'Zimbabue'],
    continent: 'África', difficulty: 'medio',
    capital: 'Harare', capitalCoords: [-17.8252, 31.0335],
    neighbors: ['ZMB', 'MOZ', 'ZAF', 'BWA'],
    areaKm2: 390757, population: 16665409, gdpPerCapita: 1592,
    currency: ['Ouro do Zimbábue (ZiG) / Dólar', 'ZWG', 'ZiG'],
    topCities: ['Harare', 'Bulawayo', 'Chitungwiza', 'Mutare'],
    topLanguages: ['Shona', 'Ndebele', 'Inglês'],
    samplePhrase: ['Makadii! Titambire muZimbabwe!', 'Como estão? Sejam bem-vindos ao Zimbábue!', 'Shona'],
    fallbackColors: ['#319208', '#ffd200'],
    emblemDescription: 'Escudo verde com catorze ondas azuis e brancas e as muralhas cônicas do Grande Zimbábue, encimado pela Ave do Zimbábue em pedra-sabão sobre estrela vermelha e amparado por dois antílopes kudu.',
    landmark: ['Ruínas Monumentais do Grande Zimbábue e Cataratas Vitória', 'Imponente cidade medieval de muralhas de granito encaixadas sem argamassa (séculos XI–XV), que deu o próprio nome ("Casas de Pedra") ao país moderno.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Great_Zimbabwe_Conical_Tower.jpg/800px-Great_Zimbabwe_Conical_Tower.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Zimbábue?',
        optionsPt: [
          'Situado em um planalto sem litoral entre os rios Zambeze (ao norte) e Limpopo (ao sul), leva na bandeira e no brasão a escultura em pedra-sabão da Ave do Grande Zimbábue.',
          'Possui extenso litoral no Canal de Moçambique.',
          'Faz fronteira direta com Angola e Tanzânia.',
          'Harare chamava-se Lourenço Marques no período colonial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa a expressão shona "Dzimba-dza-mabwe", da qual deriva diretamente o nome "Zimbábue"?',
        optionsPt: ['"Grandes casas de pedra"', '"Terra dos cinco rios"', '"Montanha de marfim"', '"Savana dourada"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual grande lago artificial de hidrelétrica construído nos anos 1950 na fronteira entre o Zimbábue e a Zâmbia é o maior reservatório artificial do mundo em volume de água?',
        optionsPt: ['Lago Kariba', 'Lago Nasser', 'Lago Tanganica', 'Lago Rodolfo'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MOZ', iso2: 'MZ', numericId: '508',
    namePt: 'Moçambique', aliases: ['República de Moçambique', 'Mocambique'],
    continent: 'África', difficulty: 'facil',
    capital: 'Maputo', capitalCoords: [-25.9692, 32.5732],
    neighbors: ['TZA', 'MWI', 'ZMB', 'ZWE', 'ZAF', 'SWZ'],
    areaKm2: 801590, population: 33897354, gdpPerCapita: 608,
    currency: ['Metical moçambicano', 'MZN', 'MT'],
    topCities: ['Maputo', 'Matola', 'Nampula', 'Beira'],
    topLanguages: ['Português', 'Macua', 'Changane'],
    samplePhrase: ['Kanimambo! Seja muito bem-vindo a Moçambique!', 'Muito obrigado! Seja muito bem-vindo a Moçambique!', 'Changane e Português'],
    fallbackColors: ['#007168', '#fce100'],
    emblemDescription: 'Roda dentada cercada por hastes de milho e cana-de-açúcar contendo o Monte Namuli, sol vermelho sobre o Índico, livro aberto, enxada e fuzil AK-47 cruzados sob estrela vermelha.',
    landmark: ['Ilha de Moçambique e Arquipélago de Bazaruto', 'Antiga capital insular fortificada do século XVI (Patrimônio da UNESCO, que deu nome a todo o país) e as dunas e recifes turquesa de Bazaruto.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fort_Sao_Sebastiao_Mozambique_Island.jpg/800px-Fort_Sao_Sebastiao_Mozambique_Island.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Moçambique?',
        optionsPt: [
          'É o único país soberano de língua oficial portuguesa banhado pelo Oceano Índico (e membro tanto da CPLP quanto da Commonwealth), exibindo um livro aberto, uma enxada e um fuzil em sua bandeira.',
          'É um país sem saída para o mar.',
          'Sua capital Maputo fica na fronteira norte com a Tanzânia.',
          'Usa o Kwanza como moeda nacional.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual aclamado escritor moçambicano de língua portuguesa, biólogo e autor de "Terra Sonâmbula", recebeu o Prêmio Camões em 2013?',
        optionsPt: ['Mia Couto', 'Pepetela', 'José Saramago', 'Baltasar Lopes'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial da capital moçambicana Maputo até fevereiro de 1976, poucos meses após a proclamação da independência por Samora Machel em junho de 1975?',
        optionsPt: ['Lourenço Marques', 'Nova Lisboa', 'Vila Cabral', 'Porto Amélia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BWA', iso2: 'BW', numericId: '072',
    namePt: 'Botsuana', aliases: ['República de Botsuana', 'Botswana'],
    continent: 'África', difficulty: 'medio',
    capital: 'Gaborone', capitalCoords: [-24.6282, 25.9231],
    neighbors: ['NAM', 'ZMB', 'ZWE', 'ZAF'],
    areaKm2: 581730, population: 2675352, gdpPerCapita: 7250,
    currency: ['Pula de Botsuana', 'BWP', 'P'],
    topCities: ['Gaborone', 'Francistown', 'Molepolole', 'Maun'],
    topLanguages: ['Inglês', 'Setswana'],
    samplePhrase: ['Dumela rra/mma! Goroga sentle mo Botswana!', 'Olá senhor/senhora! Boa chegada a Botsuana!', 'Setswana'],
    fallbackColors: ['#75aadb', '#000000'],
    emblemDescription: 'Escudo tradicional africano com três rodas dentadas, três ondas de água azul e cabeça de touro, sustentado por duas zebras (animal nacional) segurando presa de marfim e sorgo com o lema "Pula".',
    landmark: ['Delta do Okavango e Colinas Rupestres de Tsodilo', 'Um dos maiores deltas aluviais interiores do planeta, cujas águas deságuam diretamente nas areias do Deserto do Kalahari sem jamais chegar ao oceano.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Okavango_Delta_Botswana.jpg/800px-Okavango_Delta_Botswana.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Botsuana?',
        optionsPt: [
          'Abriga a maior população mundial de elefantes-africanos (especialmente no Parque Nacional de Chobe), é uma das democracias mais estáveis da África desde 1966 e grande produtor de diamantes.',
          'Possui portos marítimos no Oceano Atlântico.',
          'É coberto em 90% por florestas equatoriais chuvosas.',
          'Faz fronteira direta com Moçambique.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa a palavra setswana "Pula", tão preciosa no clima semiárido do Kalahari que foi escolhida tanto como lema nacional no brasão quanto como nome oficial da moeda de Botsuana?',
        optionsPt: ['"Chuva" (e, por extensão, bênção e prosperidade)', '"Diamante branco"', '"Leão da estepe"', '"Ouro puro"'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial de Botsuana durante o protetorado britânico antes de conquistar a independência em setembro de 1966 sob Seretse Khama?',
        optionsPt: ['Protetorado da Bechuanalândia', 'Rodésia Ocidental', 'Zululândia', 'Costa dos Esqueletos'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'NAM', iso2: 'NA', numericId: '516',
    namePt: 'Namíbia', aliases: ['República da Namíbia', 'Namibia'],
    continent: 'África', difficulty: 'medio',
    capital: 'Windhoek', capitalCoords: [-22.5609, 17.0658],
    neighbors: ['AGO', 'ZMB', 'BWA', 'ZAF'],
    areaKm2: 825615, population: 2604172, gdpPerCapita: 4743,
    currency: ['Dólar namibiano', 'NAD', 'N$'],
    topCities: ['Windhoek', 'Rundu', 'Walvis Bay', 'Swakopmund'],
    topLanguages: ['Inglês', 'Oshiwambo', 'Africâner', 'Alemão'],
    samplePhrase: ['Wa lalapo! Welcome to the Land of the Brave!', 'Bom dia! Bem-vindo à Terra dos Bravos!', 'Oshiwambo e Inglês'],
    fallbackColors: ['#003580', '#d21034'],
    emblemDescription: 'Escudo reproduzindo a bandeira nacional encimado por uma águia-pescadora-africana, amparado por dois antílopes órix (gemsbok) de chifres longos sobre duna com a planta Welwitschia.',
    landmark: ['Dunas Vermelhas de Sossusvlei (Deadvlei) no Deserto do Namibe', 'Altíssimas dunas alaranjadas de óxido de ferro cercando bacias de argila branca com árvores petrificadas pelo sol no deserto costeiro mais antigo da Terra.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Deadvlei_Sossusvlei_Namibia.jpg/800px-Deadvlei_Sossusvlei_Namibia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Namíbia?',
        optionsPt: [
          'Após a Mongólia, é o segundo Estado soberano menos densamente povoado do mundo, batizado a partir do milenar Deserto do Namibe, e possui no nordeste o longo corredor da Faixa de Caprivi até o Rio Zambeze.',
          'É um país sem litoral encravado a leste de Botsuana.',
          'Tornou-se independente em 1948.',
          'Não possui nenhum parque nacional.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o mapa da Namíbia exibe uma estreita faixa retilínea de 450 km de extensão projetando-se para o leste no extremo nordeste (Faixa de Caprivi / Região do Zambeze)?',
        optionsPt: [
          'Pelo Tratado de Heligolândia-Zanzibar de 1890, a Alemanha negociou esse corredor com a Grã-Bretanha tentando alcançar o Rio Zambeze para navegar até o Oceano Índico (sem saber que as Cataratas Vitória bloqueavam o caminho!).',
          'Para desviar de um vulcão ativo.',
          'Por causa do traçado de um antigo canal egípcio.',
          'Para ligar Windhoek a Pretória.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em março de 1990, a Namíbia (antiga África do Sudoeste) conquistou sua independência após décadas sob administração e ocupação de qual país vizinho?',
        optionsPt: ['África do Sul', 'Portugal', 'Bélgica', 'França'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ZAF', iso2: 'ZA', numericId: '710',
    namePt: 'África do Sul', aliases: ['República da África do Sul', 'Africa do Sul'],
    continent: 'África', difficulty: 'facil',
    capital: 'Pretória', capitalCoords: [-25.7479, 28.2293],
    neighbors: ['NAM', 'BWA', 'ZWE', 'MOZ', 'SWZ', 'LSO'],
    areaKm2: 1221037, population: 60414495, gdpPerCapita: 6253,
    currency: ['Rand sul-africano', 'ZAR', 'R'],
    topCities: ['Joanesburgo', 'Cidade do Cabo', 'Durban', 'Pretória'],
    topLanguages: ['Zulu', 'Xhosa', 'Africâner', 'Inglês'],
    samplePhrase: ['Sawubona! Molweni! Welcome to the Rainbow Nation!', 'Olá (eu vejo você)! Bem-vindo à Nação Arco-Íris!', 'Zulu, Xhosa e Inglês'],
    fallbackColors: ['#007749', '#ffb81c'],
    emblemDescription: 'Emblema dourado com duas figuras humanas da arte rupestre San cumprimentando-se no escudo, espigas de trigo, presas de elefante, flor protea, ave secretário de asas erguidas e sol nascente.',
    landmark: ['Montanha da Mesa (Table Mountain) e Parque Nacional Kruger', 'Platô de arenito de topo plano com mais de 1.000 metros que emoldura a Cidade do Cabo no encontro das correntes oceânicas do sul.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Table_Mountain_Cape_Town_South_Africa.jpg/800px-Table_Mountain_Cape_Town_South_Africa.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a África do Sul?',
        optionsPt: [
          'É o único país do mundo com três capitais oficiais distintas (Pretória executiva, Cidade do Cabo legislativa e Bloemfontein judiciária), doze línguas oficiais e um Estado soberano inteiro (Lesoto) enclausurado em seu interior.',
          'Joanesburgo é uma cidade portuária banhada pelo Oceano Índico.',
          'Possui apenas um único idioma oficial.',
          'Nunca sediou a Copa do Mundo de Futebol nem a de Rúgbi.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cabo costeiro na África do Sul (a sudeste do famoso Cabo da Boa Esperança) marca o verdadeiro ponto mais meridional de todo o continente africano e a linha divisória oficial entre os oceanos Atlântico e Índico?',
        optionsPt: ['Cabo das Agulhas (Cape Agulhas)', 'Cabo Guardafui', 'Cabo Branco', 'Cabo Palmas'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano histórico ocorreram as primeiras eleições democráticas multirraciais universais da África do Sul, elegendo Nelson Mandela presidente após o fim do Apartheid?',
        optionsPt: ['1994', '1960', '1976', '2004'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'LSO', iso2: 'LS', numericId: '426',
    namePt: 'Lesoto', aliases: ['Reino do Lesoto', 'Lesotho', 'Basutolândia'],
    continent: 'África', difficulty: 'medio',
    capital: 'Maseru', capitalCoords: [-29.3151, 27.4869],
    neighbors: ['ZAF'],
    areaKm2: 30355, population: 2330318, gdpPerCapita: 878,
    currency: ['Loti do Lesoto', 'LSL', 'L'],
    topCities: ['Maseru', 'Teyateyaneng', 'Mafeteng', 'Hlotse'],
    topLanguages: ['Sesoto', 'Inglês'],
    samplePhrase: ['Khotso! Rea u amohela Lesotho!', 'Paz! Damos as boas-vindas a você no Lesoto!', 'Sesoto'],
    fallbackColors: ['#00209f', '#009543'],
    emblemDescription: 'Um escudo tradicional Basotho marrom carregado com um crocodilo azul (símbolo da dinastia real de Moshoeshoe) diante de armas tradicionais, amparado por dois cavalos Basotho sobre o pico Thaba Bosiu.',
    landmark: ['Parque Nacional Sehlabathebe nos Montes Maloti-Drakensberg e Passo de Sani', 'Planalto alpino rochoso acima de 2.400 m de altitude com arcos de arenito e pinturas San, apelidado de "O Reino no Céu".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Maletsunyane_Falls_Lesotho.jpg/800px-Maletsunyane_Falls_Lesotho.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Lesoto?',
        optionsPt: [
          'Inteiramente cercado pela África do Sul, é o único Estado independente do mundo cujo território inteiro fica acima de 1.000 metros de altitude (com ponto mais baixo a 1.400 m!).',
          'Possui uma estreita faixa litorânea no Oceano Índico.',
          'Faz fronteira terrestre com Essuatíni e Moçambique.',
          'É uma república sem rei desde 1966.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual peça tradicional de vestimenta tecida em palha cônica estampa em preto o centro da faixa branca da bandeira nacional do Lesoto?',
        optionsPt: ['O chapéu tradicional Basotho (Mokorotlo)', 'Uma coroa europeia de ouro', 'Um elmo romano', 'Um tambor de madeira'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual sábio rei fundador reuniu clãs na fortaleza natural da montanha Thaba Bosiu no século XIX e negociou proteção diplomática que impediu a anexação da antiga Basutolândia à União Sul-Africana?',
        optionsPt: ['Rei Moshoeshoe I', 'Cetshwayo', 'Lobengula', 'Sobhuza'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SWZ', iso2: 'SZ', numericId: '748',
    namePt: 'Essuatíni', aliases: ['Reino de Essuatíni', 'Suazilândia', 'Eswatini', 'Essuatini'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Mbabane', capitalCoords: [-26.3054, 31.1367],
    neighbors: ['ZAF', 'MOZ'],
    areaKm2: 17364, population: 1210822, gdpPerCapita: 3797,
    currency: ['Lilangeni suazi', 'SZL', 'E'],
    topCities: ['Manzini', 'Mbabane', 'Big Bend', 'Malkerns'],
    topLanguages: ['Suázi (SiSwati)', 'Inglês'],
    samplePhrase: ['Sawubona! Siyakwemukela eSwatini!', 'Olá! Damos as boas-vindas a você em Essuatíni!', 'SiSwati'],
    fallbackColors: ['#3e5eb9', '#b10c0c'],
    emblemDescription: 'Escudo azul exibindo o escudo tradicional Nguni de couro preto e branco com duas lanças e bastão emplumado, amparado por um leão (o Rei) e um elefante (a Rainha-Mãe) com lema "Siyinqaba".',
    landmark: ['Rocha Sibebe e Parque Nacional Real de Hlane', 'O segundo maior monólito de granito exposto do mundo (após Uluru, na Austrália), erguendo-se perto de Mbabane, e as reservas reais de rinocerontes de Hlane.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sibebe_Rock_Eswatini.jpg/800px-Sibebe_Rock_Eswatini.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Essuatíni?',
        optionsPt: [
          'É uma das últimas monarquias absolutas do mundo, sem saída para o mar entre a África do Sul e Moçambique, que em abril de 2018 alterou oficialmente seu nome em inglês/português de Suazilândia para Reino de Essuatíni.',
          'Fica inteiramente cercado pela África do Sul, exatamente como o Lesoto.',
          'É banhado pelo Canal de Moçambique.',
          'Mudou de nome para imitar a Suíça.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Além de Mbabane (capital administrativa) e Manzini (maior centro comercial), qual localidade real em Essuatíni sedia o Parlamento e a residência da Rainha-Mãe (Ndlovukati)?',
        optionsPt: ['Lobamba', 'Gaborone', 'Maseru', 'Maputo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual argumento o Rei Mswati III citou ao oficializar internacionalmente o nome nativo "eSwatini" ("Terra dos Suázis") nas celebrações de 50 anos da independência em 2018?',
        optionsPt: [
          'Retomar o nome original na língua SiSwati usado antes do período colonial britânico (além de encerrar frequentes confusões internacionais entre "Swaziland" e "Switzerland").',
          'Celebrar a descoberta de petróleo.',
          'Homenagear a entrada na União Europeia.',
          'Adotar um nome em língua francesa.'
        ],
        correctIndex: 0
      }
    }
  }
];
