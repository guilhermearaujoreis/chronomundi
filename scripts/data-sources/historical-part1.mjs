// 25 Entidades Históricas — Parte 1 (Antiguidade [10], Idade Média [10] e Era Moderna [5])
export const HISTORICAL_PART1 = [
  // ================= ANTIGUIDADE (10) =================
  {
    id: 'imperio-romano',
    namePt: 'Império Romano',
    aliases: ['Roma Antiga', 'Imperium Romanum', 'Imperio Romano', 'SPQR'],
    era: 'Antiguidade', startYear: -27, endYear: 476, difficulty: 'facil',
    capital: 'Roma', capitalCoords: [41.8902, 12.4922],
    fallbackColors: ['#881337', '#facc15'],
    emblemDescription: 'Águia imperial dourada (Aquila) de asas estendidas envolta por coroa triunfal de louros sobre a sigla senatorial S·P·Q·R (Senatus Populusque Romanus).',
    successorCountryIds: ['ITA', 'FRA', 'ESP', 'PRT', 'GBR', 'GRC', 'TUR', 'EGY', 'TUN', 'ROU'],
    historicalRivals: ['Império Parta', 'Império Sassânida', 'Confederações Germânicas'],
    governmentAndCurrency: { governmentPt: 'Principado e Dominato Imperial Autocrático', currencyPt: 'Denário de prata e Áureo / Sólido de ouro' },
    landmark: ['Fórum Romano e Panteão de Agripa', 'Coração político, religioso e jurídico da Roma Imperial e o templo da cúpula de concreto não armado mais bem preservado da Antiguidade.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/800px-Colosseo_2020.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Romano?',
        optionsPt: [
          'Em seu apogeu territorial sob o imperador Trajano (117 d.C.), transformou todo o Mar Mediterrâneo em um lago interno apelidado de "Mare Nostrum".',
          'Conquistou permanentemente toda a Escócia, a Irlanda e a Escandinávia.',
          'Adotou o grego como única língua administrativa na Península Ibérica.',
          'Nunca construiu estradas pavimentadas fora da Península Itálica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chamava a famosa linha fortificada erguida a partir de 122 d.C. no norte da Britânia para marcar a fronteira setentrional do Império Romano?',
        optionsPt: ['Muralha de Adriano', 'Linha Maginot', 'Muralha de Antonino do Reno', 'Portas Cáspias'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quem recebeu do Senado o título de "Augusto" em 27 a.C., inaugurando formalmente o período imperial romano e a Pax Romana?',
        optionsPt: ['Otaviano (Caio Júlio César Otaviano)', 'Marco Antônio', 'Júlio César', 'Constantino I'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-persa-aquemenida',
    namePt: 'Império Persa Aquemênida',
    aliases: ['Primeiro Império Persa', 'Império Aquemênida', 'Imperio Persa Aquemenida'],
    era: 'Antiguidade', startYear: -550, endYear: -330, difficulty: 'medio',
    capital: 'Persépolis', capitalCoords: [29.9352, 52.8916],
    fallbackColors: ['#7c2d12', '#facc15'],
    emblemDescription: 'Estandarte real Derafsh Shahbaz retratando um falcão real dourado de asas abertas sob o disco solar alado sobre campo carmesim.',
    successorCountryIds: ['IRN', 'IRQ', 'TUR', 'SYR', 'EGY', 'AFG', 'PAK', 'ARM'],
    historicalRivals: ['Cidades-Estado Gregas (Atenas e Esparta)', 'Citas Nômades', 'Reino da Macedônia'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial dividida em Satrapias', currencyPt: 'Dárico de ouro e Siclo de prata' },
    landmark: ['Terraço Cerimonial de Persépolis (Takht-e Jamshid)', 'Capital monumental com escadarias esculpidas em relevo retratando delegações de 23 povos do império levando tributos ao Rei dos Reis.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Persepolis_Apadana_stairs.jpg/800px-Persepolis_Apadana_stairs.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Persa Aquemênida?',
        optionsPt: [
          'Fundado por Ciro, o Grande, criou a Estrada Real de 2.700 km com correios montados e administrava dezenas de povos respeitando costumes e religiões locais por meio de sátrapas.',
          'Ficava restrito apenas ao atual litoral do Golfo Pérsico.',
          'Foi destruído pelos exércitos do Império Romano sob Júlio César.',
          'Proibia o uso de moedas cunhadas em ouro e prata.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como eram denominados os governadores provinciais nomeados pelo Grande Rei persa para administrar cada região ("satrapia") do império?',
        optionsPt: ['Sátrapas', 'Eforos', 'Cônsules', 'Xoguns'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual artefato de argila em escrita cuneiforme babilônica, emitido após a conquista da Babilônia em 539 a.C., permitiu o retorno de povos deportados e a liberdade de culto?',
        optionsPt: ['Cilindro de Ciro', 'Código de Ur-Nammu', 'Pedra de Behistun', 'Obelisco Negro'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-sassanida',
    namePt: 'Império Sassânida',
    aliases: ['Eranshahr', 'Império Neopersa', 'Imperio Sassanida'],
    era: 'Antiguidade', startYear: 224, endYear: 651, difficulty: 'dificil',
    capital: 'Ctesifonte', capitalCoords: [33.0936, 44.5806],
    fallbackColors: ['#581c87', '#fde047'],
    emblemDescription: 'O lendário estandarte Derafsh Kaviani incrustado de joias sobre campo púrpura em cruz dourada com estrela central de quatro pontas.',
    successorCountryIds: ['IRN', 'IRQ', 'AFG', 'AZE', 'ARM', 'TKM', 'BHR'],
    historicalRivals: ['Império Romano Tardio', 'Império Bizantino', 'Hunos Brancos (Heftalitas)', 'Califado Ortodoxo'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Zoroastrista (Xainxá)', currencyPt: 'Dracma sassânida de prata e Dinar de ouro' },
    landmark: ['Taq Kasra (Grande Arco de Ctesifonte) e Relevos de Naqsh-e Rostam', 'A maior abóbada parabólica de tijolos não reforçados do mundo antigo, remanescente do palácio imperial sassânida às margens do rio Tigre.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Taq_Kasra_Iraq.jpg/800px-Taq_Kasra_Iraq.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Sassânida?',
        optionsPt: [
          'Foi a última grande dinastia imperial persa pré-islâmica, rivalizando de igual para igual com Roma e Constantinopla por mais de quatro séculos e tendo o zoroastrismo como religião de Estado.',
          'Precedeu historicamente o Império Aquemênida no século VIII a.C.',
          'Teve sua capital principal em Atenas.',
          'Nunca entrou em guerra com o Império Bizantino.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual jogo de tabuleiro estratégico real ("Chatrang", ancestral direto do xadrez moderno) floresceu e foi difundido pela corte sassânida de Cosroes I no século VI?',
        optionsPt: ['Chatrang (Xadrez)', 'Senet egípcio', 'Mahjong', 'Dominó de jade'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em 260 d.C., na Batalha de Edessa, qual feito militar inédito o xainxá sassânida Sapor I (Shapur I) alcançou contra Roma, imortalizando-o em relevos rochosos?',
        optionsPt: [
          'Capturou vivo em batalha o próprio imperador romano Valeriano.',
          'Conquistou a cidade de Roma.',
          'Afundou a frota romana no Atlântico.',
          'Anexou a Gália e a Hispânia.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'cartago',
    namePt: 'Cartago',
    aliases: ['Império Cartaginês', 'República de Cartago', 'Qart-Hadasht'],
    era: 'Antiguidade', startYear: -814, endYear: -146, difficulty: 'medio',
    capital: 'Cartago', capitalCoords: [36.8528, 10.3233],
    fallbackColors: ['#6b21a8', '#facc15'],
    emblemDescription: 'O sagrado Signo da deusa Tanit em ouro (triângulo, barra horizontal, disco solar e crescente lunar) sobre púrpura tíria.',
    successorCountryIds: ['TUN', 'ESP', 'DZA', 'LBY', 'ITA'],
    historicalRivals: ['República Romana', 'Cidades Gregas da Sicília (Siracusa)', 'Reino da Numídia'],
    governmentAndCurrency: { governmentPt: 'República Oligárquica Marítima (Sufetes e Senado)', currencyPt: 'Shekel cartaginês de eletro e prata' },
    landmark: ['Porto Circular Militar (Cothon) de Cartago', 'Engenhoso complexo portuário duplo artificial na baía de Túnis capaz de abrigar e reparar em segredo até 220 galés de guerra trirremes e quinquerremes.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Carthage_Antonine_Baths_Tunisia.jpg/800px-Carthage_Antonine_Baths_Tunisia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre Cartago?',
        optionsPt: [
          'Fundada por colonos fenícios de Tiro no atual litoral da Tunísia ("Qart-Hadasht", Cidade Nova), construiu uma talassocracia mercantil que dominou o Mediterrâneo Ocidental até as Guerras Púnicas.',
          'Ficava localizada no delta do Rio Nilo, no Egito.',
          'Foi fundada por soldados espartanos no século II d.C.',
          'Derrotou definitivamente Roma na Terceira Guerra Púnica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'De qual famosa mercadoria luxuosa da Antiguidade os fenícios e cartagineses extraíam o caríssimo pigmento real a partir do molusco marinho Murex?',
        optionsPt: ['Púrpura de Tiro (Púrpura Tíria)', 'Azul da Prússia', 'Verde-esmeralda andino', 'Carmim de cochonilha'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual vitória tática de cerco duplo conquistada por Aníbal Barca em 216 a.C. na Apúlia é estudada até hoje em academias militares como obra-prima da história bélica?',
        optionsPt: ['Batalha de Canas', 'Batalha de Maratona', 'Batalha de Áccio', 'Batalha de Gaugamela'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'egito-ptolomaico',
    namePt: 'Egito Ptolomaico',
    aliases: ['Reino Ptolomaico', 'Dinastia Lágida'],
    era: 'Antiguidade', startYear: -305, endYear: -30, difficulty: 'medio',
    capital: 'Alexandria', capitalCoords: [31.2001, 29.9187],
    fallbackColors: ['#1e3a8a', '#facc15'],
    emblemDescription: 'A Águia Dourada de Zeus pousada sobre um raio fulminante, insígnia real cunhada nas moedas da dinastia greco-macedônica de Ptolomeu I Sóter.',
    successorCountryIds: ['EGY', 'LBY', 'CYP', 'ISR', 'PSE'],
    historicalRivals: ['Império Selêucida', 'República Romana', 'Reino da Macedônia'],
    governmentAndCurrency: { governmentPt: 'Monarquia Helenístico-Faraônica', currencyPt: 'Tetradracma ptolomaico de prata e Octodracma de ouro' },
    landmark: ['Farol de Alexandria e Grande Biblioteca', 'Uma das Sete Maravilhas do Mundo Antigo na ilha de Faros (com mais de 100 m de altura) e o maior centro científico e literário da Antiguidade helenística.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Temple_of_Edfu_Egypt.jpg/800px-Temple_of_Edfu_Egypt.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Egito Ptolomaico?',
        optionsPt: [
          'Governado por quase três séculos por descendentes do general macedônio Ptolomeu I, fundiu a administração e ciência grega em Alexandria com os títulos e templos faraônicos egípcios.',
          'Teve Tebas como única capital marítima e nunca falou grego na corte.',
          'Existiu mil anos antes da construção das Pirâmides de Gizé.',
          'Conquistou toda a Península Itálica em 31 a.C.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual célebre última governante da dinastia ptolomaica destacou-se por ser a primeira de sua linhagem real macedônica a aprender fluentemente a língua egípcia nativa, além de vários outros idiomas?',
        optionsPt: ['Cleópatra VII Filopátor', 'Nefertiti', 'Hatshepsut', 'Berenice I'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual astrônomo e matemático que dirigiu a Biblioteca de Alexandria no Egito Ptolomaico calculou com espantosa precisão a circunferência da Terra no século III a.C. usando sombras em Assuã e Alexandria?',
        optionsPt: ['Eratóstenes de Cirene', 'Pitágoras', 'Tales de Mileto', 'Galeno'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'antigo-egito',
    namePt: 'Antigo Egito (Novo Império)',
    aliases: ['Novo Império Egípcio', 'Império Egípcio Faraônico', 'Kemet'],
    era: 'Antiguidade', startYear: -1550, endYear: -1077, difficulty: 'facil',
    capital: 'Tebas (Luxor)', capitalCoords: [25.6872, 32.6396],
    fallbackColors: ['#b45309', '#1d4ed8'],
    emblemDescription: 'Disco solar alado de Hórus ladeado pelas cobras reais Uraeus sobre a cruz ansada da vida eterna (Ankh) e os cetros faraônicos Heka e Nekhakha.',
    successorCountryIds: ['EGY', 'SDN', 'ISR', 'PSE', 'LBN'],
    historicalRivals: ['Império Hitita', 'Reino de Mitanni', 'Povos do Mar'],
    governmentAndCurrency: { governmentPt: 'Teocracia Monárquica Faraônica', currencyPt: 'Deben de cobre, prata e ouro (peso padrão) e escambo estatal' },
    landmark: ['Templos de Karnak, Vale dos Reis e Abu Simbel', 'Santuário monumental de Amon-Rá em Tebas e os quatro colossos de 20 metros esculpidos na rocha da Núbia por Ramsés II.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Abu_Simbel_Main_Temple_Egypt.jpg/800px-Abu_Simbel_Main_Temple_Egypt.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Antigo Egito (Novo Império)?',
        optionsPt: [
          'Corresponde ao auge imperial das XVIII, XIX e XX dinastias (de Hatshepsut, Tutancâmon e Ramsés II), estendendo o poder faraônico da Núbia sudanesa ao corredor sírio-levantino.',
          'Foi a época em que foram erguidas as três grandes pirâmides de Gizé (que na verdade são do Antigo Império, mil anos antes).',
          'Não utilizava escrita hieroglífica.',
          'Tinha Alexandria como capital.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como os antigos egípcios chamavam sua própria terra fértil às margens do Nilo, em contraste com "Deshret" (a terra vermelha do deserto)?',
        optionsPt: ['Kemet ("A Terra Negra", pelo lodo fértil das cheias do Nilo)', 'Punt', 'Babilônia', ' Hélade'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Após a Batalha de Kadesh (1274 a.C.), Ramsés II e o rei hitita Hattusili III firmaram um documento histórico cuja réplica adorna a sede da ONU. Por que ele é célebre?',
        optionsPt: [
          'É o mais antigo tratado internacional de paz e não agressão diplomática sobrevivente na história mundial.',
          'Criou a primeira moeda de papel.',
          'Dividiu o Oceano Atlântico.',
          'Fundou os Jogos Olímpicos.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-macedonico',
    namePt: 'Império Macedônico',
    aliases: ['Império de Alexandre, o Grande', 'Reino da Macedônia', 'Imperio Macedonico'],
    era: 'Antiguidade', startYear: -336, endYear: -323, difficulty: 'medio',
    capital: 'Pela / Babilônia', capitalCoords: [40.76, 22.5256],
    fallbackColors: ['#1e3a8a', '#facc15'],
    emblemDescription: 'O Sol de Vergina (Estrela Argeada) dourado de dezesseis raios flamejantes sobre campo azul-real e púrpura da dinastia de Filipe II e Alexandre.',
    successorCountryIds: ['GRC', 'MKD', 'TUR', 'EGY', 'SYR', 'IRQ', 'IRN', 'AFG', 'PAK'],
    historicalRivals: ['Império Persa Aquemênida', 'Reinos Indianos do Hidaspes (Rei Poro)', 'Tribos Citas'],
    governmentAndCurrency: { governmentPt: 'Monarquia Militar Hegemônica (Basileia)', currencyPt: 'Tetradracma de prata e Estáter de ouro de Alexandre' },
    landmark: ['Túmulos Reais de Vergina (Aigai) e Babilônia Helenística', 'Antiga necrópole real macedônica onde foi encontrada a urna de ouro com o Sol de Vergina de Filipe II.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Pella_mosaic_stag_hunt.jpg/800px-Pella_mosaic_stag_hunt.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Macedônico?',
        optionsPt: [
          'Em apenas treze anos de campanhas sob Alexandre, o Grande, uniu a Grécia, o Egito, a Pérsia e o Vale do Indo, inaugurando o Período Helenístico e fundando dezenas de cidades chamadas Alexandria.',
          'Durou de forma unificada sob um único rei por setecentos anos.',
          'Foi derrotado pelo Império Aquemênida na Batalha de Gaugamela.',
          'Ficou restrito apenas aos Balcãs.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual formação tática de infantaria armada com longas lanças de até 6 metros ("sarissas"), aperfeiçoada por Filipe II, tornou o exército macedônico quase imbatível em campo aberto?',
        optionsPt: ['Falange macedônica', 'Tartaruga romana (Testudo)', 'Terço espanhol', 'Horda arqueira'],
        correctIndex: 0
      },
      history: {
        questionPt: 'O que aconteceu com o vasto Império Macedônico logo após a morte prematura de Alexandre, o Grande, na Babilônia em 323 a.C. aos 32 anos?',
        optionsPt: [
          'Fragmentou-se nas Guerras dos Diádocos (seus generais sucessores), dando origem a reinos helenísticos como o Ptolomaico, o Selêucida e o Antigónida.',
          'Foi herdado integralmente por seu tutor Aristóteles.',
          'Unificou-se pacificamente com a Dinastia Han.',
          'Transformou-se numa república democrática.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-mauria',
    namePt: 'Império Máuria',
    aliases: ['Dinastia Máuria', 'Império de Ashoka', 'Imperio Mauria'],
    era: 'Antiguidade', startYear: -322, endYear: -185, difficulty: 'dificil',
    capital: 'Pataliputra (Patna)', capitalCoords: [25.611, 85.144],
    fallbackColors: ['#d97706', '#fef08a'],
    emblemDescription: 'A Roda da Lei (Dharmachakra) dourada de 24 raios dos pilares monumentais esculpidos do imperador Ashoka sobre campo açafrão.',
    successorCountryIds: ['IND', 'PAK', 'BGD', 'AFG', 'NPL'],
    historicalRivals: ['Império Selêucida', 'Reino de Kalinga'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Centralizada Burocrática', currencyPt: 'Karshapana (moedas de prata puncionadas)' },
    landmark: ['Grande Estupa de Sanchi e Pilares de Ashoka', 'Domo hemisférico budista erguido por ordem do imperador Ashoka no século III a.C., cercado por portais (toranas) finamente esculpidos.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sanchi_Stupa_India.jpg/800px-Sanchi_Stupa_India.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Máuria?',
        optionsPt: [
          'Fundado por Chandragupta Máuria com seu conselheiro Chanakya (autor do Arthashastra), realizou a primeira grande unificação política de quase todo o subcontinente indiano.',
          'Ficava restrito apenas à ilha do Sri Lanka.',
          'Construiu o Taj Mahal no século III a.C.',
          'Foi fundado por invasores portugueses.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual legado visual do imperador máuria Ashoka, o Grande (século III a.C.), foi adotado em 1947–1950 como o brasão de Estado e o símbolo central da bandeira da moderna República da Índia?',
        optionsPt: [
          'O Capitel dos Quatro Leões de Sarnath e a roda Ashoka Chakra.',
          'Uma espada curva de bronze.',
          'A estátua de Garuda.',
          'O dragão do Himalaia.'
        ],
        correctIndex: 0
      },
      history: {
        questionPt: 'Após testemunhar a devastação humana da sangrenta Guerra de Kalinga (c. 261 a.C.), qual transformação ética profunda o imperador Ashoka promoveu em seu governo?',
        optionsPt: [
          'Renunciou às guerras de conquista agressiva, abraçou o budismo e gravou Éditos em rochas e pilares pregando tolerância religiosa, não violência (ahimsa) e hospitais públicos.',
          'Isolou a Índia proibindo todo comércio marítimo.',
          'Mudou a capital para Persépolis.',
          'Ordenou a destruição de todas as estradas.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'dinastia-han',
    namePt: 'Dinastia Han',
    aliases: ['Império Han'],
    era: 'Antiguidade', startYear: -202, endYear: 220, difficulty: 'medio',
    capital: 'Chang’an (Xi’an) / Luoyang', capitalCoords: [34.3416, 108.9398],
    fallbackColors: ['#991b1b', '#1c1917'],
    emblemDescription: 'Selo imperial carmesim e negro com o caractere clássico "Han" (漢) em ouro envolto por motivos de dragão celestial.',
    successorCountryIds: ['CHN', 'VNM', 'PRK'],
    historicalRivals: ['Confederação Nômade Xiongnu', 'Reinos de Dian e Nanyue'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Confucionista Burocrática', currencyPt: 'Moedas de bronze Wu Zhu (com furo quadrado central)' },
    landmark: ['Palácio Weiyang em Chang’an e Portão de Jade (Yumenguan)', 'Ponto de partida oriental da antiga Rota da Seda e a fortaleza fronteiriça no deserto de Gansu que protegia as caravanas rumo à Ásia Central.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Yumenguan_Jade_Gate_China.jpg/800px-Yumenguan_Jade_Gate_China.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a Dinastia Han?',
        optionsPt: [
          'Considerada uma era dourada fundadora da identidade chinesa (tanto que a etnia majoritária da China até hoje se autodenomina "povo Han"), abriu a Rota da Seda e viu a invenção do papel e do sismoscópio.',
          'Durou apenas quinze anos antes da Dinastia Qin.',
          'Nunca manteve contato comercial indireto com a Ásia Central.',
          'Teve Xangai como capital imperial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual invenção revolucionária para a comunicação humana foi aperfeiçoada e documentada pelo oficial da corte Han Cai Lun por volta de 105 d.C.?',
        optionsPt: ['Fabricação do papel a partir de fibras vegetais', 'Imprensa a vapor', 'Telégrafo óptico', 'Vidro soprado veneziano'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Sob o Imperador Wu de Han (século II a.C.), qual enviado diplomático viajou para o oeste até Fergana e Báctria, inaugurando a rede comercial transcontinental conhecida como Rota da Seda?',
        optionsPt: ['Zhang Qian', 'Zheng He', 'Confúcio', 'Sun Tzu'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'reino-de-axum',
    namePt: 'Reino de Axum',
    aliases: ['Império Axumita', 'Império de Aksum'],
    era: 'Antiguidade', startYear: 100, endYear: 940, difficulty: 'dificil',
    capital: 'Axum', capitalCoords: [14.1211, 38.7233],
    fallbackColors: ['#15803d', '#eab308'],
    emblemDescription: 'Cruz axumita dourada inscrita em disco solar ladeado por duas espigas de trigo (motivo clássico cunhado nas moedas de ouro do rei Ezana).',
    successorCountryIds: ['ETH', 'ERI', 'DJI', 'SDN', 'YEM'],
    historicalRivals: ['Reino Himiarita (Arábia do Sul)', 'Reino de Kush (Meroé)', 'Império Sassânida'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Mercantil (Negusa Nagast)', currencyPt: 'Moedas axumitas de ouro, prata e bronze' },
    landmark: ['Campo de Estelas (Obeliscos) de Axum', 'Monólitos funerários reais de granito esculpidos no século IV d.C. imitando edifícios de vários andares com portas e janelas falsas, atingindo até 24–33 metros.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Obelisk_of_Axum_Ethiopia.jpg/800px-Obelisk_of_Axum_Ethiopia.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Reino de Axum?',
        optionsPt: [
          'Foi uma grande potência comercial entre o Império Romano e a Índia pelo porto de Adúlis no Mar Vermelho, o primeiro reino da África Subsaariana a cunhar moedas próprias de ouro e a adotar o cristianismo sob o Rei Ezana no século IV.',
          'Ficava localizado na costa atlântica de Angola.',
          'Não possuía escrita nem monumentos de pedra.',
          'Foi fundado no século XVIII.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'O profeta persa Mani (século III d.C.) listou Axum como uma das quatro grandes superpotências do mundo de seu tempo, ao lado de quais outros três impérios?',
        optionsPt: ['Roma, Pérsia e China', 'Inca, Asteca e Mali', 'Inglaterra, França e Rússia', 'Esparta, Tebas e Tróia'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual obelisco real axumita de 24 metros e 160 toneladas, levado para Roma pelas tropas italianas em 1937, foi devolvido e reerguido em seu local original em Axum entre 2005 e 2008?',
        optionsPt: ['Obelisco de Axum (Estela do Rei Ezana)', 'Agulha de Cleópatra', 'Pilar de Heliodoro', 'Coluna de Trajano'],
        correctIndex: 0
      }
    }
  },

  // ================= IDADE MÉDIA (10) =================
  {
    id: 'imperio-bizantino',
    namePt: 'Império Bizantino',
    aliases: ['Império Romano do Oriente', 'Basileia Rhomaion', 'Bizâncio', 'Imperio Bizantino'],
    era: 'Idade Média', startYear: 395, endYear: 1453, difficulty: 'facil',
    capital: 'Constantinopla', capitalCoords: [41.0082, 28.9784],
    fallbackColors: ['#991b1b', '#eab308'],
    emblemDescription: 'Águia bicéfala imperial dourada da dinastia Paleólogo e a cruz tetragramática dourada cercada por quatro letras Beta ("Rei dos Reis, Reinando sobre os Reis").',
    successorCountryIds: ['GRC', 'TUR', 'BGR', 'CYP', 'MKD', 'SRB', 'ALB', 'ITA'],
    historicalRivals: ['Império Sassânida', 'Califados Omíada e Abássida', 'Primeiro Império Búlgaro', 'Império Otomano'],
    governmentAndCurrency: { governmentPt: 'Autocracia Imperial Cristã Ortodoxa (Basileu)', currencyPt: 'Sólido / Nomisma (Hipérpiro) de ouro' },
    landmark: ['Basílica de Santa Sofia (Hagia Sophia) e Muralhas Teodosianas', 'Catedral imperial inaugurada por Justiniano I em 537 d.C., cuja imensa cúpula pendente revolucionou a arquitetura mundial por um milênio.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Hagia_Sophia_Mars_2013.jpg/800px-Hagia_Sophia_Mars_2013.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Bizantino?',
        optionsPt: [
          'Seus habitantes chamavam a si mesmos de "Romanos" (Rhomaioi), preservaram o direito romano e a literatura clássica grega por mais de mil anos após a queda de Roma Ocidental até a tomada de Constantinopla em 1453.',
          'Desapareceu completamente no século V junto com Rômulo Augusto.',
          'Teve Atenas como única capital durante toda a sua existência.',
          'Falava exclusivamente o árabe como língua litúrgica.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual misteriosa arma incendiária naval bizantina era lançada por sifões e continuava queimando mesmo sobre a superfície da água do mar, salvando Constantinopla de vários cercos?',
        optionsPt: ['Fogo Grego', 'Pólvora branca', 'Balista a vapor', 'Torpedo de bronze'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual grande compilação jurídica ordenada pelo imperador Justiniano I no século VI tornou-se a base fundamental do Direito Civil moderno na Europa e na América Latina?',
        optionsPt: ['Corpus Juris Civilis (Código de Justiniano)', 'Lei Sálica', 'Código de Manu', 'Assises de Jerusalém'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-mongol',
    namePt: 'Império Mongol',
    aliases: ['Yekhe Mongol Ulus', 'Grande Império Mongol', 'Imperio Mongol'],
    era: 'Idade Média', startYear: 1206, endYear: 1368, difficulty: 'facil',
    capital: 'Karakorum / Khanbaliq', capitalCoords: [47.1975, 102.8464],
    fallbackColors: ['#1d4ed8', '#facc15'],
    emblemDescription: 'Emblema dourado celestial composto pela chama tripla, o sol e a lua crescente sobre campo azul eterno (Kök Tengri).',
    successorCountryIds: ['MNG', 'CHN', 'RUS', 'KAZ', 'UZB', 'IRN', 'KOR', 'UKR', 'IRQ'],
    historicalRivals: ['Dinastia Song', 'Império Corásmio', 'Sultanato Mameluco do Egito', 'Xogunato Kamakura'],
    governmentAndCurrency: { governmentPt: 'Khaganato Imperial Confederado (Kurultai e código Yassa)', currencyPt: 'Lingotes de prata Sukhe, Balish e papel-moeda Chao (Yuan)' },
    landmark: ['Ruínas da Capital Imperial de Karakorum (Vale de Orkhon)', 'Centro cosmopolita do século XIII erguido por Ögedei Khan nas estepes mongóis, visitado por embaixadores de toda a Eurásia.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Erdene_Zuu_Monastery_Karakorum.jpg/800px-Erdene_Zuu_Monastery_Karakorum.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Mongol?',
        optionsPt: [
          'Cobrindo cerca de 24 milhões de km² do Pacífico à Europa Central, foi o maior império em território terrestre contínuo da história e conectou o comércio euroasiático sob a "Pax Mongolica".',
          'Foi o maior império marítimo ultramarino das Américas.',
          'Conquistou com sucesso o arquipélago do Japão em 1281.',
          'Proibia completamente o comércio na Rota da Seda.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chamava o ultraeficiente sistema imperial mongol de estações postais de revezamento de cavalos que cruzava milhares de quilômetros em poucos dias?',
        optionsPt: ['Yam (Örtöö)', 'Chasqui andino', 'Pony Express', 'Cursus Publicus'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Em quais duas ocasiões (1274 e 1281) grandes frotas enviadas por Kublai Khan para invadir o Japão foram destruídas por tufões batizados pelos japoneses de "Kamikaze" (Vento Divino)?',
        optionsPt: ['Tentativas de invasão mongol da Baía de Hakata (Kyushu)', 'Batalha de Ain Jalut', 'Cerco de Bagdá', 'Batalha do Rio Kalka'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'califado-abassida',
    namePt: 'Califado Abássida',
    aliases: ['Império Abássida', 'Dinastia Abássida'],
    era: 'Idade Média', startYear: 750, endYear: 1258, difficulty: 'medio',
    capital: 'Bagdá', capitalCoords: [33.3486, 44.3353],
    fallbackColors: ['#111827', '#eab308'],
    emblemDescription: 'O Estandarte Negro (Al-Raya al-Sawda) adornado com estrela octogonal dourada e medalhão caligráfico cúfico.',
    successorCountryIds: ['IRQ', 'IRN', 'SYR', 'SAU', 'EGY', 'JOR', 'TUN', 'UZB'],
    historicalRivals: ['Império Bizantino', 'Emirado/Califado Omíada de Córdoba', 'Califado Fatímida', 'Império Mongol'],
    governmentAndCurrency: { governmentPt: 'Califado Islâmico Sunita com Vizirado', currencyPt: 'Dinar abássida de ouro e Dirham de prata' },
    landmark: ['Cidade Redonda de Bagdá e Grande Mesquita Espiral de Samarra', 'Capital circular planejada pelo califa Al-Mansur em 762 d.C. e o icônico minarete helicoidal Malwiya de 52 metros em Samarra.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Great_Mosque_of_Samarra_Spiral_Minaret.jpg/800px-Great_Mosque_of_Samarra_Spiral_Minaret.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Califado Abássida?',
        optionsPt: [
          'Protagonizou a Era de Ouro Islâmica a partir de Bagdá (sob califas como Harun al-Rashid e Al-Ma’mun), traduzindo obras gregas, persas e indianas e impulsionando a álgebra, a óptica, a medicina e a astronomia.',
          'Teve Córdoba, na Espanha, como sua capital principal.',
          'Caiu diante das legiões de Júlio César em 44 a.C.',
          'Não utilizava o papel em suas bibliotecas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual matemático da Casa da Sabedoria na Bagdá abássida escreveu o tratado "Al-Jabr", obra que deu origem às palavras modernas "Álgebra" e "Algoritmo"?',
        optionsPt: ['Muhammad ibn Musa al-Khwarizmi', 'Euclides', 'Arquimedes', 'Fibonacci'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual acontecimento catastrófico em fevereiro de 1258 pôs fim ao Califado Abássida sediado em Bagdá?',
        optionsPt: [
          'O cerco e saque de Bagdá pelos exércitos mongóis comandados por Hulagu Khan.',
          'A Primeira Cruzada.',
          'A erupção de um vulcão na Mesopotâmia.',
          'A invasão de Alexandre, o Grande.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-mali',
    namePt: 'Império Mali',
    aliases: ['Manden Kurufaba', 'Império do Mali', 'Imperio Mali'],
    era: 'Idade Média', startYear: 1235, endYear: 1670, difficulty: 'medio',
    capital: 'Niani / Tombuctu', capitalCoords: [11.3833, -8.3833],
    fallbackColors: ['#b91c1c', '#facc15'],
    emblemDescription: 'Estandarte imperial carmesim com retângulo dourado central e coroa real do Mansa (conforme documentado no Atlas Catalão de 1375).',
    successorCountryIds: ['MLI', 'SEN', 'GMB', 'GIN', 'GNB', 'MRT'],
    historicalRivals: ['Reino de Sosso', 'Império Songhai', 'Incursões Mossi e Tuaregues'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Federada (Mansa e assembleia Gbara)', currencyPt: 'Pó e barras de ouro, sal-gema e conchas de cauri' },
    landmark: ['Mesquita e Universidade de Sankoré em Tombuctu', 'Centro universitário medieval em terra batida que reuniu centenas de milhares de manuscritos de astronomia, direito, medicina e história na África Ocidental.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sankore_Mosque_Timbuktu_Mali.jpg/800px-Sankore_Mosque_Timbuktu_Mali.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Mali?',
        optionsPt: [
          'Controlava as riquíssimas minas de ouro de Bambuk e Bure e as rotas transaarianas de sal, sendo imortalizado no Atlas Catalão europeu de 1375 com Mansa Musa segurando uma pepita de ouro.',
          'Ficava localizado no Vale do Rift, na África Oriental.',
          'Não possuía cidades nem bibliotecas escritas.',
          'Foi fundado no século XIX.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Quem fundou o Império Mali após vencer a Batalha de Kirina em 1235 e promulgou a oral Carta de Kurukan Fuga, celebrada como uma das mais antigas declarações de direitos sociais do mundo?',
        optionsPt: ['Sundiata Keita ("O Príncipe Leão")', 'Shaka Zulu', 'Osei Tutu', 'Cetshwayo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como são chamados tradicionalmente os historiadores, músicos e poetas orais da África Ocidental que preservaram por sete séculos a memória épica do Império Mali?',
        optionsPt: ['Griots (Djeli)', 'Trovadores provençais', 'Skalds nórdicos', 'Druidas'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'republica-de-veneza',
    namePt: 'República de Veneza',
    aliases: ['Sereníssima República de Veneza', 'La Serenissima', 'Republica de Veneza'],
    era: 'Idade Média', startYear: 697, endYear: 1797, difficulty: 'medio',
    capital: 'Veneza', capitalCoords: [45.434, 12.3388],
    fallbackColors: ['#b91c1c', '#eab308'],
    emblemDescription: 'O Leão Alado dourado de São Marcos com auréola segurando o Evangelho aberto com a inscrição latina "Pax Tibi Marce Evangelista Meus" sobre campo carmesim.',
    successorCountryIds: ['ITA', 'HRV', 'SVN', 'GRC', 'CYP'],
    historicalRivals: ['República de Gênova', 'Império Otomano', 'Império Bizantino', 'Liga de Cambrai'],
    governmentAndCurrency: { governmentPt: 'República Aristocrática Mercantil liderada por um Doge vitalício eleito', currencyPt: 'Ducado de ouro veneziano (Zecchino) e Grosso de prata' },
    landmark: ['Palácio Ducal, Praça de São Marcos e Arsenal de Veneza', 'Sede gótica rosada dos Doges na laguna veneziana e o Arsenal naval, primeiro grande complexo pré-industrial de montagem em série de galés da Europa.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Doges_Palace_Venice_Italy.jpg/800px-Doges_Palace_Venice_Italy.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a República de Veneza?',
        optionsPt: [
          'Durou de forma independente por exatamente 1.100 anos (697–1797), dominando o comércio marítimo de especiarias e seda entre o Oriente e a Europa através de feitorias na Dalmácia, Creta e Chipre.',
          'Era uma monarquia hereditária governada pelos reis de Nápoles.',
          'Não possuía frota naval própria.',
          'Foi extinta na Primeira Guerra Mundial em 1918.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Para evitar epidemias trazidas por navios mercantes durante a Peste Negra no século XIV–XV, qual medida sanitária e palavra moderna nasceu nos portos de Veneza (e Ragusa/Dubrovnik)?',
        optionsPt: ['Quarentena (de "quarantena", isolamento de 40 dias na ilha do Lazzaretto)', 'Vacinação a vapor', 'Pasteurização', 'Antibiótico'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quem pôs fim aos onze séculos de independência da Sereníssima República de Veneza em maio de 1797, cedendo-a depois à Áustria pelo Tratado de Campo Formio?',
        optionsPt: ['Napoleão Bonaparte', 'Otto von Bismarck', 'Filipe II da Espanha', 'Solimão, o Magnífico'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'califado-omiada',
    namePt: 'Califado Omíada',
    aliases: ['Império Omíada', 'Dinastia Omíada de Damasco'],
    era: 'Idade Média', startYear: 661, endYear: 750, difficulty: 'dificil',
    capital: 'Damasco', capitalCoords: [33.5116, 36.3065],
    fallbackColors: ['#f8fafc', '#15803d'],
    emblemDescription: 'Estandarte branco puro dinástico de Muawiya adornado com crescente verde-esmeralda de Damasco e moldura geométrica.',
    successorCountryIds: ['SYR', 'ESP', 'PRT', 'MAR', 'DZA', 'TUN', 'EGY', 'IRQ', 'IRN', 'SAU', 'PAK'],
    historicalRivals: ['Império Bizantino', 'Reino Visigótico', 'Reino Franco', 'Canaato Turgesh'],
    governmentAndCurrency: { governmentPt: 'Califado Dinástico Hereditário', currencyPt: 'Dinar omíada epigráfico de ouro e Dirham de prata' },
    landmark: ['Grande Mesquita dos Omíadas em Damasco e Cúpula da Rocha', 'Santuário monumental de mosaicos dourados do início do século VIII em Damasco e o octógono dourado erguido por Abd al-Malik em Jerusalém (691 d.C.).', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Umayyad_Mosque_Damascus_courtyard.jpg/800px-Umayyad_Mosque_Damascus_courtyard.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Califado Omíada?',
        optionsPt: [
          'Com capital em Damasco, formou um dos maiores impérios da história mundial, estendendo-se simultaneamente desde Lisboa e os Pireneus (Al-Andalus) até a Ásia Central e o rio Indo.',
          'Ficou restrito apenas à cidade de Meca.',
          'Nunca atravessou o Estreito de Gibraltar.',
          'Existiu apenas depois das Cruzadas do século XIII.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Após a queda de Damasco para os Abássidas em 750, o príncipe sobrevivente Abd al-Rahman I refugiou-se na Península Ibérica e fundou um próspero Estado independente com capital em qual cidade?',
        optionsPt: ['Córdoba', 'Paris', 'Veneza', 'Atenas'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual reforma administrativa fundamental o califa omíada Abd al-Malik ibn Marwan realizou no final do século VII para unificar um império tão vasto?',
        optionsPt: [
          'Tornou o árabe a língua oficial da burocracia estatal e cunhou as primeiras moedas puramente epigráficas islâmicas, substituindo moedas bizantinas e sassânidas.',
          'Adotou o latim nos tribunais.',
          'Transferiu a capital para Pequim.',
          'Aboliu as rotas de caravanas.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-carolingio',
    namePt: 'Império Carolíngio',
    aliases: ['Império de Carlos Magno', 'Império Franco', 'Imperio Carolingio'],
    era: 'Idade Média', startYear: 800, endYear: 888, difficulty: 'medio',
    capital: 'Aachen (Aquisgrano)', capitalCoords: [50.7746, 6.0839],
    fallbackColors: ['#1e3a8a', '#dc2626'],
    emblemDescription: 'Oriflama real azul e vermelha carregada com a cruz dourada e o monograma cruciforme "Karolus" de Carlos Magno.',
    successorCountryIds: ['FRA', 'DEU', 'BEL', 'NLD', 'LUX', 'CHE', 'ITA', 'AUT'],
    historicalRivals: ['Emirado de Córdoba', 'Canaato Ávaro', 'Incursões Vikings Escandinavas', 'Império Bizantino (disputa de título)'],
    governmentAndCurrency: { governmentPt: 'Monarquia Imperial Feudal dividida em Condados e Marcas', currencyPt: 'Denário carolíngio de prata (sistema libra-soldo-dinheiro)' },
    landmark: ['Capela Palatina da Catedral de Aachen (Aquisgrano)', 'Octógono monumental inspirado em Ravena erguido por Carlos Magno por volta de 796 d.C., onde está seu trono de mármore.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Aachen_Cathedral_Palatine_Chapel.jpg/800px-Aachen_Cathedral_Palatine_Chapel.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Carolíngio?',
        optionsPt: [
          'Coroado no Natal do ano 800 em Roma, Carlos Magno reuniu sob um só cetro a maior parte da Europa Ocidental pela primeira vez desde o Império Romano e promoveu o Renascimento Carolíngio.',
          'Conquistou toda a Inglaterra e o Egito.',
          'Usava a imprensa de tipos móveis para publicar jornais.',
          'Teve Madri como sua capital imperial.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual legado caligráfico desenvolvido nos scriptoria monásticos carolíngios sob Alcuíno de York tornou a escrita clara, legível e inspirou diretamente as letras minúsculas modernas?',
        optionsPt: ['Minúscula carolíngia', 'Escrita cuneiforme', 'Alfabeto glagolítico', 'Hierático cursivo'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual tratado assinado em 843 pelos três netos de Carlos Magno dividiu o Império Carolíngio em três reinos, lançando as sementes geográficas da futura França e da futura Alemanha?',
        optionsPt: ['Tratado de Verdun', 'Tratado de Vestfália', 'Tratado de Utrecht', 'Tratado de Tordesilhas'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'sacro-imperio-romano-germanico',
    namePt: 'Sacro Império Romano-Germânico',
    aliases: ['Sacro Império Romano', 'Primeiro Reich', 'Sacro Imperio Romano-Germanico'],
    era: 'Idade Média', startYear: 962, endYear: 1806, difficulty: 'facil',
    capital: 'Aachen / Frankfurt / Viena / Regensburg', capitalCoords: [49.0134, 12.1016],
    fallbackColors: ['#facc15', '#111827'],
    emblemDescription: 'Escudo imperial ouro brilhante carregado com a Águia Bicéfala Negra (Reichsadler) nimbada de auréolas com bicos e garras vermelhas.',
    successorCountryIds: ['DEU', 'AUT', 'CZE', 'CHE', 'NLD', 'BEL', 'LUX', 'ITA', 'SVN'],
    historicalRivals: ['Reino da França', 'Império Otomano', 'Papado (Questão das Investiduras)', 'Império Sueco'],
    governmentAndCurrency: { governmentPt: 'Monarquia Eletiva Confederada (Príncipes-Eleitores e Dieta Imperial)', currencyPt: 'Táler imperial de prata (Reichstaler) e Florim de ouro' },
    landmark: ['Catedral Imperial de Speyer e Castelo de Nuremberg', 'Panteão românico dos imperadores sálios no Reno e a fortaleza imperial onde eram guardadas as Insígnias e a Coroa do Sacro Império.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Nuremberg_Imperial_Castle.jpg/800px-Nuremberg_Imperial_Castle.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Sacro Império Romano-Germânico?',
        optionsPt: [
          'Fundado por Oto I em 962, não era um Estado unitário centralizado, mas uma complexa confederação de centenas de ducados, principados, bispados e cidades livres onde o imperador era eleito.',
          'Tinha Roma como sua única capital administrativa no século XVIII.',
          'Era governado hereditariamente pelos reis da Inglaterra.',
          'Foi dissolvido na Primeira Guerra Mundial em 1918.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual decreto constitucional promulgado por Carlos IV em 1356 fixou o colégio de sete Príncipes-Eleitores encarregados de escolher o Imperador?',
        optionsPt: ['Bula Dourada de 1356', 'Édito de Nantes', 'Paz de Augsburgo', 'Pragmática Sanção'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Por que o último imperador Francisco II abdicou e dissolveu formalmente o Sacro Império Romano-Germânico em agosto de 1806, após 844 anos de existência?',
        optionsPt: [
          'Após a derrota na Batalha de Austerlitz e a criação da Confederação do Reno por Napoleão Bonaparte, evitando que Napoleão reivindicasse a coroa imperial.',
          'Devido à unificação alemã liderada pela Prússia.',
          'Por causa da Reforma Protestante.',
          'Para fundar a União Europeia.'
        ],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-khmer',
    namePt: 'Império Khmer',
    aliases: ['Império de Angkor', 'Kambujadesa', 'Imperio Khmer'],
    era: 'Idade Média', startYear: 802, endYear: 1431, difficulty: 'medio',
    capital: 'Angkor (Yasodharapura)', capitalCoords: [13.4125, 103.867],
    fallbackColors: ['#991b1b', '#eab308'],
    emblemDescription: 'Silhueta dourada das três torres em botão de lótus de Angkor Wat sobre campo vermelho-real com moldura de ouro.',
    successorCountryIds: ['KHM', 'THA', 'LAO', 'VNM'],
    historicalRivals: ['Reino de Champa', 'Reino de Ayutthaya', 'Dai Viet'],
    governmentAndCurrency: { governmentPt: 'Monarquia Divina Hindu-Budista (Devaraja)', currencyPt: 'Trocas de arroz, tecidos, ouro e prata pesada em lingotes' },
    landmark: ['Templo de Bayon em Angkor Thom e Angkor Wat', 'As 54 torres góticas esculpidas com mais de 200 serenos rostos gigantes de pedra sorridentes de Jayavarman VII no coração de Angkor Thom.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Bayon_Temple_Angkor_Thom.jpg/800px-Bayon_Temple_Angkor_Thom.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Khmer?',
        optionsPt: [
          'Sua capital, a Grande Angkor, foi a mais extensa metrópole pré-industrial do mundo em área urbana (cerca de 1.000 km²), sustentada por uma colossal rede hidráulica de reservatórios (barays) e canais.',
          'Ficava localizado nas ilhas de Java e Bali.',
          'Construía seus templos apenas em gelo e bambu descartável.',
          'Nunca entrou em contato com o hinduísmo nem com o budismo.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como eram chamados os gigantescos reservatórios retangulares artificiais de água (de até 8 km de comprimento) construídos pelos engenheiros do Império Khmer para garantir até três colheitas anuais de arroz?',
        optionsPt: ['Barays', 'Qanats', 'Chinampas', 'Pôlderes'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual rei fundador proclamou em 802 d.C. no Monte Kulen a independência de Kambujadesa e o culto do "Devaraja" (rei-deus), dando início ao Império Khmer?',
        optionsPt: ['Jayavarman II', 'Kublai Khan', 'Ashoka', 'Anawrahta'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'uniao-de-kalmar',
    namePt: 'União de Kalmar',
    aliases: ['Reinos Unidos de Kalmar', 'Uniao de Kalmar'],
    era: 'Idade Média', startYear: 1397, endYear: 1523, difficulty: 'dificil',
    capital: 'Copenhague / Kalmar', capitalCoords: [55.6761, 12.5683],
    fallbackColors: ['#facc15', '#dc2626'],
    emblemDescription: 'Três coroas reais douradas sobre escudo carmesim e a Cruz Nórdica vermelha sobre campo amarelo-ouro de Érico da Pomerânia.',
    successorCountryIds: ['DNK', 'NOR', 'SWE', 'FIN', 'ISL'],
    historicalRivals: ['Liga Hanseática', 'Condado de Holstein', 'Grão-Ducado de Moscou'],
    governmentAndCurrency: { governmentPt: 'União Pessoal Monárquica dos Três Reinos Escandinavos', currencyPt: 'Marco dinamarquês, Penning e Schilling de prata' },
    landmark: ['Castelo de Kalmar na Suécia', 'Fortaleza costeira medieval e renascentista às margens do Estreito de Kalmar onde foi firmado o tratado de união nórdica em junho de 1397.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Kalmar_Castle_Sweden.jpg/800px-Kalmar_Castle_Sweden.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre a União de Kalmar?',
        optionsPt: [
          'Uniu sob um único monarca os três reinos da Dinamarca, Noruega e Suécia (incluindo Finlândia, Islândia, Groenlândia e Ilhas Faroé) por mais de um século para contrabalançar a Liga Hanseática alemã.',
          'Unificou apenas a Suécia e a Rússia.',
          'Foi criada por Napoleão em 1810.',
          'Tinha Reykjavik como sua capital permanente.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual extraordinária soberana e estrategista política arquitetou e governou de fato a União de Kalmar em 1397, unindo toda a Escandinávia?',
        optionsPt: ['Rainha Margarida I da Dinamarca', 'Rainha Cristina da Suécia', 'Catarina, a Grande', 'Isabel de Castela'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual episódio sangrento ordenado pelo rei Cristiano II em novembro de 1520 contra a nobreza sueca desencadeou a rebelião de Gustavo Vasa e a saída definitiva da Suécia da União de Kalmar em 1523?',
        optionsPt: ['Banho de Sangue de Estocolmo', 'Defenestração de Praga', 'Noite de São Bartolomeu', 'Cerco de Visby'],
        correctIndex: 0
      }
    }
  },

  // ================= ERA MODERNA — Primeiros 5 (de 10) =================
  {
    id: 'imperio-otomano',
    namePt: 'Império Otomano',
    aliases: ['Sublime Estado Otomano', 'Devlet-i Aliyye-i Osmaniyye', 'Imperio Otomano'],
    era: 'Era Moderna', startYear: 1299, endYear: 1922, difficulty: 'facil',
    capital: 'Constantinopla (Istambul)', capitalCoords: [41.0082, 28.9784],
    fallbackColors: ['#dc2626', '#ffffff'],
    emblemDescription: 'Crescente lunar e estrela dourados sobre campo vermelho encimados pela caligrafia imperial Tughra do Sultão, troféu de armas, balança e ordens imperiais.',
    successorCountryIds: ['TUR', 'GRC', 'BGR', 'SRB', 'ROU', 'SYR', 'IRQ', 'EGY', 'LBN', 'JOR'],
    historicalRivals: ['Monarquia de Habsburgo (Áustria)', 'Império Safávida (Pérsia)', 'República de Veneza', 'Império Russo'],
    governmentAndCurrency: { governmentPt: 'Sultanato e Califado Imperial (Sublime Porta e Grão-Vizir)', currencyPt: 'Akçe de prata, Sultani de ouro e Kurus / Lira otomana' },
    landmark: ['Palácio de Topkapi e Mesquita de Süleymaniye', 'Complexo palaciano sobre o Corno de Ouro e o Bósforo de onde os sultões governaram três continentes e a obra-prima do arquiteto Mimar Sinan.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Topkapi_Palace_Istanbul.jpg/800px-Topkapi_Palace_Istanbul.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Otomano?',
        optionsPt: [
          'Durou mais de seis séculos (1299–1922) conectando Sudeste Europeu, Oriente Médio e Norte da África, atingindo seu auge clássico no século XVI sob Solimão, o Magnífico ("o Legislador").',
          'Nunca conquistou territórios no continente europeu.',
          'Foi dissolvido antes da Revolução Francesa.',
          'Tinha Ancara como sua capital imperial no século XVII.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chamava o corpo de infantaria de elite permanente do exército otomano, um dos primeiros exércitos profissionais com armas de fogo e uniforme regular da Europa moderna?',
        optionsPt: ['Janízaros', 'Samurais', 'Mamelucos do Indo', 'Mosqueteiros Reais'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual jovem sultão otomano de 21 anos conquistou Constantinopla em 29 de maio de 1453, encerrando o Império Bizantino e transformando a cidade na nova capital imperial?',
        optionsPt: ['Mehmed II, o Conquistador', 'Osman I', 'Selim III', 'Bayezid I'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-inca',
    namePt: 'Império Inca',
    aliases: ['Tawantinsuyo', 'Império dos Quatro Cantos', 'Imperio Inca'],
    era: 'Era Moderna', startYear: 1438, endYear: 1533, difficulty: 'facil',
    capital: 'Cusco', capitalCoords: [-13.532, -71.9675],
    fallbackColors: ['#b45309', '#facc15'],
    emblemDescription: 'O disco radiante dourado do deus-sol Inti cercado pelas sete faixas cromáticas do arco-íris andino (Unancha de Cusco).',
    successorCountryIds: ['PER', 'BOL', 'ECU', 'CHL', 'ARG', 'COL'],
    historicalRivals: ['Confederação Chanca', 'Reino de Chimor (Chimú)', 'Conquistadores Espanhóis'],
    governmentAndCurrency: { governmentPt: 'Monarquia Teocrática Andina dividida em Quatro Suyos (Sapa Inca)', currencyPt: 'Economia de reciprocidade estatal (Mita) sem moeda cunhada' },
    landmark: ['Fortaleza de Sacsayhuamán em Cusco e Machu Picchu', 'Colossais muralhas em zigue-zague com blocos megalíticos de calcário de mais de 100 toneladas encaixados com precisão milimétrica acima de Cusco.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Machu_Picchu%2C_Peru.jpg/800px-Machu_Picchu%2C_Peru.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Inca?',
        optionsPt: [
          'Chamado em quíchua de "Tawantinsuyo" ("As Quatro Regiões Unidas"), foi o maior império da América pré-colombiana, interligado por cerca de 40.000 km de estradas pavimentadas nos Andes (Qhapaq Ñan).',
          'Baseava seu transporte terrestre em carruagens puxadas por cavalos e rodas de ferro.',
          'Ficava localizado na Península de Yucatán, no México.',
          'Utilizava papel impresso para contabilidade.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chamava o sofisticado sistema inca de cordões de lã ou algodão coloridos com nós posicionais usado para registrar censos, estoques e tributos?',
        optionsPt: ['Quipu (Khipu)', 'Ábaco de bronze', 'Papiro hierático', 'Códice de casca'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual governante (Sapa Inca) transformou a partir de 1438 o pequeno reino de Cusco no grandioso Império Tawantinsuyo e ordenou a construção de Machu Picchu?',
        optionsPt: ['Pachacuti Inca Yupanqui', 'Moctezuma II', 'Pacal, o Grande', 'Lautaro'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-asteca',
    namePt: 'Império Asteca',
    aliases: ['Tríplice Aliança Mexica', 'Império Mexica', 'Imperio Asteca'],
    era: 'Era Moderna', startYear: 1428, endYear: 1521, difficulty: 'facil',
    capital: 'Tenochtitlán', capitalCoords: [19.4342, -99.1314],
    fallbackColors: ['#0f766e', '#dc2626'],
    emblemDescription: 'Águia real mexica sobre o cacto florido (tenochtli) na ilhota do Lago Texcoco em ouro e turquesa.',
    successorCountryIds: ['MEX'],
    historicalRivals: ['Confederação de Tlaxcala', 'Império Purépecha (Tarasco)', 'Conquistadores Espanhóis'],
    governmentAndCurrency: { governmentPt: 'Hegemonia Imperial Tributária da Tríplice Aliança (Huey Tlatoani)', currencyPt: 'Sementes de cacau, mantas de algodão (quachtli) e canudos de pó de ouro' },
    landmark: ['Templo Mayor de México-Tenochtitlán', 'Grande pirâmide dupla dedicada a Huitzilopochtli e Tlaloc no centro da metrópole lacustre construída sobre ilhas e pontes-calçadas no Lago Texcoco.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Templo_Mayor_Mexico_City.jpg/800px-Templo_Mayor_Mexico_City.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Asteca?',
        optionsPt: [
          'Nascido da Tríplice Aliança entre Tenochtitlán, Texcoco e Tlacopan, tinha em Tenochtitlán uma metrópole lacustre de cerca de 200.000 habitantes (maior que quase todas as cidades europeias de 1519) abastecida por aquedutos e ilhas agrícolas (chinampas).',
          'Ficava localizado na Cordilheira dos Andes, no Peru.',
          'Fundia espadas e armaduras pesadas de aço temperado.',
          'Não cobrava tributos de cidades vizinhas.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual produto agrícola valiosíssimo na Mesoamérica asteca servia simultaneamente como base de uma bebida nobre espumante ("xocolatl") e como moeda divisionária no comércio dos mercados?',
        optionsPt: ['Sementes (amêndoas) de cacau', 'Grãos de café arábica', 'Canela do Ceilão', 'Pimenta-do-reino'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Como eram chamadas as engenhosas ilhas artificiais retangulares altamente férteis construídas pelos astecas sobre as águas rasas do Lago Texcoco para produzir múltiplas safras por ano?',
        optionsPt: ['Chinampas ("jardins flutuantes")', 'Terraços de arroz', 'Barays', 'Pôlderes salgados'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-portugues',
    namePt: 'Império Português',
    aliases: ['Império Ultramarino Português', 'Ultramar Português', 'Imperio Portugues'],
    era: 'Era Moderna', startYear: 1415, endYear: 1999, difficulty: 'facil',
    capital: 'Lisboa (e Rio de Janeiro, 1808–1821)', capitalCoords: [38.7078, -9.1366],
    fallbackColors: ['#f8fafc', '#1d4ed8'],
    emblemDescription: 'Escudo real branco com as cinco quinas azuis carregadas de besantes de prata, bordadura vermelha de castelos dourados e coroa real sobre a esfera armilar.',
    successorCountryIds: ['PRT', 'BRA', 'AGO', 'MOZ', 'CPV', 'GNB', 'STP', 'TLS'],
    historicalRivals: ['Império Otomano (no Índico)', 'Companhia Neerlandesa das Índias (VOC/WIC)', 'Império Espanhol (pré-Tordesilhas)', 'Sultanato de Omã'],
    governmentAndCurrency: { governmentPt: 'Monarquia Pluricontinental (Conselho Ultramarino e Vice-Reinos)', currencyPt: 'Real português (Réis), Cruzado de ouro e Escudo' },
    landmark: ['Mosteiro dos Jerónimos em Lisboa e Fortaleza de Goa / Ilha de Moçambique', 'Monumento manuelino financiado pelo imposto da pimenta da Carreira da Índia, onde repousa Vasco da Gama.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/800px-Torre_Bel%C3%A9m_April_2009-4a.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Português?',
        optionsPt: [
          'Iniciado com a tomada de Ceuta em 1415 e encerrado com a transferência de Macau em 1999, foi o primeiro e o mais longevo dos impérios coloniais marítimos globais europeus, e o único a transferir sua capital régia para a América (Rio de Janeiro, em 1808).',
          'Nunca estabeleceu entrepostos na Ásia nem no Japão.',
          'Chegou à Índia navegando pelo Canal de Suez em 1498.',
          'Encerrou todas as suas colônias em 1822.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Qual acordo diplomático assinado em junho de 1494 estabeleceu um meridiano a 370 léguas a oeste de Cabo Verde para dividir as zonas de navegação e conquista entre Portugal e Castela?',
        optionsPt: ['Tratado de Tordesilhas', 'Tratado de Methuen', 'Tratado de Badajoz', 'Paz de Utrecht'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Qual navegador português contornou o Cabo da Boa Esperança e desembarcou em Calecute em maio de 1498, abrindo pela primeira vez a rota marítima direta entre a Europa e a Índia?',
        optionsPt: ['Vasco da Gama', 'Pedro Álvares Cabral', 'Gil Eanes', 'Diogo Cão'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'imperio-espanhol',
    namePt: 'Império Espanhol',
    aliases: ['Monarquia Hispânica', 'Império Ultramarino Espanhol', 'Imperio Espanhol'],
    era: 'Era Moderna', startYear: 1492, endYear: 1898, difficulty: 'facil',
    capital: 'Madri', capitalCoords: [40.4168, -3.7038],
    fallbackColors: ['#ffffff', '#dc2626'],
    emblemDescription: 'A Cruz de Borgonha (aspa vermelha nodosa sobre campo branco) e o brasão real ladeado pelas Colunas de Hércules com o lema "Plus Ultra".',
    successorCountryIds: ['ESP', 'MEX', 'COL', 'PER', 'ARG', 'CHL', 'VEN', 'BOL', 'CUB', 'PHL'],
    historicalRivals: ['Império Britânico', 'Reino da França', 'Império Otomano', 'Províncias Unidas dos Países Baixos'],
    governmentAndCurrency: { governmentPt: 'Monarquia Polissinodal dividida em Vice-Reinos e Capitanias-Gerais', currencyPt: 'Real de a Ocho (Peso de prata espanhol) e Escudo de ouro' },
    landmark: ['Real Mosteiro de San Lorenzo de El Escorial e Fortaleza de Cartagena das Índias', 'Complexo palaciano austero de Filipe II perto de Madri e as muralhas colossais que protegiam a frota da prata no Caribe.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/El_Escorial_Spain.jpg/800px-El_Escorial_Spain.jpg'],
    trivia: {
      facts: {
        questionPt: 'Qual destas afirmações é VERDADEIRA sobre o Império Espanhol?',
        optionsPt: [
          'Ficou célebre no século XVI pela frase "o império onde o sol nunca se põe", conectando as Américas, a Europa e as Filipinas (pelo Galeão de Manila) e fazendo da moeda "Real de a Ocho" a primeira divisa comercial global.',
          'Nunca possuiu colônias na Ásia ou no Pacífico.',
          'Perdeu o México e o Peru já no século XVI.',
          'Tinha Barcelona como sede permanente da Casa de Contratação das Índias.'
        ],
        correctIndex: 0
      },
      general: {
        questionPt: 'Como se chamava a rota transpacífica anual (1565–1815) que ligava Acapulco (Nova Espanha/México) às Filipinas, trocando prata americana por porcelanas e sedas asiáticas?',
        optionsPt: ['Galeão de Manila (Nau da China)', 'Carreira de Bengala', 'Frota do Báltico', 'Expresso de Magalhães'],
        correctIndex: 0
      },
      history: {
        questionPt: 'Quais eram os dois vice-reinos originais criados pela Coroa Espanhola nas Américas no século XVI (antes da criação de Nova Granada e Rio da Prata no século XVIII)?',
        optionsPt: ['Vice-Reino da Nova Espanha e Vice-Reino do Peru', 'Vice-Reino de Cuba e Vice-Reino da Patagônia', 'Vice-Reino do Chile e da Flórida', 'Vice-Reino de Yucatán e de Quito'],
        correctIndex: 0
      }
    }
  }
];
