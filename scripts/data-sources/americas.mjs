// 35 Países Soberanos das Américas (23 América do Norte/Central/Caribe + 12 América do Sul)
export const AMERICAS_COUNTRIES = [
  // ================= AMÉRICA DO SUL (12) =================
  {
    id: 'ARG', iso2: 'AR', numericId: '032',
    namePt: 'Argentina', aliases: ['República Argentina'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Buenos Aires', capitalCoords: [-34.6037, -58.3816],
    neighbors: ['CHL', 'BOL', 'PRY', 'BRA', 'URY'],
    areaKm2: 2780400, population: 46654581, gdpPerCapita: 13709,
    currency: ['Peso argentino', 'ARS', '$'],
    topCities: ['Buenos Aires', 'Córdoba', 'Rosário', 'Mendoza'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Che, todo bien? ¿Tomamos unos mates?', 'Ei, tudo bem? Vamos tomar um chimarrão?', 'Espanhol'],
    fallbackColors: ['#74acdf', '#f6b40e'],
    emblemDescription: 'Oval azul e branco com duas mãos unidas segurando o barrete frígio vermelho, coroado pelo Sol de Maio nascente e ramos de louro.',
    landmark: ['Glaciar Perito Moreno', 'Imensa geleira em movimento constante no Parque Nacional Los Glaciares, na Patagônia argentina.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG/800px-Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Argentina?',
        optionsPt: [
          'Abriga o Aconcágua, o pico mais alto de todo o hemisfério ocidental.',
          'É o único país da América do Sul que não possui saída para o Oceano Atlântico.',
          'Seu idioma oficial é uma variante platina do italiano.',
          'Faz fronteira terrestre direta com o Peru e o Equador.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual ritmo musical e dança surgido nos bairros portuários de Buenos Aires tornou-se Patrimônio Imaterial da UNESCO?',
        optionsPt: ['Cumbia', 'Tango', 'Marinera', 'Joropo'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em que cidade foi declarada formalmente a independência das Províncias Unidas do Rio da Prata em 9 de julho de 1816?',
        optionsPt: ['Mendoza', 'Salta', 'San Miguel de Tucumán', 'La Plata'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'BOL', iso2: 'BO', numericId: '068',
    namePt: 'Bolívia', aliases: ['Estado Plurinacional da Bolívia', 'Bolivia'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Sucre', capitalCoords: [-19.0196, -65.2619],
    neighbors: ['BRA', 'PRY', 'ARG', 'CHL', 'PER'],
    areaKm2: 1098581, population: 12244159, gdpPerCapita: 3701,
    currency: ['Boliviano', 'BOB', 'Bs'],
    topCities: ['Santa Cruz de la Sierra', 'El Alto', 'La Paz', 'Cochabamba'],
    topLanguages: ['Espanhol', 'Quíchua'],
    samplePhrase: ['Allillanchu, imaynalla kashanki?', 'Olá, como você está passando?', 'Quíchua'],
    fallbackColors: ['#d52b1e', '#007934'],
    emblemDescription: 'Escudo oval exibindo o Cerro Rico de Potosí sob o sol, uma alpaca branca, feixe de trigo, palmeira, bandeiras tricolores e um condor-dos-andes no topo.',
    landmark: ['Salar de Uyuni', 'O maior deserto de sal do planeta, situado a mais de 3.600 metros de altitude no Altiplano boliviano.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Salar_de_Uyuni_Décembre_2007_-_Panorama_1_edit.jpg/800px-Salar_de_Uyuni_Décembre_2007_-_Panorama_1_edit.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Bolívia?',
        optionsPt: [
          'É banhada pelo Mar do Caribe no extremo norte.',
          'Sucre é a capital constitucional, enquanto La Paz sedia os poderes Executivo e Legislativo.',
          'É o menor país em extensão territorial da América do Sul.',
          'Adota o dólar norte-americano como única moeda oficial desde 2000.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Qual lago navegável de alta altitude a Bolívia compartilha com o Peru?',
        optionsPt: ['Lago Maracaibo', 'Lago Poopó', 'Lago Titicaca', 'Lago Nahuel Huapi'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em qual conflito do século XIX a Bolívia perdeu sua província costeira do Litoral no Pacífico para o Chile?',
        optionsPt: ['Guerra do Chaco', 'Guerra da Tríplice Aliança', 'Guerra de Ayacucho', 'Guerra do Pacífico'],
        correctIndex: 3
      }
    }
  },
  {
    id: 'BRA', iso2: 'BR', numericId: '076',
    namePt: 'Brasil', aliases: ['República Federativa do Brasil'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Brasília', capitalCoords: [-15.7939, -47.8828],
    neighbors: ['URY', 'ARG', 'PRY', 'BOL', 'PER', 'COL', 'VEN', 'GUY', 'SUR'],
    areaKm2: 8515767, population: 203080756, gdpPerCapita: 10296,
    currency: ['Real brasileiro', 'BRL', 'R$'],
    topCities: ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Fortaleza'],
    topLanguages: ['Português'],
    samplePhrase: ['Tudo bem? Seja muito bem-vindo ao nosso país!', 'Tudo bem? Seja muito bem-vindo ao nosso país!', 'Português'],
    fallbackColors: ['#009c3b', '#ffdf00'],
    emblemDescription: 'Armas Nacionais formadas por estrela verde e amarela de cinco pontas com o Cruzeiro do Sul em círculo azul, espada vertical e ramos de café e fumo.',
    landmark: ['Cristo Redentor', 'Estátua art déco de 30 metros no topo do Morro do Corcovado, com vista panorâmica para a Baía de Guanabara no Rio de Janeiro.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/800px-Christ_the_Redeemer_-_Cristo_Redentor.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Brasil?',
        optionsPt: [
          'Faz fronteira com todos os países soberanos da América do Sul, exceto Chile e Equador.',
          'Sua cidade mais populosa é a capital federal, Brasília.',
          'Foi colonizado pelo Império Espanhol até 1822.',
          'Não possui nenhum rio com mais de 2.000 km de extensão.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual bioma brasileiro é considerado a maior planície inundável contínua do mundo?',
        optionsPt: ['Caatinga', 'Pampa', 'Pantanal', 'Cerrado'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em que ano Brasília foi inaugurada por Juscelino Kubitschek, substituindo o Rio de Janeiro como capital federal?',
        optionsPt: ['1945', '1960', '1954', '1972'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'CHL', iso2: 'CL', numericId: '152',
    namePt: 'Chile', aliases: ['República do Chile'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Santiago', capitalCoords: [-33.4489, -70.6693],
    neighbors: ['PER', 'BOL', 'ARG'],
    areaKm2: 756102, population: 19629590, gdpPerCapita: 17093,
    currency: ['Peso chileno', 'CLP', '$'],
    topCities: ['Santiago', 'Puente Alto', 'Antofagasta', 'Viña del Mar'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¿Cómo estai? ¡Puchas que es lindo el sur!', 'Como você está? Como o sul é bonito!', 'Espanhol'],
    fallbackColors: ['#0039a6', '#d52b1e'],
    emblemDescription: 'Escudo bipartido azul e vermelho com estrela branca solitária, ladeado por um huemul e um condor coroados, com o lema "Por la razón o la fuerza".',
    landmark: ['Parque Nacional Torres del Paine', 'Maciço granítico escarpado cercado por lagos azul-turquesa e geleiras na Patagônia chilena.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg/800px-Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Chile?',
        optionsPt: [
          'Seu território inclui o Deserto do Atacama, o deserto não polar mais árido da Terra.',
          'É um país inteiramente sem litoral encravado nos Andes.',
          'Faz fronteira direta com o Brasil e o Paraguai.',
          'A Ilha de Páscoa pertence administrativamente ao Equador, e não ao Chile.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual mineral metálico o Chile é historicamente o maior produtor e exportador mundial?',
        optionsPt: ['Estanho', 'Cobre', 'Bauxita', 'Níquel'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Quem liderou ao lado de José de San Martín a campanha emancipadora chilena e tornou-se Diretor Supremo em 1817?',
        optionsPt: ['Antonio José de Sucre', 'José Miguel Carrera', 'Bernardo O’Higgins', 'Arturo Prat'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'COL', iso2: 'CO', numericId: '170',
    namePt: 'Colômbia', aliases: ['República da Colômbia', 'Colombia'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Bogotá', capitalCoords: [4.711, -74.0721],
    neighbors: ['PAN', 'VEN', 'BRA', 'PER', 'ECU'],
    areaKm2: 1141748, population: 52215503, gdpPerCapita: 6979,
    currency: ['Peso colombiano', 'COP', '$'],
    topCities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Quiubo pues! Bienvenido a nuestra tierra cafetera.', 'E aí, tudo certo? Bem-vindo à nossa terra cafeeira.', 'Espanhol'],
    fallbackColors: ['#fcd116', '#003893'],
    emblemDescription: 'Escudo dividido em três faixas com romã e cornucópias, barrete frígio e o Istmo do Panamá entre dois mares, encimado pelo condor e o lema "Libertad y Orden".',
    landmark: ['Santuário de Las Lajas', 'Basílica neogótica construída sobre uma ponte que atravessa o cânion do rio Guáitara, no departamento de Nariño.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.JPG/800px-Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_21-23_HDR.JPG'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Colômbia?',
        optionsPt: [
          'Não possui nenhuma cadeia montanhosa acima de 1.500 metros.',
          'É o único país da América do Sul banhado simultaneamente pelo Oceano Pacífico e pelo Mar do Caribe.',
          'Sua capital, Bogotá, fica ao nível do mar na costa caribenha.',
          'É o menor produtor mundial de esmeraldas.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Qual escritor colombiano venceu o Nobel de Literatura em 1982 com obras como "Cem Anos de Solidão"?',
        optionsPt: ['Jorge Isaacs', 'Álvaro Mutis', 'Gabriel García Márquez', 'José Eustasio Rivera'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Qual batalha decisiva travada em 7 de agosto de 1819 consolidou a independência de Nova Granada do domínio espanhol?',
        optionsPt: ['Batalha de Boyacá', 'Batalha de Carabobo', 'Batalha de Pichincha', 'Batalha de Maipú'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'ECU', iso2: 'EC', numericId: '218',
    namePt: 'Equador', aliases: ['República do Equador'],
    continent: 'América do Sul', difficulty: 'medio',
    capital: 'Quito', capitalCoords: [-0.1807, -78.4678],
    neighbors: ['COL', 'PER'],
    areaKm2: 276841, population: 18190484, gdpPerCapita: 6533,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo'],
    topLanguages: ['Espanhol', 'Quíchua'],
    samplePhrase: ['¡Qué chévere verte por la Mitad del Mundo!', 'Que legal ver você pela Metade do Mundo!', 'Espanhol'],
    fallbackColors: ['#ffd100', '#0033a0'],
    emblemDescription: 'Escudo oval mostrando o vulcão Chimborazo nevado, o rio Guayas com um barco a vapor, sol dourado com signos zodiacais e um condor de asas abertas.',
    landmark: ['Ilhas Galápagos', 'Arquipélago vulcânico no Pacífico célebre por sua fauna endêmica que inspirou a teoria da evolução de Charles Darwin.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Bartolome_Island_Galapagos.jpg/800px-Bartolome_Island_Galapagos.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Equador?',
        optionsPt: [
          'Faz fronteira terrestre com Brasil, Colômbia e Venezuela.',
          'Sua cidade mais populosa é o porto costeiro de Guayaquil, embora a capital seja Quito.',
          'Adota o Sucre como única moeda em circulação desde 2010.',
          'Não possui vulcões ativos em seu território continental.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Por que o cume do vulcão Chimborazo, no Equador, é o ponto da superfície terrestre mais distante do centro da Terra?',
        optionsPt: [
          'Porque tem mais de 9.000 metros acima do nível do mar.',
          'Devido ao abaulamento equatorial provocado pela rotação do planeta.',
          'Porque fica sobre uma fossa oceânica invertida.',
          'Porque é medido a partir do nível médio do Lago Titicaca.'
        ],
        correctIndex: 1
      },
      history: {
        questionPt: 'De qual federação sul-americana o Equador se separou em 1830 para constituir uma república independente?',
        optionsPt: ['Províncias Unidas do Prata', 'Confederação Peru-Boliviana', 'Grã-Colômbia', 'Capitania Geral do Chile'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'GUY', iso2: 'GY', numericId: '328',
    namePt: 'Guiana', aliases: ['República Cooperativa da Guiana', 'Guiana Inglesa'],
    continent: 'América do Sul', difficulty: 'medio',
    capital: 'Georgetown', capitalCoords: [6.8013, -58.1551],
    neighbors: ['VEN', 'BRA', 'SUR'],
    areaKm2: 214969, population: 813834, gdpPerCapita: 20626,
    currency: ['Dólar guianense', 'GYD', '$'],
    topCities: ['Georgetown', 'Linden', 'New Amsterdam', 'Anna Regina'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Wah mek? Welcome to the Land of Many Waters!', 'Como vai? Bem-vindo à Terra de Muitas Águas!', 'Inglês'],
    fallbackColors: ['#009e49', '#fcd116'],
    emblemDescription: 'Brasão com vitórias-régias, três ondas azuis e um faisão Canje, sustentado por duas onças-pintadas segurando picareta, cana-de-açúcar e ramo de arroz.',
    landmark: ['Cataratas de Kaieteur', 'Queda-d’água de lance único com 226 metros de altura no rio Potaro, em plena floresta amazônica guianense.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Kaieteur_Falls_Guyana_%282007%29.jpg/800px-Kaieteur_Falls_Guyana_%282007%29.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Guiana?',
        optionsPt: [
          'É um departamento ultramarino da França que utiliza o Euro.',
          'É o único país soberano da América do Sul que tem o inglês como idioma oficial.',
          'Não possui fronteira terrestre com o Brasil.',
          'Sua costa é banhada pelo Oceano Pacífico.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Qual recurso energético descoberto em grandes reservas marítimas a partir de 2015 impulsionou o rápido crescimento econômico da Guiana?',
        optionsPt: ['Urânio', 'Carvão antracito', 'Petróleo offshore', 'Gás xisto alpino'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Em que ano a antiga Guiana Britânica conquistou sua independência do Reino Unido?',
        optionsPt: ['1966', '1922', '1989', '1948'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'PRY', iso2: 'PY', numericId: '600',
    namePt: 'Paraguai', aliases: ['República do Paraguai'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Assunção', capitalCoords: [-25.2637, -57.5759],
    neighbors: ['BOL', 'BRA', 'ARG'],
    areaKm2: 406752, population: 6109644, gdpPerCapita: 6260,
    currency: ['Guarani paraguaio', 'PYG', '₲'],
    topCities: ['Assunção', 'Ciudad del Este', 'San Lorenzo', 'Luque'],
    topLanguages: ['Espanhol', 'Guarani'],
    samplePhrase: ['Mba’éichapa! Eju jakay’u tereré.', 'Olá, como vai? Venha tomar um tereré.', 'Guarani'],
    fallbackColors: ['#d52b1e', '#0038a8'],
    emblemDescription: 'Selo circular branco com a Estrela de Maio amarela cercada por ramos de palma e oliveira, orlado pelas cores nacionais; o reverso traz um leão e o barrete da liberdade.',
    landmark: ['Missões Jesuíticas de La Santísima Trinidad de Paraná', 'Ruínas monumentais em pedra vermelha de uma redução guarani do século XVIII no departamento de Itapúa.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Trinidad_Paraguay_01.jpg/800px-Trinidad_Paraguay_01.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Paraguai?',
        optionsPt: [
          'Sua bandeira nacional é famosa por possuir emblemas diferentes no anverso e no reverso.',
          'É banhado pelo estuário marítimo do Rio da Prata.',
          'O guarani é falado apenas por menos de 2% da população rural.',
          'Faz fronteira direta com o Uruguai e o Chile.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual grande usina hidrelétrica binacional no rio Paraná o Paraguai administra em conjunto com o Brasil?',
        optionsPt: ['Yacyretá', 'Salto Grande', 'Itaipu', 'Tucuruí'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Qual vasta região semiárida foi disputada na guerra travada entre Paraguai e Bolívia de 1932 a 1935?',
        optionsPt: ['Patagônia Oriental', 'Gran Chaco', 'Puna de Atacama', 'Banda Oriental'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'PER', iso2: 'PE', numericId: '604',
    namePt: 'Peru', aliases: ['República do Peru'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Lima', capitalCoords: [-12.0464, -77.0428],
    neighbors: ['ECU', 'COL', 'BRA', 'BOL', 'CHL'],
    areaKm2: 1285216, population: 34352719, gdpPerCapita: 7790,
    currency: ['Sol peruano', 'PEN', 'S/'],
    topCities: ['Lima', 'Arequipa', 'Trujillo', 'Chiclayo'],
    topLanguages: ['Espanhol', 'Quíchua'],
    samplePhrase: ['¡Habla, causa! Vamos a disfrutar un buen ceviche.', 'Fala, amigo! Vamos saborear um bom ceviche.', 'Espanhol'],
    fallbackColors: ['#d91023', '#ffffff'],
    emblemDescription: 'Escudo tripartido mostrando a vicunha sobre fundo azul, a árvore da quina sobre fundo branco e uma cornucópia derramando moedas de ouro sobre fundo vermelho.',
    landmark: ['Machu Picchu', 'Cidadela inca do século XV erguida em pedra seca no alto de uma crista montanhosa sobre o vale do rio Urubamba.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Machu_Picchu%2C_Peru.jpg/800px-Machu_Picchu%2C_Peru.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Peru?',
        optionsPt: [
          'As nascentes mais distantes do Rio Amazonas localizam-se nos Andes peruanos.',
          'Sua capital, Lima, situa-se a 4.000 metros de altitude na cordilheira.',
          'Faz fronteira terrestre com a Venezuela e o Paraguai.',
          'Não possui saída marítima para o Oceano Pacífico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como são conhecidos os enormes geoglifos antigos traçados no deserto costeiro do sul do Peru?',
        optionsPt: ['Moais de Rapa Nui', 'Linhas de Nazca', 'Esferas de Diquís', 'Muralhas de Kuelap'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual cidade andina peruana foi a capital política e religiosa do Império Inca (Tawantinsuyo)?',
        optionsPt: ['Arequipa', 'Cajamarca', 'Cusco', 'Ayacucho'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'SUR', iso2: 'SR', numericId: '740',
    namePt: 'Suriname', aliases: ['República do Suriname', 'Guiana Holandesa'],
    continent: 'América do Sul', difficulty: 'medio',
    capital: 'Paramaribo', capitalCoords: [5.852, -55.2038],
    neighbors: ['GUY', 'BRA'],
    areaKm2: 163820, population: 623236, gdpPerCapita: 6069,
    currency: ['Dólar surinamês', 'SRD', '$'],
    topCities: ['Paramaribo', 'Lelydorp', 'Nieuw Nickerie', 'Moengo'],
    topLanguages: ['Neerlandês', 'Sranan Tongo'],
    samplePhrase: ['Fa waka? Kon na ini kondre!', 'Como vai? Bem-vindo ao nosso país!', 'Sranan Tongo'],
    fallbackColors: ['#377e3f', '#b40a2d'],
    emblemDescription: 'Escudo oval com um veleiro histórico e uma palmeira-real separados por losango amarelo com estrela, sustentado por dois indígenas com o lema "Justitia Pietas Fides".',
    landmark: ['Centro Histórico de Paramaribo', 'Conjunto colonial de arquitetura em madeira dos séculos XVII e XVIII às margens do rio Suriname, Patrimônio da UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Paramaribo_Presidential_Palace.jpg/800px-Paramaribo_Presidential_Palace.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Suriname?',
        optionsPt: [
          'É o menor país independente da América do Sul em área e o único onde o neerlandês é oficial.',
          'É uma monarquia parlamentarista governada pelo rei da Bélgica.',
          'Mais de 80% do seu território é coberto por desertos áridos.',
          'Faz fronteira direta com a Colômbia e a Venezuela.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Cerca de que porcentagem do território do Suriname permanece coberta por florestas tropicais preservadas, uma das maiores taxas do planeta?',
        optionsPt: ['Cerca de 15%', 'Cerca de 40%', 'Mais de 90%', 'Menos de 5%'],
        correctIndex: 2
      },
      history: {
        questionPt: 'Pelo Tratado de Breda de 1667, os neerlandeses ficaram com o Suriname após cederem aos ingleses qual colônia na América do Norte?',
        optionsPt: ['Nova Amsterdã (atual Nova York)', 'Nova Escócia', 'Jamestown', 'Porto Rico'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'URY', iso2: 'UY', numericId: '858',
    namePt: 'Uruguai', aliases: ['República Oriental do Uruguai'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Montevidéu', capitalCoords: [-34.9011, -56.1645],
    neighbors: ['BRA', 'ARG'],
    areaKm2: 176215, population: 3423108, gdpPerCapita: 22564,
    currency: ['Peso uruguaio', 'UYU', '$U'],
    topCities: ['Montevidéu', 'Salto', 'Ciudad de la Costa', 'Paysandú'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Bo, todo tranqui? Vamos por la rambla con el termo.', 'Ei, tudo tranquilo? Vamos pela orla com a garrafa térmica.', 'Espanhol'],
    fallbackColors: ['#0038a8', '#fcd116'],
    emblemDescription: 'Escudo oval esquartelado com balança da justiça, o Cerro de Montevidéu, um cavalo solto e um boi dourado, encimado pelo Sol de Maio.',
    landmark: ['Bairro Histórico de Colônia do Sacramento', 'Antiga cidadela fundada por portugueses em 1680 às margens do Rio da Prata, famosa por suas ruas de pedra e farol.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Calle_de_los_Suspiros%2C_Colonia_del_Sacramento.jpg/800px-Calle_de_los_Suspiros%2C_Colonia_del_Sacramento.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Uruguai?',
        optionsPt: [
          'Possui picos nevados acima de 5.000 metros na fronteira norte.',
          'Sediu e venceu a primeira Copa do Mundo de Futebol da FIFA em 1930.',
          'Faz fronteira terrestre com o Paraguai.',
          'Fica localizado na margem ocidental do rio Paraná.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Por que o nome oficial do país é República Oriental do Uruguai?',
        optionsPt: [
          'Porque fica a leste (oriente) do rio Uruguai.',
          'Porque foi colonizado por navegadores vindos do Oriente Médio.',
          'Porque situa-se no hemisfério oriental a leste de Greenwich.',
          'Em homenagem à província espanhola de Oriente.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como se chamava o Uruguai entre 1821 e 1828, período em que esteve anexado ao Império do Brasil?',
        optionsPt: ['Província de São Pedro', 'Província Cisplatina', 'Província das Missões', 'Província Austral'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'VEN', iso2: 'VE', numericId: '862',
    namePt: 'Venezuela', aliases: ['República Bolivariana da Venezuela'],
    continent: 'América do Sul', difficulty: 'facil',
    capital: 'Caracas', capitalCoords: [10.4806, -66.9036],
    neighbors: ['COL', 'BRA', 'GUY'],
    areaKm2: 916445, population: 28838499, gdpPerCapita: 3659,
    currency: ['Bolívar venezuelano', 'VES', 'Bs.'],
    topCities: ['Caracas', 'Maracaibo', 'Valência', 'Barquisimeto'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Épale, pana! ¿Quieres una arepa recién hecha?', 'Fala, amigo! Quer uma arepa recém-feita?', 'Espanhol'],
    fallbackColors: ['#ffcc00', '#cf142b'],
    emblemDescription: 'Escudo tricolor com feixe de espigas, armas e bandeiras entrelaçadas e um cavalo branco galopando sobre campo azul, encimado por duas cornucópias.',
    landmark: ['Salto Ángel', 'A cachoeira ininterrupta mais alta do mundo, com 979 metros de queda livre a partir do tepui Auyantepui no Parque Nacional Canaima.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/SaltoAngel1.jpg/800px-SaltoAngel1.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Venezuela?',
        optionsPt: [
          'Não possui costa marítima nem ilhas no Caribe.',
          'Abriga o Salto Ángel, a queda-d’água mais alta do planeta.',
          'Sua capital, Caracas, localiza-se na foz do rio Amazonas.',
          'Faz fronteira terrestre direta com o Equador e o Peru.'
        ],
        correctIndex: 1
      },
      general: {
        questionPt: 'Como são chamadas as montanhas em forma de mesa de topo plano típicas da Gran Sabana venezuelana?',
        optionsPt: ['Fiordes', 'Tepuis', 'Atóis', 'Cenotes'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual líder militar e político nascido em Caracas em 1783 ficou conhecido como "El Libertador" de várias nações sul-americanas?',
        optionsPt: ['José Martí', 'Simón Bolívar', 'Miguel Hidalgo', 'José Gaspar Rodríguez de Francia'],
        correctIndex: 1
      }
    }
  },

  // ================= AMÉRICA DO NORTE, CENTRAL E CARIBE (23) =================
  {
    id: 'ATG', iso2: 'AG', numericId: '028',
    namePt: 'Antígua e Barbuda', aliases: ['Antigua e Barbuda'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Saint John’s', capitalCoords: [17.1274, -61.8468],
    neighbors: ['KNA', 'DMA'],
    areaKm2: 442, population: 94298, gdpPerCapita: 21560,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Saint John’s', 'All Saints', 'Liberta', 'Codrington'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Wah a gwaan? Enjoy one of our 365 beaches!', 'Como estão as coisas? Aproveite uma de nossas 365 praias!', 'Inglês'],
    fallbackColors: ['#ce1126', '#0072c6'],
    emblemDescription: 'Escudo com sol dourado sobre ondas azuis e brancas e um moinho de açúcar, ladeado por dois cervos segurando cana-de-açúcar e planta de agave, com abacaxi no timbre.',
    landmark: ['Estaleiro Naval de Nelson', 'Base naval georgiana do século XVIII em English Harbour, único estaleiro da era da vela em operação contínua no Caribe.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/English_Harbour_Antigua.jpg/800px-English_Harbour_Antigua.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Antígua e Barbuda?',
        optionsPt: [
          'É famosa pelo lema turístico de possuir 365 praias, uma para cada dia do ano.',
          'Fica localizada no Pacífico Sul, próxima a Fiji.',
          'É uma república continental que faz fronteira com a Guatemala.',
          'Seu idioma oficial é o dinamarquês.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual sub-região das Pequenas Antilhas situa-se Antígua e Barbuda?',
        optionsPt: ['Ilhas Sotavento (Leeward Islands)', 'Ilhas Malvinas', 'Arquipélago de Lucaias', 'Ilhas Galápagos'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano Antígua e Barbuda tornou-se um Estado independente dentro da Comunidade das Nações (Commonwealth)?',
        optionsPt: ['1910', '1945', '1981', '2002'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'BHS', iso2: 'BS', numericId: '044',
    namePt: 'Bahamas', aliases: ['Comunidade das Bahamas', 'As Bahamas'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Nassau', capitalCoords: [25.0443, -77.3504],
    neighbors: ['USA', 'CUB', 'HTI'],
    areaKm2: 13943, population: 412623, gdpPerCapita: 34750,
    currency: ['Dólar bahamense', 'BSD', '$'],
    topCities: ['Nassau', 'Freeport', 'West End', 'Coopers Town'],
    topLanguages: ['Inglês'],
    samplePhrase: ['What’s happening, bey? Welcome to Nassau!', 'O que manda, amigo? Bem-vindo a Nassau!', 'Inglês'],
    fallbackColors: ['#00778b', '#ffc72c'],
    emblemDescription: 'Escudo com a caravela Santa María sob sol radiante, amparado por um marlim-azul e um flamingo-rosa, encimado por uma concha rosada sobre elmo.',
    landmark: ['Escadaria da Rainha (Queen’s Staircase)', 'Passagem de 66 degraus esculpida manualmente em rocha calcária sólida no final do século XVIII em Nassau.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Queens_Staircase_Nassau.jpg/800px-Queens_Staircase_Nassau.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre as Bahamas?',
        optionsPt: [
          'É um arquipélago com cerca de 700 ilhas e mais de 2.000 ilhotas de coral no Atlântico.',
          'Possui cordilheiras vulcânicas acima de 3.000 metros de altitude.',
          'Faz fronteira terrestre com a Flórida por meio de um istmo natural.',
          'Sua capital é Kingston.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Em qual ilha das Bahamas localiza-se a capital e cidade mais populosa, Nassau?',
        optionsPt: ['Grand Bahama', 'New Providence', 'San Salvador', 'Eleuthera'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual navegador europeu desembarcou pela primeira vez nas Américas na ilha bahamense de Guanahani em outubro de 1492?',
        optionsPt: ['Fernão de Magalhães', 'Cristóvão Colombo', 'Francis Drake', 'Jacques Cartier'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'BRB', iso2: 'BB', numericId: '052',
    namePt: 'Barbados', aliases: ['República de Barbados'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Bridgetown', capitalCoords: [13.1132, -59.5988],
    neighbors: ['VCT', 'LCA', 'GRD', 'TTO'],
    areaKm2: 430, population: 281995, gdpPerCapita: 22672,
    currency: ['Dólar barbadiano', 'BBD', '$'],
    topCities: ['Bridgetown', 'Speightstown', 'Oistins', 'Holetown'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Wuh loss! Welcome to Bimshire, enjoy your stay!', 'Que maravilha! Bem-vindo a Barbados, aproveite sua estadia!', 'Inglês'],
    fallbackColors: ['#00267f', '#ffc726'],
    emblemDescription: 'Escudo dourado com uma figueira-barbada e duas flores Pride of Barbados, sustentado por um golfinho-dourado e um pelicano, encimado por braço erguendo duas canas cruzadas.',
    landmark: ['Centro Histórico de Bridgetown e sua Guarnição', 'Conjunto arquitetônico colonial britânico dos séculos XVII a XIX declarado Patrimônio Mundial pela UNESCO.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Parliament_Buildings%2C_Bridgetown%2C_Barbados.jpg/800px-Parliament_Buildings%2C_Bridgetown%2C_Barbados.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Barbados?',
        optionsPt: [
          'Tornou-se uma república parlamentarista em novembro de 2021, deixando de ter o monarca britânico como chefe de Estado.',
          'É a ilha mais ocidental do Caribe, colada ao litoral do México.',
          'Seu símbolo nacional na bandeira é uma âncora de quatro pontas verde.',
          'Seu idioma oficial é o francês.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual objeto mitológico quebrado do tronco figura no centro da faixa amarela da bandeira de Barbados?',
        optionsPt: ['Uma espada templária', 'A cabeça de um tridente', 'Um leme de caravela', 'Uma coroa mural'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual bebida destilada tem em Barbados (especialmente na destilaria Mount Gay, de 1703) o berço histórico mais antigo documentado do mundo?',
        optionsPt: ['Tequila', 'Uísque de malte', 'Rum', 'Gim'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'BLZ', iso2: 'BZ', numericId: '084',
    namePt: 'Belize', aliases: ['Honduras Britânicas'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Belmopã', capitalCoords: [17.251, -88.759],
    neighbors: ['MEX', 'GTM'],
    areaKm2: 22966, population: 410825, gdpPerCapita: 7988,
    currency: ['Dólar belizenho', 'BZD', '$'],
    topCities: ['Cidade de Belize', 'San Ignacio', 'Belmopã', 'Orange Walk'],
    topLanguages: ['Inglês', 'Espanhol'],
    samplePhrase: ['Weh di go aan? Come see the reef!', 'Como estão as coisas? Venha conhecer o recife!', 'Crioulo Belizenho'],
    fallbackColors: ['#003f87', '#ce1126'],
    emblemDescription: 'Escudo com ferramentas de extração de mogno e um veleiro sob uma árvore de mogno, sustentado por dois trabalhadores florestais com o lema "Sub Umbra Floreo".',
    landmark: ['Grande Buraco Azul (Great Blue Hole)', 'Sumidouro marinho circular com mais de 300 metros de diâmetro e 124 metros de profundidade na Barreira de Corais de Belize.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Great_Blue_Hole.jpg/800px-Great_Blue_Hole.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Belize?',
        optionsPt: [
          'É o único país da América Central continental cujo idioma oficial é o inglês.',
          'É banhado exclusivamente pelo Oceano Pacífico.',
          'Sua capital atual é a Cidade de Belize, na foz do rio Haulover.',
          'Faz fronteira terrestre com El Salvador e Nicarágua.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Por que a capital foi transferida da costeira Cidade de Belize para Belmopã, no interior, em 1970?',
        optionsPt: [
          'Devido à descoberta de minas de ouro no planalto.',
          'Após a devastação causada pelo Furacão Hattie em 1961.',
          'Por exigência de um tratado fronteiriço com o México.',
          'Para ficar às margens do Canal do Panamá.'
        ],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual era o nome colonial oficial de Belize antes de adotar sua denominação atual em 1973 e independência em 1981?',
        optionsPt: ['Guiana Ocidental', 'Costa dos Mosquitos', 'Honduras Britânicas', 'Nova Caledônia Central'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'CAN', iso2: 'CA', numericId: '124',
    namePt: 'Canadá', aliases: ['Canada'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Ottawa', capitalCoords: [45.4215, -75.6972],
    neighbors: ['USA', 'DNK'],
    areaKm2: 9984670, population: 40097761, gdpPerCapita: 53372,
    currency: ['Dólar canadense', 'CAD', '$'],
    topCities: ['Toronto', 'Montreal', 'Calgary', 'Ottawa'],
    topLanguages: ['Inglês', 'Francês'],
    samplePhrase: ['Bonjour! Welcome to the True North, eh!', 'Olá! Bem-vindo ao Verdadeiro Norte!', 'Inglês e Francês'],
    fallbackColors: ['#ff0000', '#ffffff'],
    emblemDescription: 'Real Brasão de Armas com leões ingleses, leão escocês, harpa irlandesa, flores-de-lis francesas e três folhas de bordo na base, amparado por um leão e um unicórnio.',
    landmark: ['Parque Nacional de Banff e Lago Louise', 'Lago glacial azul-esmeralda cercado pelos picos nevados das Montanhas Rochosas canadenses em Alberta.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/800px-Moraine_Lake_17092005.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Canadá?',
        optionsPt: [
          'Possui a linha costeira marítima mais extensa de todos os países do mundo.',
          'Sua cidade mais populosa é a capital federal, Ottawa.',
          'Não possui províncias onde o francês seja língua oficial.',
          'É o quarto menor país da América do Norte.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual folha aparece estampada em vermelho no centro da bandeira nacional do Canadá?',
        optionsPt: ['Folha de carvalho', 'Folha de bordo (maple)', 'Folha de bétula', 'Folha de pinheiro'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em que ano entrou em vigor o Ato da América do Norte Britânica, criando a Confederação Canadense?',
        optionsPt: ['1776', '1812', '1867', '1931'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'CRI', iso2: 'CR', numericId: '188',
    namePt: 'Costa Rica', aliases: ['República da Costa Rica'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'San José', capitalCoords: [9.9281, -84.0907],
    neighbors: ['NIC', 'PAN'],
    areaKm2: 51100, population: 5212173, gdpPerCapita: 16595,
    currency: ['Colón costa-riquenho', 'CRC', '₡'],
    topCities: ['San José', 'Alajuela', 'Cartago', 'Heredia'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Pura vida, mae! Bienvenido a Costa Rica.', 'Pura vida, amigo! Bem-vindo à Costa Rica.', 'Espanhol'],
    fallbackColors: ['#002b7f', '#ce1126'],
    emblemDescription: 'Escudo dourado mostrando três vulcões fumegantes entre o Mar do Caribe e o Oceano Pacífico com navios mercantes, sol nascente e sete estrelas brancas.',
    landmark: ['Vulcão Arenal', 'Estratovulcão cônico simétrico cercado por florestas tropicais e fontes termais na província de Alajuela.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Arenal_Volcano._Costa_Rica.jpg/800px-Arenal_Volcano._Costa_Rica.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Costa Rica?',
        optionsPt: [
          'Aboliu constitucionalmente suas Forças Armadas permanentes em 1948, investindo o orçamento em educação e saúde.',
          'É uma ilha situada entre Cuba e Porto Rico.',
          'Faz fronteira terrestre com Honduras e Guatemala.',
          'Não possui litoral no Oceano Pacífico.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual expressão otimista de duas palavras é o cumprimento e lema cultural mais famoso dos costa-riquenhos ("ticos")?',
        optionsPt: ['Buena onda', 'Pura vida', 'Siempre listos', 'Tierra verde'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual presidente costa-riquenho recebeu o Prêmio Nobel da Paz em 1987 pelos Acordos de Esquipulas que pacificaram a América Central?',
        optionsPt: ['José Figueres Ferrer', 'Óscar Arias Sánchez', 'Rafael Ángel Calderón', 'Juan Santamaría'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'CUB', iso2: 'CU', numericId: '192',
    namePt: 'Cuba', aliases: ['República de Cuba'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Havana', capitalCoords: [23.1136, -82.3666],
    neighbors: ['USA', 'BHS', 'JAM', 'HTI', 'MEX'],
    areaKm2: 109884, population: 11194449, gdpPerCapita: 9500,
    currency: ['Peso cubano', 'CUP', '$'],
    topCities: ['Havana', 'Santiago de Cuba', 'Camagüey', 'Holguín'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¿Qué bolá, asere? Pase adelante.', 'Tudo certo, amigo? Pode entrar.', 'Espanhol'],
    fallbackColors: ['#002a8f', '#cb1515'],
    emblemDescription: 'Escudo em forma de ogiva com uma chave dourada entre dois cabos marítimos diante do sol, listras azuis e brancas e uma palmeira-real, coroado pelo barrete frígio.',
    landmark: ['Havana Velha e seu Sistema de Fortificações', 'Centro histórico colonial barroco e neoclássico protegido pelos castelos do Morro e da Punta na entrada da baía.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Capitolio_Havana_Cuba.jpg/800px-Capitolio_Havana_Cuba.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Cuba?',
        optionsPt: [
          'É a maior ilha de todo o Mar do Caribe em extensão territorial.',
          'Divide sua ilha principal com a República Dominicana.',
          'Seu idioma oficial é o português.',
          'Fica situada ao sul de Trinidad e Tobago.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual vale cárstico famoso por seus "mogotes" calcários e pelo cultivo tradicional de tabaco fica no oeste de Cuba?',
        optionsPt: ['Vale de Viñales', 'Vale do Cauca', 'Vale de Oaxaca', 'Vale do Cibao'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual poeta e ensaísta é reverenciado como o herói intelectual da independência cubana contra a Espanha no final do século XIX?',
        optionsPt: ['Rubén Darío', 'José Martí', 'Máximo Gómez', 'Carlos Manuel de Céspedes'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'DMA', iso2: 'DM', numericId: '212',
    namePt: 'Dominica', aliases: ['Comunidade da Dominica'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Roseau', capitalCoords: [15.3017, -61.387],
    neighbors: ['ATG', 'LCA'],
    areaKm2: 751, population: 73040, gdpPerCapita: 8954,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Roseau', 'Portsmouth', 'Marigot', 'Berekua'],
    topLanguages: ['Inglês', 'Crioulo Francês'],
    samplePhrase: ['Sa ka fèt? Welcome to the Nature Island!', 'Como vai? Bem-vindo à Ilha da Natureza!', 'Crioulo Antilhano'],
    fallbackColors: ['#006b3f', '#fcd116'],
    emblemDescription: 'Escudo esquartelado com coqueiro, sapo-das-montanhas, canoa caribenha e bananeira, sustentado por dois papagaios-imperiais Sisserou roxos e verdes.',
    landmark: ['Parque Nacional Morne Trois Pitons', 'Reserva vulcânica montanhosa que abriga o Boiling Lake, o segundo maior lago de águas ferventes do mundo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Boiling_Lake_Dominica.jpg/800px-Boiling_Lake_Dominica.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Dominica?',
        optionsPt: [
          'Sua bandeira é uma das poucas bandeiras nacionais do mundo que exibe a cor roxa, nas penas do papagaio Sisserou.',
          'É o mesmo país que a República Dominicana, cuja capital é Santo Domingo.',
          'É uma ilha plana de coral sem nenhum rio ou montanha.',
          'Fica situada no Golfo do Alasca.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual é o apelido internacional da Dominica devido às suas florestas intocadas, cachoeiras e nove vulcões ativos?',
        optionsPt: ['Ilha das Especiarias', 'Ilha da Natureza do Caribe', 'Pérola das Antilhas Maiores', 'Ilha de Prata'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que Cristóvão Colombo batizou a ilha de Dominica ao avistá-la em novembro de 1493?',
        optionsPt: [
          'Porque desembarcou em um domingo ("Dies Dominica" em latim).',
          'Em homenagem a São Domingos de Gusmão.',
          'Por causa de um governador espanhol chamado Domingo.',
          'Pela presença de frades dominicanos nativos.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'DOM', iso2: 'DO', numericId: '214',
    namePt: 'República Dominicana', aliases: ['Dominicana'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Santo Domingo', capitalCoords: [18.4861, -69.9312],
    neighbors: ['HTI', 'CUB', 'JAM'],
    areaKm2: 48671, population: 11332972, gdpPerCapita: 10716,
    currency: ['Peso dominicano', 'DOP', 'RD$'],
    topCities: ['Santo Domingo', 'Santiago de los Caballeros', 'Santo Domingo Este', 'La Romana'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Klk, manito! Ven a bailar un buen merengue.', 'Tudo bem, irmão? Venha dançar um bom merengue.', 'Espanhol'],
    fallbackColors: ['#002d62', '#ce1126'],
    emblemDescription: 'Escudo azul, vermelho e branco com uma Bíblia aberta no Evangelho de João sob uma cruz dourada, o único brasão e bandeira nacional do mundo com uma Bíblia.',
    landmark: ['Zona Colonial de Santo Domingo', 'Primeiro assentamento europeu permanente das Américas (1498), sede da primeira catedral, hospital e universidade do Novo Mundo.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Alcazar_de_Colon_Santo_Domingo.jpg/800px-Alcazar_de_Colon_Santo_Domingo.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República Dominicana?',
        optionsPt: [
          'Ocupa os dois terços orientais da ilha de Hispaniola, que compartilha com o Haiti.',
          'Ocupa uma ilha inteira sem nenhuma fronteira terrestre.',
          'Sua bandeira é idêntica à do Haiti, mudando apenas o tamanho.',
          'Seu ponto mais alto não ultrapassa 400 metros.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual pico na República Dominicana é a montanha mais alta de todas as ilhas do Caribe (3.098 m)?',
        optionsPt: ['Pico Turquino', 'Pico Duarte', 'Blue Mountain Peak', 'Monte Pelée'],
        correctIndex: 1
      },
      history: {
        questionPt: 'De qual país vizinho a República Dominicana declarou sua independência em 27 de fevereiro de 1844, liderada por Juan Pablo Duarte?',
        optionsPt: ['Cuba', 'Haiti', 'França', 'Colômbia'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'SLV', iso2: 'SV', numericId: '222',
    namePt: 'El Salvador', aliases: ['República de El Salvador'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'San Salvador', capitalCoords: [13.6929, -89.2182],
    neighbors: ['GTM', 'HND'],
    areaKm2: 21041, population: 6364943, gdpPerCapita: 5344,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['San Salvador', 'Soyapango', 'Santa Ana', 'San Miguel'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Qué chivo! Vamos a comer unas pupusas calentitas.', 'Que bacana! Vamos comer umas pupusas quentinhas.', 'Espanhol'],
    fallbackColors: ['#0f47af', '#ffffff'],
    emblemDescription: 'Triângulo equilátero dourado exibindo cinco vulcões banhados por dois oceanos, barrete frígio irradiando luz sob arco-íris e cinco bandeiras, cercado por louros.',
    landmark: ['Sítio Arqueológico Joya de Cerén', 'Aldeia agrícola pré-colombiana soterrada por cinzas vulcânicas por volta de 600 d.C., apelidada de "Pompeia das Américas".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Joya_de_Ceren_Structure_1.jpg/800px-Joya_de_Ceren_Structure_1.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre El Salvador?',
        optionsPt: [
          'É o menor país da América Central continental e o único da região sem litoral no Mar do Caribe.',
          'É o maior país em área entre o México e a Colômbia.',
          'Faz fronteira terrestre com Costa Rica e Panamá.',
          'Não possui vulcões em seu território.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual prato tradicional feito de tortilha grossa de milho recheada com queijo, feijão ou chicharrón é o símbolo gastronômico de El Salvador?',
        optionsPt: ['Pupusa', 'Tamal oaxaqueño', 'Mofongo', 'Gallo pinto'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 1992, os Acordos de Paz de Chapultepec encerraram uma guerra civil de doze anos em El Salvador. Em qual cidade os acordos foram assinados?',
        optionsPt: ['Cidade do México', 'Madri', 'Lisboa', 'Lima'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'GRD', iso2: 'GD', numericId: '308',
    namePt: 'Granada', aliases: ['Grenada'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Saint George’s', capitalCoords: [12.0561, -61.7488],
    neighbors: ['VCT', 'TTO', 'BRB'],
    areaKm2: 344, population: 126183, gdpPerCapita: 10463,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Saint George’s', 'Gouyave', 'Grenville', 'Victoria'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Just cool, man! Smell the nutmeg in the Spice Isle!', 'Tudo tranquilo! Sinta o aroma de noz-moscada na Ilha das Especiarias!', 'Inglês'],
    fallbackColors: ['#ce1126', '#fcd116'],
    emblemDescription: 'Escudo esquartelado por cruz dourada com a nau Santa María no centro, leões e lírios sobre o lago Grand Etang, sustentado por um tatu e um pombo-de-granada.',
    landmark: ['Parque de Esculturas Subaquáticas de Molinere Bay', 'Primeiro parque mundial de esculturas submersas instalado no fundo do Mar do Caribe, funcionando como recife artificial.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/St._George%27s%2C_Grenada.jpg/800px-St._George%27s%2C_Grenada.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Granada?',
        optionsPt: [
          'É conhecida mundialmente como a "Ilha das Especiarias" e estampa uma semente de noz-moscada em sua bandeira.',
          'É uma província autônoma da Espanha na Andaluzia.',
          'Fica localizada ao norte das Bahamas.',
          'Faz fronteira terrestre com a Venezuela.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Além da ilha principal de Granada, quais duas ilhas menores habitadas integram o país nas Granadinas do Sul?',
        optionsPt: ['Aruba e Curaçao', 'Carriacou e Petite Martinique', 'Nevis e Barbuda', 'Tortola e Anegada'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Em outubro de 1983, qual potência liderou a Operação Urgent Fury, intervindo militarmente em Granada durante a Guerra Fria?',
        optionsPt: ['União Soviética', 'França', 'Estados Unidos', 'África do Sul'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'GTM', iso2: 'GT', numericId: '320',
    namePt: 'Guatemala', aliases: ['República da Guatemala'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Cidade da Guatemala', capitalCoords: [14.6349, -90.5069],
    neighbors: ['MEX', 'BLZ', 'HND', 'SLV'],
    areaKm2: 108889, population: 18092026, gdpPerCapita: 5797,
    currency: ['Quetzal guatemalteco', 'GTQ', 'Q'],
    topCities: ['Cidade da Guatemala', 'Mixco', 'Villa Nueva', 'Quetzaltenango'],
    topLanguages: ['Espanhol', 'Quiché'],
    samplePhrase: ['¡Qué chilero verte por la tierra de la eterna primavera!', 'Que ótimo ver você pela terra da eterna primavera!', 'Espanhol'],
    fallbackColors: ['#4997d0', '#ffffff'],
    emblemDescription: 'Coroa de ramos de louro envolvendo dois rifles e duas espadas cruzadas sob um pergaminho com a data da independência (15 de setembro de 1821) e a ave quetzal pousada.',
    landmark: ['Parque Nacional de Tikal', 'Metrópole maia clássica com pirâmides-templos de calcário que despontam acima do dossel da selva de Petén.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Tikal_Temple1_2006_08_11.JPG/800px-Tikal_Temple1_2006_08_11.JPG'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Guatemala?',
        optionsPt: [
          'É o país mais populoso da América Central e tanto sua moeda quanto sua ave nacional chamam-se Quetzal.',
          'Não possui vestígios arqueológicos da civilização maia.',
          'É um país insular situado a leste de Porto Rico.',
          'Faz fronteira direta com o Panamá.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual antiga capital colonial cercada pelos vulcões Água, Fogo e Acatenango é Patrimônio Mundial da UNESCO na Guatemala?',
        optionsPt: ['León Viejo', 'Antigua Guatemala', 'Comayagua', 'Portobelo'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual livro sagrado do povo maia Quiché, preservado na região guatemalteca de Chichicastenango, narra os mitos da criação do mundo?',
        optionsPt: ['Chilam Balam', 'Popol Vuh', 'Códice Mendoza', 'Ollantay'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'HTI', iso2: 'HT', numericId: '332',
    namePt: 'Haiti', aliases: ['República do Haiti'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Porto Príncipe', capitalCoords: [18.5944, -72.3074],
    neighbors: ['DOM', 'CUB', 'JAM', 'BHS'],
    areaKm2: 27750, population: 11724763, gdpPerCapita: 1693,
    currency: ['Gourde haitiano', 'HTG', 'G'],
    topCities: ['Porto Príncipe', 'Carrefour', 'Delmas', 'Cap-Haïtien'],
    topLanguages: ['Crioulo Haitiano', 'Francês'],
    samplePhrase: ['Sak pase? N’ap boule, byenvini ann Ayiti!', 'O que conta? Estamos firmes, bem-vindo ao Haiti!', 'Crioulo Haitiano'],
    fallbackColors: ['#00209f', '#d21034'],
    emblemDescription: 'Troféu de armas com palmeira-real encimada pelo barrete frígio, canhões, tambores, âncoras e seis bandeiras azuis e vermelhas sobre faixa com "L’Union Fait La Force".',
    landmark: ['Cidadela Laferrière', 'Monumental fortaleza de pedra erguida no início do século XIX no topo de uma montanha no norte do Haiti para defender a independência recém-conquistada.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Citadelle_Laferriere_Aerial_View.jpg/800px-Citadelle_Laferriere_Aerial_View.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Haiti?',
        optionsPt: [
          'Em 1804, tornou-se a primeira república negra independente do mundo e a segunda nação independente das Américas.',
          'Ocupa toda a ilha de Hispaniola sem vizinhos terrestres.',
          'Seus idiomas oficiais são o inglês e o neerlandês.',
          'Fica localizado na costa pacífica da América Central.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O que significa a palavra indígena taína "Ayiti", da qual deriva o nome do país?',
        optionsPt: ['Terra de muitas águas', 'Terra de montanhas altas', 'Ilha das pérolas', 'Vento do leste'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Quais líderes comandaram a Revolução Haitiana contra o domínio colonial francês de Saint-Domingue?',
        optionsPt: [
          'Toussaint Louverture e Jean-Jacques Dessalines',
          'Simón Bolívar e Francisco de Miranda',
          'Miguel Hidalgo e José María Morelos',
          'Marcus Garvey e Paul Bogle'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'HND', iso2: 'HN', numericId: '340',
    namePt: 'Honduras', aliases: ['República de Honduras'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Tegucigalpa', capitalCoords: [14.0723, -87.1921],
    neighbors: ['GTM', 'SLV', 'NIC'],
    areaKm2: 112492, population: 10593798, gdpPerCapita: 3247,
    currency: ['Lempira hondurenha', 'HNL', 'L'],
    topCities: ['Tegucigalpa', 'San Pedro Sula', 'Choloma', 'La Ceiba'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Maje, todo macanudo! Probá una baleada catracha.', 'Amigo, tudo ótimo! Experimente uma baleada hondurenha.', 'Espanhol'],
    fallbackColors: ['#00bce4', '#ffffff'],
    emblemDescription: 'Escudo oval com pirâmide triangular entre dois castelos sobre o mar sob arco-íris, ladeado por pinheiros, carvalhos, ferramentas de mineração e cornucópias.',
    landmark: ['Ruínas Maias de Copán', 'Centro cerimonial maia famoso por sua Escadaria dos Hieróglifos e estelas esculpidas em alto-relevo no oeste hondurenho.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/CPN_ST_H_01.jpg/800px-CPN_ST_H_01.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Honduras?',
        optionsPt: [
          'As cinco estrelas na bandeira de Honduras simbolizam as cinco nações da antiga República Federal da América Central.',
          'Não possui saída nem para o Caribe nem para o Pacífico.',
          'Sua moeda oficial chama-se Bolívar.',
          'Faz fronteira direta com o México e a Costa Rica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quem foi Lempira, figura histórica que dá nome à moeda nacional de Honduras?',
        optionsPt: [
          'O primeiro vice-rei espanhol da Nova Espanha.',
          'Um líder indígena do povo Lenca que resistiu aos conquistadores no século XVI.',
          'O engenheiro que projetou o porto de Puerto Cortés.',
          'Um navegador português do século XV.'
        ],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual arquipélago turístico caribenho pertencente a Honduras foi cedido pela Grã-Bretanha ao país pelo Tratado de Wyke-Cruz em 1859?',
        optionsPt: ['Ilhas da Baía (Roatán, Utila e Guanaja)', 'Ilhas Cayman', 'San Andrés e Providencia', 'Bocas del Toro'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'JAM', iso2: 'JM', numericId: '388',
    namePt: 'Jamaica', aliases: ['Ilha da Jamaica'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Kingston', capitalCoords: [17.9714, -76.7936],
    neighbors: ['CUB', 'HTI'],
    areaKm2: 10991, population: 2825544, gdpPerCapita: 6874,
    currency: ['Dólar jamaicano', 'JMD', 'J$'],
    topCities: ['Kingston', 'Spanish Town', 'Portmore', 'Montego Bay'],
    topLanguages: ['Inglês', 'Patoá Jamaicano'],
    samplePhrase: ['Wah gwaan? Everyting irie, respect!', 'Como vai? Tudo em paz, respeito!', 'Patoá Jamaicano'],
    fallbackColors: ['#009b3a', '#fed100'],
    emblemDescription: 'Escudo branco com cruz vermelha carregada de cinco abacaxis dourados, encimado por um crocodilo jamaicano e sustentado por um casal indígena Taíno.',
    landmark: ['Montanhas Azuis (Blue Mountains)', 'Cordilheira coberta de névoa no leste da ilha, Patrimônio Misto da UNESCO, célebre por refúgios quilombolas históricos e café gourmet.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Blue_Mountains_Jamaica.jpg/800px-Blue_Mountains_Jamaica.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Jamaica?',
        optionsPt: [
          'Sua bandeira verde, amarela e preta é a única bandeira nacional soberana do mundo que não usa vermelho, branco nem azul.',
          'É uma península ligada ao sul de Cuba.',
          'Seu idioma oficial é o espanhol.',
          'Nunca conquistou medalhas olímpicas em provas de atletismo.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quais gêneros musicais nascidos na Jamaica na segunda metade do século XX influenciaram a música global?',
        optionsPt: ['Ska, Rocksteady, Reggae e Dancehall', 'Salsa, Bachata e Bolero', 'Bossa Nova e Choro', 'Fado e Morna'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual antiga cidade portuária jamaicana, outrora reduto de corsários no século XVII, afundou parcialmente no mar após um terremoto em 1692?',
        optionsPt: ['Ocho Rios', 'Port Royal', 'Negril', 'Falmouth'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'MEX', iso2: 'MX', numericId: '484',
    namePt: 'México', aliases: ['Estados Unidos Mexicanos', 'Mexico'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Cidade do México', capitalCoords: [19.4326, -99.1332],
    neighbors: ['USA', 'GTM', 'BLZ'],
    areaKm2: 1964375, population: 128455567, gdpPerCapita: 13790,
    currency: ['Peso mexicano', 'MXN', '$'],
    topCities: ['Cidade do México', 'Tijuana', 'Ecatepec', 'Guadalajara'],
    topLanguages: ['Espanhol', 'Náuatle'],
    samplePhrase: ['¡Qué onda! Pásale, mi casa es tu casa.', 'E aí, tudo bem? Entre, minha casa é sua casa.', 'Espanhol'],
    fallbackColors: ['#006847', '#ce1126'],
    emblemDescription: 'Uma águia-real pousada sobre um cacto nopal devorando uma serpente, erguida sobre uma rocha no lago de Texcoco e ladeada por ramos de carvalho e louro.',
    landmark: ['Chichén Itzá', 'Cidade maia-tolteca na Península de Yucatán dominada pela pirâmide escalonada de Kukulcán (El Castillo).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/800px-Chichen_Itza_3.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o México?',
        optionsPt: [
          'É o país com o maior número de falantes nativos de língua espanhola do mundo.',
          'Não possui litoral no Oceano Pacífico.',
          'Faz fronteira ao sul apenas com Honduras e Nicarágua.',
          'A Cidade do México foi fundada originalmente sobre uma praia caribenha.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como são chamados os poços naturais de calcário com águas cristalinas sagrados para os antigos maias em Yucatán?',
        optionsPt: ['Cenotes', 'Gêiseres', 'Uádis', 'Polders'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como ficou conhecido o chamado à insurreição feito pelo padre Miguel Hidalgo na madrugada de 16 de setembro de 1810, marco da independência mexicana?',
        optionsPt: ['Plano de Ayala', 'Grito de Dolores', 'Abraço de Acatempan', 'Pacto de Querétaro'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'NIC', iso2: 'NI', numericId: '558',
    namePt: 'Nicarágua', aliases: ['República da Nicarágua', 'Nicaragua'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Manágua', capitalCoords: [12.115, -86.2362],
    neighbors: ['HND', 'CRI'],
    areaKm2: 130373, population: 7046310, gdpPerCapita: 2530,
    currency: ['Córdoba nicaraguense', 'NIO', 'C$'],
    topCities: ['Manágua', 'León', 'Masaya', 'Matagalpa'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¡Qué tuani, hermano! Bienvenido a la tierra de lagos y volcanes.', 'Que ótimo, irmão! Bem-vindo à terra de lagos e vulcões.', 'Espanhol'],
    fallbackColors: ['#0067c6', '#ffffff'],
    emblemDescription: 'Triângulo equilátero dourado contendo cinco vulcões verdes entre dois mares, um barrete frígio vermelho radiante e um arco-íris.',
    landmark: ['Ilha de Ometepe', 'Ilha formada por dois vulcões gêmeos (Concepción e Maderas) erguidos em meio às águas doces do Lago Nicarágua.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Concepcion_Volcano_Ometepe_Nicaragua.jpg/800px-Concepcion_Volcano_Ometepe_Nicaragua.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Nicarágua?',
        optionsPt: [
          'É o maior país da América Central em área territorial e abriga o Lago Cocibolca (Lago Nicarágua).',
          'É um país sem saída para o mar encravado entre Guatemala e México.',
          'Seu idioma oficial é o francês.',
          'Sua capital histórica e atual é Tegucigalpa.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual poeta nicaraguense nascido em 1867 é celebrado como o "Príncipe das Letras Castelhanas" e fundador do modernismo literário hispano-americano?',
        optionsPt: ['Pablo Neruda', 'Rubén Darío', 'César Vallejo', 'Octavio Paz'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Qual líder guerrilheiro dos anos 1920–1930 inspirou o nome da frente revolucionária que derrubou a família Somoza em 1979?',
        optionsPt: ['Farabundo Martí', 'Augusto César Sandino', 'Francisco Morazán', 'Omar Torrijos'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'PAN', iso2: 'PA', numericId: '591',
    namePt: 'Panamá', aliases: ['República do Panamá', 'Panama'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Cidade do Panamá', capitalCoords: [8.9824, -79.5199],
    neighbors: ['CRI', 'COL'],
    areaKm2: 75417, population: 4468087, gdpPerCapita: 18662,
    currency: ['Balboa panamenho / Dólar', 'PAB', 'B/.'],
    topCities: ['Cidade do Panamá', 'San Miguelito', 'Arraiján', 'Colón'],
    topLanguages: ['Espanhol'],
    samplePhrase: ['¿Qué xopá, fren? Bienvenido al Puente del Mundo.', 'Tudo beleza, amigo? Bem-vindo à Ponte do Mundo.', 'Espanhol'],
    fallbackColors: ['#005293', '#d21034'],
    emblemDescription: 'Escudo com o Istmo do Panamá sob sol e lua no centro, espada e fuzil pendurados, pá e enxada, roda alada e cornucópia, encimado pela águia-harpia e dez estrelas.',
    landmark: ['Canal do Panamá', 'Via navegável de eclusas de 82 km que conecta os oceanos Atlântico e Pacífico através do Lago Gatún.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Miraflores_locks_Panama_2010.jpg/800px-Miraflores_locks_Panama_2010.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Panamá?',
        optionsPt: [
          'Devido à curvatura em "S" do istmo, no Panamá é possível ver o sol nascer no Pacífico e se pôr no Atlântico em certos pontos.',
          'Existe uma rodovia asfaltada contínua de quatro pistas atravessando todo o Estreito de Darién até a Colômbia.',
          'O Canal do Panamá funciona inteiramente ao nível do mar, sem nenhuma eclusa.',
          'Não possui costa no Mar do Caribe.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chama a densa região de selva pantanosa na fronteira entre o Panamá e a Colômbia que interrompe a Rodovia Pan-Americana?',
        optionsPt: ['Tampão de Darién (Darién Gap)', 'Pântano de Petén', 'Serra Lacandona', 'Planície de Mosquitia'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em que ano o Panamá separou-se da Colômbia e assinou o tratado para a construção do Canal do Panamá, inaugurado em 1914?',
        optionsPt: ['1821', '1869', '1903', '1947'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'KNA', iso2: 'KN', numericId: '659',
    namePt: 'São Cristóvão e Neves', aliases: ['Saint Kitts e Nevis', 'São Cristóvão e Névis'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Basseterre', capitalCoords: [17.3026, -62.7177],
    neighbors: ['ATG', 'DMA'],
    areaKm2: 261, population: 47755, gdpPerCapita: 22553,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Basseterre', 'Charlestown', 'Sandy Point Town', 'Cayon'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Wah di scene? Welcome to Sugar City!', 'Como estão as coisas? Bem-vindo à nossa ilha!', 'Inglês'],
    fallbackColors: ['#009e49', '#ce1126'],
    emblemDescription: 'Escudo com veleiro, flor de flamboyant vermelha e divisa chevron com lírio e flor-de-lis, sustentado por dois pelicanos com cana-de-açúcar e coqueiro.',
    landmark: ['Fortaleza de Brimstone Hill', 'Imponente cidadela militar britânica dos séculos XVII e XVIII construída sobre um morro vulcânico, chamada de "Gibraltar das Índias Ocidentais".', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Brimstone_Hill_Fortress_St._Kitts.jpg/800px-Brimstone_Hill_Fortress_St._Kitts.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre São Cristóvão e Neves?',
        optionsPt: [
          'É o menor país soberano de todo o continente americano, tanto em área territorial quanto em população.',
          'Fica localizado na costa pacífica do México.',
          'É composto por um continente principal e 400 atóis.',
          'Seu idioma oficial é o português.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chama o estreito canal marítimo de cerca de 3 km de largura que separa a ilha de São Cristóvão da ilha de Neves?',
        optionsPt: ['The Narrows', 'Passagem de Drake', 'Canal de Yucatán', 'Estreito de Magalhães'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual dos "Pais Fundadores" e primeiro Secretário do Tesouro dos Estados Unidos nasceu na ilha de Neves em 1755/1757?',
        optionsPt: ['Thomas Jefferson', 'Alexander Hamilton', 'Benjamin Franklin', 'John Adams'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'LCA', iso2: 'LC', numericId: '662',
    namePt: 'Santa Lúcia', aliases: ['Saint Lucia'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Castries', capitalCoords: [14.0101, -60.9875],
    neighbors: ['VCT', 'BRB', 'DMA'],
    areaKm2: 616, population: 180251, gdpPerCapita: 13980,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Castries', 'Gros Islet', 'Vieux Fort', 'Soufrière'],
    topLanguages: ['Inglês', 'Crioulo Francês'],
    samplePhrase: ['Bonjou, sa ka fèt? Admire the Pitons!', 'Bom dia, como vai? Admire os Pitons!', 'Crioulo Antilhano'],
    fallbackColors: ['#66ccff', '#fcd116'],
    emblemDescription: 'Escudo azul dividido por varas de bambu em cruz com duas rosas Tudor e duas flores-de-lis douradas, amparado por dois papagaios-de-santa-lúcia.',
    landmark: ['Gros Piton e Petit Piton', 'Dois cones vulcânicos gêmeos escarpados que emergem abruptamente do Mar do Caribe na costa sudoeste da ilha.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Pitons_St_Lucia.jpg/800px-Pitons_St_Lucia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Santa Lúcia?',
        optionsPt: [
          'Os triângulos centrais de sua bandeira representam os dois picos vulcânicos gêmeos chamados Pitons.',
          'É uma nação encravada na América Central continental.',
          'Nunca esteve sob domínio colonial francês nem britânico.',
          'Sua capital é Port of Spain.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Santa Lúcia possui um dos maiores números per capita de ganhadores do Prêmio Nobel do mundo (dois laureados: Arthur Lewis e Derek Walcott). Em quais áreas?',
        optionsPt: ['Física e Química', 'Economia e Literatura', 'Medicina e Física', 'Química e Paz'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Por que Santa Lúcia ficou conhecida historicamente como a "Helena das Índias Ocidentais"?',
        optionsPt: [
          'Porque trocou de mãos quatorze vezes em disputas navais entre França e Grã-Bretanha.',
          'Porque foi descoberta pela imperatriz romana Helena.',
          'Porque serviu de exílio final para Napoleão Bonaparte.',
          'Por abrigar ruínas gregas da Antiguidade.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'VCT', iso2: 'VC', numericId: '670',
    namePt: 'São Vicente e Granadinas', aliases: ['Saint Vincent e Granadinas'],
    continent: 'América do Norte', difficulty: 'dificil',
    capital: 'Kingstown', capitalCoords: [13.16, -61.2248],
    neighbors: ['LCA', 'GRD', 'BRB'],
    areaKm2: 389, population: 103698, gdpPerCapita: 10279,
    currency: ['Dólar do Caribe Oriental', 'XCD', '$'],
    topCities: ['Kingstown', 'Georgetown', 'Byera Village', 'Biabou'],
    topLanguages: ['Inglês'],
    samplePhrase: ['How tings? Welcome to Vincy and the Grenadines!', 'Como vão as coisas? Bem-vindo a São Vicente e Granadinas!', 'Inglês'],
    fallbackColors: ['#0072c6', '#fcd116'],
    emblemDescription: 'Escudo com duas figuras femininas em trajes clássicos diante de um altar dourado — uma segurando ramo de oliveira — encimado por ramo de algodão e lema "Pax et Justitia".',
    landmark: ['Vulcão La Soufrière e Jardins Botânicos de Kingstown', 'Estratovulcão ativo de 1.234 m no norte da ilha principal e o mais antigo jardim botânico do Hemisfério Ocidental (1765).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tobago_Cays_Grenadines.jpg/800px-Tobago_Cays_Grenadines.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre São Vicente e Granadinas?',
        optionsPt: [
          'Sua bandeira exibe três losangos verdes dispostos em formato de "V", apelidados de "as joias das Antilhas".',
          'Fica situada no Golfo do México, a oeste de Yucatán.',
          'É constituída por uma única ilha sem recifes nem ilhotas.',
          'Utiliza o Franco Suíço como moeda legal.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual cayo coralino protegido nas Granadinas é famoso por suas lagoas turquesa e tartarugas-marinhas?',
        optionsPt: ['Tobago Cays', 'Florida Keys', 'Exuma Cays', 'Ambergris Caye'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual árvore frutífera o capitão britânico William Bligh trouxe do Taiti para o Jardim Botânico de Kingstown em 1793, após o célebre motim do HMS Bounty?',
        optionsPt: ['Baobá', 'Fruta-pão', 'Oliveira', 'Araucária'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'TTO', iso2: 'TT', numericId: '780',
    namePt: 'Trinidad e Tobago', aliases: ['Trindade e Tobago'],
    continent: 'América do Norte', difficulty: 'medio',
    capital: 'Port of Spain', capitalCoords: [10.6549, -61.5019],
    neighbors: ['VEN', 'GRD', 'BRB'],
    areaKm2: 5131, population: 1534937, gdpPerCapita: 18333,
    currency: ['Dólar de Trinidad e Tobago', 'TTD', 'TT$'],
    topCities: ['Chaguanas', 'San Fernando', 'Port of Spain', 'Arima'],
    topLanguages: ['Inglês'],
    samplePhrase: ['Wha’ scene? Come lime with us and hear the steelpan!', 'Qual é a boa? Venha curtir conosco ao som do steelpan!', 'Inglês'],
    fallbackColors: ['#ce1126', '#000000'],
    emblemDescription: 'Escudo preto e vermelho separado por chevron branco com três caravelas douradas e dois beija-flores, amparado por um íbis-escarlate e uma jacamara (cocrico).',
    landmark: ['Lago de Piche de La Brea (Pitch Lake)', 'O maior depósito natural de asfalto líquido da superfície terrestre, localizado no sudoeste da ilha de Trinidad.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Queens_Royal_College_Port_of_Spain.jpg/800px-Queens_Royal_College_Port_of_Spain.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Trinidad e Tobago?',
        optionsPt: [
          'É o país insular mais meridional do Caribe, situado a apenas 11 km da costa nordeste da Venezuela.',
          'Fica localizado ao norte das Bahamas, perto das Bermudas.',
          'Nunca produziu petróleo nem gás natural.',
          'Seu idioma oficial é o neerlandês.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual instrumento musical acústico inventado no século XX a partir de tambores metálicos de petróleo teve origem em Trinidad e Tobago?',
        optionsPt: ['Marimba', 'Steelpan (tambor de aço)', 'Bandoneón', 'Charango'],
        correctIndex: 1
      },
      history: {
        questionPt: 'Quais dois gêneros musicais caribenhos ligados ao tradicional Carnaval de Port of Spain nasceram em Trinidad e Tobago?',
        optionsPt: ['Calipso e Soca', 'Reggaeton e Dembow', 'Mariachi e Norteño', 'Zouk e Kompa'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'USA', iso2: 'US', numericId: '840',
    namePt: 'Estados Unidos', aliases: ['EUA', 'Estados Unidos da América'],
    continent: 'América do Norte', difficulty: 'facil',
    capital: 'Washington, D.C.', capitalCoords: [38.9072, -77.0369],
    neighbors: ['CAN', 'MEX', 'BHS', 'CUB', 'RUS'],
    areaKm2: 9833517, population: 334914895, gdpPerCapita: 81695,
    currency: ['Dólar americano', 'USD', '$'],
    topCities: ['Nova York', 'Los Angeles', 'Chicago', 'Houston'],
    topLanguages: ['Inglês', 'Espanhol'],
    samplePhrase: ['How’s it going? Welcome to the States!', 'Como vai? Bem-vindo aos Estados Unidos!', 'Inglês'],
    fallbackColors: ['#3c3b6e', '#b22234'],
    emblemDescription: 'Grande Selo com uma águia-de-cabeça-branca segurando ramo de oliveira e treze flechas nas garras, escudo listrado no peito e constelação de treze estrelas sob lema "E Pluribus Unum".',
    landmark: ['Estátua da Liberdade e Grand Canyon', 'Monumento neoclássico em cobre na entrada do porto de Nova York, símbolo histórico de liberdade e imigração desde 1886.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Statue_of_Liberty_7.jpg/800px-Statue_of_Liberty_7.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre os Estados Unidos?',
        optionsPt: [
          'As 13 listras de sua bandeira representam as treze colônias originais e as 50 estrelas simbolizam os estados atuais.',
          'Nova York é simultaneamente a maior cidade e a capital federal do país desde 1850.',
          'O Alasca é o menor estado norte-americano em extensão territorial.',
          'Não possui parques nacionais nem vulcões ativos.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual estado norte-americano é o maior em área territorial e abriga o Monte Denali (6.190 m), o pico mais alto da América do Norte?',
        optionsPt: ['Texas', 'Califórnia', 'Alasca', 'Montana'],
        correctIndex: 2
      },
      history: {
        questionPt: 'De qual potência europeia os Estados Unidos compraram o vasto Território da Luisiana em 1803, dobrando o tamanho do país à época?',
        optionsPt: ['Espanha', 'França', 'Império Russo', 'Países Baixos'],
        correctIndex: 1
      }
    }
  }
];
