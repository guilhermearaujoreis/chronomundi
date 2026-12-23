// 21 Países Soberanos da Europa Central, Oriental, Báltica e Balcânica
export const EUROPE_EAST_COUNTRIES = [
  {
    id: 'ALB', iso2: 'AL', numericId: '008',
    namePt: 'Albânia', aliases: ['República da Albânia', 'Shqipëria', 'Albania'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Tirana', capitalCoords: [41.3275, 19.8187],
    neighbors: ['MNE', 'XKX', 'MKD', 'GRC'],
    areaKm2: 28748, population: 2745972, gdpPerCapita: 8367,
    currency: ['Lek albanês', 'ALL', 'L'],
    topCities: ['Tirana', 'Durrës', 'Vlorë', 'Elbasan'],
    topLanguages: ['Albanês'],
    samplePhrase: ['Mirëdita! Mirë se vini në Shqipëri!', 'Bom dia! Sejam bem-vindos à Albânia!', 'Albanês'],
    fallbackColors: ['#e41e20', '#000000'],
    emblemDescription: 'Escudo vermelho orlado de ouro exibindo a águia bicéfala negra encimada pelo elmo dourado com cabeça de cabra do herói nacional Skanderbeg.',
    landmark: ['Cidade Histórica de Berat ("Cidade das Mil Janelas")', 'Casas otomanas brancas empilhadas nas encostas da colina da cidadela acima do rio Osum, Patrimônio da UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Berat_Albania_Mangalem.jpg/800px-Berat_Albania_Mangalem.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Albânia?',
        optionsPt: [
          'Em albanês, o país chama-se "Shqipëri", que é tradicionalmente associado a "Terra das Águias", refletido na águia bicéfala da bandeira.',
          'É um país sem litoral encravado entre Sérvia e Bulgária.',
          'O idioma albanês é uma língua eslava idêntica ao búlgaro.',
          'Faz parte da zona do Euro desde 1999.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais dois mares do Mediterrâneo se encontram no litoral da Albânia, na altura do Canal de Otranto e de Vlorë?',
        optionsPt: ['Mar Negro e Mar de Mármara', 'Mar Adriático e Mar Jônico', 'Mar Tirreno e Mar Lígure', 'Mar Egeu e Mar de Creta'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual senhor feudal e estrategista militar do século XV liderou a resistência albanesa contra o avanço do Império Otomano por 25 anos?',
        optionsPt: ['Gjergj Kastrioti (Skanderbeg)', 'Estêvão Dušan', 'João Hunyadi', 'Constantino XI'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BLR', iso2: 'BY', numericId: '112',
    namePt: 'Bielorrússia', aliases: ['Belarus', 'República da Bielorrússia', 'Bielorrussia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Minsk', capitalCoords: [53.9006, 27.559],
    neighbors: ['LVA', 'LTU', 'POL', 'UKR', 'RUS'],
    areaKm2: 207600, population: 9178298, gdpPerCapita: 7829,
    currency: ['Rublo bielorrusso', 'BYN', 'Br'],
    topCities: ['Minsk', 'Gomel', 'Mogilev', 'Vitebsk'],
    topLanguages: ['Bielorrusso', 'Russo'],
    samplePhrase: ['Дзень добры! Сардэчна запрашаем!', 'Bom dia! Sejam cordialmente bem-vindos!', 'Bielorrusso'],
    fallbackColors: ['#c8313e', '#4aa657'],
    emblemDescription: 'Contorno verde do território nacional sobre raios dourados do sol nascente e o globo terrestre, emoldurado por espigas de trigo com trevos, linho e estrela vermelha.',
    landmark: ['Castelo de Mir e Floresta Primitiva de Białowieża', 'Fortaleza gótico-renascentista do século XVI com torres refletidas em um lago e a última grande floresta temperada primitiva onde vive o bisão-europeu.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Mir_Castle_Belarus.jpg/800px-Mir_Castle_Belarus.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Bielorrússia?',
        optionsPt: [
          'É o maior país inteiramente sem litoral do continente europeu e ostenta um padrão têxtil tradicional (rushnyk) na lateral de sua bandeira.',
          'Possui extenso litoral no Mar Báltico.',
          'Faz fronteira direta com a Alemanha e a Romênia.',
          'Sua capital Minsk fica nos Montes Urais.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual grande mamífero herbívoro europeu foi salvo da extinção na Floresta de Belovezhskaya Pushcha (Białowieża), na fronteira entre Bielorrússia e Polônia?',
        optionsPt: ['Alce-da-tundra', 'Bisão-europeu (zubr)', 'Íbex-alpino', 'Boi-almiscarado'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em dezembro de 1991, os Acordos de Belavezha foram assinados na reserva bielorrussa de Viskuli, oficializando qual evento geopolítico?',
        optionsPt: [
          'A dissolução da União Soviética e criação da CEI.',
          'A criação do Pacto de Varsóvia.',
          'A paz entre Polônia e Lituânia.',
          'A entrada da Bielorrússia na OTAN.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BIH', iso2: 'BA', numericId: '070',
    namePt: 'Bósnia e Herzegovina', aliases: ['Bósnia', 'Bosnia e Herzegovina'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Sarajevo', capitalCoords: [43.8563, 18.4131],
    neighbors: ['HRV', 'SRB', 'MNE'],
    areaKm2: 51197, population: 3210847, gdpPerCapita: 8426,
    currency: ['Marco conversível', 'BAM', 'KM'],
    topCities: ['Sarajevo', 'Banja Luka', 'Tuzla', 'Zenica'],
    topLanguages: ['Bósnio', 'Croata', 'Sérvio'],
    samplePhrase: ['Dobar dan! Hajdemo na bosansku kafu!', 'Bom dia! Vamos tomar um café bósnio!', 'Bósnio'],
    fallbackColors: ['#002395', '#fecb00'],
    emblemDescription: 'Escudo azul-real com um triângulo amarelo no canto superior direito (representando o formato do país e seus três povos constituintes) acompanhado por linha diagonal de estrelas brancas.',
    landmark: ['Ponte Velha de Mostar (Stari Most)', 'Arco otomano de pedra calcária do século XVI erguido sobre as águas esmeralda do rio Neretva, reconstruído fielmente em 2004.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Stari_Most_Mostar_Bosnia.jpg/800px-Stari_Most_Mostar_Bosnia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Bósnia e Herzegovina?',
        optionsPt: [
          'Possui uma das menores costas marítimas do mundo: apenas cerca de 20 km em torno da cidade de Neum, no Mar Adriático.',
          'Não tem nenhum acesso ao mar.',
          'Possui um único presidente vitalício desde 1995.',
          'Faz fronteira direta com a Grécia e a Bulgária.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como funciona a chefia de Estado coletiva da Bósnia e Herzegovina estabelecida pelos Acordos de Dayton?',
        optionsPt: [
          'Uma Presidência tripartite rotativa composta por um membro bosníaco, um croata e um sérvio.',
          'Um conselho de doze prefeitos vitalícios.',
          'Um monarca indicado pela Liga Balcânica.',
          'Dois capitães eleitos semestralmente.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual atentado ocorrido em Sarajevo em 28 de junho de 1914 serviu de estopim imediato para o início da Primeira Guerra Mundial?',
        optionsPt: [
          'O assassinato do Arquiduque Francisco Ferdinando da Áustria.',
          'A queda do Sultão Abdul Hamid II.',
          'O atentado ao Rei Alexandre I em Marselha.',
          'A explosão da fortaleza de Belgrado.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'BGR', iso2: 'BG', numericId: '100',
    namePt: 'Bulgária', aliases: ['República da Bulgária', 'Bulgaria'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Sófia', capitalCoords: [42.6977, 23.3219],
    neighbors: ['ROU', 'SRB', 'MKD', 'GRC', 'TUR'],
    areaKm2: 110879, population: 6447710, gdpPerCapita: 15798,
    currency: ['Lev búlgaro', 'BGN', 'лв'],
    topCities: ['Sófia', 'Plovdiv', 'Varna', 'Burgas'],
    topLanguages: ['Búlgaro'],
    samplePhrase: ['Здравейте! Добре дошли в България!', 'Olá! Sejam bem-vindos à Bulgária!', 'Búlgaro'],
    fallbackColors: ['#00966e', '#d62612'],
    emblemDescription: 'Escudo vermelho escuro com um leão dourado rampante coroado, sustentado por mais dois leões dourados coroados sobre ramos de carvalho e o lema "A União Faz a Força".',
    landmark: ['Mosteiro de Rila', 'Principal santuário ortodoxo búlgaro, fundado no século X nas montanhas de Rila, célebre por suas arcadas listradas e afrescos vibrantes.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Rila_Monastery_Bulgaria.jpg/800px-Rila_Monastery_Bulgaria.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Bulgária?',
        optionsPt: [
          'Ao ingressar na União Europeia em 2007, tornou-se o primeiro país a tornar o alfabeto cirílico um dos três alfabetos oficiais do bloco (junto ao latino e ao grego).',
          'É banhada pelo Mar Adriático a oeste.',
          'Mudou seu nome oficial pelo menos cinco vezes desde o século VII.',
          'Não possui fronteira com a Turquia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual óleo essencial floral perfumado o "Vale das Rosas", no centro da Bulgária, é um dos maiores produtores mundiais?',
        optionsPt: ['Óleo de lavanda alpina', 'Óleo de rosa-damascena', 'Essência de jasmim-azul', 'Óleo de tulipa negra'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em qual século os discípulos dos santos Cirilo e Metódio desenvolveram na corte do Primeiro Império Búlgaro (Preslav/Ohrid) o alfabeto cirílico?',
        optionsPt: ['Século IX d.C.', 'Século III a.C.', 'Século XVI d.C.', 'Século XIX d.C.'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'HRV', iso2: 'HR', numericId: '191',
    namePt: 'Croácia', aliases: ['República da Croácia', 'Hrvatska', 'Croacia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Zagreb', capitalCoords: [45.815, 15.9819],
    neighbors: ['SVN', 'HUN', 'SRB', 'BIH', 'MNE'],
    areaKm2: 56594, population: 3853200, gdpPerCapita: 21459,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Zagreb', 'Split', 'Rijeka', 'Osijek'],
    topLanguages: ['Croata'],
    samplePhrase: ['Bok! Dobrodošli na Jadransko more!', 'Olá! Bem-vindos ao Mar Adriático!', 'Croata'],
    fallbackColors: ['#ff0000', '#171796'],
    emblemDescription: 'Escudo quadriculado vermelho e branco de 25 quadrados (Šahovnica), encimado por uma coroa de cinco pequenos escudos históricos (Croácia antiga, Dubrovnik, Dalmácia, Ístria e Eslavônia).',
    landmark: ['Cidade Murada de Dubrovnik e Lagos de Plitvice', 'Antiga república marítima fortificada na costa dálmata ("Pérola do Adriático") e o sistema de 16 lagos cársticos em cascatas.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Dubrovnik_Old_Town_Croatia.jpg/800px-Dubrovnik_Old_Town_Croatia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Croácia?',
        optionsPt: [
          'Seu litoral dálmata conta com mais de 1.200 ilhas e ilhotas no Mar Adriático, e o país adotou o Euro em janeiro de 2023.',
          'Zagreb é uma cidade portuária situada numa ilha do Adriático.',
          'Não faz fronteira terrestre com a Hungria.',
          'O padrão xadrez de sua bandeira é azul e amarelo.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual acessório de vestuário masculino mundialmente difundido teve origem nos lenços usados por cavalarianos mercenários croatas na França do século XVII?',
        optionsPt: ['Cartola', 'Gravata (de "Cravate" / Croata)', 'Suspensório', 'Boina'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual imperador romano mandou construir por volta de 300 d.C. um monumental palácio fortificado que deu origem ao centro histórico da cidade croata de Split?',
        optionsPt: ['Diocleciano', 'Nero', 'Calígula', 'Rômulo Augusto'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'CZE', iso2: 'CZ', numericId: '203',
    namePt: 'Tchéquia', aliases: ['República Tcheca', 'Chéquia', 'Chequia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Praga', capitalCoords: [50.0755, 14.4378],
    neighbors: ['DEU', 'POL', 'SVK', 'AUT'],
    areaKm2: 78871, population: 10873689, gdpPerCapita: 30427,
    currency: ['Coroa tcheca', 'CZK', 'Kč'],
    topCities: ['Praga', 'Brno', 'Ostrava', 'Plzeň'],
    topLanguages: ['Tcheco'],
    samplePhrase: ['Dobrý den! Vítejte ve stověžaté Praze!', 'Bom dia! Bem-vindo a Praga, a cidade das cem torres!', 'Tcheco'],
    fallbackColors: ['#11457e', '#d7141a'],
    emblemDescription: 'Escudo esquartelado exibindo o leão branco coroado de duas caudas da Boêmia (em dois quartéis), a águia xadrez vermelha e branca da Morávia e a águia negra da Silésia.',
    landmark: ['Ponte Carlos e Castelo de Praga', 'Ponte gótica de pedra do século XIV adornada por 30 estátuas barrocas sobre o rio Moldava, ligando a Cidade Velha ao maior complexo de castelo antigo do mundo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Charles_Bridge_Prague.jpg/800px-Charles_Bridge_Prague.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Tchéquia?',
        optionsPt: [
          'É composta pelas três regiões históricas da Boêmia, Morávia e parte da Silésia, e lidera mundialmente o consumo per capita de cerveja.',
          'Adotou o Euro no mesmo dia que a Eslováquia em 2009.',
          'Possui acesso direto ao Mar Báltico pelo rio Vístula.',
          'Faz fronteira terrestre com a Hungria.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cidade boêmia deu nome em 1842 ao estilo de cerveja clara dourada mais popular do mundo ("Pilsen" ou "Pilsner")?',
        optionsPt: ['Karlovy Vary', 'Plzeň (Pilsen)', 'Olomouc', 'Liberec'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Como ficou conhecida a transição pacífica de fim do regime comunista em 1989 que levou o dramaturgo Václav Havel à presidência, seguida pelo "Divórcio de Veludo" em 1993?',
        optionsPt: ['Revolução de Veludo', 'Revolução Laranja', 'Revolução Cantada', 'Marcha do Moldava'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'EST', iso2: 'EE', numericId: '233',
    namePt: 'Estônia', aliases: ['República da Estônia', 'Estonia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Tallinn', capitalCoords: [59.437, 24.7536],
    neighbors: ['LVA', 'RUS', 'FIN'],
    areaKm2: 45339, population: 1366491, gdpPerCapita: 29823,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Tallinn', 'Tartu', 'Narva', 'Pärnu'],
    topLanguages: ['Estoniano'],
    samplePhrase: ['Tere päevast! Tere tulemast Eestisse!', 'Bom dia! Seja bem-vindo à Estônia!', 'Estoniano'],
    fallbackColors: ['#0072ce', '#000000'],
    emblemDescription: 'Escudo dourado com três leões (leopardos) azuis passantes coroados, ladeado por dois ramos de carvalho dourados cruzados na base.',
    landmark: ['Centro Histórico Medieval de Tallinn (Vanalinn)', 'Uma das cidades hanseáticas amuralhadas mais bem preservadas da Europa, com torres de vigia, ruelas de paralelepípedo e a colina de Toompea.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tallinn_Old_Town_Estonia.jpg/800px-Tallinn_Old_Town_Estonia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Estônia?',
        optionsPt: [
          'É o mais setentrional dos três países bálticos, pioneiro mundial em governo digital, identidade eletrônica e votação pela internet.',
          'O idioma estoniano é uma língua eslava oriental próxima ao ucraniano.',
          'Não possui ilhas no Mar Báltico.',
          'Faz fronteira terrestre direta com a Lituânia e a Polônia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que simbolizam tradicionalmente as três faixas horizontais azul, preta e branca da bandeira da Estônia?',
        optionsPt: [
          'O céu azul, o solo fértil/florestas escuras e a neve branca da liberdade e esperança.',
          'Os três rios que cercam Tartu.',
          'As cores da dinastia sueca de Vasa.',
          'O carvão, o gelo e o cobalto.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual manifestação pacífica de agosto de 1989 formou uma corrente humana ininterrupta de 675 km ligando Tallinn, Riga e Vilnius pela independência báltica?',
        optionsPt: ['Cadeia Báltica (Via Baltica)', 'Muralha do Golfo', 'Marcha de Narva', 'Aliança de Livônia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'HUN', iso2: 'HU', numericId: '348',
    namePt: 'Hungria', aliases: ['Magyarország'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Budapeste', capitalCoords: [47.4979, 19.0402],
    neighbors: ['AUT', 'SVK', 'UKR', 'ROU', 'SRB', 'HRV', 'SVN'],
    areaKm2: 93030, population: 9599744, gdpPerCapita: 22147,
    currency: ['Florim húngaro', 'HUF', 'Ft'],
    topCities: ['Budapeste', 'Debrecen', 'Szeged', 'Miskolc'],
    topLanguages: ['Húngaro'],
    samplePhrase: ['Jó napot kívánok! Üdvözöljük Magyarországon!', 'Desejo um bom dia! Bem-vindo à Hungria!', 'Húngaro'],
    fallbackColors: ['#ce2939', '#477050'],
    emblemDescription: 'Escudo bipartido com sete listras vermelhas e brancas de Árpád à esquerda e a cruz patriarcal dupla branca sobre monte verde à direita, encimado pela Santa Coroa de Santo Estêvão (com cruz inclinada).',
    landmark: ['Edifício do Parlamento Húngaro em Budapeste', 'Monumental palácio neogótico erguido às margens do rio Danúbio, na metade oriental (Peste) da capital húngara.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Hungarian_Parliament_Building_Budapest.jpg/800px-Hungarian_Parliament_Building_Budapest.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Hungria?',
        optionsPt: [
          'Abriga o Lago Balaton, o maior lago da Europa Central, e sua capital nasceu da unificação de Buda, Óbuda e Peste em 1873.',
          'O idioma húngaro (magiar) pertence à família germânica.',
          'Adotou o Euro como moeda única em 2004.',
          'Possui um porto marítimo próprio no Mar Negro.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual famoso quebra-cabeça tridimensional colorido foi inventado em Budapeste em 1974 por um professor húngaro de arquitetura?',
        optionsPt: ['Tangram', 'Cubo Mágico (Cubo de Rubik)', 'Torre de Hanói', 'Sudoku'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que a pequena cruz no topo da Coroa Real de Santo Estêvão aparece visivelmente torta tanto na joia original quanto no brasão oficial da Hungria?',
        optionsPt: [
          'Porque a cruz real foi entortada acidentalmente no século XVII (provavelmente ao fechar o baú de ferro onde era guardada) e mantida assim por tradição.',
          'Para apontar na direção de Jerusalém.',
          'Para simbolizar a inclinação do eixo da Terra.',
          'Por ordem do Imperador Francisco José.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'XKX', iso2: 'XK', numericId: '983',
    namePt: 'Kosovo', aliases: ['República do Kosovo', 'Cossovo'],
    continent: 'Europa', difficulty: 'dificil',
    capital: 'Pristina', capitalCoords: [42.6629, 21.1655],
    neighbors: ['SRB', 'MKD', 'ALB', 'MNE'],
    areaKm2: 10887, population: 1761985, gdpPerCapita: 5943,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Pristina', 'Prizren', 'Ferizaj', 'Peja'],
    topLanguages: ['Albanês', 'Sérvio'],
    samplePhrase: ['Mirë se vini në Kosovë! Gëzuar!', 'Bem-vindo ao Kosovo! Saúde!', 'Albanês'],
    fallbackColors: ['#244aa5', '#d0a650'],
    emblemDescription: 'Escudo azul orlado de ouro exibindo o mapa dourado do território do Kosovo encimado por um arco de seis estrelas brancas de cinco pontas.',
    landmark: ['Centro Histórico de Prizren e Ponte de Pedra', 'Cidade histórica ao sopé dos Montes Šar famosa por sua fortaleza medieval, mesquitas otomanas, igrejas ortodoxas e ponte sobre o rio Bistrica.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Prizren_Stone_Bridge_Kosovo.jpg/800px-Prizren_Stone_Bridge_Kosovo.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Kosovo?',
        optionsPt: [
          'Ao lado de Chipre, é um dos únicos dois territórios nacionais cuja bandeira exibe o contorno cartográfico do próprio país, além de utilizar unilateralmente o Euro.',
          'Possui extenso litoral no Mar Jônico.',
          'Faz fronteira direta com a Grécia e a Bulgária.',
          'Declarou independência em 1912 e nunca integrou a Iugoslávia.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que representam as seis estrelas brancas dispostas em arco acima do mapa dourado na bandeira do Kosovo?',
        optionsPt: [
          'Os seis principais grupos étnicos que habitam o Kosovo (albaneses, sérvios, turcos, gorani, ciganos e bosníacos).',
          'Os seis rios que deságuam no Danúbio.',
          'As seis montanhas acima de 3.000 metros.',
          'Os seis anos do mandato presidencial.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano o parlamento em Pristina aprovou a declaração unilateral de independência do Kosovo?',
        optionsPt: ['1991', '1999', '2008', '2016'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'LVA', iso2: 'LV', numericId: '428',
    namePt: 'Letônia', aliases: ['República da Letônia', 'Latvija', 'Letonia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Riga', capitalCoords: [56.9496, 24.1052],
    neighbors: ['EST', 'LTU', 'BLR', 'RUS'],
    areaKm2: 64589, population: 1881063, gdpPerCapita: 23184,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Riga', 'Daugavpils', 'Liepāja', 'Jelgava'],
    topLanguages: ['Letão'],
    samplePhrase: ['Labdien! Laipni lūdzam Latvijā!', 'Bom dia! Seja bem-vindo à Letônia!', 'Letão'],
    fallbackColors: ['#9e3039', '#ffffff'],
    emblemDescription: 'Escudo com sol dourado nascente sobre fundo azul, leão vermelho da Kurzeme/Zemgale e grifo prateado da Vidzeme/Latgale, encimado por três estrelas douradas.',
    landmark: ['Centro Histórico e Arquitetura Art Nouveau de Riga', 'Capital báltica na foz do rio Daugava que abriga a maior concentração mundial de edifícios em estilo Art Nouveau (Jugendstil).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/House_of_the_Blackheads_Riga.jpg/800px-House_of_the_Blackheads_Riga.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Letônia?',
        optionsPt: [
          'Situa-se no centro geográfico dos três Estados Bálticos, entre a Estônia ao norte e a Lituânia ao sul, e sua bandeira usa um tom carmim escuro característico.',
          'O idioma letão é uma língua germânica derivada do sueco.',
          'Não possui saída para o Mar Báltico.',
          'Sua moeda oficial ainda é o Lats desde 2020.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Ao lado de qual outro idioma vivo o letão forma hoje o único subgrupo sobrevivente das línguas bálticas orientais?',
        optionsPt: ['Estoniano', 'Lituano', 'Polonês', 'Húngaro'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Segundo uma crônica medieval do século XIII (Crônica Rimada da Livônia), desde quando o estandarte vermelho-branco-vermelho da Letônia é documentado?',
        optionsPt: ['Desde cerca de 1279–1280, tornando-o um dos desenhos de bandeira mais antigos documentados.', 'Desde 1945.', 'Desde 1815, criado por Napoleão.', 'Desde 1991.'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'LTU', iso2: 'LT', numericId: '440',
    namePt: 'Lituânia', aliases: ['República da Lituânia', 'Lietuva', 'Lituania'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Vilnius', capitalCoords: [54.6872, 25.2797],
    neighbors: ['LVA', 'BLR', 'POL', 'RUS'],
    areaKm2: 65300, population: 2871897, gdpPerCapita: 27102,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Vilnius', 'Kaunas', 'Klaipėda', 'Šiauliai'],
    topLanguages: ['Lituano'],
    samplePhrase: ['Laba diena! Sveiki atvykę į Lietuvą!', 'Bom dia! Bem-vindo à Lituânia!', 'Lituano'],
    fallbackColors: ['#fdb913', '#006a44'],
    emblemDescription: 'Escudo vermelho exibindo o Vytis ("O Perseguidor"): um cavaleiro de armadura prateada montado num cavalo branco empunhando espada e escudo azul com cruz dupla dourada.',
    landmark: ['Castelo Insular de Trakai e Centro Barroco de Vilnius', 'Fortaleza gótica de tijolos vermelhos do século XIV erguida em uma ilha no Lago Galvė, antiga residência dos Grão-Duques da Lituânia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Trakai_Island_Castle_Lithuania.jpg/800px-Trakai_Island_Castle_Lithuania.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Lituânia?',
        optionsPt: [
          'É o maior e mais populoso dos três países bálticos, e faz fronteira a sudoeste tanto com a Polônia quanto com o exclave russo de Kaliningrado.',
          'Sua capital Vilnius fica diretamente às margens do Mar Báltico.',
          'Não faz parte da zona do Euro nem da OTAN.',
          'Seu esporte nacional mais popular é o críquete.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual esporte coletivo é tratado quase como uma "segunda religião" cultural na Lituânia, com múltiplas medalhas olímpicas e europeias?',
        optionsPt: ['Polo aquático', 'Basquetebol', 'Hóquei na grama', 'Rúgbi'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em 11 de março de 1990, qual pioneiro marco histórico a Lituânia protagonizou dentro da então União Soviética?',
        optionsPt: [
          'Tornou-se a primeira república soviética a declarar formalmente a restauração de sua independência.',
          'Assinou a anexação da Prússia Oriental.',
          'Transferiu sua capital para Riga.',
          'Restaurou a monarquia Jagiellon.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MDA', iso2: 'MD', numericId: '498',
    namePt: 'Moldávia', aliases: ['República da Moldávia', 'Moldova', 'Moldavia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Chișinău', capitalCoords: [47.0105, 28.8638],
    neighbors: ['ROU', 'UKR'],
    areaKm2: 33846, population: 2486891, gdpPerCapita: 6650,
    currency: ['Leu moldavo', 'MDL', 'L'],
    topCities: ['Chișinău', 'Bălți', 'Tiraspol', 'Bender'],
    topLanguages: ['Romeno'],
    samplePhrase: ['Bună ziua! Bine ați venit în Moldova!', 'Bom dia! Sejam bem-vindos à Moldávia!', 'Romeno'],
    fallbackColors: ['#0046ae', '#ffd200'],
    emblemDescription: 'Águia dourada segurando cruz ortodoxa no bico, ramo de oliveira e cetro nas garras, com escudo no peito trazendo a cabeça de um auroque, estrela, rosa e crescente.',
    landmark: ['Complexo Arqueológico e Rupestre de Orheiul Vechi', 'Mosteiro ortodoxo escavado em penhascos calcários acima da curva sinuosa do rio Răut.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Orheiul_Vechi_Moldova.jpg/800px-Orheiul_Vechi_Moldova.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Moldávia?',
        optionsPt: [
          'É um país sem litoral situado entre os rios Prut e Dniester, encravado inteiramente entre a Romênia e a Ucrânia.',
          'Possui 200 km de praias no Mar Negro.',
          'Faz fronteira direta com a Bulgária e a Hungria.',
          'Sua língua oficial é o húngaro.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Pela tradição secular de qual bebida a Moldávia é mundialmente famosa, abrigando em Mileștii Mici e Cricova as maiores adegas subterrâneas de calcário do planeta?',
        optionsPt: ['Sidra de maçã', 'Vinho', 'Saquê', 'Hidromel nórdico'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Como se chama a estreita faixa territorial a leste do rio Dniester que declarou secessão não reconhecida internacionalmente da Moldávia no início dos anos 1990?',
        optionsPt: ['Transnístria', 'Bucovina do Sul', 'Bessarábia Ocidental', 'Dobruja'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'MNE', iso2: 'ME', numericId: '499',
    namePt: 'Montenegro', aliases: ['Crna Gora'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Podgorica', capitalCoords: [42.4304, 19.2594],
    neighbors: ['HRV', 'BIH', 'SRB', 'XKX', 'ALB'],
    areaKm2: 13812, population: 616177, gdpPerCapita: 12016,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Podgorica', 'Nikšić', 'Pljevlja', 'Bijelo Polje'],
    topLanguages: ['Montenegrino', 'Sérvio'],
    samplePhrase: ['Dobar dan! Dobrodošli u Crnu Goru!', 'Bom dia! Bem-vindo a Montenegro!', 'Montenegrino'],
    fallbackColors: ['#d4af37', '#c40308'],
    emblemDescription: 'Águia bicéfala dourada coroada segurando cetro e orbe azul, carregando no peito um escudo com um leão dourado passante sobre solo verde e céu azul.',
    landmark: ['Baía e Cidade Fortificada de Kotor', 'Enseada profunda semelhante a um fiorde cercada por montanhas calcárias íngremes e muralhas venezianas no Mar Adriático.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bay_of_Kotor_Montenegro.jpg/800px-Bay_of_Kotor_Montenegro.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Montenegro?',
        optionsPt: [
          'Seu nome nativo "Crna Gora" (traduzido pelos venezianos como "Monte Negro") refere-se às florestas escuras que cobriam o Monte Lovćen, e o país usa o Euro.',
          'É um país sem litoral localizado a leste da Sérvia.',
          'Ainda forma uma federação única com a Sérvia nos dias atuais.',
          'Sua capital atual é Dubrovnik.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cânion fluvial no Parque Nacional Durmitor, em Montenegro, atinge 1.300 metros de profundidade, sendo o cânion mais profundo da Europa?',
        optionsPt: ['Cânion do Rio Tara', 'Garganta do Reno', 'Desfiladeiro de Verdon', 'Portas de Ferro'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano Montenegro restaurou sua plena independência por meio de um referendo popular, dissolvendo pacificamente a união de Estado da Sérvia e Montenegro?',
        optionsPt: ['1991', '1999', '2006', '2014'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'MKD', iso2: 'MK', numericId: '807',
    namePt: 'Macedônia do Norte', aliases: ['República da Macedônia do Norte', 'Macedônia', 'Macedonia do Norte'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Escópia', capitalCoords: [41.9981, 21.4254],
    neighbors: ['SRB', 'XKX', 'BGR', 'GRC', 'ALB'],
    areaKm2: 25713, population: 1827816, gdpPerCapita: 8146,
    currency: ['Dinar macedônio', 'MKD', 'ден'],
    topCities: ['Escópia', 'Bitola', 'Kumanovo', 'Prilep'],
    topLanguages: ['Macedônio', 'Albanês'],
    samplePhrase: ['Добар ден! Добредојдовте во Скопје!', 'Bom dia! Bem-vindo a Escópia!', 'Macedônio'],
    fallbackColors: ['#d20000', '#ffe600'],
    emblemDescription: 'Emblema oval com o sol nascente atrás do Monte Korab refletido nas águas azuis do Lago Ohrid, emoldurado por guirlandas de trigo, tabaco e papoula com bordado tradicional.',
    landmark: ['Lago e Cidade Histórica de Ohrid', 'Um dos lagos mais antigos e profundos da Europa (com mais de um milhão de anos), cercado por mosteiros bizantinos, Patrimônio Misto da UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Church_of_St_John_at_Kaneo_Ohrid.jpg/800px-Church_of_St_John_at_Kaneo_Ohrid.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Macedônia do Norte?',
        optionsPt: [
          'Adotou oficialmente o nome "Macedônia do Norte" em 2019 após o Acordo de Prespa com a Grécia, o que abriu caminho para sua entrada na OTAN em 2020.',
          'É banhada pelo Mar Egeu na baía de Tessalônica.',
          'Madre Teresa de Calcutá nasceu na Índia e nunca viveu em Escópia.',
          'Usa o alfabeto grego como escrita oficial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual religiosa laureada com o Nobel da Paz de 1979 nasceu na cidade de Escópia (então Üsküp) em 1910 sob o nome Anjezë Gonxhe Bojaxhiu?',
        optionsPt: ['Edith Stein', 'Madre Teresa de Calcutá', 'Clara Barton', 'Irena Sendler'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em 1991, a então República da Macedônia destacou-se na dissolução da Iugoslávia por qual razão histórica?',
        optionsPt: [
          'Obteve sua independência por referendo sem envolver-se nas guerras sangrentas de secessão iugoslavas de 1991–1995.',
          'Anexou o sul da Bulgária.',
          'Manteve o sistema monárquico sérvio.',
          'Uniu-se temporariamente à Albânia.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'POL', iso2: 'PL', numericId: '616',
    namePt: 'Polônia', aliases: ['República da Polônia', 'Polska', 'Polonia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Varsóvia', capitalCoords: [52.2297, 21.0122],
    neighbors: ['DEU', 'CZE', 'SVK', 'UKR', 'BLR', 'LTU', 'RUS'],
    areaKm2: 312696, population: 36687353, gdpPerCapita: 22112,
    currency: ['Złoty polonês', 'PLN', 'zł'],
    topCities: ['Varsóvia', 'Cracóvia', 'Wrocław', 'Łódź'],
    topLanguages: ['Polonês'],
    samplePhrase: ['Dzień dobry! Witamy serdecznie w Polsce!', 'Bom dia! Sejam cordialmente bem-vindos à Polônia!', 'Polonês'],
    fallbackColors: ['#dc143c', '#ffffff'],
    emblemDescription: 'Escudo vermelho carmesim exibindo a Águia Branca (Orzeł Biały) de asas abertas voltada para a direita, usando coroa dourada e bico e garras de ouro.',
    landmark: ['Castelo Real de Wawel em Cracóvia e Minas de Sal de Wieliczka', 'Colina histórica às margens do rio Vístula que serviu durante séculos de sede e local de coroação dos reis poloneses.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Wawel_Castle_Krakow_Poland.jpg/800px-Wawel_Castle_Krakow_Poland.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Polônia?',
        optionsPt: [
          'Faz fronteira com sete países (incluindo a Rússia pelo exclave de Kaliningrado) e manteve sua moeda nacional, o Złoty, mesmo dentro da União Europeia.',
          'Não possui costa marítima no Mar Báltico.',
          'O astrônomo Nicolau Copérnico e a cientista Marie Skłodowska-Curie nasceram na Espanha.',
          'Cracóvia é atualmente a capital administrativa do país.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual é o maior e mais importante rio que atravessa a Polônia de sul a norte, passando por Cracóvia e Varsóvia até desaguar no Mar Báltico perto de Gdańsk?',
        optionsPt: ['Rio Vístula (Wisła)', 'Rio Sena', 'Rio Pó', 'Rio Tejo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual sindicato independente fundado nos estaleiros de Gdańsk em 1980 sob liderança de Lech Wałęsa teve papel decisivo na queda do regime comunista na Europa Central?',
        optionsPt: ['Solidariedade (Solidarność)', 'Carta 77', 'Outubro Polonês', 'Liga do Vístula'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ROU', iso2: 'RO', numericId: '642',
    namePt: 'Romênia', aliases: ['România', 'Romenia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Bucareste', capitalCoords: [44.4268, 26.1025],
    neighbors: ['UKR', 'MDA', 'BGR', 'SRB', 'HUN'],
    areaKm2: 238397, population: 19053815, gdpPerCapita: 18419,
    currency: ['Leu romeno', 'RON', 'lei'],
    topCities: ['Bucareste', 'Cluj-Napoca', 'Iași', 'Constança'],
    topLanguages: ['Romeno'],
    samplePhrase: ['Bună ziua! Bine ați venit în România!', 'Bom dia! Sejam bem-vindos à Romênia!', 'Romeno'],
    fallbackColors: ['#002b7f', '#fcd116'],
    emblemDescription: 'Escudo azul com uma águia dourada coroada segurando cruz ortodoxa no bico, espada e maça nas garras, trazendo no peito as armas históricas da Valáquia, Moldávia, Transilvânia, Banato e Dobruja.',
    landmark: ['Castelo de Bran e Igrejas Fortificadas da Transilvânia', 'Fortaleza medieval do século XIV erguida em um rochedo nos Cárpatos, popularmente associada às lendas da Transilvânia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bran_Castle_Romania.jpg/800px-Bran_Castle_Romania.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Romênia?',
        optionsPt: [
          'O idioma romeno é uma língua neolatina (românica), herança direta da antiga província romana da Dácia, cercada geograficamente por países eslavos e pelo húngaro.',
          'Não possui acesso ao Mar Negro.',
          'O Rio Danúbio deságua no Mar Adriático, longe da Romênia.',
          'Sua bandeira tem listras horizontais verdes e brancas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual vasto ecossistema úmido na costa leste da Romênia é o segundo maior delta fluvial da Europa e Patrimônio Natural da UNESCO?',
        optionsPt: ['Delta do Danúbio', 'Delta do Volga', 'Estuário do Elba', 'Pantanal dos Cárpatos'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quais dois principados danubianos uniram-se em 1859 sob Alexandru Ioan Cuza, formando o núcleo do moderno Estado romeno (posteriormente unido à Transilvânia em 1918)?',
        optionsPt: ['Valáquia e Moldávia', 'Boêmia e Silésia', 'Ístria e Dalmácia', 'Trácia e Macedônia'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'RUS', iso2: 'RU', numericId: '643',
    namePt: 'Rússia', aliases: ['Federação da Rússia', 'Federação Russa', 'Russia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Moscou', capitalCoords: [55.7558, 37.6173],
    neighbors: ['NOR', 'FIN', 'EST', 'LVA', 'LTU', 'POL', 'BLR', 'UKR', 'GEO', 'AZE', 'KAZ', 'CHN', 'MNG', 'PRK'],
    areaKm2: 17098246, population: 143826130, gdpPerCapita: 13817,
    currency: ['Rublo russo', 'RUB', '₽'],
    topCities: ['Moscou', 'São Petersburgo', 'Novosibirsk', 'Ecaterimburgo'],
    topLanguages: ['Russo'],
    samplePhrase: ['Здравствуйте! Добро пожаловать в Россию!', 'Olá! Seja bem-vindo à Rússia!', 'Russo'],
    fallbackColors: ['#0039a6', '#d52b1e'],
    emblemDescription: 'Escudo vermelho com a águia bicéfala dourada encimada por três coroas imperiais, segurando cetro e orbe, trazendo no peito São Jorge a cavalo derrotando o dragão.',
    landmark: ['Catedral de São Basílio e Praça Vermelha', 'Templo ortodoxo do século XVI célebre por suas nove cúpulas coloridas em formato de cebola junto às muralhas do Kremlin de Moscou.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_and_ the_Red_Square.jpg/800px-Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Rússia?',
        optionsPt: [
          'É o maior país do planeta em área territorial, estendendo-se por onze fusos horários e abrigando o Lago Baikal, o lago de água doce mais profundo e volumoso da Terra.',
          'Faz fronteira terrestre com apenas cinco países.',
          'Sua capital federal desde 1991 é São Petersburgo.',
          'Toda a sua população vive a leste dos Montes Urais, na Sibéria.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cadeia montanhosa de orientação norte-sul marca convencionalmente a divisão geográfica entre a Rússia Europeia e a Rússia Asiática (Sibéria)?',
        optionsPt: ['Montes Urais', 'Montes Altai', 'Cordilheira de Verkhoyansk', 'Cárpatos Orientais'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual czar fundou a cidade de São Petersburgo em 1703 às margens do rio Neva como uma "janela para a Europa" e proclamou o Império Russo em 1721?',
        optionsPt: ['Ivã IV, o Terrível', 'Pedro, o Grande', 'Alexandre II', 'Nicolau I'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'SRB', iso2: 'RS', numericId: '688',
    namePt: 'Sérvia', aliases: ['República da Sérvia', 'Srbija', 'Servia'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Belgrado', capitalCoords: [44.7866, 20.4489],
    neighbors: ['HUN', 'ROU', 'BGR', 'MKD', 'XKX', 'MNE', 'BIH', 'HRV'],
    areaKm2: 77474, population: 6623183, gdpPerCapita: 11361,
    currency: ['Dinar sérvio', 'RSD', 'дин.'],
    topCities: ['Belgrado', 'Novi Sad', 'Niš', 'Kragujevac'],
    topLanguages: ['Sérvio'],
    samplePhrase: ['Добар дан! Добродошли у Србију!', 'Bom dia! Bem-vindo à Sérvia!', 'Sérvio'],
    fallbackColors: ['#c6363c', '#0c4076'],
    emblemDescription: 'Escudo vermelho com a águia bicéfala prateada da dinastia Nemanjić, trazendo no peito a cruz sérvia branca acompanhada por quatro fuzis de pederneira em formato de "C" sob manto e coroa.',
    landmark: ['Fortaleza de Kalemegdan em Belgrado e Mosteiro de Studenica', 'Imponente cidadela erguida exatamente sobre a confluência dos rios Sava e Danúbio em Belgrado.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Belgrade_Fortress_Kalemegdan.jpg/800px-Belgrade_Fortress_Kalemegdan.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Sérvia?',
        optionsPt: [
          'O idioma sérvio utiliza oficialmente tanto o alfabeto cirílico quanto o alfabeto latino em paralelo, e Belgrado situa-se no encontro dos rios Sava e Danúbio.',
          'Possui acesso direto ao Mar Adriático pelo porto de Bar.',
          'Faz parte da zona do Euro desde 2013.',
          'É o menor país dos Balcãs.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual famoso inventor e engenheiro eletrotécnico pioneiro da corrente alternada, nascido em família sérvia em 1856, dá nome ao aeroporto internacional de Belgrado e figura na nota de 100 dinares?',
        optionsPt: ['Mihajlo Pupin', 'Nikola Tesla', 'Ruđer Bošković', 'Milutin Milanković'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em 1961, Belgrado sediou a primeira conferência de cúpula de qual movimento diplomático internacional da Guerra Fria, cofundado por Tito, Nehru e Nasser?',
        optionsPt: ['Movimento dos Países Não Alinhados', 'Liga Hanseática', 'Comunidade do Carvão e do Aço', 'Aliança do Pacífico'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SVK', iso2: 'SK', numericId: '703',
    namePt: 'Eslováquia', aliases: ['República Eslovaca', 'Slovensko', 'Eslovaquia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Bratislava', capitalCoords: [48.1486, 17.1077],
    neighbors: ['CZE', 'POL', 'UKR', 'HUN', 'AUT'],
    areaKm2: 49035, population: 5426740, gdpPerCapita: 24470,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Bratislava', 'Košice', 'Prešov', 'Žilina'],
    topLanguages: ['Eslovaco'],
    samplePhrase: ['Dobrý deň! Vitajte na Slovensku!', 'Bom dia! Bem-vindo à Eslováquia!', 'Eslovaco'],
    fallbackColors: ['#0b4ea2', '#ee1c25'],
    emblemDescription: 'Escudo gótico vermelho exibindo uma cruz patriarcal dupla branca erguida sobre três picos montanhosos azuis (Tatra, Fatra e Mátra).',
    landmark: ['Castelo de Spiš e Montes Altos Tatras', 'Um dos maiores complexos de castelos medievais em ruínas da Europa Central (século XII) e os picos alpinos dos Cárpatos.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Spis_Castle_Slovakia.jpg/800px-Spis_Castle_Slovakia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Eslováquia?',
        optionsPt: [
          'Bratislava é a única capital nacional do mundo que faz fronteira direta com dois outros países soberanos simultaneamente (Áustria e Hungria).',
          'Continua usando a coroa eslovaca e nunca entrou na zona do Euro.',
          'É um território costeiro banhado pelo Mar Adriático.',
          'Não possui cadeias montanhosas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual setor industrial a Eslováquia lidera mundialmente a produção per capita (fabricando mais veículos por habitante que qualquer outro país)?',
        optionsPt: ['Construção de transatlânticos', 'Indústria automobilística', 'Mineração de esmeraldas', 'Relojoaria de bolso'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em que data entrou em vigor a dissolução pacífica da Tchecoslováquia, originando a República Tcheca e a Eslováquia como Estados soberanos?',
        optionsPt: ['1º de janeiro de 1993', '9 de novembro de 1989', '1º de maio de 2004', '28 de outubro de 1918'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'SVN', iso2: 'SI', numericId: '705',
    namePt: 'Eslovênia', aliases: ['República da Eslovênia', 'Slovenija', 'Eslovenia'],
    continent: 'Europa', difficulty: 'medio',
    capital: 'Liubliana', capitalCoords: [46.0569, 14.5058],
    neighbors: ['ITA', 'AUT', 'HUN', 'HRV'],
    areaKm2: 20273, population: 2120937, gdpPerCapita: 32163,
    currency: ['Euro', 'EUR', '€'],
    topCities: ['Liubliana', 'Maribor', 'Celje', 'Kranj'],
    topLanguages: ['Esloveno'],
    samplePhrase: ['Dober dan! Dobrodošli v zeleni Sloveniji!', 'Bom dia! Bem-vindos à verde Eslovênia!', 'Esloveno'],
    fallbackColors: ['#005ce6', '#ed1c24'],
    emblemDescription: 'Escudo azul bordado de vermelho exibindo a silhueta branca de três picos do Monte Triglav sobre duas linhas onduladas azuis e encimado por três estrelas douradas de seis pontas de Celje.',
    landmark: ['Lago Bled e Cavernas de Škocjan', 'Lago glacial alpino com uma igreja barroca em sua pequena ilha central vigiada por um castelo medieval no penhasco.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lake_Bled_Slovenia.jpg/800px-Lake_Bled_Slovenia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Eslovênia?',
        optionsPt: [
          'Mais da metade de seu território é coberta por florestas, possui 47 km de costa no Adriático e seu pico mais alto, o Monte Triglav (2.864 m), estampa a bandeira nacional.',
          'Faz fronteira direta com a Alemanha e a Eslováquia.',
          'Não possui acesso a nenhum mar.',
          'Sua capital é Bratislava.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual termo geomorfológico mundial usado para relevos calcários com cavernas e rios subterrâneos teve origem no planalto de Kras (Karst), na Eslovênia?',
        optionsPt: ['Relevo Cárstico (Karst)', 'Tundra', 'Moraina', ' Chapada'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 2004 e 2007, a Eslovênia alcançou qual marco pioneiro entre todas as ex-repúblicas que formavam a antiga Iugoslávia?',
        optionsPt: [
          'Foi a primeira ex-república iugoslava a ingressar na União Europeia (2004) e a primeira a adotar o Euro (2007).',
          'Tornou-se uma monarquia alpina.',
          'Unificou-se com o estado austríaco da Caríntia.',
          'Transferiu sua capital para o porto de Koper.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'UKR', iso2: 'UA', numericId: '804',
    namePt: 'Ucrânia', aliases: ['Ukrayina', 'Ucrania'],
    continent: 'Europa', difficulty: 'facil',
    capital: 'Kiev', capitalCoords: [50.4501, 30.5234],
    neighbors: ['POL', 'SVK', 'HUN', 'ROU', 'MDA', 'BLR', 'RUS'],
    areaKm2: 603550, population: 37000000, gdpPerCapita: 5181,
    currency: ['Hryvnia ucraniana', 'UAH', '₴'],
    topCities: ['Kiev', 'Kharkiv', 'Odessa', 'Dnipro'],
    topLanguages: ['Ucraniano'],
    samplePhrase: ['Добрий день! Ласкаво просимо в Україну!', 'Bom dia! Sejam bem-vindos à Ucrânia!', 'Ucraniano'],
    fallbackColors: ['#0057b7', '#ffd700'],
    emblemDescription: 'Escudo azul-real com bordadura dourada exibindo o Tryzub (tridente dourado), símbolo milenar de Vladimir, o Grande, da Rus de Kiev.',
    landmark: ['Catedral de Santa Sofia e Mosteiro de Kiev-Pechersk', 'Obra-prima arquitetônica do século XI coroada por cúpulas verdes e douradas com mosaicos bizantinos em Kiev.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Saint_Sophia_Cathedral_Kyiv.jpg/800px-Saint_Sophia_Cathedral_Kyiv.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Ucrânia?',
        optionsPt: [
          'Sua bandeira azul e amarela simboliza o céu azul sobre os vastos campos dourados de trigo do solo fértil de "chernozem" (terra negra), que tornou o país um celeiro mundial.',
          'É um país sem litoral localizado a oeste da Polônia.',
          'O rio Dniepre corre de sul para norte desaguando no Mar Báltico.',
          'Sua moeda oficial desde 1996 é o Złoty.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual grande rio corta a Ucrânia ao meio, atravessando a capital Kiev antes de desaguar no Mar Negro?',
        optionsPt: ['Rio Dniepre (Dnipro)', 'Rio Oder', 'Rio Vístula', 'Rio Pó'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual federação medieval eslava oriental fundada no final do século IX teve Kiev como sua capital cultural e política sob príncipes como Vladimir e Yaroslav, o Sábio?',
        optionsPt: ['Rus de Kiev', 'Império Khazar', 'Ducado da Boêmia', 'Liga da Pomerânia'],
        correctIndex: 0
      }
    }
  }
];
