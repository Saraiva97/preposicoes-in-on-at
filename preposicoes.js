// Banco de dados de Preposições em Inglês (202 itens)
const PREPOSICOES_DATA = [
  {
    "preposition": "in",
    "category": "tempo (anos)",
    "sentence": "I was born ___ 1995.",
    "fullSentence": "I was born **in** 1995.",
    "translation": "Eu nasci em 1995.",
    "rule": "Anos fechados sempre usam **in** (dentro daquele ano)."
  },
  {
    "preposition": "in",
    "category": "tempo (meses)",
    "sentence": "Her birthday is ___ October.",
    "fullSentence": "Her birthday is **in** October.",
    "translation": "O aniversário dela é em outubro.",
    "rule": "Meses sozinhos (sem o dia) sempre usam **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (estações)",
    "sentence": "It snows a lot ___ winter.",
    "fullSentence": "It snows a lot **in** winter.",
    "translation": "Neva muito no inverno.",
    "rule": "Estações do ano (períodos longos) usam **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (partes do dia)",
    "sentence": "I always drink coffee ___ the morning.",
    "fullSentence": "I always drink coffee **in** the morning.",
    "translation": "Eu sempre tomo café de manhã.",
    "rule": "Partes do dia (*morning, afternoon, evening*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (partes do dia)",
    "sentence": "We have a meeting ___ the afternoon.",
    "fullSentence": "We have a meeting **in** the afternoon.",
    "translation": "Temos uma reunião à tarde.",
    "rule": "Use **in** com *the afternoon*."
  },
  {
    "preposition": "in",
    "category": "tempo (partes do dia)",
    "sentence": "She likes to read ___ the evening.",
    "fullSentence": "She likes to read **in** the evening.",
    "translation": "Ela gosta de ler à noite (fim de tarde/noite).",
    "rule": "Use **in** com *the evening* (diferente de *at night*)."
  },
  {
    "preposition": "in",
    "category": "tempo (décadas)",
    "sentence": "That song was famous ___ the 1980s.",
    "fullSentence": "That song was famous **in** the 1980s.",
    "translation": "Aquela música foi famosa nos anos 80.",
    "rule": "Décadas inteiras usam **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (séculos)",
    "sentence": "The castle was built ___ the 15th century.",
    "fullSentence": "The castle was built **in** the 15th century.",
    "translation": "O castelo foi construído no século XV.",
    "rule": "Séculos (grandes períodos) usam **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (prazo futuro)",
    "sentence": "The train leaves ___ ten minutes.",
    "fullSentence": "The train leaves **in** ten minutes.",
    "translation": "O trem sai em dez minutos.",
    "rule": "**In** + tempo indica daqui a quanto tempo algo vai acontecer."
  },
  {
    "preposition": "in",
    "category": "tempo (prazo futuro)",
    "sentence": "I will be back ___ two weeks.",
    "fullSentence": "I will be back **in** two weeks.",
    "translation": "Eu volto em duas semanas.",
    "rule": "Para indicar 'daqui a X tempo', use **in**."
  },
  {
    "preposition": "in",
    "category": "tempo (conclusão)",
    "sentence": "He finished the test ___ thirty minutes.",
    "fullSentence": "He finished the test **in** thirty minutes.",
    "translation": "Ele terminou a prova em trinta minutos.",
    "rule": "**In** mostra o tempo total levado para concluir algo."
  },
  {
    "preposition": "in",
    "category": "tempo (passado/futuro)",
    "sentence": "We will travel more ___ the future.",
    "fullSentence": "We will travel more **in** the future.",
    "translation": "Nós vamos viajar mais no futuro.",
    "rule": "Expressões como *in the past* e *in the future* usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (países)",
    "sentence": "They live ___ Brazil.",
    "fullSentence": "They live **in** Brazil.",
    "translation": "Eles moram no Brasil.",
    "rule": "Países (territórios com fronteiras) sempre usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (cidades)",
    "sentence": "She works ___ São Paulo.",
    "fullSentence": "She works **in** São Paulo.",
    "translation": "Ela trabalha em São Paulo.",
    "rule": "Cidades sempre usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (bairros)",
    "sentence": "I grew up ___ a quiet neighborhood.",
    "fullSentence": "I grew up **in** a quiet neighborhood.",
    "translation": "Eu cresci em um bairro tranquilo.",
    "rule": "Bairros e regiões delimitadas usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (continentes)",
    "sentence": "Kenya is a country ___ Africa.",
    "fullSentence": "Kenya is a country **in** Africa.",
    "translation": "O Quênia é um país na África.",
    "rule": "Continentes sempre usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (espaço fechado)",
    "sentence": "The keys are ___ my pocket.",
    "fullSentence": "The keys are **in** my pocket.",
    "translation": "As chaves estão no meu bolso.",
    "rule": "Algo dentro de um espaço fechado usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (espaço fechado)",
    "sentence": "There is cold water ___ the fridge.",
    "fullSentence": "There is cold water **in** the fridge.",
    "translation": "Tem água gelada na geladeira.",
    "rule": "Dentro de um recipiente ou compartimento usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (cômodos)",
    "sentence": "Mom is cooking ___ the kitchen.",
    "fullSentence": "Mom is cooking **in** the kitchen.",
    "translation": "A mãe está cozinhando na cozinha.",
    "rule": "Dentro de cômodos de uma casa usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (espaço fechado)",
    "sentence": "Please put the documents ___ the folder.",
    "fullSentence": "Please put the documents **in** the folder.",
    "translation": "Por favor, coloque os documentos na pasta.",
    "rule": "Dentro de pastas, caixas ou envelopes usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (espaço delimitado)",
    "sentence": "The kids are playing ___ the park.",
    "fullSentence": "The kids are playing **in** the park.",
    "translation": "As crianças estão brincando no parque.",
    "rule": "Áreas delimitadas como parques e jardins usam **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (natureza)",
    "sentence": "We swam ___ the ocean all day.",
    "fullSentence": "We swam **in** the ocean all day.",
    "translation": "Nós nadamos no oceano o dia todo.",
    "rule": "Dentro da água (mar, rio, piscina) usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (natureza)",
    "sentence": "Look at those birds ___ the sky!",
    "fullSentence": "Look at those birds **in** the sky!",
    "translation": "Olhe aqueles pássaros no céu!",
    "rule": "No céu (*in the sky*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (camas/poltronas)",
    "sentence": "He stayed ___ bed until noon.",
    "fullSentence": "He stayed **in** bed until noon.",
    "translation": "Ele ficou na cama até meio-dia.",
    "rule": "Debaixo das cobertas (*in bed*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "lugar (prédios)",
    "sentence": "She is waiting ___ the lobby.",
    "fullSentence": "She is waiting **in** the lobby.",
    "translation": "Ela está esperando no saguão.",
    "rule": "Dentro de um ambiente interno usa **in**."
  },
  {
    "preposition": "in",
    "category": "transporte (pequeno)",
    "sentence": "We went to the airport ___ a taxi.",
    "fullSentence": "We went to the airport **in** a taxi.",
    "translation": "Fomos ao aeroporto de táxi.",
    "rule": "Veículos onde você entra e senta sem andar (*car, taxi*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "transporte (pequeno)",
    "sentence": "Leave your bag ___ the car.",
    "fullSentence": "Leave your bag **in** the car.",
    "translation": "Deixe sua bolsa no carro.",
    "rule": "Dentro de carro particular sempre usa **in**."
  },
  {
    "preposition": "in",
    "category": "transporte (pequeno)",
    "sentence": "They flew over the city ___ a helicopter.",
    "fullSentence": "They flew over the city **in** a helicopter.",
    "translation": "Eles sobrevoaram a cidade de helicóptero.",
    "rule": "Veículos pequenos fechados (*helicopter, canoe*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "mídia (impresso)",
    "sentence": "I read about it ___ the newspaper.",
    "fullSentence": "I read about it **in** the newspaper.",
    "translation": "Eu li sobre isso no jornal.",
    "rule": "Publicações impressas (*book, newspaper, magazine*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "mídia (impresso)",
    "sentence": "There is a great recipe ___ this book.",
    "fullSentence": "There is a great recipe **in** this book.",
    "translation": "Tem uma ótima receita neste livro.",
    "rule": "Conteúdo dentro de um livro usa **in**."
  },
  {
    "preposition": "in",
    "category": "mídia (imagem)",
    "sentence": "Who is that standing ___ the photo?",
    "fullSentence": "Who is that standing **in** the photo?",
    "translation": "Quem é aquele em pé na foto?",
    "rule": "Pessoas ou objetos dentro de uma foto/pintura usam **in**."
  },
  {
    "preposition": "in",
    "category": "mídia (espelho)",
    "sentence": "She looked at herself ___ the mirror.",
    "fullSentence": "She looked at herself **in** the mirror.",
    "translation": "Ela se olhou no espelho.",
    "rule": "Reflexo no espelho usa **in the mirror**."
  },
  {
    "preposition": "in",
    "category": "idioma",
    "sentence": "How do you say this ___ English?",
    "fullSentence": "How do you say this **in** English?",
    "translation": "Como se diz isso em inglês?",
    "rule": "Idiomas sempre usam **in**."
  },
  {
    "preposition": "in",
    "category": "vestuário / cor",
    "sentence": "The woman ___ the red dress is my aunt.",
    "fullSentence": "The woman **in** the red dress is my aunt.",
    "translation": "A mulher de vestido vermelho é minha tia.",
    "rule": "Roupas que alguém está vestindo usam **in**."
  },
  {
    "preposition": "in",
    "category": "vestuário / cor",
    "sentence": "Do you have this shirt ___ blue?",
    "fullSentence": "Do you have this shirt **in** blue?",
    "translation": "Você tem esta camisa em azul?",
    "rule": "Cores e tamanhos disponíveis usam **in**."
  },
  {
    "preposition": "in",
    "category": "estado / emoção",
    "sentence": "He is ___ love with his best friend.",
    "fullSentence": "He is **in** love with his best friend.",
    "translation": "Ele está apaixonado pela melhor amiga.",
    "rule": "Estados emocionais (*in love, in shock*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "estado / situação",
    "sentence": "We are ___ big trouble now.",
    "fullSentence": "We are **in** big trouble now.",
    "translation": "Estamos em grandes apuros agora.",
    "rule": "Situações em que você está 'metido' usam **in**."
  },
  {
    "preposition": "in",
    "category": "estado / saúde",
    "sentence": "She is ___ good health.",
    "fullSentence": "She is **in** good health.",
    "translation": "Ela está com boa saúde.",
    "rule": "Condições físicas ou de estado (*in shape, in pain*) usam **in**."
  },
  {
    "preposition": "in",
    "category": "fila / ordem",
    "sentence": "We waited ___ line for an hour.",
    "fullSentence": "We waited **in** line for an hour.",
    "translation": "Esperamos na fila por uma hora.",
    "rule": "Em fila (*in line*, *in a row*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "clima",
    "sentence": "Don't go outside ___ the rain.",
    "fullSentence": "Don't go outside **in** the rain.",
    "translation": "Não saia na chuva.",
    "rule": "Estar no meio do clima (*in the rain, in the sun*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "pagamento",
    "sentence": "Can I pay ___ cash?",
    "fullSentence": "Can I pay **in** cash?",
    "translation": "Posso pagar em dinheiro?",
    "rule": "Pagar em dinheiro (*in cash*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "escrita",
    "sentence": "Please write your name ___ ink.",
    "fullSentence": "Please write your name **in** ink.",
    "translation": "Por favor, escreva seu nome à caneta (tinta).",
    "rule": "Material de escrita (*in ink, in pencil*) usa **in**."
  },
  {
    "preposition": "in",
    "category": "área / profissão",
    "sentence": "My sister works ___ marketing.",
    "fullSentence": "My sister works **in** marketing.",
    "translation": "Minha irmã trabalha com marketing.",
    "rule": "Áreas de atuação ou setores usam **in**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "We arrived just ___ time for the movie.",
    "fullSentence": "We arrived just **in** time for the movie.",
    "translation": "Chegamos bem a tempo para o filme.",
    "rule": "**In time** = a tempo (antes que seja tarde demais)."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "___ general, people here are very friendly.",
    "fullSentence": "**In** general, people here are very friendly.",
    "translation": "Em geral, as pessoas aqui são muito simpáticas.",
    "rule": "Expressão fixa: **in general**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "She told me the secret ___ private.",
    "fullSentence": "She told me the secret **in** private.",
    "translation": "Ela me contou o segredo em particular.",
    "rule": "Expressões de contexto: **in private / in public**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "He is always ___ a hurry.",
    "fullSentence": "He is always **in** a hurry.",
    "translation": "Ele está sempre com pressa.",
    "rule": "Expressão fixa: **in a hurry**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "I am very interested ___ history.",
    "fullSentence": "I am very interested **in** history.",
    "translation": "Estou muito interessado em história.",
    "rule": "Colocação fixa: *interested* + **in**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "Do you believe ___ ghosts?",
    "fullSentence": "Do you believe **in** ghosts?",
    "translation": "Você acredita em fantasmas?",
    "rule": "Colocação fixa: *believe* + **in**."
  },
  {
    "preposition": "in",
    "category": "expressão fixa",
    "sentence": "The house is ___ danger of collapsing.",
    "fullSentence": "The house is **in** danger of collapsing.",
    "translation": "A casa está em perigo de desabar.",
    "rule": "Expressão fixa: **in danger**."
  },
  {
    "preposition": "on",
    "category": "tempo (dias da semana)",
    "sentence": "We have English class ___ Monday.",
    "fullSentence": "We have English class **on** Monday.",
    "translation": "Temos aula de inglês na segunda-feira.",
    "rule": "Dias da semana sempre usam **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (dias da semana)",
    "sentence": "Let's go out ___ Friday night.",
    "fullSentence": "Let's go out **on** Friday night.",
    "translation": "Vamos sair na sexta à noite.",
    "rule": "Dia da semana + parte do dia usa **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (datas exatas)",
    "sentence": "The party is ___ July 14th.",
    "fullSentence": "The party is **on** July 14th.",
    "translation": "A festa é no dia 14 de julho.",
    "rule": "Datas específicas (com dia) sempre usam **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (datas exatas)",
    "sentence": "He was born ___ May 3rd, 2001.",
    "fullSentence": "He was born **on** May 3rd, 2001.",
    "translation": "Ele nasceu em 3 de maio de 2001.",
    "rule": "Data completa com dia sempre usa **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (feriados com Day)",
    "sentence": "We exchange gifts ___ Christmas Day.",
    "fullSentence": "We exchange gifts **on** Christmas Day.",
    "translation": "Trocamos presentes no Dia de Natal.",
    "rule": "Feriados com a palavra *Day* usam **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (dias especiais)",
    "sentence": "What do you want to do ___ your birthday?",
    "fullSentence": "What do you want to do **on** your birthday?",
    "translation": "O que você quer fazer no seu aniversário?",
    "rule": "Datas comemorativas de um dia específico usam **on**."
  },
  {
    "preposition": "on",
    "category": "tempo (fim de semana)",
    "sentence": "I like to sleep late ___ weekends.",
    "fullSentence": "I like to sleep late **on** weekends.",
    "translation": "Eu gosto de dormir até tarde nos fins de semana.",
    "rule": "No inglês americano, fins de semana usam **on** (*on weekends*)."
  },
  {
    "preposition": "on",
    "category": "tempo (pontualidade)",
    "sentence": "The flight arrived right ___ time.",
    "fullSentence": "The flight arrived right **on** time.",
    "translation": "O voo chegou exatamente na hora.",
    "rule": "**On time** = pontualmente (no horário marcado)."
  },
  {
    "preposition": "on",
    "category": "lugar (superfície)",
    "sentence": "Your phone is ___ the table.",
    "fullSentence": "Your phone is **on** the table.",
    "translation": "Seu celular está em cima da mesa.",
    "rule": "Contato com uma superfície horizontal usa **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (superfície vertical)",
    "sentence": "There is a nice painting ___ the wall.",
    "fullSentence": "There is a nice painting **on** the wall.",
    "translation": "Tem um quadro bonito na parede.",
    "rule": "Superfícies verticais (parede, porta) também usam **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (teto)",
    "sentence": "Look! There is a spider ___ the ceiling!",
    "fullSentence": "Look! There is a spider **on** the ceiling!",
    "translation": "Olha! Tem uma aranha no teto!",
    "rule": "Preso à superfície do teto usa **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (chão)",
    "sentence": "Don't leave your clothes ___ the floor.",
    "fullSentence": "Don't leave your clothes **on** the floor.",
    "translation": "Não deixe suas roupas no chão.",
    "rule": "Em cima do chão usa **on the floor**."
  },
  {
    "preposition": "on",
    "category": "lugar (andares)",
    "sentence": "My office is ___ the fifth floor.",
    "fullSentence": "My office is **on** the fifth floor.",
    "translation": "Meu escritório fica no quinto andar.",
    "rule": "Andares de um prédio sempre usam **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (ruas e avenidas)",
    "sentence": "She lives ___ Paulista Avenue.",
    "fullSentence": "She lives **on** Paulista Avenue.",
    "translation": "Ela mora na Avenida Paulista.",
    "rule": "Nome de rua ou avenida (sem número) usa **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (direções/lados)",
    "sentence": "The bank is ___ the left.",
    "fullSentence": "The bank is **on** the left.",
    "translation": "O banco fica à esquerda.",
    "rule": "Lados (*on the left, on the right*) usam **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (litoral/margens)",
    "sentence": "They bought a house ___ the coast.",
    "fullSentence": "They bought a house **on** the coast.",
    "translation": "Eles compraram uma casa no litoral.",
    "rule": "Ao longo de uma linha (costa, rio, fronteira) usa **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (ilhas)",
    "sentence": "We spent a week ___ a small island.",
    "fullSentence": "We spent a week **on** a small island.",
    "translation": "Passamos uma semana em uma ilha pequena.",
    "rule": "Superfície de uma ilha usa **on an island**."
  },
  {
    "preposition": "on",
    "category": "lugar (fazenda)",
    "sentence": "He grew up ___ a farm.",
    "fullSentence": "He grew up **on** a farm.",
    "translation": "Ele cresceu em uma fazenda.",
    "rule": "Expressão padrão de lugar: **on a farm**."
  },
  {
    "preposition": "on",
    "category": "lugar (corpo)",
    "sentence": "You have a smudge ___ your nose.",
    "fullSentence": "You have a smudge **on** your nose.",
    "translation": "Você tem uma mancha no nariz.",
    "rule": "Algo na superfície da pele/corpo usa **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (mapa/lista)",
    "sentence": "Is my name ___ the list?",
    "fullSentence": "Is my name **on** the list?",
    "translation": "Meu nome está na lista?",
    "rule": "Itens escritos em lista, cardápio ou mapa usam **on**."
  },
  {
    "preposition": "on",
    "category": "lugar (cardápio)",
    "sentence": "What looks good ___ the menu?",
    "fullSentence": "What looks good **on** the menu?",
    "translation": "O que parece bom no cardápio?",
    "rule": "Use **on** para *the menu*."
  },
  {
    "preposition": "on",
    "category": "transporte (coletivo)",
    "sentence": "I met an old friend ___ the bus.",
    "fullSentence": "I met an old friend **on** the bus.",
    "translation": "Encontrei um velho amigo no ônibus.",
    "rule": "Transporte coletivo onde você fica de pé/anda usa **on**."
  },
  {
    "preposition": "on",
    "category": "transporte (coletivo)",
    "sentence": "She fell asleep ___ the train.",
    "fullSentence": "She fell asleep **on** the train.",
    "translation": "Ela pegou no sono no trem.",
    "rule": "Trem, metrô, avião e navio usam **on**."
  },
  {
    "preposition": "on",
    "category": "transporte (coletivo)",
    "sentence": "We watched two movies ___ the plane.",
    "fullSentence": "We watched two movies **on** the plane.",
    "translation": "Assistimos a dois filmes no avião.",
    "rule": "Avião sempre usa **on the plane**."
  },
  {
    "preposition": "on",
    "category": "transporte (coletivo)",
    "sentence": "They danced ___ the ship's deck.",
    "fullSentence": "They danced **on** the ship's deck.",
    "translation": "Eles dançaram no convés do navio.",
    "rule": "Navios e barcos grandes usam **on**."
  },
  {
    "preposition": "on",
    "category": "transporte (montaria)",
    "sentence": "He goes to work ___ his bike.",
    "fullSentence": "He goes to work **on** his bike.",
    "translation": "Ele vai trabalhar de bicicleta.",
    "rule": "Veículos onde você monta em cima (*bike, motorcycle, horse*) usam **on**."
  },
  {
    "preposition": "on",
    "category": "transporte (a pé)",
    "sentence": "We decided to go ___ foot.",
    "fullSentence": "We decided to go **on** foot.",
    "translation": "Decidimos ir a pé.",
    "rule": "Expressão fixa: **on foot** (nunca *by foot*)."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "I saw that video ___ YouTube.",
    "fullSentence": "I saw that video **on** YouTube.",
    "translation": "Eu vi aquele vídeo no YouTube.",
    "rule": "Redes sociais, sites e plataformas digitais usam **on**."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "She is talking ___ the phone right now.",
    "fullSentence": "She is talking **on** the phone right now.",
    "translation": "Ela está falando ao telefone agora.",
    "rule": "Aparelhos de comunicação (*on the phone*) usam **on**."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "There's a great movie ___ TV tonight.",
    "fullSentence": "There's a great movie **on** TV tonight.",
    "translation": "Tem um ótimo filme na TV hoje à noite.",
    "rule": "Transmissões de TV e rádio usam **on**."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "I heard your favorite song ___ the radio.",
    "fullSentence": "I heard your favorite song **on** the radio.",
    "translation": "Ouvi sua música favorita no rádio.",
    "rule": "Rádio sempre usa **on the radio**."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "You can find almost anything ___ the internet.",
    "fullSentence": "You can find almost anything **on** the internet.",
    "translation": "Você pode encontrar quase tudo na internet.",
    "rule": "Internet e telas sempre usam **on**."
  },
  {
    "preposition": "on",
    "category": "mídia / tecnologia",
    "sentence": "My file is saved ___ the computer.",
    "fullSentence": "My file is saved **on** the computer.",
    "translation": "Meu arquivo está salvo no computador.",
    "rule": "Dispositivos eletrônicos usam **on**."
  },
  {
    "preposition": "on",
    "category": "viagem / férias",
    "sentence": "My boss is ___ vacation this week.",
    "fullSentence": "My boss is **on** vacation this week.",
    "translation": "Meu chefe está de férias esta semana.",
    "rule": "Expressão fixa: **on vacation / on holiday**."
  },
  {
    "preposition": "on",
    "category": "viagem / negócios",
    "sentence": "He went to London ___ business.",
    "fullSentence": "He went to London **on** business.",
    "translation": "Ele foi a Londres a negócios.",
    "rule": "Expressão fixa: **on business / on a trip**."
  },
  {
    "preposition": "on",
    "category": "estado / ação",
    "sentence": "Call the firefighters! The building is ___ fire!",
    "fullSentence": "Call the firefighters! The building is **on** fire!",
    "translation": "Chame os bombeiros! O prédio está pegando fogo!",
    "rule": "Expressão fixa: **on fire**."
  },
  {
    "preposition": "on",
    "category": "estado / vendas",
    "sentence": "These shoes are ___ sale today.",
    "fullSentence": "These shoes are **on** sale today.",
    "translation": "Estes sapatos estão em promoção hoje.",
    "rule": "Expressão fixa: **on sale** (em promoção)."
  },
  {
    "preposition": "on",
    "category": "estado / rotina",
    "sentence": "I'm ___ a strict diet this month.",
    "fullSentence": "I'm **on** a strict diet this month.",
    "translation": "Estou fazendo uma dieta rigorosa este mês.",
    "rule": "Estar seguindo um regime/dieta usa **on a diet**."
  },
  {
    "preposition": "on",
    "category": "intenção",
    "sentence": "I swear I didn't break it ___ purpose.",
    "fullSentence": "I swear I didn't break it **on** purpose.",
    "translation": "Eu juro que não quebrei de propósito.",
    "rule": "Expressão fixa: **on purpose** (de propósito)."
  },
  {
    "preposition": "on",
    "category": "tópico / assunto",
    "sentence": "She wrote a book ___ Brazilian history.",
    "fullSentence": "She wrote a book **on** Brazilian history.",
    "translation": "Ela escreveu um livro sobre história do Brasil.",
    "rule": "**On** introduz o tema técnico ou foco de um livro/palestra."
  },
  {
    "preposition": "on",
    "category": "dependência",
    "sentence": "You can always count ___ me.",
    "fullSentence": "You can always count **on** me.",
    "translation": "Você pode sempre contar comigo.",
    "rule": "Verbo + preposição fixa: *count* + **on**."
  },
  {
    "preposition": "on",
    "category": "dependência",
    "sentence": "It depends ___ the weather.",
    "fullSentence": "It depends **on** the weather.",
    "translation": "Depende do clima.",
    "rule": "Verbo + preposição fixa: *depend* + **on** (nunca *of*)."
  },
  {
    "preposition": "on",
    "category": "foco",
    "sentence": "Try to focus ___ your studies.",
    "fullSentence": "Try to focus **on** your studies.",
    "translation": "Tente focar nos seus estudos.",
    "rule": "Verbo + preposição fixa: *focus / concentrate* + **on**."
  },
  {
    "preposition": "on",
    "category": "elogio",
    "sentence": "Congratulations ___ your new job!",
    "fullSentence": "Congratulations **on** your new job!",
    "translation": "Parabéns pelo seu novo emprego!",
    "rule": "Colocação fixa: *congratulations* + **on**."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "I'm ___ my way home now.",
    "fullSentence": "I'm **on** my way home now.",
    "translation": "Estou a caminho de casa agora.",
    "rule": "Expressão fixa: **on my way**."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "___ average, I sleep seven hours a night.",
    "fullSentence": "**On** average, I sleep seven hours a night.",
    "translation": "Em média, eu durmo sete horas por noite.",
    "rule": "Expressão fixa: **on average**."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "The doctor is ___ duty tonight.",
    "fullSentence": "The doctor is **on** duty tonight.",
    "translation": "O médico está de plantão hoje à noite.",
    "rule": "Expressão fixa: **on duty** (em serviço/plantão)."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "Don't worry, dinner is ___ me.",
    "fullSentence": "Don't worry, dinner is **on** me.",
    "translation": "Não se preocupe, o jantar é por minha conta.",
    "rule": "Expressão fixa: **on me** (por minha conta)."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "He insisted ___ paying the bill.",
    "fullSentence": "He insisted **on** paying the bill.",
    "translation": "Ele insistiu em pagar a conta.",
    "rule": "Verbo + preposição fixa: *insist* + **on**."
  },
  {
    "preposition": "on",
    "category": "expressão fixa",
    "sentence": "Please keep working ___ the project.",
    "fullSentence": "Please keep working **on** the project.",
    "translation": "Por favor, continue trabalhando no projeto.",
    "rule": "*Work* + **on** indica trabalhar em uma tarefa/projeto específico."
  },
  {
    "preposition": "at",
    "category": "tempo (horas exatas)",
    "sentence": "The class starts ___ 8:30 AM.",
    "fullSentence": "The class starts **at** 8:30 AM.",
    "translation": "A aula começa às 8h30.",
    "rule": "Horários exatos no relógio sempre usam **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (horas exatas)",
    "sentence": "I usually wake up ___ 6 o'clock.",
    "fullSentence": "I usually wake up **at** 6 o'clock.",
    "translation": "Eu geralmente acordo às 6 horas.",
    "rule": "Horas pontuais sempre usam **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (noite)",
    "sentence": "The stars look bright ___ night.",
    "fullSentence": "The stars look bright **at** night.",
    "translation": "As estrelas parecem brilhantes à noite.",
    "rule": "Exceção clássica: **at night** (não *in night*)."
  },
  {
    "preposition": "at",
    "category": "tempo (pontos do dia)",
    "sentence": "Let's have lunch ___ noon.",
    "fullSentence": "Let's have lunch **at** noon.",
    "translation": "Vamos almoçar ao meio-dia.",
    "rule": "Pontos exatos do dia (*noon, midnight, dawn*) usam **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (pontos do dia)",
    "sentence": "The fireworks began ___ midnight.",
    "fullSentence": "The fireworks began **at** midnight.",
    "translation": "Os fogos de artifício começaram à meia-noite.",
    "rule": "Meia-noite é um ponto exato: **at midnight**."
  },
  {
    "preposition": "at",
    "category": "tempo (pontos do dia)",
    "sentence": "We watched the sky ___ sunset.",
    "fullSentence": "We watched the sky **at** sunset.",
    "translation": "Nós observamos o céu no pôr do sol.",
    "rule": "*Sunrise* e *sunset* usam **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (refeições)",
    "sentence": "We talked about it ___ dinner.",
    "fullSentence": "We talked about it **at** dinner.",
    "translation": "Conversamos sobre isso no jantar.",
    "rule": "Momentos de refeição (*at breakfast, at lunch, at dinner*) usam **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (momento atual)",
    "sentence": "She is busy ___ the moment.",
    "fullSentence": "She is busy **at** the moment.",
    "translation": "Ela está ocupada no momento.",
    "rule": "Expressão fixa: **at the moment**."
  },
  {
    "preposition": "at",
    "category": "tempo (simultaneidade)",
    "sentence": "They both spoke ___ the same time.",
    "fullSentence": "They both spoke **at** the same time.",
    "translation": "Os dois falaram ao mesmo tempo.",
    "rule": "Expressão fixa: **at the same time**."
  },
  {
    "preposition": "at",
    "category": "tempo (período festivo)",
    "sentence": "My family gets together ___ Christmas.",
    "fullSentence": "My family gets together **at** Christmas.",
    "translation": "Minha família se reúne no Natal.",
    "rule": "Período do feriado (sem *Day*) usa **at**."
  },
  {
    "preposition": "at",
    "category": "tempo (idade)",
    "sentence": "He learned to drive ___ 18.",
    "fullSentence": "He learned to drive **at** 18.",
    "translation": "Ele aprendeu a dirigir aos 18 anos.",
    "rule": "Idade exata em que algo aconteceu usa **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (endereço completo)",
    "sentence": "She lives ___ 420 Main Street.",
    "fullSentence": "She lives **at** 420 Main Street.",
    "translation": "Ela mora na Rua Main, 420.",
    "rule": "Endereço com número exato usa **at** (ponto no mapa)."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "Meet me ___ the bus stop.",
    "fullSentence": "Meet me **at** the bus stop.",
    "translation": "Me encontre no ponto de ônibus.",
    "rule": "Pontos de encontro específicos usam **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "Someone is knocking ___ the door.",
    "fullSentence": "Someone is knocking **at** the door.",
    "translation": "Alguém está batendo na porta.",
    "rule": "Posição exata junto à porta/janela usa **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "Turn right ___ the traffic light.",
    "fullSentence": "Turn right **at** the traffic light.",
    "translation": "Vire à direita no semáforo.",
    "rule": "Pontos de referência no trânsito usam **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "Sign your name ___ the bottom of the page.",
    "fullSentence": "Sign your name **at** the bottom of the page.",
    "translation": "Assine seu nome na parte inferior da página.",
    "rule": "Extremos (*at the top, at the bottom, at the end*) usam **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "There is a bakery ___ the corner.",
    "fullSentence": "There is a bakery **at** the corner.",
    "translation": "Tem uma padaria na esquina.",
    "rule": "Esquina como ponto de referência usa **at the corner**."
  },
  {
    "preposition": "at",
    "category": "lugar (ponto exato)",
    "sentence": "I will wait for you ___ the entrance.",
    "fullSentence": "I will wait for you **at** the entrance.",
    "translation": "Vou esperar você na entrada.",
    "rule": "Entradas e saídas são pontos específicos: **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (casa/trabalho)",
    "sentence": "I stayed ___ home all Sunday.",
    "fullSentence": "I stayed **at** home all Sunday.",
    "translation": "Fiquei em casa o domingo inteiro.",
    "rule": "Expressão fixa: **at home**."
  },
  {
    "preposition": "at",
    "category": "lugar (casa/trabalho)",
    "sentence": "He is still ___ work.",
    "fullSentence": "He is still **at** work.",
    "translation": "Ele ainda está no trabalho.",
    "rule": "Expressão fixa: **at work**."
  },
  {
    "preposition": "at",
    "category": "lugar (instituição)",
    "sentence": "My kids are ___ school right now.",
    "fullSentence": "My kids are **at** school right now.",
    "translation": "Meus filhos estão na escola agora.",
    "rule": "Locais vistos pela função (*at school, at university*) usam **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (viagem)",
    "sentence": "We arrived ___ the airport two hours early.",
    "fullSentence": "We arrived **at** the airport two hours early.",
    "translation": "Chegamos ao aeroporto duas horas mais cedo.",
    "rule": "Estações e aeroportos como ponto no trajeto usam **at**."
  },
  {
    "preposition": "at",
    "category": "lugar (mesa)",
    "sentence": "Everyone is sitting ___ the table.",
    "fullSentence": "Everyone is sitting **at** the table.",
    "translation": "Todos estão sentados à mesa.",
    "rule": "Sentado junto à mesa usa **at the table** (em cima seria *on*)."
  },
  {
    "preposition": "at",
    "category": "lugar (mesa de trabalho)",
    "sentence": "She spends eight hours ___ her desk.",
    "fullSentence": "She spends eight hours **at** her desk.",
    "translation": "Ela passa oito horas na mesa de trabalho.",
    "rule": "Junto à escrivaninha/mesa usa **at the desk**."
  },
  {
    "preposition": "at",
    "category": "lugar (estabelecimento)",
    "sentence": "Let's meet ___ the coffee shop.",
    "fullSentence": "Let's meet **at** the coffee shop.",
    "translation": "Vamos nos encontrar na cafeteria.",
    "rule": "Estabelecimento como ponto de encontro usa **at**."
  },
  {
    "preposition": "at",
    "category": "eventos",
    "sentence": "I met my wife ___ a party.",
    "fullSentence": "I met my wife **at** a party.",
    "translation": "Conheci minha esposa em uma festa.",
    "rule": "Eventos sociais (*at a party, at a wedding*) usam **at**."
  },
  {
    "preposition": "at",
    "category": "eventos",
    "sentence": "We had a blast ___ the concert.",
    "fullSentence": "We had a blast **at** the concert.",
    "translation": "Nos divertimos muito no show.",
    "rule": "Shows, palestras e conferências usam **at**."
  },
  {
    "preposition": "at",
    "category": "eventos",
    "sentence": "He is ___ a business meeting.",
    "fullSentence": "He is **at** a business meeting.",
    "translation": "Ele está em uma reunião de negócios.",
    "rule": "Reuniões e encontros agendados usam **at**."
  },
  {
    "preposition": "at",
    "category": "alvo / direção",
    "sentence": "Look ___ that cute dog!",
    "fullSentence": "Look **at** that cute dog!",
    "translation": "Olhe para aquele cachorro fofo!",
    "rule": "Direcionar o olhar para um alvo usa *look* + **at**."
  },
  {
    "preposition": "at",
    "category": "alvo / direção",
    "sentence": "Don't laugh ___ my mistakes!",
    "fullSentence": "Don't laugh **at** my mistakes!",
    "translation": "Não ria dos meus erros!",
    "rule": "Rir de alguém/algo (alvo) usa *laugh* + **at**."
  },
  {
    "preposition": "at",
    "category": "alvo / direção",
    "sentence": "She smiled ___ me from across the room.",
    "fullSentence": "She smiled **at** me from across the room.",
    "translation": "Ela sorriu para mim do outro lado da sala.",
    "rule": "Sorrir/acenar direcionado a alguém usa **at**."
  },
  {
    "preposition": "at",
    "category": "alvo / direção",
    "sentence": "He shouted ___ the referee.",
    "fullSentence": "He shouted **at** the referee.",
    "translation": "Ele gritou com o juiz.",
    "rule": "Gritar com raiva direcionado a alguém usa *shout* + **at**."
  },
  {
    "preposition": "at",
    "category": "alvo / direção",
    "sentence": "She threw the ball ___ the target.",
    "fullSentence": "She threw the ball **at** the target.",
    "translation": "Ela jogou a bola no alvo.",
    "rule": "Jogar mirando em um alvo usa *throw* + **at**."
  },
  {
    "preposition": "at",
    "category": "habilidade",
    "sentence": "My brother is really good ___ chess.",
    "fullSentence": "My brother is really good **at** chess.",
    "translation": "Meu irmão é muito bom em xadrez.",
    "rule": "Habilidades (*good at, bad at, terrible at*) sempre usam **at**."
  },
  {
    "preposition": "at",
    "category": "habilidade",
    "sentence": "I am terrible ___ remembering names.",
    "fullSentence": "I am terrible **at** remembering names.",
    "translation": "Eu sou péssimo em lembrar nomes.",
    "rule": "Use **at** depois de *good/bad/great/terrible*."
  },
  {
    "preposition": "at",
    "category": "reação",
    "sentence": "We were surprised ___ the news.",
    "fullSentence": "We were surprised **at** the news.",
    "translation": "Ficamos surpresos com a notícia.",
    "rule": "*Surprised / shocked / amazed* + **at**."
  },
  {
    "preposition": "at",
    "category": "medida (velocidade)",
    "sentence": "He was driving ___ 100 kilometers per hour.",
    "fullSentence": "He was driving **at** 100 kilometers per hour.",
    "translation": "Ele estava dirigindo a 100 quilômetros por hora.",
    "rule": "Velocidades exatas usam **at**."
  },
  {
    "preposition": "at",
    "category": "medida (temperatura)",
    "sentence": "Water boils ___ 100 degrees Celsius.",
    "fullSentence": "Water boils **at** 100 degrees Celsius.",
    "translation": "A água ferve a 100 graus Celsius.",
    "rule": "Pontos de temperatura usam **at**."
  },
  {
    "preposition": "at",
    "category": "medida (preço)",
    "sentence": "They sell tickets ___ a reasonable price.",
    "fullSentence": "They sell tickets **at** a reasonable price.",
    "translation": "Eles vendem ingressos a um preço razoável.",
    "rule": "Nível de preço (*at a high/low price*) usa **at**."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "___ least we tried our best.",
    "fullSentence": "**At** least we tried our best.",
    "translation": "Pelo menos nós tentamos o nosso melhor.",
    "rule": "Expressão fixa: **at least** (pelo menos)."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "___ first, I didn't understand the joke.",
    "fullSentence": "**At** first, I didn't understand the joke.",
    "translation": "No começo, eu não entendi a piada.",
    "rule": "Expressão fixa: **at first** (inicialmente)."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "Please come here ___ once!",
    "fullSentence": "Please come here **at** once!",
    "translation": "Por favor, venha aqui imediatamente!",
    "rule": "Expressão fixa: **at once** (imediatamente / de uma vez)."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "She finally feels ___ peace.",
    "fullSentence": "She finally feels **at** peace.",
    "translation": "Ela finalmente se sente em paz.",
    "rule": "Expressão fixa: **at peace / at war**."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "I don't like spicy food ___ all.",
    "fullSentence": "I don't like spicy food **at** all.",
    "translation": "Eu não gosto de comida apimentada de jeito nenhum.",
    "rule": "Expressão fixa de ênfase negativa: **at all**."
  },
  {
    "preposition": "at",
    "category": "expressão fixa",
    "sentence": "The waiter arrived ___ the right moment.",
    "fullSentence": "The waiter arrived **at** the right moment.",
    "translation": "O garçom chegou na hora certa.",
    "rule": "Momento pontual exato usa **at**."
  },
  {
    "preposition": "for",
    "category": "duração de tempo",
    "sentence": "I have lived here ___ five years.",
    "fullSentence": "I have lived here **for** five years.",
    "translation": "Eu moro aqui há cinco anos.",
    "rule": "**For** + quantidade de tempo indica duração."
  },
  {
    "preposition": "for",
    "category": "duração de tempo",
    "sentence": "She studied ___ three hours straight.",
    "fullSentence": "She studied **for** three hours straight.",
    "translation": "Ela estudou por três horas seguidas.",
    "rule": "Período total de duração sempre usa **for**."
  },
  {
    "preposition": "for",
    "category": "duração de tempo",
    "sentence": "We waited ___ a long time.",
    "fullSentence": "We waited **for** a long time.",
    "translation": "Nós esperamos por muito tempo.",
    "rule": "Duração indeterminada (*a long time, ages*) usa **for**."
  },
  {
    "preposition": "for",
    "category": "benefício / destinatário",
    "sentence": "I bought these flowers ___ you.",
    "fullSentence": "I bought these flowers **for** you.",
    "translation": "Eu comprei estas flores para você.",
    "rule": "Quando algo é feito em benefício de alguém, use **for**."
  },
  {
    "preposition": "for",
    "category": "benefício / destinatário",
    "sentence": "Could you hold this bag ___ me?",
    "fullSentence": "Could you hold this bag **for** me?",
    "translation": "Você poderia segurar esta bolsa para mim?",
    "rule": "Fazer um favor no lugar/benefício de alguém usa **for**."
  },
  {
    "preposition": "for",
    "category": "finalidade (uso)",
    "sentence": "This knife is ___ cutting bread.",
    "fullSentence": "This knife is **for** cutting bread.",
    "translation": "Esta faca é para cortar pão.",
    "rule": "**For** + verbo com *-ing* explica a função de um objeto."
  },
  {
    "preposition": "for",
    "category": "finalidade (motivo)",
    "sentence": "Let's go out ___ a walk.",
    "fullSentence": "Let's go out **for** a walk.",
    "translation": "Vamos sair para uma caminhada.",
    "rule": "**For** + substantivo indica o propósito de uma saída/ação."
  },
  {
    "preposition": "for",
    "category": "motivo / causa",
    "sentence": "Thank you ___ your help!",
    "fullSentence": "Thank you **for** your help!",
    "translation": "Obrigado pela sua ajuda!",
    "rule": "Agradecer por algo sempre usa *thank* + **for**."
  },
  {
    "preposition": "for",
    "category": "motivo / causa",
    "sentence": "I'm sorry ___ being late.",
    "fullSentence": "I'm sorry **for** being late.",
    "translation": "Desculpe por chegar atrasado.",
    "rule": "Pedir desculpas por um motivo usa *sorry* + **for**."
  },
  {
    "preposition": "for",
    "category": "motivo / causa",
    "sentence": "Rio is famous ___ its beaches.",
    "fullSentence": "Rio is famous **for** its beaches.",
    "translation": "O Rio é famoso pelas suas praias.",
    "rule": "Colocação fixa: *famous / known* + **for**."
  },
  {
    "preposition": "for",
    "category": "preço / troca",
    "sentence": "I bought this jacket ___ fifty dollars.",
    "fullSentence": "I bought this jacket **for** fifty dollars.",
    "translation": "Comprei esta jaqueta por cinquenta dólares.",
    "rule": "Valor pago em uma troca usa **for**."
  },
  {
    "preposition": "for",
    "category": "preço / troca",
    "sentence": "I'll trade my sandwich ___ your apple.",
    "fullSentence": "I'll trade my sandwich **for** your apple.",
    "translation": "Eu troco meu sanduíche pela sua maçã.",
    "rule": "Trocar uma coisa por outra usa **for**."
  },
  {
    "preposition": "for",
    "category": "apoio / favor",
    "sentence": "Are you ___ or against the new rule?",
    "fullSentence": "Are you **for** or against the new rule?",
    "translation": "Você é a favor ou contra a nova regra?",
    "rule": "**For** significa 'a favor de'."
  },
  {
    "preposition": "for",
    "category": "distância",
    "sentence": "We walked ___ ten miles.",
    "fullSentence": "We walked **for** ten miles.",
    "translation": "Nós caminhamos por dez milhas.",
    "rule": "Extensão de distância percorrida usa **for**."
  },
  {
    "preposition": "for",
    "category": "agendamento",
    "sentence": "The meeting is scheduled ___ tomorrow.",
    "fullSentence": "The meeting is scheduled **for** tomorrow.",
    "translation": "A reunião está marcada para amanhã.",
    "rule": "Data/horário reservado para um evento usa **for**."
  },
  {
    "preposition": "for",
    "category": "busca / espera",
    "sentence": "I'm looking ___ my glasses.",
    "fullSentence": "I'm looking **for** my glasses.",
    "translation": "Estou procurando meus óculos.",
    "rule": "Phrasal verb fixo: *look* + **for** (procurar)."
  },
  {
    "preposition": "for",
    "category": "busca / espera",
    "sentence": "Wait ___ me at the gate!",
    "fullSentence": "Wait **for** me at the gate!",
    "translation": "Espere por mim no portão!",
    "rule": "Verbo + preposição fixa: *wait* + **for**."
  },
  {
    "preposition": "for",
    "category": "pedido",
    "sentence": "She asked ___ a glass of water.",
    "fullSentence": "She asked **for** a glass of water.",
    "translation": "Ela pediu um copo de água.",
    "rule": "Pedir algo usa *ask* + **for**."
  },
  {
    "preposition": "for",
    "category": "pagamento",
    "sentence": "He paid ___ everyone's coffee.",
    "fullSentence": "He paid **for** everyone's coffee.",
    "translation": "Ele pagou o café de todo mundo.",
    "rule": "Pagar por algo usa *pay* + **for**."
  },
  {
    "preposition": "for",
    "category": "candidatura",
    "sentence": "I applied ___ a new job yesterday.",
    "fullSentence": "I applied **for** a new job yesterday.",
    "translation": "Me candidatei a um novo emprego ontem.",
    "rule": "Candidatar-se a uma vaga usa *apply* + **for**."
  },
  {
    "preposition": "for",
    "category": "adequação",
    "sentence": "Drinking water is good ___ your health.",
    "fullSentence": "Drinking water is good **for** your health.",
    "translation": "Beber água é bom para a sua saúde.",
    "rule": "Algo benéfico/ruim para alguém usa *good/bad* + **for**."
  },
  {
    "preposition": "for",
    "category": "expressão fixa",
    "sentence": "___ example, you can use flashcards.",
    "fullSentence": "**For** example, you can use flashcards.",
    "translation": "Por exemplo, você pode usar flashcards.",
    "rule": "Expressão fixa: **for example / for instance**."
  },
  {
    "preposition": "to",
    "category": "direção / destino",
    "sentence": "We are going ___ the beach tomorrow.",
    "fullSentence": "We are going **to** the beach tomorrow.",
    "translation": "Nós vamos à praia amanhã.",
    "rule": "Movimento em direção a um destino usa **to**."
  },
  {
    "preposition": "to",
    "category": "direção / destino",
    "sentence": "She moved ___ Canada last year.",
    "fullSentence": "She moved **to** Canada last year.",
    "translation": "Ela se mudou para o Canadá no ano passado.",
    "rule": "Destino de viagem ou mudança sempre usa **to**."
  },
  {
    "preposition": "to",
    "category": "direção / destino",
    "sentence": "Walk straight ___ the end of the hall.",
    "fullSentence": "Walk straight **to** the end of the hall.",
    "translation": "Ande reto até o fim do corredor.",
    "rule": "Direção até um ponto final usa **to**."
  },
  {
    "preposition": "to",
    "category": "transferência / entrega",
    "sentence": "Please give this letter ___ John.",
    "fullSentence": "Please give this letter **to** John.",
    "translation": "Por favor, entregue esta carta ao John.",
    "rule": "Transferir algo fisicamente para alguém usa **to**."
  },
  {
    "preposition": "to",
    "category": "transferência / entrega",
    "sentence": "I sent an email ___ my boss.",
    "fullSentence": "I sent an email **to** my boss.",
    "translation": "Enviei um e-mail para o meu chefe.",
    "rule": "Destinatário de envio (*send/email/write to*) usa **to**."
  },
  {
    "preposition": "to",
    "category": "comunicação",
    "sentence": "I need to talk ___ you.",
    "fullSentence": "I need to talk **to** you.",
    "translation": "Eu preciso falar com você.",
    "rule": "Direcionar a fala a alguém usa *talk/speak* + **to**."
  },
  {
    "preposition": "to",
    "category": "comunicação",
    "sentence": "Listen ___ this new album!",
    "fullSentence": "Listen **to** this new album!",
    "translation": "Ouça este álbum novo!",
    "rule": "Verbo + preposição fixa: *listen* + **to**."
  },
  {
    "preposition": "to",
    "category": "comunicação",
    "sentence": "Can you explain this rule ___ me?",
    "fullSentence": "Can you explain this rule **to** me?",
    "translation": "Você pode explicar esta regra para mim?",
    "rule": "*Explain* sempre pede **to** antes da pessoa."
  },
  {
    "preposition": "to",
    "category": "limite de tempo",
    "sentence": "The store is open from 9 AM ___ 6 PM.",
    "fullSentence": "The store is open from 9 AM **to** 6 PM.",
    "translation": "A loja abre das 9h às 18h.",
    "rule": "Intervalo de tempo usa *from ...* **to**."
  },
  {
    "preposition": "to",
    "category": "horas (faltam)",
    "sentence": "It's ten ___ five.",
    "fullSentence": "It's ten **to** five.",
    "translation": "São dez para as cinco (4h50).",
    "rule": "Minutos que faltam para a próxima hora usam **to**."
  },
  {
    "preposition": "to",
    "category": "preferência",
    "sentence": "I prefer coffee ___ tea.",
    "fullSentence": "I prefer coffee **to** tea.",
    "translation": "Eu prefiro café a chá.",
    "rule": "Comparação com *prefer* sempre usa **to** (nunca *than*)."
  },
  {
    "preposition": "to",
    "category": "semelhança",
    "sentence": "Your phone is similar ___ mine.",
    "fullSentence": "Your phone is similar **to** mine.",
    "translation": "Seu celular é parecido com o meu.",
    "rule": "Colocação fixa: *similar* + **to**."
  },
  {
    "preposition": "to",
    "category": "relacionamento",
    "sentence": "She is married ___ a doctor.",
    "fullSentence": "She is married **to** a doctor.",
    "translation": "Ela é casada com um médico.",
    "rule": "Colocação fixa: *married* + **to** (nunca *with*)."
  },
  {
    "preposition": "to",
    "category": "posse / pertencimento",
    "sentence": "Does this jacket belong ___ you?",
    "fullSentence": "Does this jacket belong **to** you?",
    "translation": "Esta jaqueta pertence a você?",
    "rule": "Verbo + preposição fixa: *belong* + **to**."
  },
  {
    "preposition": "to",
    "category": "atitude / comportamento",
    "sentence": "He is always very kind ___ strangers.",
    "fullSentence": "He is always very kind **to** strangers.",
    "translation": "Ele é sempre muito gentil com estranhos.",
    "rule": "Comportamento direcionado a alguém (*kind/rude/nice to*) usa **to**."
  },
  {
    "preposition": "to",
    "category": "reação / resposta",
    "sentence": "I haven't replied ___ her message yet.",
    "fullSentence": "I haven't replied **to** her message yet.",
    "translation": "Ainda não respondi à mensagem dela.",
    "rule": "Responder a algo usa *reply / respond* + **to**."
  },
  {
    "preposition": "to",
    "category": "acesso / solução",
    "sentence": "Do you have the key ___ the back door?",
    "fullSentence": "Do you have the key **to** the back door?",
    "translation": "Você tem a chave da porta dos fundos?",
    "rule": "Conexão direta (*key to, answer to, solution to*) usa **to**."
  },
  {
    "preposition": "to",
    "category": "importância",
    "sentence": "Family is very important ___ me.",
    "fullSentence": "Family is very important **to** me.",
    "translation": "Família é muito importante para mim.",
    "rule": "Relevância para alguém usa *important* + **to**."
  },
  {
    "preposition": "to",
    "category": "hábito / vício",
    "sentence": "He is addicted ___ video games.",
    "fullSentence": "He is addicted **to** video games.",
    "translation": "Ele é viciado em videogames.",
    "rule": "Colocação fixa: *addicted / allergic* + **to**."
  },
  {
    "preposition": "to",
    "category": "acostumar-se",
    "sentence": "I'm getting used ___ the cold weather.",
    "fullSentence": "I'm getting used **to** the cold weather.",
    "translation": "Estou me acostumando com o clima frio.",
    "rule": "Expressão fixa: *used* + **to**."
  },
  {
    "preposition": "to",
    "category": "convite",
    "sentence": "Thanks for inviting me ___ the party.",
    "fullSentence": "Thanks for inviting me **to** the party.",
    "translation": "Obrigado por me convidar para a festa.",
    "rule": "Convidar para um evento usa *invite* + **to**."
  },
  {
    "preposition": "to",
    "category": "comparação / placar",
    "sentence": "Our team won three ___ one.",
    "fullSentence": "Our team won three **to** one.",
    "translation": "Nosso time ganhou de três a um.",
    "rule": "Placares e proporções usam **to**."
  },
  {
    "preposition": "with",
    "category": "companhia",
    "sentence": "I went to the movies ___ my friends.",
    "fullSentence": "I went to the movies **with** my friends.",
    "translation": "Fui ao cinema com meus amigos.",
    "rule": "**With** indica companhia (junto de alguém)."
  },
  {
    "preposition": "with",
    "category": "companhia",
    "sentence": "She lives ___ her two cats.",
    "fullSentence": "She lives **with** her two cats.",
    "translation": "Ela mora com os dois gatos dela.",
    "rule": "Morar ou estar junto usa **with**."
  },
  {
    "preposition": "with",
    "category": "instrumento / ferramenta",
    "sentence": "Cut the paper ___ these scissors.",
    "fullSentence": "Cut the paper **with** these scissors.",
    "translation": "Corte o papel com esta tesoura.",
    "rule": "Ferramenta ou objeto usado para fazer uma ação usa **with**."
  },
  {
    "preposition": "with",
    "category": "instrumento / ferramenta",
    "sentence": "He wrote the note ___ a blue pen.",
    "fullSentence": "He wrote the note **with** a blue pen.",
    "translation": "Ele escreveu o bilhete com uma caneta azul.",
    "rule": "Instrumento na mão usa **with** (diferente de *in ink*)."
  },
  {
    "preposition": "with",
    "category": "ingrediente / conteúdo",
    "sentence": "I like my coffee ___ milk and sugar.",
    "fullSentence": "I like my coffee **with** milk and sugar.",
    "translation": "Gosto do meu café com leite e açúcar.",
    "rule": "Acompanhamento ou ingrediente adicionado usa **with**."
  },
  {
    "preposition": "with",
    "category": "característica",
    "sentence": "Who is the guy ___ the beard?",
    "fullSentence": "Who is the guy **with** the beard?",
    "translation": "Quem é o cara de barba?",
    "rule": "Traço físico ou acessório de alguém usa **with**."
  },
  {
    "preposition": "with",
    "category": "característica",
    "sentence": "They bought a house ___ a big backyard.",
    "fullSentence": "They bought a house **with** a big backyard.",
    "translation": "Eles compraram uma casa com um quintal grande.",
    "rule": "Algo que um lugar ou objeto possui usa **with**."
  },
  {
    "preposition": "with",
    "category": "conteúdo / cheio",
    "sentence": "The glass is filled ___ orange juice.",
    "fullSentence": "The glass is filled **with** orange juice.",
    "translation": "O copo está cheio de suco de laranja.",
    "rule": "Colocação fixa: *filled* + **with**."
  },
  {
    "preposition": "with",
    "category": "conteúdo / coberto",
    "sentence": "The mountains are covered ___ snow.",
    "fullSentence": "The mountains are covered **with** snow.",
    "translation": "As montanhas estão cobertas de neve.",
    "rule": "Colocação fixa: *covered* + **with**."
  },
  {
    "preposition": "with",
    "category": "concordância",
    "sentence": "I completely agree ___ you.",
    "fullSentence": "I completely agree **with** you.",
    "translation": "Eu concordo completamente com você.",
    "rule": "Verbo + preposição fixa: *agree* + **with**."
  },
  {
    "preposition": "with",
    "category": "lidar / resolver",
    "sentence": "How do you deal ___ stress?",
    "fullSentence": "How do you deal **with** stress?",
    "translation": "Como você lida com o estresse?",
    "rule": "Verbo + preposição fixa: *deal* + **with**."
  },
  {
    "preposition": "with",
    "category": "emoção / sentimento",
    "sentence": "She was shaking ___ fear.",
    "fullSentence": "She was shaking **with** fear.",
    "translation": "Ela estava tremendo de medo.",
    "rule": "Reação física causada por emoção intensa usa **with**."
  },
  {
    "preposition": "with",
    "category": "satisfação / raiva",
    "sentence": "Are you happy ___ your new phone?",
    "fullSentence": "Are you happy **with** your new phone?",
    "translation": "Você está feliz com o seu celular novo?",
    "rule": "Sentimento em relação a algo (*happy/angry/pleased with*) usa **with**."
  },
  {
    "preposition": "with",
    "category": "satisfação / raiva",
    "sentence": "My teacher was angry ___ me.",
    "fullSentence": "My teacher was angry **with** me.",
    "translation": "Meu professor ficou bravo comigo.",
    "rule": "*Angry* + **with** + pessoa."
  },
  {
    "preposition": "with",
    "category": "familiaridade",
    "sentence": "Are you familiar ___ this software?",
    "fullSentence": "Are you familiar **with** this software?",
    "translation": "Você está familiarizado com este software?",
    "rule": "Colocação fixa: *familiar* + **with**."
  },
  {
    "preposition": "with",
    "category": "paciência / cuidado",
    "sentence": "Please be careful ___ that vase.",
    "fullSentence": "Please be careful **with** that vase.",
    "translation": "Por favor, tenha cuidado com aquele vaso.",
    "rule": "Colocação fixa: *careful / patient* + **with**."
  },
  {
    "preposition": "with",
    "category": "compartilhar",
    "sentence": "Can I share my umbrella ___ you?",
    "fullSentence": "Can I share my umbrella **with** you?",
    "translation": "Posso dividir meu guarda-chuva com você?",
    "rule": "Verbo + preposição fixa: *share* + **with**."
  },
  {
    "preposition": "with",
    "category": "ajuda",
    "sentence": "Can you help me ___ my homework?",
    "fullSentence": "Can you help me **with** my homework?",
    "translation": "Você pode me ajudar com minha lição de casa?",
    "rule": "Ajudar alguém em uma tarefa usa *help ...* **with**."
  },
  {
    "preposition": "with",
    "category": "modo / maneira",
    "sentence": "She answered the question ___ a smile.",
    "fullSentence": "She answered the question **with** a smile.",
    "translation": "Ela respondeu à pergunta com um sorriso.",
    "rule": "Modo ou expressão acompanhando a ação usa **with**."
  },
  {
    "preposition": "with",
    "category": "oposição / competição",
    "sentence": "Our company competes ___ big brands.",
    "fullSentence": "Our company competes **with** big brands.",
    "translation": "Nossa empresa compete com grandes marcas.",
    "rule": "Competir/lutar com alguém usa *compete/fight* + **with**."
  },
  {
    "preposition": "from",
    "category": "origem / nacionalidade",
    "sentence": "Where are you ___?",
    "fullSentence": "Where are you **from**?",
    "translation": "De onde você é?",
    "rule": "**From** indica o ponto de origem ou naturalidade."
  },
  {
    "preposition": "from",
    "category": "origem / procedência",
    "sentence": "This cheese comes ___ Minas Gerais.",
    "fullSentence": "This cheese comes **from** Minas Gerais.",
    "translation": "Este queijo vem de Minas Gerais.",
    "rule": "Procedência de produtos ou pessoas usa **from**."
  },
  {
    "preposition": "from",
    "category": "ponto de partida (espaço)",
    "sentence": "The bus goes ___ downtown to the airport.",
    "fullSentence": "The bus goes **from** downtown to the airport.",
    "translation": "O ônibus vai do centro até o aeroporto.",
    "rule": "Ponto inicial de um trajeto usa **from**."
  },
  {
    "preposition": "from",
    "category": "ponto de partida (tempo)",
    "sentence": "I work ___ Monday to Friday.",
    "fullSentence": "I work **from** Monday to Friday.",
    "translation": "Eu trabalho de segunda a sexta.",
    "rule": "Início de um intervalo de tempo usa **from**."
  },
  {
    "preposition": "from",
    "category": "remetente / fonte",
    "sentence": "I got a birthday card ___ my grandma.",
    "fullSentence": "I got a birthday card **from** my grandma.",
    "translation": "Recebi um cartão de aniversário da minha avó.",
    "rule": "Quem enviou ou deu algo usa **from**."
  },
  {
    "preposition": "from",
    "category": "fonte de informação",
    "sentence": "I learned a lot ___ that documentary.",
    "fullSentence": "I learned a lot **from** that documentary.",
    "translation": "Aprendi muito com aquele documentário.",
    "rule": "Fonte de aprendizado ou informação usa **from**."
  },
  {
    "preposition": "from",
    "category": "empréstimo",
    "sentence": "Can I borrow a pen ___ you?",
    "fullSentence": "Can I borrow a pen **from** you?",
    "translation": "Posso pegar uma caneta emprestada com você?",
    "rule": "Pegar emprestado de alguém usa *borrow* + **from**."
  },
  {
    "preposition": "from",
    "category": "diferença",
    "sentence": "My opinion is different ___ yours.",
    "fullSentence": "My opinion is different **from** yours.",
    "translation": "Minha opinião é diferente da sua.",
    "rule": "Colocação fixa: *different* + **from**."
  },
  {
    "preposition": "from",
    "category": "distância / separação",
    "sentence": "The hotel is five minutes ___ the beach.",
    "fullSentence": "The hotel is five minutes **from** the beach.",
    "translation": "O hotel fica a cinco minutos da praia.",
    "rule": "Distância a partir de um ponto usa **from**."
  },
  {
    "preposition": "from",
    "category": "distância / separação",
    "sentence": "Keep the medicine away ___ children.",
    "fullSentence": "Keep the medicine away **from** children.",
    "translation": "Mantenha o remédio longe das crianças.",
    "rule": "Afastamento usa *away* + **from**."
  },
  {
    "preposition": "from",
    "category": "proteção",
    "sentence": "Sunglasses protect your eyes ___ the sun.",
    "fullSentence": "Sunglasses protect your eyes **from** the sun.",
    "translation": "Óculos de sol protegem seus olhos do sol.",
    "rule": "Proteger de algo usa *protect* + **from**."
  },
  {
    "preposition": "from",
    "category": "prevenção",
    "sentence": "The rain stopped us ___ playing soccer.",
    "fullSentence": "The rain stopped us **from** playing soccer.",
    "translation": "A chuva nos impediu de jogar futebol.",
    "rule": "Impedir alguém de fazer algo usa *stop/prevent ...* **from**."
  },
  {
    "preposition": "from",
    "category": "saúde / sofrimento",
    "sentence": "He suffers ___ chronic headaches.",
    "fullSentence": "He suffers **from** chronic headaches.",
    "translation": "Ele sofre de dores de cabeça crônicas.",
    "rule": "Colocação fixa: *suffer* + **from**."
  },
  {
    "preposition": "from",
    "category": "recuperação",
    "sentence": "She is recovering ___ the flu.",
    "fullSentence": "She is recovering **from** the flu.",
    "translation": "Ela está se recuperando da gripe.",
    "rule": "Colocação fixa: *recover* + **from**."
  },
  {
    "preposition": "from",
    "category": "transformação de material",
    "sentence": "Wine is made ___ grapes.",
    "fullSentence": "Wine is made **from** grapes.",
    "translation": "Vinho é feito de uvas.",
    "rule": "Quando o material original muda de forma, use *made* + **from**."
  },
  {
    "preposition": "from",
    "category": "causa / consequência",
    "sentence": "My legs hurt ___ running yesterday.",
    "fullSentence": "My legs hurt **from** running yesterday.",
    "translation": "Minhas pernas doem por ter corrido ontem.",
    "rule": "Causa de cansaço ou dor usa **from**."
  },
  {
    "preposition": "from",
    "category": "ponto de vista",
    "sentence": "___ my point of view, it's a great idea.",
    "fullSentence": "**From** my point of view, it's a great idea.",
    "translation": "Do meu ponto de vista, é uma ótima ideia.",
    "rule": "Expressão fixa: **from my point of view**."
  },
  {
    "preposition": "from",
    "category": "esconder / fugir",
    "sentence": "Don't hide the truth ___ me.",
    "fullSentence": "Don't hide the truth **from** me.",
    "translation": "Não esconda a verdade de mim.",
    "rule": "Esconder algo de alguém usa *hide ...* **from**."
  },
  {
    "preposition": "from",
    "category": "escapar",
    "sentence": "The dog escaped ___ the yard.",
    "fullSentence": "The dog escaped **from** the yard.",
    "translation": "O cachorro escapou do quintal.",
    "rule": "Fugir/escapar de um lugar usa *escape* + **from**."
  },
  {
    "preposition": "from",
    "category": "memória / zero",
    "sentence": "He played the whole song ___ memory.",
    "fullSentence": "He played the whole song **from** memory.",
    "translation": "Ele tocou a música inteira de cabeça (memória).",
    "rule": "Expressão fixa: **from memory / from scratch**."
  }
];
