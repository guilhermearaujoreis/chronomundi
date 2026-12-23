// 27 Países Soberanos do Norte da África, África Ocidental e Golfo da Guiné
export const AFRICA_NORTH_WEST_COUNTRIES = [
  {
    id: 'DZA', iso2: 'DZ', numericId: '012',
    namePt: 'Argélia', aliases: ['República Argelina Democrática e Popular', 'Argelia'],
    continent: 'África', difficulty: 'facil',
    capital: 'Argel', capitalCoords: [36.7538, 3.0588],
    neighbors: ['MAR', 'TUN', 'LBY', 'NER', 'MLI', 'MRT'],
    areaKm2: 2381741, population: 45606480, gdpPerCapita: 5260,
    currency: ['Dinar argelino', 'DZD', 'د.ج'],
    topCities: ['Argel', 'Orã', 'Constantina', 'Annaba'],
    topLanguages: ['Árabe', 'Tamazight (Berbere)'],
    samplePhrase: ['مرحباً بكم في الجزائر! Azul fellawen!', 'Bem-vindos à Argélia! Paz sobre vocês!', 'Árabe e Berbere'],
    fallbackColors: ['#006633', '#d21034'],
    emblemDescription: 'Selo circular exibindo o sol nascente atrás das montanhas do Atlas, a mão de Fátima (Khamsa), crescente e estrela vermelhos, usinas industriais e ramos agrícolas.',
    landmark: ['Casbah de Argel e Pinturas Rupestres de Tassili n’Ajjer', 'Cidadela branca mediterrânea com ruelas em escadaria e o planalto saariano com mais de 15.000 gravuras pré-históricas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Timgad_Roman_ruins_Algeria.jpg/800px-Timgad_Roman_ruins_Algeria.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Argélia?',
        optionsPt: [
          'Desde a divisão do Sudão em 2011, a Argélia é o maior país de todo o continente africano e do mundo árabe em área territorial.',
          'É um país sem litoral localizado ao sul do Mali.',
          'Não possui áreas do Deserto do Saara em seu território.',
          'Sua capital Argel fica na costa do Oceano Atlântico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual maciço vulcânico no extremo sul argelino do Saara é a terra ancestral dos nômades Tuaregues e abriga o Monte Tahat (2.908 m)?',
        optionsPt: ['Montanhas de Hoggar (Ahaggar)', 'Montes Drakensberg', 'Maciço de Ruwenzori', 'Montes Simien'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano a Argélia conquistou sua independência da França por meio dos Acordos de Évian, após uma guerra de libertação de quase oito anos?',
        optionsPt: ['1962', '1918', '1989', '1945'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'EGY', iso2: 'EG', numericId: '818',
    namePt: 'Egito', aliases: ['República Árabe do Egito'],
    continent: 'África', difficulty: 'facil',
    capital: 'Cairo', capitalCoords: [30.0444, 31.2357],
    neighbors: ['LBY', 'SDN', 'ISR', 'PSE'],
    areaKm2: 1002450, population: 112716598, gdpPerCapita: 3513,
    currency: ['Libra egípcia', 'EGP', 'E£'],
    topCities: ['Cairo', 'Alexandria', 'Gizé', 'Shubra El-Kheima'],
    topLanguages: ['Árabe'],
    samplePhrase: ['أهلاً وسهلاً في أم الدنيا مصر!', 'Sejam bem-vindos ao Egito, mãe do mundo!', 'Árabe Egípcio'],
    fallbackColors: ['#ce1126', '#000000'],
    emblemDescription: 'A Águia Dourada de Saladino olhando para a esquerda, trazendo no peito um escudo vertical vermelho, branco e preto e segurando faixa com o nome oficial árabe.',
    landmark: ['Pirâmides de Gizé e Grande Esfinge', 'Única das Sete Maravilhas do Mundo Antigo ainda de pé, erguida para os faraós Quéops, Quéfren e Miquerinos há cerca de 4.500 anos.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/800px-All_Gizah_Pyramids.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Egito?',
        optionsPt: [
          'É um país transcontinental ligado à Ásia pela Península do Sinai e atravessado pelo Canal de Suez, que conecta o Mar Mediterrâneo ao Mar Vermelho.',
          'Mais de 80% de seu território é coberto por florestas úmidas.',
          'O Rio Nilo corre do Cairo para o sul em direção ao Sudão.',
          'Alexandria fica localizada na fronteira com o Sudão.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que o Alto Egito fica geograficamente ao sul e o Baixo Egito fica ao norte (no Delta do Mediterrâneo)?',
        optionsPt: [
          'Porque a denominação segue a altitude e o curso do Rio Nilo, que corre das terras altas do sul para o nível do mar ao norte.',
          'Porque os mapas antigos invertiam o leste e o oeste.',
          'Por decreto britânico do século XIX.',
          'Porque o sul fica abaixo do nível do mar.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual artefato trilíngue encontrado em 1799 no delta do Nilo permitiu a Jean-François Champollion decifrar os hieróglifos egípcios em 1822?',
        optionsPt: ['Pedra de Roseta', 'Cilindro de Ciro', 'Estela de Hamurabi', 'Disco de Festo'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'LBY', iso2: 'LY', numericId: '434',
    namePt: 'Líbia', aliases: ['Estado da Líbia', 'Libia'],
    continent: 'África', difficulty: 'medio',
    capital: 'Trípoli', capitalCoords: [32.8872, 13.1913],
    neighbors: ['TUN', 'DZA', 'NER', 'TCD', 'SDN', 'EGY'],
    areaKm2: 1759540, population: 6888388, gdpPerCapita: 6576,
    currency: ['Dinar líbio', 'LYD', 'ل.د'],
    topCities: ['Trípoli', 'Benghazi', 'Misrata', 'Bayda'],
    topLanguages: ['Árabe'],
    samplePhrase: ['مرحباً بكم في ليبيا!', 'Sejam muito bem-vindos à Líbia!', 'Árabe'],
    fallbackColors: ['#e70013', '#239e46'],
    emblemDescription: 'Selo estatal com crescente lunar e estrela branca sobre campo circular nas cores vermelha, preta e verde das três regiões históricas (Fezzan, Cirenaica e Tripolitânia).',
    landmark: ['Ruínas Romanas de Leptis Magna', 'Uma das cidades romanas mais bem preservadas do Mediterrâneo, embelezada em mármore pelo imperador líbio Septímio Severo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Leptis_Magna_Theatre_Libya.jpg/800px-Leptis_Magna_Theatre_Libya.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Líbia?',
        optionsPt: [
          'Possui a mais extensa linha costeira no Mar Mediterrâneo entre todas as nações africanas (quase 1.800 km) e detém as maiores reservas comprovadas de petróleo da África.',
          'Ainda usa a bandeira inteiramente verde sem nenhum símbolo adotada em 1977.',
          'É um país sem litoral ao sul do Chade.',
          'Faz fronteira direta com o Marrocos.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais são as três grandes províncias históricas representadas pelas faixas vermelha, preta e verde da bandeira líbia?',
        optionsPt: ['Tripolitânia, Cirenaica e Fezzan', 'Numídia, Mauritânia e Kush', 'Sinai, Delta e Tebas', ' Rif, Atlas e Sus'],
        correctIndex: 0
      },
      history: {
        questionPt: 'De qual potência colonial europeia a Líbia esteve sob domínio entre 1911 e a Segunda Guerra Mundial, conquistando independência sob auspícios da ONU em 1951?',
        optionsPt: ['Itália', 'Portugal', 'Bélgica', 'Dinamarca'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MAR', iso2: 'MA', numericId: '504',
    namePt: 'Marrocos', aliases: ['Reino de Marrocos'],
    continent: 'África', difficulty: 'facil',
    capital: 'Rabat', capitalCoords: [34.0209, -6.8416],
    neighbors: ['DZA', 'MRT', 'ESP'],
    areaKm2: 446550, population: 37840044, gdpPerCapita: 3672,
    currency: ['Dirham marroquino', 'MAD', 'د.م.'],
    topCities: ['Casablanca', 'Fez', 'Tânger', 'Marraquexe'],
    topLanguages: ['Árabe', 'Tamazight (Berbere)'],
    samplePhrase: ['مرحبا بكم في المغرب! السلام عليكم!', 'Sejam bem-vindos ao Marrocos! Paz sobre vocês!', 'Árabe Marroquino'],
    fallbackColors: ['#c1272d', '#006233'],
    emblemDescription: 'Escudo vermelho com o pentagrama verde (Selo de Salomão) diante do sol nascente sobre as montanhas do Atlas, sustentado por dois leões-do-atlas sob coroa real.',
    landmark: ['Ksar de Ait-Ben-Haddou e Medina de Fez', 'Cidadela fortificada em terra batida avermelhada ao sul do Alto Atlas e a medina medieval de Fez, que abriga a Universidade Al-Qarawiyyin (859 d.C.).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ait_Benhaddou_Morocco.jpg/800px-Ait_Benhaddou_Morocco.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Marrocos?',
        optionsPt: [
          'É banhado simultaneamente pelo Oceano Atlântico e pelo Mar Mediterrâneo (separado da Espanha por apenas 14 km no Estreito de Gibraltar), sendo Rabat a capital e Casablanca a maior cidade.',
          'Marraquexe é a atual capital administrativa do reino.',
          'Não possui montanhas com neve no inverno.',
          'É uma república presidencialista desde 1956.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual instituição fundada em 859 d.C. por Fatima al-Fihri na cidade marroquina de Fez é reconhecida pela UNESCO como a mais antiga universidade em operação contínua no mundo?',
        optionsPt: ['Universidade Al-Qarawiyyin', 'Academia de Tombuctu', 'Liceu de Cartago', 'Colégio de Tânger'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1777, sob o Sultão Mohammed III, qual marco diplomático pioneiro o Marrocos protagonizou em relação aos recém-declarados Estados Unidos da América?',
        optionsPt: [
          'Foi a primeira nação do mundo a reconhecer publicamente os Estados Unidos, mantendo com eles o tratado bilateral ininterrupto mais longo da história americana (1786).',
          'Vendeu o Alasca aos norte-americanos.',
          'Assinou a união monetária do Atlântico.',
          'Cedeu o porto de Casablanca à Grã-Bretanha.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TUN', iso2: 'TN', numericId: '788',
    namePt: 'Tunísia', aliases: ['República Tunisiana', 'Tunisia'],
    continent: 'África', difficulty: 'facil',
    capital: 'Túnis', capitalCoords: [36.8065, 10.1815],
    neighbors: ['DZA', 'LBY', 'ITA'],
    areaKm2: 163610, population: 12458223, gdpPerCapita: 3895,
    currency: ['Dinar tunisiano', 'TND', 'د.ت'],
    topCities: ['Túnis', 'Sfax', 'Sousse', 'Kairouan'],
    topLanguages: ['Árabe'],
    samplePhrase: ['عسلامة! مرحبا بيكم في تونس!', 'Aslema (Olá)! Sejam bem-vindos à Tunísia!', 'Árabe Tunisiano'],
    fallbackColors: ['#e70013', '#ffffff'],
    emblemDescription: 'Escudo dourado tripartido exibindo uma galé púnica navegando (Liberdade), uma balança (Justiça) e um leão segurando espada (Ordem), encimado pelo crescente e estrela.',
    landmark: ['Anfiteatro Romano de El Jem e Ruínas de Cartago', 'Colossal anfiteatro romano do século III capaz de receber 35.000 pessoas e os vestígios portuários da antiga metrópole púnica nos arredores de Túnis.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/El_Djem_Amphitheatre_Tunisia.jpg/800px-El_Djem_Amphitheatre_Tunisia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Tunísia?',
        optionsPt: [
          'É o país mais setentrional de todo o continente africano (abrigando o Cabo Angela, ponto mais ao norte da África continental) e berço geográfico da antiga Cartago.',
          'Não possui litoral no Mar Mediterrâneo.',
          'Faz fronteira terrestre direta com o Egito e o Marrocos.',
          'Sua bandeira é azul-celeste e amarela.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual localidade desértica do sul da Tunísia, famosa por suas moradias trogloditas subterrâneas e celeiros fortificados (ksour), inspirou o nome do planeta "Tatooine" na saga Star Wars?',
        optionsPt: ['Tataouine (e Matmata)', 'Bizerta', 'Hammamet', 'Monastir'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual general cartaginês nascido no atual território tunisiano atravessou os Pireneus e os Alpes com elefantes de guerra para enfrentar Roma na Segunda Guerra Púnica?',
        optionsPt: ['Aníbal Barca', 'Jugurta', 'Massinissa', ' Cipião'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SDN', iso2: 'SD', numericId: '729',
    namePt: 'Sudão', aliases: ['República do Sudão', 'Sudao'],
    continent: 'África', difficulty: 'medio',
    capital: 'Cartum', capitalCoords: [15.5007, 32.5599],
    neighbors: ['EGY', 'LBY', 'TCD', 'CAF', 'SSD', 'ETH', 'ERI'],
    areaKm2: 1886068, population: 48109006, gdpPerCapita: 2272,
    currency: ['Libra sudanesa', 'SDG', 'ج.س.'],
    topCities: ['Omdurman', 'Cartum', 'Cartum do Norte', 'Porto Sudão'],
    topLanguages: ['Árabe', 'Inglês'],
    samplePhrase: ['حبابكم عشرة في السودان!', 'Sejam dez vezes bem-vindos ao Sudão!', 'Árabe Sudanês'],
    fallbackColors: ['#d21034', '#007229'],
    emblemDescription: 'Um pássaro-secretário de asas abertas (ave de rapina africana) trazendo um escudo tradicional do século XIX no peito e faixa superior com "A Vitória é Nossa".',
    landmark: ['Pirâmides Núbias de Meroé', 'Mais de duzentas pirâmides esbeltas de arenito construídas pelos reis e rainhas (Kandakes) do antigo Reino de Kush no deserto núbio.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sudan_Meroe_Pyramids.jpg/800px-Sudan_Meroe_Pyramids.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Sudão?',
        optionsPt: [
          'Possui mais pirâmides antigas preservadas em seu território (cerca de 200 a 250 pirâmides núbias em Meroé, Nuri e El-Kurru) do que o próprio Egito, e sua capital Cartum fica no encontro do Nilo Branco com o Nilo Azul.',
          'Não possui acesso ao Mar Vermelho.',
          'É o menor país do Vale do Nilo.',
          'O Nilo Azul nasce em Cartum e corre para a Etiópia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual cidade sudanesa encontram-se as águas do Nilo Branco (vindo do Lago Vitória) e do Nilo Azul (vindo do Lago Tana, na Etiópia)?',
        optionsPt: ['Cartum', 'Porto Sudão', 'Dongola', 'Kassala'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como se chamava o poderoso reino antigo da Núbia sudanesa cujos monarcas governaram também o Egito como os "Faraós Negros" da XXV Dinastia?',
        optionsPt: ['Reino de Kush', 'Império de Gana', 'Reino do Congo', 'Monomotapa'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MRT', iso2: 'MR', numericId: '478',
    namePt: 'Mauritânia', aliases: ['República Islâmica da Mauritânia', 'Mauritania'],
    continent: 'África', difficulty: 'medio',
    capital: 'Nouakchott', capitalCoords: [18.0735, -15.9582],
    neighbors: ['MAR', 'DZA', 'MLI', 'SEN'],
    areaKm2: 1030700, population: 4862989, gdpPerCapita: 2149,
    currency: ['Ouguiya mauritana', 'MRU', 'UM'],
    topCities: ['Nouakchott', 'Nouadhibou', 'Kiffa', 'Rosso'],
    topLanguages: ['Árabe'],
    samplePhrase: ['مرحباً بكم في موريتانيا!', 'Sejam bem-vindos à Mauritânia!', 'Árabe Hassaniya'],
    fallbackColors: ['#00a95c', '#ffd700'],
    emblemDescription: 'Selo circular verde e vermelho exibindo crescente lunar e estrela dourados sobre uma palmeira-tamareira branca e hastes de painço.',
    landmark: ['Estrutura de Richat ("Olho do Saara") e Antigos Ksours de Chinguetti', 'Formação geológica circular concêntrica de 40 km de diâmetro visível da órbita terrestre e as bibliotecas históricas de manuscritos de Chinguetti.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Richat_Structure_ISS.jpg/800px-Richat_Structure_ISS.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Mauritânia?',
        optionsPt: [
          'Sua moeda, a Ouguiya (junto com o Ariary de Madagascar), é uma das únicas duas moedas não decimais do mundo (dividida em 5 khoums), e em 2017 o país adicionou duas faixas vermelhas à sua bandeira.',
          'É uma ilha do Oceano Índico a leste de Madagascar (confundida com Maurício).',
          'Não possui costa no Oceano Atlântico.',
          'Mais de 80% de seu território é coberto por selva equatorial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual impressionante operação ferroviária cruza o deserto da Mauritânia por 704 km até o porto de Nouadhibou, formando um dos trens de carga mais longos e pesados do planeta (até 2,5–3 km de extensão)?',
        optionsPt: ['O Trem de Minério de Ferro de Zouérat', 'Expresso Transaariano do Nilo', 'Ferrovia de Benguela', 'Linha do Cabo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual parque nacional costeiro da Mauritânia, Patrimônio da UNESCO, é um dos mais importantes santuários mundiais de milhões de aves migratórias onde o Saara encontra o Atlântico?',
        optionsPt: ['Parque Nacional do Banco de Arguim', 'Delta do Okavango', 'Cratera de Ngorongoro', 'Serengeti'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MLI', iso2: 'ML', numericId: '466',
    namePt: 'Mali', aliases: ['República do Mali'],
    continent: 'África', difficulty: 'medio',
    capital: 'Bamako', capitalCoords: [12.6392, -8.0029],
    neighbors: ['DZA', 'NER', 'BFA', 'CIV', 'GIN', 'SEN', 'MRT'],
    areaKm2: 1240192, population: 23293698, gdpPerCapita: 897,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Bamako', 'Sikasso', 'Kalabancoro', 'Koutiala'],
    topLanguages: ['Bambara', 'Fula'],
    samplePhrase: ['I ni ce! Aw bisimila Mali la!', 'Olá e bom trabalho! Sejam bem-vindos ao Mali!', 'Bambara'],
    fallbackColors: ['#14b53a', '#fcd116'],
    emblemDescription: 'Selo circular azul-celeste exibindo a Grande Mesquita de Djenné sob um abutre lendário planando, o sol nascente dourado e dois arcos retesados com flechas.',
    landmark: ['Grande Mesquita de Djenné e Cidade Histórica de Tombuctu', 'A maior estrutura construída em tijolos de adobe (barro cru) do mundo, no delta interior do rio Níger, e os santuários eruditos de Tombuctu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Great_Mosque_of_Djenne_1.jpg/800px-Great_Mosque_of_Djenne_1.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Mali?',
        optionsPt: [
          'É um grande país sem litoral da África Ocidental cortado pelo arco fértil do Rio Níger, onde floresceram centros históricos do saber como Tombuctu e Djenné.',
          'Possui extenso litoral no Golfo da Guiné.',
          'É o menor país da África Ocidental.',
          'Não faz fronteira com a Argélia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Com qual ritual comunitário anual chamado "Crépissage" os moradores de Djenné preservam sua Grande Mesquita de barro após a estação das chuvas?',
        optionsPt: [
          'Toda a população reboca coletivamente as paredes externas com uma nova camada fresca de argila do rio.',
          'Cobrem o edifício com placas de cobre.',
          'Desmontam e reconstroem as torres em madeira.',
          'Pintam o prédio de azul-marinho.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual lendário imperador (Mansa) do Império Mali no século XIV realizou em 1324 uma peregrinação a Meca distribuindo tanto ouro que provocou inflação no Cairo?',
        optionsPt: ['Mansa Musa', 'Shaka Zulu', 'Menelik II', 'Aníbal'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'NER', iso2: 'NE', numericId: '562',
    namePt: 'Níger', aliases: ['República do Níger', 'Niger'],
    continent: 'África', difficulty: 'medio',
    capital: 'Niamey', capitalCoords: [13.5116, 2.1254],
    neighbors: ['DZA', 'LBY', 'TCD', 'NGA', 'BEN', 'BFA', 'MLI'],
    areaKm2: 1267000, population: 27202843, gdpPerCapita: 618,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Niamey', 'Zinder', 'Maradi', 'Agadez'],
    topLanguages: ['Hausa', 'Zarma', 'Francês'],
    samplePhrase: ['Sannu da zuwa! Fofo!', 'Saudações e bem-vindo!', 'Hausa e Zarma'],
    fallbackColors: ['#e05206', '#0db02b'],
    emblemDescription: 'Escudo verde com sol dourado cercado por lança, espadas tuaregues, três espigas de painço e cabeça de zebu, ladeado por quatro bandeiras nacionais.',
    landmark: ['Centro Histórico de Agadez e Montanhas de Aïr', 'Portal caravaneiro do Saara célebre pela Grande Mesquita de Agadez — a mais alta torre piramidal de tijolos de barro com estacas de madeira do mundo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Agadez_Grand_Mosque_Niger.jpg/800px-Agadez_Grand_Mosque_Niger.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Níger?',
        optionsPt: [
          'É o maior país da África Ocidental em área territorial, sem saída para o mar, cujo nome provém do Rio Níger que atravessa seu extremo sudoeste.',
          'É o mesmo país que a vizinha Nigéria, cuja capital é Abuja.',
          'É banhado pelo Oceano Atlântico.',
          'Sua bandeira tem disco azul sobre listras pretas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se diferencia visualmente a bandeira do Níger da bandeira da Índia, já que ambas possuem listras horizontais laranja, branca e verde?',
        optionsPt: [
          'A bandeira do Níger traz um disco laranja sólido (o sol) no centro, enquanto a da Índia traz a roda azul de 24 raios (Ashoka Chakra).',
          'A do Níger possui listras verticais.',
          'A do Níger traz uma estrela preta de cinco pontas.',
          'A do Níger não possui a cor branca.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'De qual recurso mineral estratégico para usinas de energia nuclear o norte do Níger (região de Arlit) é historicamente um dos principais produtores mundiais?',
        optionsPt: ['Urânio', 'Estanho marinho', 'Platina polar', 'Mercúrio'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TCD', iso2: 'TD', numericId: '148',
    namePt: 'Chade', aliases: ['República do Chade', 'Tchad'],
    continent: 'África', difficulty: 'medio',
    capital: 'N’Djamena', capitalCoords: [12.1348, 15.0557],
    neighbors: ['LBY', 'SDN', 'CAF', 'CMR', 'NGA', 'NER'],
    areaKm2: 1284000, population: 18278568, gdpPerCapita: 719,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['N’Djamena', 'Moundou', 'Sarh', 'Abéché'],
    topLanguages: ['Árabe', 'Francês'],
    samplePhrase: ['مرحبا! Bienvenue au cœur de l’Afrique!', 'Bem-vindo ao coração da África!', 'Árabe e Francês'],
    fallbackColors: ['#002664', '#c60c30'],
    emblemDescription: 'Escudo com linhas onduladas azuis e amarelas sob sol vermelho nascente, amparado por uma cabra montesa (norte árido) e um leão (sul de savana) com lema "Unité, Travail, Progrès".',
    landmark: ['Maciço de Ennedi e Lagos de Ounianga', 'Arcos monumentais naturais de arenito esculpidos pelo vento e dezoito lagos interconectados em pleno deserto saariano do nordeste do Chade.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Aloba_Arch_Ennedi_Chad.jpg/800px-Aloba_Arch_Ennedi_Chad.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Chade?',
        optionsPt: [
          'Localizado na transição entre o Saara, o Sahel e a savana sudanesa, compartilha um desenho de bandeira tricolor vertical (azul, amarelo e vermelho) quase idêntico ao da Romênia.',
          'Possui acesso direto ao Golfo da Guiné.',
          'É o menor país da África Central.',
          'Faz fronteira direta com o Quênia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual vulcão em escudo extinto nas Montanhas Tibesti, no norte do Chade (3.445 m), é o ponto culminante de todo o Deserto do Saara?',
        optionsPt: ['Emi Koussi', 'Monte Camarões', 'Kilimanjaro', 'Pico Teide'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual fóssil craniano de hominídeo com cerca de 7 milhões de anos ("Toumaï", Sahelanthropus tchadensis), um dos mais antigos ligados à linhagem humana, foi descoberto no Chade em 2001?',
        optionsPt: ['Toumaï (Sahelanthropus tchadensis)', 'Homem de Neandertal', 'Homem de Pequim', 'Criança de Taung'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SEN', iso2: 'SN', numericId: '686',
    namePt: 'Senegal', aliases: ['República do Senegal'],
    continent: 'África', difficulty: 'medio',
    capital: 'Dacar', capitalCoords: [14.7167, -17.4677],
    neighbors: ['MRT', 'MLI', 'GIN', 'GNB', 'GMB'],
    areaKm2: 196722, population: 17763163, gdpPerCapita: 1746,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Dacar', 'Touba', 'Thiès', 'Rufisque'],
    topLanguages: ['Francês', 'Uolofe (Wolof)'],
    samplePhrase: ['Nanga def? Dalal ak jàmm ci Teranga!', 'Como vai? Bem-vindo em paz à terra da hospitalidade!', 'Uolofe'],
    fallbackColors: ['#00853f', '#fdef42'],
    emblemDescription: 'Escudo bipartido exibindo um leão dourado passante sobre fundo vermelho e um majestoso baobá verde com linha ondulada do rio Senegal sobre fundo amarelo.',
    landmark: ['Ilha de Gorée, Lago Rosa (Retba) e Monumento da Renascença Africana', 'Ilha histórica memorial diante de Dacar e o lago hipersalino famoso pela coloração rosada natural de suas águas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/House_of_Slaves_Goree_Island_Senegal.jpg/800px-House_of_Slaves_Goree_Island_Senegal.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Senegal?',
        optionsPt: [
          'A Península de Cabo Verde, onde fica Dacar, é o ponto geográfico mais ocidental de toda a África continental, e o Senegal envolve quase completamente o território da Gâmbia.',
          'É um país sem litoral a leste de Mali.',
          'Fica localizado na costa oriental da África.',
          'Seu idioma mais falado cotidianamente é o suaíli.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual palavra em língua uolofe simboliza o valor cultural máximo da hospitalidade senegalesa e dá apelido à seleção nacional ("Leões da ...")?',
        optionsPt: ['Teranga', 'Ubuntu', 'Morabeza', 'Harambee'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quem foi o grande poeta do movimento da Negritude e membro da Academia Francesa que governou o Senegal como seu primeiro presidente de 1960 a 1980?',
        optionsPt: ['Léopold Sédar Senghor', 'Kwame Nkrumah', 'Julius Nyerere', 'Patrice Lumumba'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GMB', iso2: 'GM', numericId: '270',
    namePt: 'Gâmbia', aliases: ['República da Gâmbia', 'Gambia'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Banjul', capitalCoords: [13.4549, -16.579],
    neighbors: ['SEN'],
    areaKm2: 11295, population: 2773168, gdpPerCapita: 844,
    currency: ['Dalasi gambiano', 'GMD', 'D'],
    topCities: ['Serekunda', 'Brikama', 'Bakau', 'Banjul'],
    topLanguages: ['Inglês', 'Mandinka'],
    samplePhrase: ['I be di? Welcome to the Smiling Coast of Africa!', 'Como vai? Bem-vindo à Costa Sorridente da África!', 'Mandinka e Inglês'],
    fallbackColors: ['#ce1126', '#0c1c8c'],
    emblemDescription: 'Escudo azul claro com um machado e uma enxada tradicional mandinka cruzados, sustentado por dois leões marrons sob elmo com palmeira de dendê.',
    landmark: ['Ilha Kunta Kinteh e Círculos Megalíticos da Senegâmbia', 'Antiga ilha fortificada na foz do rio Gâmbia e os misteriosos anéis pré-históricos de pilares de laterita em Wassu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Arch_22_Banjul_Gambia.jpg/800px-Arch_22_Banjul_Gambia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Gâmbia?',
        optionsPt: [
          'É o menor país da África continental em área territorial, formando uma estreita faixa ao longo das duas margens do Rio Gâmbia cercada por terra unicamente pelo Senegal.',
          'É um arquipélago vulcânico no Golfo da Guiné.',
          'Faz fronteira terrestre com quatro países diferentes.',
          'Seu idioma oficial é o português.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que representa a faixa horizontal azul-escura bordada de branco entre o vermelho (sol/savana) e o verde (floresta/agricultura) na bandeira da Gâmbia?',
        optionsPt: ['O Rio Gâmbia fluindo pelo coração do país até o Atlântico', 'A cordilheira central nevada', 'O céu noturno equatorial', 'As minas de safira'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Entre 1982 e 1989, a Gâmbia formou uma confederação política de curta duração com seu único vizinho terrestre. Como se chamava essa união?',
        optionsPt: ['Confederação da Senegâmbia', 'Federação do Mali', 'União da Costa do Ouro', 'República de Cabo Verde'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CPV', iso2: 'CV', numericId: '132',
    namePt: 'Cabo Verde', aliases: ['República de Cabo Verde'],
    continent: 'África', difficulty: 'medio',
    capital: 'Praia', capitalCoords: [14.9331, -23.5133],
    neighbors: ['SEN', 'MRT', 'GMB'],
    areaKm2: 4033, population: 598682, gdpPerCapita: 4321,
    currency: ['Escudo cabo-verdiano', 'CVE', '$'],
    topCities: ['Praia', 'Mindelo', 'Espargos', 'Assomada'],
    topLanguages: ['Português', 'Crioulo Cabo-Verdiano'],
    samplePhrase: ['Morabeza! Modi ki bu sta?', 'Acolhimento afetuoso! Como você está?', 'Crioulo Cabo-Verdiano'],
    fallbackColors: ['#003893', '#cf2027'],
    emblemDescription: 'Emblema circular branco e azul com um triângulo equilátero azul contendo uma tocha dourada da liberdade, dez estrelas amarelas (as dez ilhas) e um prumo de retidão.',
    landmark: ['Pico do Fogo e Cidade Velha de Ribeira Grande', 'Imponente estratovulcão ativo de 2.829 m na Ilha do Fogo e o primeiro centro urbano colonial europeu construído nos trópicos (1462), na Ilha de Santiago.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Pico_do_Fogo_Cape_Verde.jpg/800px-Pico_do_Fogo_Cape_Verde.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Cabo Verde?',
        optionsPt: [
          'É um país insular lusófono composto por dez ilhas vulcânicas principais divididas nos grupos de Barlavento e Sotavento no Oceano Atlântico.',
          'É uma península continental ligada ao Senegal (a Península de Cabo Verde).',
          'Sua capital é a cidade portuária do Mindelo, em São Vicente.',
          'Seu idioma oficial é o espanhol.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cantora cabo-verdiana nascida no Mindelo, conhecida mundialmente como a "Diva dos Pés Descalços", popularizou o gênero musical da Morna?',
        optionsPt: ['Cesária Évora', 'Miriam Makeba', 'Angélique Kidjo', 'Amália Rodrigues'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que data Cabo Verde proclamou sua independência de Portugal, tendo Amílcar Cabral como o principal herói teórico de sua luta emancipadora (junto à Guiné-Bissau)?',
        optionsPt: ['5 de julho de 1975', '7 de setembro de 1922', '10 de junho de 1960', '20 de maio de 2002'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GNB', iso2: 'GW', numericId: '624',
    namePt: 'Guiné-Bissau', aliases: ['República da Guiné-Bissau', 'Guine-Bissau'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Bissau', capitalCoords: [11.8636, -15.5977],
    neighbors: ['SEN', 'GIN'],
    areaKm2: 36125, population: 2150842, gdpPerCapita: 914,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Bissau', 'Bafatá', 'Gabú', 'Bissorã'],
    topLanguages: ['Português', 'Crioulo Guineense'],
    samplePhrase: ['Kuma di kurpu? No sta dritu!', 'Como está o corpo (como vai)? Estamos todos bem!', 'Crioulo Guineense'],
    fallbackColors: ['#ce1126', '#fcd116'],
    emblemDescription: 'Emblema circular vermelho com a Estrela Negra da África no topo, uma concha marinha dourada na base e dois ramos de oliveira com o lema "Unidade, Luta, Progresso".',
    landmark: ['Arquipélago dos Bijagós', 'Reserva da Biosfera formada por 88 ilhas e ilhotas costeiras célebres pela cultura matriarcal bijagó e pelos raros hipopótamos de água salgada em Orango.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bijagos_Archipelago_Guinea-Bissau.jpg/800px-Bijagos_Archipelago_Guinea-Bissau.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Guiné-Bissau?',
        optionsPt: [
          'É um país lusófono da África Ocidental que adicionou o nome de sua capital ("Bissau") ao nome oficial do Estado para evitar confusão com a vizinha República da Guiné.',
          'É um país sem saída para o Oceano Atlântico.',
          'Utiliza o Euro como moeda oficial.',
          'Fica localizado na África Austral, ao sul de Angola.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual castanha agrícola de exportação a Guiné-Bissau tem na colheita anual a principal fonte de renda rural da maioria de suas famílias?',
        optionsPt: ['Castanha de caju', 'Noz-pecã', 'Amêndoa alpina', 'Avelã'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 24 de setembro de 1973, nas colinas de Madina do Boé, qual movimento fundado por Amílcar Cabral proclamou unilateralmente a independência da Guiné-Bissau?',
        optionsPt: ['PAIGC', 'FRELIMO', 'MPLA', 'ANC'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GIN', iso2: 'GN', numericId: '324',
    namePt: 'Guiné', aliases: ['República da Guiné', 'Guiné-Conacri', 'Guine'],
    continent: 'África', difficulty: 'medio',
    capital: 'Conacri', capitalCoords: [9.6412, -13.5784],
    neighbors: ['GNB', 'SEN', 'MLI', 'CIV', 'LBR', 'SLE'],
    areaKm2: 245857, population: 14190612, gdpPerCapita: 1663,
    currency: ['Franco guineense', 'GNF', 'FG'],
    topCities: ['Conacri', 'Nzérékoré', 'Kankan', 'Kindia'],
    topLanguages: ['Francês', 'Fula', 'Malinké'],
    samplePhrase: ['Tana mu ara? Bienvenue en Guinée!', 'Como está a paz por aí? Bem-vindo à Guiné!', 'Susu e Francês'],
    fallbackColors: ['#ce1126', '#fcd116'],
    emblemDescription: 'Escudo com as cores nacionais vermelha, amarela e verde encimado por uma pomba branca trazendo um ramo de oliveira no bico e o lema "Travail, Justice, Solidarité".',
    landmark: ['Reserva Natural Integral do Monte Nimba e Planalto de Fouta Djallon', 'Maciço montanhoso rico em biodiversidade na tríplice fronteira sudeste e as terras altas apelidadas de "Caixa-d’Água da África Ocidental".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fouta_Djallon_waterfall_Guinea.jpg/800px-Fouta_Djallon_waterfall_Guinea.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Guiné?',
        optionsPt: [
          'Detém as maiores reservas mundiais de bauxita (minério do alumínio) e abriga no planalto de Fouta Djallon as nascentes dos rios Níger, Senegal e Gâmbia.',
          'É o mesmo país que a Guiné Equatorial ou Papua-Nova Guiné.',
          'Adota o Franco CFA em vez de uma moeda nacional própria.',
          'Não possui costa no Oceano Atlântico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Para diferenciá-la da Guiné-Bissau e da Guiné Equatorial, como a República da Guiné é frequentemente designada internacionalmente usando o nome de sua capital?',
        optionsPt: ['Guiné-Conacri', 'Guiné-Malabo', 'Guiné-Libreville', 'Guiné-Lomé'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1958, sob liderança de Ahmed Sékou Touré, a Guiné destacou-se entre as colônias francesas da África Subsaariana por qual decisão histórica no referendo de Charles de Gaulle?',
        optionsPt: [
          'Foi o único território a votar pelo "Não" à Comunidade Francesa, optando pela independência imediata em outubro de 1958.',
          'Tornou-se um departamento ultramarino francês.',
          'Adotou a língua portuguesa.',
          'Uniu-se à Libéria.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SLE', iso2: 'SL', numericId: '694',
    namePt: 'Serra Leoa', aliases: ['República da Serra Leoa'],
    continent: 'África', difficulty: 'medio',
    capital: 'Freetown', capitalCoords: [8.4657, -13.2317],
    neighbors: ['GIN', 'LBR'],
    areaKm2: 71740, population: 8791092, gdpPerCapita: 433,
    currency: ['Leone serra-leonês', 'SLE', 'Le'],
    topCities: ['Freetown', 'Bo', 'Kenema', 'Makeni'],
    topLanguages: ['Inglês', 'Krio'],
    samplePhrase: ['Kushe! Aw di bodi? Salone!', 'Olá! Como você está? Viva Serra Leoa!', 'Krio'],
    fallbackColors: ['#1eb53a', '#0072c6'],
    emblemDescription: 'Escudo verde, branco e azul mostrando um leão dourado sob borda ziguezagueante (as montanhas do leão), três tochas e ondas do porto, amparado por dois leões dourados e palmeiras.',
    landmark: ['Santuário da Ilha Tiwai e Península Montanhosa de Freetown', 'Ilha fluvial no rio Moa com uma das maiores concentrações de espécies de primatas do mundo e a histórica península costeira.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Freetown_harbour_Sierra_Leone.jpg/800px-Freetown_harbour_Sierra_Leone.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Serra Leoa?',
        optionsPt: [
          'Seu nome original em português ("Serra Lyoa") foi dado pelo navegador Pedro de Sintra em 1462 ao avistar as montanhas costeiras da península onde hoje fica Freetown.',
          'É um país sem litoral no deserto do Sahel.',
          'Freetown fica a mais de 2.000 metros de altitude no interior.',
          'Seu idioma franco mais popular é o árabe.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que a capital da Serra Leoa recebeu o nome inglês de "Freetown" ("Cidade Livre") no final do século XVIII?',
        optionsPt: [
          'Porque foi fundada a partir de 1787–1792 por ex-escravizados libertos vindos de Londres, da Nova Escócia e da Jamaica, além de africanos resgatados de navios negreiros.',
          'Porque isentava todos os navios de impostos aduaneiros.',
          'Em homenagem a um navegador chamado Thomas Free.',
          'Por não possuir muralhas medievais.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Fundada em Freetown em 1827, a Faculdade Fourah Bay ficou historicamente conhecida na África Ocidental por qual marco educacional?',
        optionsPt: [
          'Tornou-se a primeira instituição universitária em modelo ocidental da África Subsaariana, rendendo a Freetown o apelido de "Atenas da África Ocidental".',
          'Foi a primeira escola de aviação do continente.',
          'Criou a moeda Franco CFA.',
          'Sediou a Conferência de Berlim.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'LBR', iso2: 'LR', numericId: '430',
    namePt: 'Libéria', aliases: ['República da Libéria', 'Liberia'],
    continent: 'África', difficulty: 'medio',
    capital: 'Monróvia', capitalCoords: [6.3156, -10.8074],
    neighbors: ['SLE', 'GIN', 'CIV'],
    areaKm2: 111369, population: 5418377, gdpPerCapita: 799,
    currency: ['Dólar liberiano', 'LRD', 'L$'],
    topCities: ['Monróvia', 'Gbarnga', 'Kakata', 'Bensonville'],
    topLanguages: ['Inglês'],
    samplePhrase: ['How the body? Welcome to Sweet Liberia!', 'Como vai você? Bem-vindo à doce Libéria!', 'Inglês Liberiano'],
    fallbackColors: ['#bf0a30', '#002868'],
    emblemDescription: 'Escudo mostrando um veleiro do século XIX chegando a uma costa com palmeira, arado, pá, sol nascente e pomba mensageira, sob o lema "The Love of Liberty Brought Us Here".',
    landmark: ['Parque Nacional de Sapo e Providência Island em Monróvia', 'O maior bloco preservado de floresta tropical chuvosa da Alta Guiné, lar do raro hipopótamo-pigmeu, e a ilha de desembarque histórico em Monróvia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Monrovia_skyline_Liberia.jpg/800px-Monrovia_skyline_Liberia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Libéria?',
        optionsPt: [
          'Proclamou sua independência em 1847 (sendo a república mais antiga da África) e em 2005 elegeu Ellen Johnson Sirleaf, a primeira mulher eleita presidente de um país africano.',
          'Foi uma colônia belga até 1975.',
          'É um país sem litoral ao norte de Gana.',
          'Sua bandeira tem cinquenta estrelas azuis sobre fundo verde.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em homenagem a qual presidente norte-americano a capital da Libéria foi batizada de Monróvia (única capital estrangeira do mundo com o nome de um presidente dos EUA)?',
        optionsPt: ['James Monroe', 'Abraham Lincoln', 'Thomas Jefferson', 'Ulysses Grant'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1995, qual futebolista liberiano entrou para a história do esporte ao tornar-se o único jogador africano a conquistar a Bola de Ouro de Melhor do Mundo, vindo depois a ser eleito Presidente da Libéria (2018–2024)?',
        optionsPt: ['George Weah', 'Didier Drogba', 'Samuel Eto’o', 'Roger Milla'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CIV', iso2: 'CI', numericId: '384',
    namePt: 'Costa do Marfim', aliases: ['Côte d’Ivoire', 'República da Costa do Marfim'],
    continent: 'África', difficulty: 'medio',
    capital: 'Yamoussoukro', capitalCoords: [6.8276, -5.2893],
    neighbors: ['LBR', 'GIN', 'MLI', 'BFA', 'GHA'],
    areaKm2: 322463, population: 28873034, gdpPerCapita: 2728,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Abidjan', 'Bouaké', 'Daloa', 'Yamoussoukro'],
    topLanguages: ['Francês', 'Diúla'],
    samplePhrase: ['Akwaba! Bienvenue en Côte d’Ivoire!', 'Akwaba (Seja bem-vindo)! Bem-vindo à Costa do Marfim!', 'Akan e Francês'],
    fallbackColors: ['#f77f00', '#009e60'],
    emblemDescription: 'Escudo verde exibindo a cabeça de perfil de um elefante-da-floresta prateado sob o sol dourado nascente, ladeado por duas palmeiras douradas e lema "Union, Discipline, Travail".',
    landmark: ['Basílica de Nossa Senhora da Paz em Yamoussoukro e Cidade Histórica de Grand-Bassam', 'O maior templo cristão do planeta em área externa construída, erguido na capital política marfinense na década de 1980.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Basilica_of_Our_Lady_of_Peace_Yamoussoukro.jpg/800px-Basilica_of_Our_Lady_of_Peace_Yamoussoukro.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Costa do Marfim?',
        optionsPt: [
          'É de longe o maior produtor e exportador mundial de amêndoas de cacau (respondendo por cerca de 40% da oferta global), sendo Yamoussoukro a capital oficial e Abidjan a maior metrópole.',
          'Sua bandeira tem o verde junto ao mastro, exatamente na mesma ordem que a da Irlanda.',
          'Não possui costa no Oceano Atlântico.',
          'Abidjan fica localizada na fronteira norte com o Mali.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como diferenciar a bandeira tricolor vertical da Costa do Marfim da bandeira da Irlanda?',
        optionsPt: [
          'Na Costa do Marfim o laranja fica junto ao mastro (laranja-branco-verde), ao inverso da Irlanda (verde-branco-laranja).',
          'A da Costa do Marfim traz um elefante preto no meio.',
          'A da Irlanda usa faixas horizontais.',
          'A da Costa do Marfim usa amarelo em vez de branco.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano a capital política da Costa do Marfim foi oficialmente transferida da metrópole costeira de Abidjan para Yamoussoukro, cidade natal do presidente Félix Houphouët-Boigny?',
        optionsPt: ['1983', '1945', '2010', '1905'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BFA', iso2: 'BF', numericId: '854',
    namePt: 'Burkina Faso', aliases: ['Burquina Fasso', 'Alto Volta'],
    continent: 'África', difficulty: 'medio',
    capital: 'Ouagadougou', capitalCoords: [12.3714, -1.5197],
    neighbors: ['MLI', 'NER', 'BEN', 'TGO', 'GHA', 'CIV'],
    areaKm2: 274200, population: 23251485, gdpPerCapita: 874,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Ouagadougou', 'Bobo-Dioulasso', 'Koudougou', 'Ouahigouya'],
    topLanguages: ['Mooré', 'Diúla', 'Fula'],
    samplePhrase: ['Ne y windiga! Foofo!', 'Bom dia a vocês! Sejam bem-vindos!', 'Mooré'],
    fallbackColors: ['#ef2b2d', '#009e49'],
    emblemDescription: 'Escudo com a bandeira nacional cruzado por duas lanças prateadas, amparado por dois garanhões brancos empinados sobre hastes de sorgo e livro aberto.',
    landmark: ['Ruínas de Loropéni e Casas Pintadas Kassena de Tiébélé', 'Fortaleza de pedra laterítica com mais de mil anos ligada ao antigo comércio transaariano de ouro e a arquitetura geométrica tradicional de Tiébélé.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ruins_of_Loropeni_Burkina_Faso.jpg/800px-Ruins_of_Loropeni_Burkina_Faso.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Burkina Faso?',
        optionsPt: [
          'Seu nome atual, adotado em 1984 combinando palavras das línguas Mooré e Diúla, significa literalmente "Terra das Pessoas Íntegras (Honestas)".',
          'Possui extenso litoral no Golfo da Guiné.',
          'Ainda se chama oficialmente República do Alto Volta.',
          'Faz fronteira direta com a Nigéria e o Senegal.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual prestigiado festival bienal realizado desde 1969 na capital Ouagadougou (FESPACO) é o maior e mais famoso festival de cinema de todo o continente africano?',
        optionsPt: ['FESPACO (Festival Pan-Africano de Cinema e Televisão de Ouagadougou)', 'Bienal de Dacar', 'Mostra do Nilo', 'Festival de Cartago do Sul'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual jovem líder carismático rebatizou o antigo Alto Volta como Burkina Faso em agosto de 1984, promovendo campanhas de vacinação em massa, reflorestamento e emancipação feminina?',
        optionsPt: ['Thomas Sankara', 'Modibo Keïta', 'Sékou Touré', 'Samori Touré'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GHA', iso2: 'GH', numericId: '288',
    namePt: 'Gana', aliases: ['República de Gana', 'Costa do Ouro'],
    continent: 'África', difficulty: 'facil',
    capital: 'Acra', capitalCoords: [5.6037, -0.187],
    neighbors: ['CIV', 'BFA', 'TGO'],
    areaKm2: 238533, population: 34121985, gdpPerCapita: 2238,
    currency: ['Cedi ganês', 'GHS', 'GH₵'],
    topCities: ['Acra', 'Kumasi', 'Tamale', 'Sekondi-Takoradi'],
    topLanguages: ['Inglês', 'Twi (Akan)'],
    samplePhrase: ['Akwaaba! Ɛte sɛn?', 'Seja bem-vindo! Como estão as coisas?', 'Twi (Akan)'],
    fallbackColors: ['#ce1126', '#fcd116'],
    emblemDescription: 'Escudo azul esquartelado pela cruz verde de São Jorge com bastão de chefe Akan, Castelo de Osu, cacaueiro e mina de ouro, sustentado por duas águias douradas sob estrela negra.',
    landmark: ['Castelo de São Jorge da Mina (Elmina) e Lago Volta', 'A mais antiga edificação europeia ao sul do Saara (erguida pelos portugueses em 1482), hoje memorial histórico da UNESCO, e o imenso Lago Volta.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Elmina_Castle_Ghana.jpg/800px-Elmina_Castle_Ghana.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Gana?',
        optionsPt: [
          'Em março de 1957, liderada por Kwame Nkrumah, tornou-se a primeira colônia europeia da África Subsaariana a conquistar a independência, além de ser cortada pelo Meridiano de Greenwich (0°).',
          'É um país francófono sem saída para o mar.',
          'Fica localizado na África Oriental, perto do Quênia.',
          'Nunca produziu ouro nem cacau.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chama o colorido tecido real tradicional entrelaçado à mão pelos artesãos Ashanti e Ewe de Gana, reconhecido mundialmente como ícone da cultura africana?',
        optionsPt: ['Tecido Kente', 'Tartan escocês', 'Batik javanês', 'Seda de Lyon'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual era o nome colonial de Gana durante o domínio britânico antes de 1957, referência à abundância mineral que atraiu navegadores desde o século XV?',
        optionsPt: ['Costa do Ouro', 'Costa da Pimenta', 'Rodésia do Norte', ' Bechuanalândia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'TGO', iso2: 'TG', numericId: '768',
    namePt: 'Togo', aliases: ['República Togolesa'],
    continent: 'África', difficulty: 'medio',
    capital: 'Lomé', capitalCoords: [6.1375, 1.2123],
    neighbors: ['GHA', 'BFA', 'BEN'],
    areaKm2: 56785, population: 9053799, gdpPerCapita: 1013,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Lomé', 'Sokodé', 'Kara', 'Kpalimé'],
    topLanguages: ['Francês', 'Jeje (Ewe)'],
    samplePhrase: ['Woezor! Efɔa?', 'Seja bem-vindo! Você acordou bem?', 'Ewe'],
    fallbackColors: ['#006a4e', '#ffce00'],
    emblemDescription: 'Escudo oval amarelo com as iniciais "RT" ladeado por dois leões vermelhos empunhando arcos e flechas sob duas bandeiras nacionais e o lema "Travail, Liberté, Patrie".',
    landmark: ['Paisagem Cultural Koutammakou (Terra dos Batammariba)', 'Casas-torres fortificadas de barro com dois andares e celeiros cônicos chamadas Takienta, no nordeste do Togo, Patrimônio da UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Koutammakou_Togo.jpg/800px-Koutammakou_Togo.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Togo?',
        optionsPt: [
          'É uma estreita faixa territorial de cerca de 55 km de litoral no Golfo da Guiné que se estende por quase 580 km para o norte, e sua bandeira foi projetada seguindo a Proporção Áurea.',
          'É um arquipélago no Oceano Índico.',
          'Faz fronteira direta com a Nigéria e a Costa do Marfim.',
          'Sua capital Lomé fica a 500 km do mar.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual curiosidade geográfica marca a localização da capital Lomé?',
        optionsPt: [
          'Seus bairros ocidentais encostam diretamente na linha de fronteira terrestre com Gana.',
          'Fica no topo de um vulcão extinto.',
          'É dividida pelo rio Congo.',
          'Situa-se numa ilha a 40 km da costa.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Entre 1884 e a Primeira Guerra Mundial (1914), a então "Togolândia" foi um protetorado colonial de qual potência europeia antes de ser dividida entre França e Grã-Bretanha?',
        optionsPt: ['Império Alemão', 'Império Russo', 'Suécia', 'Império Austro-Húngaro'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BEN', iso2: 'BJ', numericId: '204',
    namePt: 'Benim', aliases: ['República do Benim', 'Benin', 'Daomé'],
    continent: 'África', difficulty: 'medio',
    capital: 'Porto Novo', capitalCoords: [6.4969, 2.6289],
    neighbors: ['TGO', 'BFA', 'NER', 'NGA'],
    areaKm2: 114763, population: 13712828, gdpPerCapita: 1435,
    currency: ['Franco CFA Ocidental', 'XOF', 'CFA'],
    topCities: ['Cotonou', 'Abomey-Calavi', 'Djougou', 'Porto Novo'],
    topLanguages: ['Francês', 'Fon', 'Iorubá'],
    samplePhrase: ['Ku abo! A fɔn ganjí à?', 'Seja bem-vindo! Você amanheceu bem?', 'Fon e Iorubá'],
    fallbackColors: ['#008751', '#fcd116'],
    emblemDescription: 'Escudo esquartelado com castelo Somba, estrela de Benim, palmeira e navio, sustentado por dois leopardos dourados manchados e encimado por duas cornucópias derramando milho.',
    landmark: ['Palácios Reais de Abomey e Aldeia Lacustre de Ganvié', 'Antiga capital murada dos doze reis do Reino do Daomé e a cidade sobre palafitas de Ganvié no Lago Nokoué ("Veneza da África").', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ganvie_stilt_village_Benin.jpg/800px-Ganvie_stilt_village_Benin.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Benim?',
        optionsPt: [
          'Porto Novo (cujo nome tem origem portuguesa) é a capital oficial, enquanto Cotonou é a maior cidade, principal porto e sede prática do governo.',
          'É um país sem litoral ao norte do Níger.',
          'Nunca manteve vínculos históricos e culturais com a Bahia, no Brasil.',
          'Seu idioma oficial é o inglês.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual comunidade histórica descendente de brasileiros e afro-brasileiros retornados no século XIX deixou forte marca na arquitetura, culinária e sobrenomes (Silva, Souza, Almeida) de cidades beninenses como Uidá e Porto Novo?',
        optionsPt: ['Os Agudás', 'Os Bôeres', 'Os Tuaregues', 'Os Berberes'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual famoso corpo militar exclusivamente feminino de elite serviu ao Reino do Daomé (atual Benim) entre os séculos XVII e XIX, inspirando o filme "A Mulher Rei"?',
        optionsPt: ['As Guerreiras Agojie (Amazonas do Daomé)', 'Guarda de Axum', 'Legião do Sahel', 'Falange de Cartago'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'NGA', iso2: 'NG', numericId: '566',
    namePt: 'Nigéria', aliases: ['República Federal da Nigéria', 'Nigeria'],
    continent: 'África', difficulty: 'facil',
    capital: 'Abuja', capitalCoords: [9.0765, 7.3986],
    neighbors: ['BEN', 'NER', 'TCD', 'CMR'],
    areaKm2: 923768, population: 223804632, gdpPerCapita: 1621,
    currency: ['Naira nigeriana', 'NGN', '₦'],
    topCities: ['Lagos', 'Kano', 'Ibadan', 'Benin City'],
    topLanguages: ['Inglês', 'Hausa', 'Iorubá', 'Igbo'],
    samplePhrase: ['Ẹ káàbọ̀! How far? Welcome to Naija!', 'Seja muito bem-vindo! Como vai na Nigéria?', 'Iorubá e Inglês'],
    fallbackColors: ['#008751', '#ffffff'],
    emblemDescription: 'Escudo negro com um "Y" branco ondulado (a confluência dos rios Níger e Benue), sustentado por dois cavalos brancos sob uma águia vermelha sobre flores amarelas.',
    landmark: ['Rocha Zuma (Zuma Rock) e Bosque Sagrado de Osun-Osogbo', 'Imenso monólito ígneo de 725 metros nos arredores de Abuja (estampado na nota de 100 nairas) e a floresta sagrada iorubá às margens do rio Osun.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Zuma_Rock_Nigeria.jpg/800px-Zuma_Rock_Nigeria.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Nigéria?',
        optionsPt: [
          'Com mais de 220 milhões de habitantes, é de longe o país mais populoso de toda a África; em 1991, transferiu sua capital federal da metrópole costeira de Lagos para a planejada Abuja, no centro geográfico.',
          'Lagos permanece como a capital política oficial da federação.',
          'Possui menos de 20 milhões de habitantes.',
          'Faz fronteira terrestre direta com Gana.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como é mundialmente conhecida a gigantesca indústria cinematográfica da Nigéria, uma das que mais produzem longas-metragens por ano no planeta?',
        optionsPt: ['Nollywood', 'Lagoswood', 'AfroCine', 'Nigerfilm'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual civilização antiga floresceu no centro da Nigéria entre cerca de 1000 a.C. e 300 d.C., célebre pelas mais antigas esculturas figurativas em terracota da África Subsaariana?',
        optionsPt: ['Cultura Nok', 'Civilização de Meroé', 'Reino de Grande Zimbábue', 'Império Merina'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CMR', iso2: 'CM', numericId: '120',
    namePt: 'Camarões', aliases: ['República dos Camarões', 'Camaroes'],
    continent: 'África', difficulty: 'medio',
    capital: 'Yaoundé', capitalCoords: [3.848, 11.5021],
    neighbors: ['NGA', 'TCD', 'CAF', 'COG', 'GAB', 'GNQ'],
    areaKm2: 475442, population: 28647293, gdpPerCapita: 1673,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam'],
    topLanguages: ['Francês', 'Inglês'],
    samplePhrase: ['Bienvenue! Welcome to Africa in Miniature!', 'Bem-vindo à África em Miniatura!', 'Francês e Inglês'],
    fallbackColors: ['#007a5e', '#ce1126'],
    emblemDescription: 'Escudo nas cores verde, vermelha e amarela com o mapa azul do país sobreposto por balança da justiça, espada e estrela dourada, com dois machados cruzados atrás.',
    landmark: ['Monte Camarões e Reserva de Fauna de Dja', 'Vulcão ativo de 4.040 metros junto ao litoral do Golfo da Guiné (o pico mais alto da África Ocidental e Central) e a densa floresta equatorial do rio Dja.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mount_Cameroon_view.jpg/800px-Mount_Cameroon_view.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Camarões?',
        optionsPt: [
          'É apelidado de "África em Miniatura" por reunir quase todos os climas e biomas do continente (praias, floresta equatorial, montanhas vulcânicas, savana e Sahel ao redor do Lago Chade).',
          'Seu nome vem de camelos selvagens encontrados no deserto.',
          'Douala é a capital política do país.',
          'Não possui costa marítima.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual é a curiosa origem histórica em língua portuguesa do nome do país "Camarões"?',
        optionsPt: [
          'Em 1472, navegadores portugueses liderados por Fernão do Pó batizaram o estuário de Wouri de "Rio dos Camarões" pela enorme abundância de crustáceos ali encontrados.',
          'Deriva de um governador espanhol chamado Camarón.',
          'Refere-se às câmaras de rocha vulcânica do norte.',
          'Vem de uma palavra árabe para montanha.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que Camarões adota hoje tanto o francês quanto o inglês como línguas oficiais do Estado?',
        optionsPt: [
          'Porque a antiga colônia alemã de Kamerun foi dividida após a Primeira Guerra Mundial entre administrações francesa e britânica, que voltaram a se unificar em 1961.',
          'Por influência direta dos Estados Unidos em 1990.',
          'Porque fazia parte da África do Sul.',
          'Por união federal com a Serra Leoa.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GNQ', iso2: 'GQ', numericId: '226',
    namePt: 'Guiné Equatorial', aliases: ['República da Guiné Equatorial', 'Guine Equatorial'],
    continent: 'África', difficulty: 'dificil',
    capital: 'Malabo', capitalCoords: [3.7504, 8.7371],
    neighbors: ['CMR', 'GAB', 'STP'],
    areaKm2: 28051, population: 1714671, gdpPerCapita: 7067,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['Bata', 'Malabo', 'Ebebiyín', 'Mongomo'],
    topLanguages: ['Espanhol', 'Francês', 'Português'],
    samplePhrase: ['¡Bienvenidos a Guinea Ecuatorial!', 'Sejam bem-vindos à Guiné Equatorial!', 'Espanhol'],
    fallbackColors: ['#3e9a00', '#e32118'],
    emblemDescription: 'Escudo cinza-prateado exibindo uma imponente árvore sumaúma (árvore-da-seda-de-algodão, ceiba) encimada por seis estrelas amarelas e faixa com "Unidad, Paz, Justicia".',
    landmark: ['Pico Basilé na Ilha de Bioko e Parque Nacional de Monte Alén', 'Vulcão de 3.011 metros que domina a paisagem acima da capital insular Malabo e a floresta tropical montanhosa do continente (Rio Muni).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Malabo_Cathedral_Equatorial_Guinea.jpg/800px-Malabo_Cathedral_Equatorial_Guinea.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Guiné Equatorial?',
        optionsPt: [
          'É o único Estado soberano da África onde o espanhol é a língua oficial predominante, e sua capital atual Malabo fica na ilha vulcânica de Bioko, enquanto a maior parte do território (Rio Muni) fica no continente.',
          'É atravessada exatamente pelo paralelo 0° no centro de Malabo.',
          'Fica localizada na África Oriental, perto da Somália.',
          'Não possui reservas petrolíferas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que representam as seis estrelas amarelas de seis pontas acima da árvore sumaúma no brasão e na bandeira da Guiné Equatorial?',
        optionsPt: [
          'O território continental (Rio Muni) e as cinco ilhas que compõem a nação (Bioko, Annobón, Corisco, Elobey Grande e Elobey Chico).',
          'Os seis rios afluentes do Congo.',
          'As seis décadas da colônia.',
          'Os seis meses da estação chuvosa.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Pelo Tratado de El Pardo de 1778, qual país cedeu as ilhas de Fernando Pó (atual Bioko) e Ano-Bom à Espanha em troca de territórios no sul do Brasil?',
        optionsPt: ['Portugal', 'Países Baixos', 'Dinamarca', 'Suécia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GAB', iso2: 'GA', numericId: '266',
    namePt: 'Gabão', aliases: ['República Gabonesa', 'Gabao'],
    continent: 'África', difficulty: 'medio',
    capital: 'Libreville', capitalCoords: [0.4162, 9.4673],
    neighbors: ['GNQ', 'CMR', 'COG', 'STP'],
    areaKm2: 267668, population: 2436566, gdpPerCapita: 8420,
    currency: ['Franco CFA Central', 'XAF', 'FCFA'],
    topCities: ['Libreville', 'Port-Gentil', 'Franceville', 'Oyem'],
    topLanguages: ['Francês', 'Fang'],
    samplePhrase: ['Mbolo! Bienvenue au Gabon!', 'Mbolo (Olá)! Bem-vindo ao Gabão!', 'Fang e Francês'],
    fallbackColors: ['#009e60', '#3a75c4'],
    emblemDescription: 'Escudo dourado e verde com três discos dourados sobre um navio negro com a bandeira nacional diante de uma árvore okoumé, amparado por duas panteras negras.',
    landmark: ['Parque Nacional de Loango e Ecossistema de Lopé', 'Reserva costeira famosa mundialmente por elefantes-da-floresta, gorilas e hipopótamos caminhando diretamente pelas praias atlânticas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lope_National_Park_Gabon.jpg/800px-Lope_National_Park_Gabon.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Gabão?',
        optionsPt: [
          'É atravessado pela Linha do Equador e cerca de 88% de seu território permanece coberto por densa floresta tropical equatorial, absorvendo muito mais carbono do que emite.',
          'É um país desértico no norte do Saara.',
          'Não possui saída para o Oceano Atlântico.',
          'Sua capital Libreville fica a 1.500 km do mar.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual palavra da língua portuguesa dos navegadores do século XV derivou o nome do país "Gabão"?',
        optionsPt: [
          'De "gabão" (um casaco com capuz e mangas largas), pois o formato do estuário do rio Komo lembrou essa vestimenta aos marinheiros.',
          'De "gavião-real".',
          'Do navegador Diogo Gabão.',
          'De uma fruta cítrica açoriana.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que a capital do Gabão recebeu em 1849 o nome francês de "Libreville" (tradução exata de "Freetown")?',
        optionsPt: [
          'Porque foi fundada por africanos libertados de um navio negreiro interceptado ("Elizia") pela marinha francesa.',
          'Por ser uma zona livre de impostos de madeira.',
          'Em homenagem à Revolução de 1789.',
          'Porque nunca teve administração colonial.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'STP', iso2: 'ST', numericId: '678',
    namePt: 'São Tomé e Príncipe', aliases: ['República Democrática de São Tomé e Príncipe', 'Sao Tome e Principe'],
    continent: 'África', difficulty: 'dificil',
    capital: 'São Tomé', capitalCoords: [0.3365, 6.7273],
    neighbors: ['GAB', 'GNQ', 'NGA'],
    areaKm2: 964, population: 231856, gdpPerCapita: 2945,
    currency: ['Dobra são-tomense', 'STN', 'Db'],
    topCities: ['São Tomé', 'Trindade', 'Santana', 'Neves'],
    topLanguages: ['Português', 'Forro'],
    samplePhrase: ['Bôa tadji! Bem-vindu a San Tomé i Prínsipi!', 'Boa tarde! Bem-vindo a São Tomé e Príncipe!', 'Forro e Português'],
    fallbackColors: ['#12ad2b', '#ffce00'],
    emblemDescription: 'Escudo amarelo com uma palmeira de dendê natural encimado por estrela azul, amparado por um falcão à esquerda e um papagaio-cinzento à direita com lema em português.',
    landmark: ['Pico Cão Grande no Parque Nacional Ôbo', 'Espetacular agulha vulcânica vertical de fonólito que se projeta mais de 300 metros diretamente acima do dossel da selva tropical no sul de São Tomé.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Pico_Cao_Grande_Sao_Tome.jpg/800px-Pico_Cao_Grande_Sao_Tome.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre São Tomé e Príncipe?',
        optionsPt: [
          'É o menor país lusófono do mundo (e o segundo menor da África, após Seychelles), situado no Golfo da Guiné, onde o Ilhéu das Rolas é cortado exatamente pela Linha do Equador.',
          'É um território continental encravado entre Angola e Namíbia.',
          'Seu idioma oficial é o francês.',
          'Fica localizado no Canal de Moçambique.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que São Tomé e Príncipe ficou mundialmente conhecido no início do século XX pelo apelido de "Ilhas do Chocolate"?',
        optionsPt: [
          'Porque chegou a ser o maior produtor e exportador mundial de cacau no início da década de 1900, após a introdução do cacaueiro trazido do Brasil.',
          'Pela cor escura da areia vulcânica de todas as suas praias.',
          'Por inventar a barra de chocolate ao leite.',
          'Por sediar as fábricas suíças no Atlântico.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual célebre comprovação científica da física moderna foi realizada na Ilha do Príncipe em 29 de maio de 1919 pela expedição do astrônomo Arthur Eddington durante um eclipse solar total?',
        optionsPt: [
          'A primeira confirmação observacional da Teoria da Relatividade Geral de Albert Einstein (o desvio da luz estelar pela gravidade do Sol).',
          'A descoberta do planeta Plutão.',
          'A medição da fossa oceânica das Marianas.',
          'A primeira transmissão transatlântica de rádio.'
        ],
        correctIndex: 0
      }
    }
  }
];
