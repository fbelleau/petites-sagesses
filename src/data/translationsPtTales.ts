export interface TalePt {
  title: string;
  origin: string;
  teaser: string;
  summaryParagraphs: string[];
  wisdomTheme: string;
  wisdomQuestion: string;
  imageAlt: string;
  plateCaption: string;
  sourceOrAdaptation: string;
}

export const TALES_PT: Record<string, TalePt> = {
  '01': {
    title: 'Vovó Galinha (Mamie Poulette)',
    origin: 'Tradição oral francófona · Adaptado da coletânea de Geneviève Massignon',
    teaser:
      'A caminho da aldeia de Sainte-Pétronille para curar sua dor de cabeça, Vovó Galinha multiplica os encontros surpreendentes.',
    summaryParagraphs: [
      'Numa bela manhã, Vovó Galinha acorda com uma dor de cabeça teimosa. Decidida a encontrar um remédio, ela amarra seu xale e põe o pé na estrada rumo à aldeia de Sainte-Pétronille. Ao longo do caminho sinuoso, cada encontro vira ocasião para trocas espirituosas, solidariedade e reviravoltas encantadoras.',
      'Conduzido pela voz calorosa e ritmada de Judith Poirier, este conto acumulativo do patrimônio oral convida as crianças a acompanhar os passos determinados de uma pequena heroína engenhosa. Depois da história, Sylvette a coruja e Mark Kuzmin conversam com humor sobre entreajuda, perseverança e o cuidado uns com os outros.',
    ],
    wisdomTheme: 'Entreajuda e engenhosidade',
    wisdomQuestion:
      'Quando algo não vai bem, como nossos amigos e as pessoas que encontramos pelo caminho podem nos ajudar a melhorar?',
    imageAlt:
      'Ilustração em guache de Vovó Galinha usando um xale numa estrada de outono rumo à aldeia de Sainte-Pétronille',
    plateCaption:
      'Prancha 01 — Na estrada para Sainte-Pétronille, inspirada no universo de Mamie Poulette.',
    sourceOrAdaptation:
      'Conto tradicional, adaptado da coletânea de Geneviève Massignon',
  },
  '02': {
    title: 'Aspan, o pequeno lagarto',
    origin: 'Lenda tradicional de Guna Yala (Panamá)',
    teaser:
      'No coração da floresta tropical, o minúsculo lagarto Aspan ousa desafiar o temível jaguar para devolver o fogo ao seu povo.',
    summaryParagraphs: [
      'Há muito tempo, nas terras de Guna Yala, o fogo precioso foi roubado e guardado com ciúme por um poderoso jaguar nas profundezas da mata. Enquanto os maiores animais hesitam diante de sua força, Aspan, um lagartinho ágil e astuto, oferece-se para tentar o impossível.',
      'Narrada com delicadeza e musicalidade por Saulo Olmedo Evans, esta lenda panamenha celebra a coragem tranquila e a inteligência diante do medo. Na conversa após o conto, Sylvette a coruja e Gloria Nathan refletem sobre o que significa ser valente — mesmo quando se é bem pequeno.',
    ],
    wisdomTheme: 'Coragem e partilha',
    wisdomQuestion:
      'É preciso ser grande e forte para realizar grandes feitos, ou a astúcia e a coragem podem bastar?',
    imageAlt:
      'Ilustração em guache do pequeno lagarto Aspan segurando uma faísca luminosa de fogo sobre um galho musgoso perto de um jaguar adormecido',
    plateCaption: 'Prancha 02 — A faísca de Aspan na noite de Guna Yala.',
    sourceOrAdaptation: 'Lenda tradicional do povo Guna (Guna Yala, Panamá)',
  },
  '03': {
    title: 'Masha e o urso',
    origin: 'Conto tradicional russo',
    teaser:
      'Perdida na floresta de bétulas, a esperta Masha cria um plano saboroso com bolinhos quentinhos para reencontrar seus avós.',
    summaryParagraphs: [
      'Enquanto colhe frutinhas silvestres no bosque com suas amigas, a pequena Masha se perde e chega à cabana de um grande urso que não a deixa partir. Em vez de se entregar ao desânimo, a menina observa-o com calma e assa uma cesta de bolinhos quentes para seus avós… escondendo-se ela mesma dentro dela.',
      'Interpretado com ternura e vivacidade por Céline Jantet, este grande clássico da tradição oral russa faz sorrir pequenos e grandes. Ao final do episódio, Sylvette a coruja e Yoan Belhumeur exploram a força da imaginação, a calma diante dos imprevistos e o valor da liberdade.',
    ],
    wisdomTheme: 'Engenhosidade e serenidade',
    wisdomQuestion:
      'Como usar a imaginação e manter a calma para encontrar uma saída numa situação difícil?',
    imageAlt:
      'Ilustração em guache de Masha com sua cesta diante da cabana de madeira do urso na floresta de bétulas',
    plateCaption: 'Prancha 03 — A astúcia da cesta na floresta de bétulas.',
    sourceOrAdaptation: 'Conto tradicional russo, versão oral de Céline Jantet',
  },
  '04': {
    title: 'A sopa dos músculos',
    origin: 'Conto de criação quebequense · Renée Robitaille',
    teaser:
      'O pequeno Arthur inventa mil desculpas para evitar provar a sopa verde de favas fumegante preparada por sua mãe.',
    summaryParagraphs: [
      'Diante de sua tigela fumegante de sopa verde de favas, Arthur faz careta. Decidido a não engolir uma única colherada, o menino emprega toda a sua energia para negociar, distrair e inventar pretextos cada vez mais criativos — até que a curiosidade fala mais alto.',
      'Escrito e narrado com humor vibrante por Renée Robitaille, este conto original enraizado no aconchego familiar do Quebec transforma um desafio cotidiano numa aventura deliciosa. Depois, Sylvette a coruja e Maëlle Fernandez conversam sobre o prazer de ousar experimentar o novo e superar receios.',
    ],
    wisdomTheme: 'Curiosidade e abertura para o novo',
    wisdomQuestion:
      'Por que às vezes hesitamos antes de experimentar algo desconhecido, e que surpresas descobrimos quando ousamos provar?',
    imageAlt:
      'Ilustração em guache do jovem Arthur sentado a uma mesa de madeira observando uma tigela fumegante de sopa verde de favas',
    plateCaption: 'Prancha 04 — A tigela fumegante de Arthur na cozinha de inverno.',
    sourceOrAdaptation: 'Conto de criação original de Renée Robitaille',
  },
  '05': {
    title: 'A galinhazinha vermelha',
    origin: 'Conto tradicional · Narrado por Marta Saenz de la Calzada',
    teaser:
      'De um grão de trigo até o pão dourado que perfuma o terreiro, a galinhazinha vermelha revela o valor do esforço e da cooperação.',
    summaryParagraphs: [
      'Ciscando no pátio da fazenda, a galinhazinha vermelha encontra alguns grãos de trigo. A cada etapa — plantar, colher, moer a farinha, sovar e assar o pão — ela pede ajuda aos outros animais, que preferem descansar. Porém, quando o aroma do pão quentinho se espalha, todos aparecem correndo!',
      'Animado pela expressividade luminosa de Marta Saenz de la Calzada, este relato atemporal desperta sempre ricas reflexões nas crianças. Com Sylvette a coruja e Laurence Chartré, o episódio abre um diálogo sincero sobre justiça, trabalho em equipe e a alegria de partilhar.',
    ],
    wisdomTheme: 'Cooperação, justiça e partilha',
    wisdomQuestion:
      'É justo dividir quando ninguém quis ajudar, e como despertar nos outros a vontade de participar juntos?',
    imageAlt:
      'Ilustração em guache da galinhazinha vermelha ao lado de feixes de trigo dourado e de um forno de pão aceso ao entardecer',
    plateCaption: 'Prancha 05 — A colheita e o forno de pão da galinhazinha vermelha.',
    sourceOrAdaptation: 'Conto tradicional, interpretação de Marta Saenz de la Calzada',
  },
  '06': {
    title: 'O cervo e a criança',
    origin: 'Conto de criação · Ariane Labonté',
    teaser:
      'No silêncio sereno de uma clareira de inverno, uma criança e um cervo se observam e aprendem a linguagem delicada da confiança.',
    summaryParagraphs: [
      'À beira dos bordos cobertos de neve, quando o céu ganha as cores do crepúsculo, uma criança com uma pequena lanterna cruza o olhar com um cervo imóvel. Para acolher esse instante frágil, é preciso desacelerar, escutar a respiração da floresta e respeitar o espaço do outro.',
      'Tecido com imagens poéticas por Ariane Labonté, este conto original celebra o elo sutil que une o ser humano à natureza selvagem. Em seguida, Sylvette a coruja prolonga o encantamento com uma criança convidada em torno da paciência, da escuta e do respeito à vida.',
    ],
    wisdomTheme: 'Paciência, escuta e respeito à vida',
    wisdomQuestion:
      'O que o silêncio nos ensina quando encontramos um animal selvagem ou alguém que precisa se sentir seguro?',
    imageAlt:
      'Ilustração em guache de uma criança segurando uma lanterna numa clareira nevada diante de um cervo sob um céu estrelado',
    plateCaption: 'Prancha 06 — Encontro à luz da lanterna na clareira de inverno.',
    sourceOrAdaptation: 'Conto de criação original de Ariane Labonté',
  },
  '07': {
    title: 'A Gougou da montanha',
    origin: 'Conto de criação quebequense · Eric Michaud',
    teaser:
      'Doze irmãos e irmãs teimosos recusam-se a tomar banho — para grande alegria da Gougou da montanha, que fareja um banquete!',
    summaryParagraphs: [
      'Doze irmãos e irmãs recusam-se teimosamente a tomar banho toda noite, convencidos de que vão se sujar de novo na manhã seguinte. Mas lá no alto dos picos arborizados espreita a Gougou da montanha, uma criatura apaixonada por crianças sujinhas que fareja imediatamente um banquete irresistível.',
      'Contada com a energia brincalhona de Eric Michaud, esta aventura divertida lança os doze irmãos numa correria hilária. Depois, Sylvette a coruja conversa com bom humor sobre hábitos cotidianos e o cuidado consigo mesmo.',
    ],
    wisdomTheme: 'Autocuidado e senso de humor',
    wisdomQuestion:
      'Por que alguns hábitos do dia a dia parecem chatos no começo, mesmo quando nos protegem e mantêm nossa saúde?',
    imageAlt:
      'Ilustração em guache da Gougou da montanha farejando o ar acima de uma cabana iluminada onde crianças riem em tinas cheias de espuma',
    plateCaption: 'Prancha 07 — A Gougou fareja o ar da noite acima da cabana na montanha.',
    sourceOrAdaptation: 'Conto de criação original de Eric Michaud',
  },
  '08': {
    title: 'Lili e o seu irmãozinho',
    origin: 'Conto tradicional russo · Narrado por Nadine Walsh',
    teaser:
      'Quando gansos selvagens levam seu irmãozinho para a floresta, Lili parte corajosamente em sua busca até uma estranha cabana sobre pernas de galinha.',
    summaryParagraphs: [
      'Enquanto os pais trabalham, Lili recebe a missão de cuidar do irmãozinho no jardim. Mas um instante de distração basta para que um bando de gansos selvagens desça dos céus e carregue o pequeno para o fundo da mata.',
      'Determinada a trazê-lo de volta em segurança, Lili segue as pistas por encontros surpreendentes até descobrir uma misteriosa cabana de madeira apoiada em pernas gigantes de galinha. Narrado por Nadine Walsh, este conto clássico celebra o amor fraternal, a gentileza e a coragem.',
    ],
    wisdomTheme: 'Responsabilidade, gentileza e ajuda mútua',
    wisdomQuestion:
      'Como ajudar os outros pelo caminho nos torna mais fortes quando nós mesmos precisamos de apoio?',
    imageAlt:
      'Ilustração em aquarela da corajosa Lili seguindo os gansos selvagens por uma trilha na floresta até uma cabana de madeira sobre pernas de galinha',
    plateCaption:
      'Prancha 08 — Nas pegadas dos gansos selvagens até a cabana sobre pernas de galinha.',
    sourceOrAdaptation: 'Conto tradicional russo, versão oral de Nadine Walsh',
  },
  '09': {
    title: 'A sereia de Gougounequit',
    origin: 'Conto de criação quebequense · Sylvain Rivard',
    teaser:
      'Em Gougounequit, uma sereia que canta para a lua coleciona uma montanha de chinelos perdidos… mesmo sem ter pés!',
    summaryParagraphs: [
      'Sobre sua rocha em Gougounequit, uma sereia divertida passa as noites cantando para a lua e recolhendo todos os chinelos solitários trazidos pelas ondas. Só um detalhe a intriga: ela tem uma montanha de chinelos e nenhum pé para calçá-los!',
      'Felizmente, seu amigo esperto, o bagre, tem uma ideia brilhante. Criado e narrado por Sylvain Rivard — que também criou as ilustrações originais da série —, este conto litorâneo cheio de graça celebra a criatividade, a amizade e a alegria de partilhar.',
    ],
    wisdomTheme: 'Imaginação, amizade e partilha',
    wisdomQuestion:
      'O que podemos fazer com objetos de que não precisamos mais para que tragam alegria a outra pessoa?',
    imageAlt:
      'Ilustração em aquarela e guache de uma sereia alegre cercada de chinelos coloridos sobre uma rocha sob o luar ao lado de seu amigo bagre',
    plateCaption: 'Prancha 09 — Canções para a lua e chinelos perdidos em Gougounequit.',
    sourceOrAdaptation: 'Conto de criação original de Sylvain Rivard',
  },
  '10': {
    title: 'A pereira de Jacqueline',
    origin: 'Conto tradicional · Narrado por Carine Kasparian',
    teaser:
      'Com a cabeça nas nuvens, Jacqueline segue ao pé da letra os conselhos da mãe na volta do mercado — com resultados hilários.',
    summaryParagraphs: [
      'Todos os dias, Jacqueline ajuda no mercado e volta para casa com pequenos presentes. Para não perder nada no caminho, segue fielmente as orientações da mãe — mas, distraída, aplica cada conselho no dia seguinte ao presente errado e quase sempre volta de mãos vazias… até um dia muito especial!',
      'Contado com ternura e humor por Carine Kasparian, este clássico conto cômico arranca boas risadas e convida, ao lado de Sylvette a coruja, a refletir sobre atenção e bom senso.',
    ],
    wisdomTheme: 'Atenção, discernimento e encantamento',
    wisdomQuestion:
      'A mesma solução serve para todas as situações, ou às vezes precisamos pensar de um jeito novo?',
    imageAlt:
      'Ilustração botânica em aquarela da sonhadora Jacqueline carregando sua cesta sob uma pereira dourada florida num caminho rural',
    plateCaption: 'Prancha 10 — Jacqueline no caminho florido sob a grande pereira.',
    sourceOrAdaptation: 'Conto tradicional, adaptação oral de Carine Kasparian',
  },
  '11': {
    title: 'A pena mágica',
    origin: 'Conto de criação · Eveline Ménard',
    teaser:
      '“Pena, mostre-me o mundo!” Das planícies nevadas às dunas ensolaradas do deserto, uma criança levanta voo rumo ao desconhecido.',
    summaryParagraphs: [
      '“Pena, mostre-me o mundo!” Com essas palavras, uma criança e sua pena mágica luminosa embarcam numa jornada poética sobre vastas planícies cobertas de neve e desertos dourados, rumo a horizontes nunca imaginados.',
      'Narrado com delicadeza por Eveline Ménard, este conto original lembra que descobrir o desconhecido pede sempre uma faísca de coragem. Depois, Sylvette a coruja conversa sobre curiosidade, encantamento e abertura para o mundo.',
    ],
    wisdomTheme: 'Coragem para explorar e abertura ao mundo',
    wisdomQuestion:
      'Se uma pena mágica pudesse levar você a qualquer lugar da Terra, qual cantinho gostaria de descobrir primeiro?',
    imageAlt:
      'Ilustração poética em aquarela de uma criança curiosa voando ao lado de uma grande pena cintilante entre picos nevados e dunas douradas do deserto',
    plateCaption: 'Prancha 11 — O voo da pena mágica entre a neve e o deserto.',
    sourceOrAdaptation: 'Conto de criação original de Eveline Ménard',
  },
  '12': {
    title: 'Niño Samik',
    origin: 'Conto tradicional equatoriano · Narrado por Mireya Bayancela',
    teaser:
      'O passarinho azul que cantava todas as manhãs na janela do pequeno Samik desapareceu — e uma grande tristeza toma conta da aldeia.',
    summaryParagraphs: [
      'Todas as manhãs nas montanhas do Equador, um belo pássaro azul vem cantar à janela do pequeno Samik para saudar o amanhecer. Mas certo dia o silêncio se instala e o pássaro não aparece, deixando Samik e toda a família muito tristes.',
      'Contado com voz calorosa e musical por Mireya Bayancela, este conto tradicional equatoriano trata com suavidade do amor, da liberdade e do respeito por todos os seres vivos, enquanto Sylvette reflete sobre a diferença entre amar e aprisionar.',
    ],
    wisdomTheme: 'Liberdade, carinho e respeito',
    wisdomQuestion:
      'Como podemos mostrar a um pássaro ou a um amigo que o amamos, respeitando sempre a sua liberdade?',
    imageAlt:
      'Ilustração em guache andino do pequeno Samik de poncho tecido olhando pela janela de madeira esculpida para montanhas verdes e um pássaro azul brilhante',
    plateCaption: 'Prancha 12 — À janela de Samik, o canto do pássaro azul nos Andes.',
    sourceOrAdaptation:
      'Conto tradicional equatoriano, versão oral de Mireya Bayancela',
  },
  '13': {
    title: 'A lenda do pequeno pinheiro',
    origin: 'Conto tradicional · Narrado por Sylvi Belleau',
    teaser:
      'Em pleno inverno, um passarinho ferido procura abrigo entre as árvores da floresta — até encontrar um pinheiro modesto de coração enorme.',
    summaryParagraphs: [
      'Quando o vento gelado do inverno varre a floresta, um passarinho de asa ferida pede abrigo às grandes árvores orgulhosas, que lhe negam proteção. Apenas um pequeno pinheiro humilde abre generosamente seus ramos verdes para aquecê-lo.',
      'Narrada com doçura por Sylvi Belleau, cofundadora da série, esta lenda de inverno explica poeticamente por que o pinheiro mantém seu manto verde o ano inteiro — uma bela reflexão sobre generosidade, acolhimento e gratidão.',
    ],
    wisdomTheme: 'Generosidade e acolhimento',
    wisdomQuestion:
      'Como um pequeno gesto de hospitalidade pode aquecer todo um inverno?',
    imageAlt:
      'Prancha ilustrada de um pequeno pinheiro nevado abrigando um passarinho de peito vermelho sob uma estrela de inverno',
    plateCaption: 'Prancha 13 — Os ramos protetores do pequeno pinheiro na noite de inverno.',
    sourceOrAdaptation: 'Lenda tradicional de inverno, recontada por Sylvi Belleau',
  },
  '14': {
    title: 'O céu e as crianças',
    origin: 'Conto tradicional · Narrado por Franck Sylvestre',
    teaser:
      'Há muito tempo o céu era tão baixo que os adultos viviam batendo a cabeça — até as crianças unirem suas forças e seus gravetos.',
    summaryParagraphs: [
      'Há muitíssimo tempo, o céu pendia tão baixo sobre a terra que os adultos precisavam andar curvados para não bater a testa. Preocupadas com o mundo, as crianças reúnem suas varas de madeira e combinam engenho e união para empurrar o céu lá para o alto, todas juntas.',
      'Conduzido pela voz vibrante e ritmada de Franck Sylvestre, este conto tradicional celebra a força do coletivo e a inteligência das crianças, abrindo espaço para Sylvette imaginar o que podemos transformar juntos.',
    ],
    wisdomTheme: 'Cooperação e força coletiva',
    wisdomQuestion:
      'O que se torna possível quando várias crianças unem suas ideias e suas forças?',
    imageAlt:
      'Prancha ilustrada de crianças erguendo juntas longas varas de madeira para levantar um céu estrelado sobre colinas douradas',
    plateCaption: 'Prancha 14 — Juntas, as crianças erguem o céu bem alto.',
    sourceOrAdaptation: 'Conto tradicional, recontado por Franck Sylvestre',
  },
  '15': {
    title: 'Mamãe Ratinha',
    origin: 'Conto tradicional · Narrado por Myriame El Yamani',
    teaser:
      'Como ficar de olho em 123 filhotes agitados quando o gato ronda por perto? A Mamãe Ratinha nunca fica sem boas ideias!',
    summaryParagraphs: [
      'Um, dois, três… até cento e vinte e três ratinhos! Com as patas ocupadas pela ninhada animada que corre para cada cantinho assim que o gato vira as costas, a Mamãe Ratinha usa toda a sua ternura e esperteza para proteger a família inteira.',
      'Narrado com vivacidade e humor por Myriame El Yamani, este conto tradicional faz pequenos e grandes rirem juntos enquanto celebra o cuidado familiar, a paciência e a presença de espírito.',
    ],
    wisdomTheme: 'Cuidado, união familiar e criatividade',
    wisdomQuestion:
      'Como cada pessoa da família pode ajudar quando a casa está cheia de movimento?',
    imageAlt:
      'Prancha ilustrada de Mamãe Ratinha de avental cercada por seus muitos filhotinhos perto de uma grande xícara de porcelana',
    plateCaption: 'Prancha 15 — A alegre família de ratinhos da Mamãe Ratinha.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Myriame El Yamani',
  },
  '16': {
    title: 'A pequena gambá',
    origin: 'Conto de criação quebequense · Le Père Garneau',
    teaser:
      'Para tranquilizar sua avó que já não vê nem ouve tão bem, a pequena gambá Sophia parte pela floresta ao encontro da Mãe Natureza.',
    summaryParagraphs: [
      'Sophia, a pequena gambá, ama profundamente sua avó, que enxerga e escuta cada vez menos, mas faz questão de cuidar da neta. Para tranquilizá-la com carinho sem abrir mão de brincar, Sophia segue seu faro fino pela mata para pedir conselho à Mãe Natureza.',
      'Contado com a malícia afetuosa de Le Père Garneau, este conto original celebra o elo entre avós e netos e revela com humor o que torna cada criatura única.',
    ],
    wisdomTheme: 'Amor entre gerações e singularidade',
    wisdomQuestion:
      'Como podemos tranquilizar quem amamos sem deixar de ser exatamente quem somos?',
    imageAlt:
      'Prancha ilustrada da pequena gambá Sophia caminhando numa floresta dourada de bétulas rumo à silhueta luminosa da Mãe Natureza',
    plateCaption: 'Prancha 16 — A pequena gambá Sophia encontra a Mãe Natureza.',
    sourceOrAdaptation: 'Conto de criação original de Le Père Garneau',
  },
  '17': {
    title: 'Os guardiões dos segredos',
    origin: 'Conto tradicional da Ilha da Tartaruga · Daniel Richer',
    teaser:
      'Com a ajuda do sapo, do peixe e do arco-íris, o lobinho guarda em sua bolsa mágica um segredo colorido capaz de iluminar todos os corações.',
    summaryParagraphs: [
      'O pequeno lobo percorre a floresta para preparar uma surpresa especial para adultos e crianças da Ilha da Tartaruga. Com a cumplicidade do sapo, do peixe do rio e do arco-íris, ele reúne em sua bolsa um precioso segredo colorido que faz os corações sorrirem.',
      'Transmitido pela voz calorosa e imagética de Daniel Richer, este conto tradicional celebra a harmonia com a natureza, a confiança e a alegria de presentear.',
    ],
    wisdomTheme: 'Confiança, alegria e conexão com a natureza',
    wisdomQuestion:
      'Qual é a diferença entre um belo segredo de surpresa e um segredo que pesa demais no coração?',
    imageAlt:
      'Prancha ilustrada do pequeno lobo à margem do rio sob um arco-íris brilhante com sua bolsa luminosa, um peixe saltando e um sapo',
    plateCaption: 'Prancha 17 — O segredo colorido do lobinho na Ilha da Tartaruga.',
    sourceOrAdaptation: 'Conto tradicional, recontado por Daniel Richer',
  },
  '18': {
    title: 'O sapo e Simbi',
    origin: 'Conto tradicional haitiano · Narrado por Djennie Laguerre',
    teaser:
      'Incomodado com a folia à beira do rio, o senhor Sapo rouba a chave mágica de Simbi, guardiã das águas — sem pensar nas consequências.',
    summaryParagraphs: [
      'O senhor Sapo adora o silêncio e suas longas sonecas. Irritado com as risadas e brincadeiras dos animais que vêm beber no rio, ele rouba em segredo a chave mágica de Simbi, guardiã das águas — sem imaginar o que acontece quando a água seca para todos.',
      'Contado com musicalidade vibrante por Djennie Laguerre, este conto haitiano ilumina o cuidado com os bens comuns e a arte de conviver em paz respeitando as diferenças.',
    ],
    wisdomTheme: 'Partilha dos bens comuns e convivência',
    wisdomQuestion:
      'Como equilibrar o nosso desejo de sossego com o direito de todos aproveitarem também a natureza?',
    imageAlt:
      'Prancha ilustrada de um sapo mal-humorado sobre uma pedra musgosa do rio ao lado da chave dourada cintilante de Simbi sob uma lua tropical',
    plateCaption: 'Prancha 18 — O senhor Sapo e a chave dourada de Simbi.',
    sourceOrAdaptation: 'Conto tradicional haitiano, versão oral de Djennie Laguerre',
  },
  '19': {
    title: 'Os três machados',
    origin: 'Conto tradicional · Narrado por Marylyn Peringer',
    teaser:
      'Quando um lenhador honesto deixa cair seu machado no mar, uma sereia bondosa testa sua sinceridade com tesouros de ouro e prata.',
    summaryParagraphs: [
      'Um lenhador íntegro deixa escapar sem querer seu simples machado de ferro nas águas fundas do mar. Incapaz de recuperá-lo sozinho, recebe a ajuda de uma sereia gentil, que mergulha e lhe oferece sucessivamente um machado de ouro, um de prata e, por fim, sua modesta ferramenta antiga.',
      'Narrado com sensibilidade por Marylyn Peringer, este clássico atemporal faz brilhar o valor da honestidade, da justiça e do contentamento — enriquecido pelas perguntas sábias de Sylvette a coruja.',
    ],
    wisdomTheme: 'Honestidade e justiça',
    wisdomQuestion:
      'Por que às vezes é difícil dizer a verdade quando algo muito brilhante e tentador aparece diante de nós?',
    imageAlt:
      'Prancha ilustrada de três machados — de ferro, prata e ouro — erguendo-se acima de ondas esmeralda junto a um cais de madeira',
    plateCaption: 'Prancha 19 — Ferro, prata e ouro: a prova dos três machados.',
    sourceOrAdaptation: 'Conto tradicional, recontado por Marylyn Peringer',
  },
  '20': {
    title: 'O castor perdeu sua casa',
    origin: 'Conto de criação franco-ontariano · Alexandre Matte',
    teaser:
      'Depois de três dias de trabalho duro, uma tempestade arrasta a barragem do castor. Será que o alce, o coelho e a tartaruga vão devolver-lhe a coragem de recomeçar?',
    summaryParagraphs: [
      'Após três dias inteiros erguendo sua barragem à beira do rio, o castor vê uma tempestade violenta levar toda a sua casa em instantes. Desconsolado, chora o dia inteiro até que um alce, um coelho e uma paciente tartaruga vêm um a um oferecer ajuda para reconstruir.',
      'Narrado com empatia por Alexandre Matte, este conto original aborda a resiliência, o acolhimento da tristeza e a força da amizade quando precisamos recomeçar.',
    ],
    wisdomTheme: 'Resiliência, entreajuda e perseverança',
    wisdomQuestion:
      'Quando algo que você construiu com muito esforço se desfaz, o que ajuda a aceitar a ajuda dos amigos e tentar de novo?',
    imageAlt:
      'Ilustração em estilo indígena do Quebec de um castor orgulhoso colocando o último ramo sobre sua barragem no rio',
    plateCaption: 'Prancha 20 — Depois da tempestade, o castor reconstrói com os amigos.',
    sourceOrAdaptation: 'Conto de criação original de Alexandre Matte (Petites sagesses)',
  },
  '21': {
    title: 'O galinho e o sultão',
    origin: 'Conto tradicional · Narrado por Stéphanie Bénéteau',
    teaser:
      'Empoleirado na janela do palácio, um galinho destemido exige em alto e bom som a devolução do tesouro tomado injustamente pelo poderoso sultão.',
    summaryParagraphs: [
      'Bem diante da janela suntuosa do palácio, um galinho recusa-se a ficar calado: ele exige em alto e bom som a moeda de ouro que o poderoso sultão lhe tirou sem razão. Mesmo quando os guardas tentam expulsá-lo, sua voz firme volta sempre em defesa da justiça.',
      'Contado com ritmo envolvente por Stéphanie Bénéteau, este conto vibrante mostra que até o menor dos seres pode defender o que é certo com coragem, astúcia e persistência.',
    ],
    wisdomTheme: 'Coragem, justiça e determinação',
    wisdomQuestion:
      'Como podemos defender aquilo que é justo mesmo quando alguém parece muito maior ou mais poderoso do que nós?',
    imageAlt:
      'Prancha ilustrada de um galinho orgulhoso cantando no parapeito ornamentado da janela do palácio dourado do sultão',
    plateCaption: 'Prancha 21 — O canto destemido do galinho à janela do palácio do sultão.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Stéphanie Bénéteau',
  },
  '22': {
    title: 'As garças e a tartaruga',
    origin: 'Conto tradicional · Narrado por Steven SLAB',
    teaser:
      'Quando a seca esvazia o pântano, as garças Schlick e Schlack bolam um plano aéreo para levar consigo sua velha amiga, a tartaruga Boubou.',
    summaryParagraphs: [
      'Sob um sol escaldante, o pântano seca e as garças Schlick e Schlack precisam migrar para o norte. Recusando-se a deixar para trás a velha amiga tartaruga Boubou, elas inventam um plano engenhoso pelos ares — com uma única regra: morder firme o galho e manter o bico fechado!',
      'Narrado com ritmo e bom humor por Steven SLAB, este conto clássico celebra a amizade fiel e desperta uma reflexão bem-humorada sobre autocontrole e escuta.',
    ],
    wisdomTheme: 'Amizade fiel e autocontrole',
    wisdomQuestion:
      'Por que às vezes é tão difícil ficar em silêncio quando estamos muito orgulhosos de algo empolgante?',
    imageAlt:
      'Prancha ilustrada de duas garças azuis carregando nos ares, ao pôr do sol dourado, a tartaruga Boubou pendurada num galho',
    plateCaption: 'Prancha 22 — O voo nas alturas de Schlick, Schlack e da tartaruga Boubou.',
    sourceOrAdaptation: 'Conto tradicional, adaptação oral de Steven SLAB',
  },
  '23': {
    title: 'Ti-Jean e a árvore dos desejos',
    origin: 'Conto popular francófono · Narrado por Judith Patouma',
    teaser:
      'A árvore dos desejos existe mesmo ou é só uma lenda? Curioso e decidido, Ti-Jean parte pela estrada para descobrir com os próprios olhos.',
    summaryParagraphs: [
      'A mágica árvore dos desejos existe de verdade no fundo da floresta ou é apenas uma bela história contada ao redor da fogueira? Determinado a descobrir, o jovem Ti-Jean prepara sua trouxa e adentra as trilhas sinuosas da mata.',
      'Narrado com poesia acolhedora por Judith Patouma, este conto clássico de jornada explora a esperança, a perseverança e a forma como nossos desejos mais sinceros nos transformam ao longo do caminho.',
    ],
    wisdomTheme: 'Esperança, curiosidade e perseverança',
    wisdomQuestion:
      'Se você encontrasse a árvore dos desejos, que pedido faria para si mesmo e qual faria para os outros?',
    imageAlt:
      'Prancha ilustrada do jovem Ti-Jean numa colina ao entardecer contemplando uma árvore dos desejos enfeitada com fitas douradas',
    plateCaption: 'Prancha 23 — Ti-Jean diante da árvore dos desejos ao cair da tarde.',
    sourceOrAdaptation: 'Conto tradicional de Ti-Jean, recontado por Judith Patouma',
  },
  '24': {
    title: 'Bonnie, a borboleta',
    origin: 'Conto de criação acadiano · Sheila LeBlanc',
    teaser:
      'Nos campos floridos da Acádia, a borboleta Bonnie descobre o suave milagre da transformação e encontra seu próprio lugar na natureza.',
    summaryParagraphs: [
      'Em meio a prados ensolarados cobertos de flores, a borboleta Bonnie desperta para o mundo e aprende, passo a passo, a confiar em suas asas luminosas. Por meio de encontros delicados levados pela brisa, ela descobre que crescer e se transformar pedem paciência e autoconfiança.',
      'Apresentado com o calor afetuoso da contadora acadiana Sheila LeBlanc, este conto original celebra a autoaceitação, a leveza e o encantamento diante da vida.',
    ],
    wisdomTheme: 'Transformação e confiança em si',
    wisdomQuestion:
      'Como é viver mudanças enquanto crescemos, e o que torna cada fase tão especial?',
    imageAlt:
      'Prancha ilustrada da borboleta Bonnie de asas douradas e turquesa voando sobre um prado ensolarado de tremoços',
    plateCaption: 'Prancha 24 — O voo de Bonnie sobre os prados floridos.',
    sourceOrAdaptation: 'Conto de criação original de Sheila LeBlanc',
  },
  '25': {
    title: 'O corcunda',
    origin: 'Conto tradicional acadiano · Narrado por Clara Dugas',
    teaser:
      'Rejeitado pela aldeia por ser diferente, um homem gentil encontra consolo entre os animais da floresta — e junto a um cisne branco solitário.',
    summaryParagraphs: [
      'Por ser corcunda, surdo e mudo, um homem de coração bondoso é afastado pelos moradores da aldeia e passa a viver tranquilamente numa cabaninha na orla da floresta. Todos os animais da mata lhe fazem companhia — apenas um elegante cisne branco desliza sozinho pelo lago.',
      'Transmitido com enorme delicadeza pela contadora acadiana Clara Dugas, este conto comovente convida as crianças a olhar além das aparências e cultivar empatia por quem se sente excluído.',
    ],
    wisdomTheme: 'Empatia, diferença e bondade',
    wisdomQuestion:
      'Como podemos acolher com carinho alguém que parece diferente ou que se sente sozinho?',
    imageAlt:
      'Prancha ilustrada de um lago de floresta iluminado pelo luar ao lado de uma cabana acolhedora onde desliza um único cisne branco',
    plateCaption: 'Prancha 25 — A cabana da floresta e o cisne branco sobre o lago.',
    sourceOrAdaptation: 'Conto tradicional acadiano, recontado por Clara Dugas',
  },
  '26': {
    title: 'O boneco de madeira do tio Gérald',
    origin: 'Conto de criação quebequense · François Lavallée',
    teaser:
      'Na varanda do tio Gérald, bonecos esculpidos em madeira ganham um brilho especial no dia em que a “felicidade em pessoa” passa assobiando.',
    summaryParagraphs: [
      'Na varanda de madeira do tio Gérald, bonecos esculpidos com paciência e arte encantam todos os passantes. Mas a casa inteira se ilumina com uma magia especial no dia em que a “felicidade em pessoa” faz uma parada por ali assobiando alegremente.',
      'Criado e narrado com a poesia calorosa de François Lavallée, este conto original celebra a alegria simples, o trabalho artesanal feito com amor e o olhar atento às pequenas maravilhas do cotidiano.',
    ],
    wisdomTheme: 'Alegria simples e encantamento do cotidiano',
    wisdomQuestion:
      'Como reconhecemos a felicidade quando ela passa pela nossa porta num dia comum?',
    imageAlt:
      'Prancha ilustrada de alegres bonecos de madeira esculpidos numa varanda iluminada por lanterna, cercados por notas musicais douradas',
    plateCaption: 'Prancha 26 — Os bonecos de madeira na varanda do tio Gérald.',
    sourceOrAdaptation: 'Conto de criação original de François Lavallée',
  },
  '27': {
    title: 'O rei e os ratos',
    origin: 'Conto tradicional · Narrado por Claudette L’Heureux',
    teaser:
      'Que confusão! Os ratos invadiram o castelo do rei para roer sua grande reserva de queijo — e os conselheiros têm uma ideia mirabolante.',
    summaryParagraphs: [
      'Que confusão! Os ratos invadiram o castelo do rei para devorar sua preciosa reserva de queijos. O que fazer? O rei fica sem palavras, mas seus conselheiros reais trazem na manga um plano pra lá de arriscado…',
      'Narrado com o humor poético e vibrante de Claudette L’Heureux, este conto tradicional hilário convida as crianças a pensar com Sylvette a coruja sobre as consequências inesperadas de soluções apressadas demais.',
    ],
    wisdomTheme: 'Previsão, equilíbrio e discernimento',
    wisdomQuestion:
      'Antes de escolher uma solução que parece fácil, por que vale a pena imaginar o que pode acontecer depois?',
    imageAlt:
      'Ilustração em guache de um rei espantado de pé sobre um banquinho no castelo enquanto ratinhos travessos roem enormes rodas de queijo dourado',
    plateCaption: 'Prancha 27 — Grande alvoroço no castelo em torno da reserva de queijo.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Claudette L’Heureux',
  },
  '28': {
    title: 'A torta de morangos',
    origin: 'Conto de criação quebequense · Isabelle Crépeau',
    teaser:
      'Para acordar seu avô que dormiu profundamente na cadeira de balanço, Rose atravessa a floresta em busca dos ingredientes de uma torta de morangos.',
    summaryParagraphs: [
      'O avô de Rose pegou num sono tão profundo na cadeira de balanço que nada consegue acordá-lo! Será que o perfume doce de uma torta de morangos fresquinha conseguiria despertá-lo? Rose sai para colher os ingredientes de sua sobremesa favorita e vive encontros inesperados pela trilha da mata.',
      'Imaginado e narrado com encanto por Isabelle Crépeau, este conto original celebra a ternura entre gerações, a iniciativa e a magia dos pequenos gestos feitos com amor.',
    ],
    wisdomTheme: 'Ternura familiar e perseverança',
    wisdomQuestion:
      'Que pequeno gesto carinhoso você pode preparar para alegrar o dia de alguém que você ama?',
    imageAlt:
      'Ilustração botânica em aquarela da pequena Rose carregando uma cesta cheia de morangos silvestres numa trilha ensolarada diante da varanda onde o avô cochila',
    plateCaption: 'Prancha 28 — Rose colhe morangos silvestres pelo caminho da floresta.',
    sourceOrAdaptation: 'Conto de criação original de Isabelle Crépeau',
  },
  '29': {
    title: 'O senhor de Vaudreuil e seu grão de aveia',
    origin: 'Conto tradicional quebequense · Narrado por Robert Payant',
    teaser:
      'Antes de uma longa viagem, o senhor de Vaudreuil confia três grãos de aveia aos seus três filhos. Qual deles saberá cuidar melhor desse modesto tesouro?',
    summaryParagraphs: [
      'Ao partir para uma longa viagem, o senhor de Vaudreuil entrega três grãos de aveia nas mãos dos seus três filhos. Como guardar com cuidado esse presente singelo até o seu retorno? Cada irmão escolhe uma estratégia diferente para cumprir o desafio e impressionar o pai.',
      'Narrado com o ritmo vivo e a poesia da tradição quebequense por Robert Payant, este conto clássico revela como a paciência, o cuidado e a iniciativa transformam uma pequena semente em abundância.',
    ],
    wisdomTheme: 'Paciência, iniciativa e sabedoria',
    wisdomQuestion:
      'É mais sábio trancar um pequeno tesouro num cofre ou plantá-lo para vê-lo crescer e multiplicar?',
    imageAlt:
      'Ilustração em guache folclórico do senhor de Vaudreuil entregando três grãos dourados de aveia aos seus três filhos diante de um casarão de pedra e campos dourados',
    plateCaption: 'Prancha 29 — Os três grãos de aveia confiados diante do casarão de Vaudreuil.',
    sourceOrAdaptation: 'Conto tradicional do Quebec, versão oral de Robert Payant',
  },
  '30': {
    title: 'A kass’a',
    origin: 'Conto tradicional sefardita (Marrocos) · Narrado por Oro Anahory-Librowicz',
    teaser:
      'O esperto Joha pede emprestada a grande panela de cuscuz da vizinha — e a devolve no dia seguinte com uma surpresa extraordinária!',
    summaryParagraphs: [
      'Num belo dia, Joha bate à porta da vizinha para pedir emprestada sua kass’a, uma grande panela usada para preparar cuscuz. Ela aceita, com a condição de que ele a devolva impecável — sem jamais imaginar a surpresa incrível que a aguarda na manhã seguinte!',
      'Interpretado com malícia e calor por Oro Anahory-Librowicz, este saboroso conto da tradição oral sefardita marroquina arranca gargalhadas enquanto brinca com a ganância, a esperteza e o senso de humor.',
    ],
    wisdomTheme: 'Espírito crítico, generosidade e astúcia',
    wisdomQuestion:
      'Por que vale a pena parar e pensar com calma quando uma promessa parece boa demais para ser verdade?',
    imageAlt:
      'Ilustração em aquarela marroquina do travesso Joha devolvendo alegremente uma grande panela de cobre acompanhada de uma panelinha minúscula à vizinha espantada',
    plateCaption: 'Prancha 30 — A espantosa surpresa da kass’a devolvida por Joha.',
    sourceOrAdaptation:
      'Conto tradicional sefardita do Marrocos, narrado por Oro Anahory-Librowicz',
  },
  '31': {
    title: 'O gatinho perdido',
    origin: 'Conto tradicional · Narrado por Françoise Crête',
    teaser:
      'Apesar dos avisos da mãe, o gatinho Gribouille sai da fazenda para explorar a floresta — onde amigos curiosos e um lobo o aguardam.',
    summaryParagraphs: [
      'Apesar dos conselhos carinhosos da mãe, o curioso gatinho Gribouille escapa da fazenda para descobrir os arredores. Na floresta, faz amizade com animais de hábitos bem singulares — mas o grande lobo astuto também ronda bem por perto…',
      'Narrado com a doçura bem-humorada de Françoise Crête, este conto acolhedor de floresta combina o prazer da descoberta com a sabedoria de saber ser prudente.',
    ],
    wisdomTheme: 'Curiosidade, prudência e amizade',
    wisdomQuestion:
      'Como explorar o mundo com curiosidade e, ao mesmo tempo, perceber a hora certa de ter cautela?',
    imageAlt:
      'Ilustração suave em aquarela do gatinho malhado Gribouille cumprimentando um ouriço e um esquilo numa clareira enquanto um lobo observa ao longe',
    plateCaption: 'Prancha 31 — Gribouille descobre a floresta e seus habitantes.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Françoise Crête',
  },
  '32': {
    title: 'O rei Karinou e a criança',
    origin: 'Conto tradicional da África Central · Narrado por Rodrigue Barbé',
    teaser:
      'Em seu trono, o rei Karinou enfrenta uma escolha difícil entre a riqueza e a velhice — deve ouvir o pequeno esquilo ou a águia faminta?',
    summaryParagraphs: [
      'Sentado em seu trono coberto de pele de pantera, o rei Karinou está preocupado. Ele precisa tomar uma decisão difícil: proteger sua riqueza ou garantir a tranquilidade de sua velhice? Suas conselheiras discordam. É mais sábio escutar o pequeno esquilo ou a águia faminta no alto da árvore?',
      'Contado com a voz expressiva e nobre de Rodrigue Barbé, da República Centro-Africana, este conto convida a refletir sobre a verdadeira riqueza, a escuta e a sabedoria luminosa de uma criança.',
    ],
    wisdomTheme: 'Discernimento, escuta e verdadeira riqueza',
    wisdomQuestion:
      'Quando diferentes pessoas dão conselhos opostos, como você decide qual caminho é o mais justo?',
    imageAlt:
      'Ilustração em guache centro-africano do rei Karinou em seu trono de madeira esculpida sob uma grande árvore ouvindo um pequeno esquilo enquanto uma águia observa do alto',
    plateCaption: 'Prancha 32 — O rei Karinou entre o conselho do esquilo e o olhar da águia.',
    sourceOrAdaptation:
      'Conto tradicional da África Central, narrado por Rodrigue Barbé',
  },
  '33': {
    title: 'A árvore da sabedoria',
    origin: 'Conto tradicional · Narrado por Marie-France Comeau',
    teaser:
      'Cansado da barulheira em casa, um lenhador deita-se sob sua árvore favorita em busca de sossego — mas até as folhas começam a falar com ele!',
    summaryParagraphs: [
      'Que barulheira insuportável! Exausto da agitação dentro de casa, o lenhador deita-se à sombra de sua árvore favorita para encontrar um pouco de paz. Mas, de repente, até as folhas farfalhando acima de sua cabeça começam a puxar conversa…',
      'Contado com a ternura acadiana de Marie-France Comeau, este conto tradicional desperta um sorriso cúmplice e lembra que a paz interior não depende apenas do silêncio lá fora.',
    ],
    wisdomTheme: 'Paz interior, escuta e serenidade',
    wisdomQuestion:
      'Quando tudo ao redor parece agitado e barulhento, o que ajuda você a encontrar um pouco de calma por dentro?',
    imageAlt:
      'Ilustração em estilo acadiano à beira-mar de um lenhador deitado sob uma grande árvore de folhas sussurrantes diante de casas costeiras coloridas, um cais de madeira e um farol',
    plateCaption: 'Prancha 33 — Sob a grande árvore onde até as folhas entram na conversa.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Marie-France Comeau',
  },
  '34': {
    title: 'O leão e o macaco',
    origin: 'Conto tradicional africano · Narrado por Jérome Bérubé',
    teaser:
      'Um leão assustador caiu num buraco fundo. Um macaco bondoso o ajuda a sair — mas a lei do mais forte não dura muito tempo!',
    summaryParagraphs: [
      'Qual animal terá coragem de ajudar o temido leão a sair de uma cova funda? O macaco tem bom coração, mas precisa negociar com cuidado diante do estômago roncando do leão. A lei do mais forte não dura muito: naquele dia, os dois aprendem uma lição inesquecível!',
      'Narrado com o entusiasmo contagiante de Jérome Bérubé, este conto tradicional africano une suspense e inteligência afiada, mostrando que a gratidão e a astúcia vencem a força bruta.',
    ],
    wisdomTheme: 'Gratidão, palavra dada e astúcia',
    wisdomQuestion:
      'Por que é tão importante cumprir a promessa feita a quem nos estendeu a mão?',
    imageAlt:
      'Prancha ilustrada de um macaco esperto num galho de acácia estendendo um cipó sobre uma cova onde um leão de juba dourada olha para cima sob o sol da savana',
    plateCaption: 'Prancha 34 — O macaco, o cipó e o leão sob o sol da savana.',
    sourceOrAdaptation: 'Conto tradicional africano, versão oral de Jérome Bérubé',
  },
  '35': {
    title: 'A sopa das três pedras',
    origin: 'Conto tradicional · Narrado por Gaëtane Breton',
    teaser:
      'A caminho do mar, o jovem Ti-Jean carrega na trouxa apenas uma pitada de charme e uma famosa receita de família para sopa de três pedras.',
    summaryParagraphs: [
      'Cheio de sede de aventura, o jovem Ti-Jean põe o pé na estrada para ver o mar. Em sua trouxa leva uma xícara de coragem, uma pitada de charme e uma receita especial de família! Só falta encontrar uma cozinha acolhedora para matar sua fome.',
      'Contado com o calor musical e popular de Gaëtane Breton, este clássico querido lembra com alegria que nasce um verdadeiro banquete para todos quando cada pessoa coloca um pequeno ingrediente no caldeirão.',
    ],
    wisdomTheme: 'Partilha, hospitalidade e comunidade',
    wisdomQuestion:
      'Como uma refeição ou uma brincadeira fica ainda melhor quando cada um contribui com um pouquinho do que tem?',
    imageAlt:
      'Ilustração no estilo dos marinheiros bretões do século XIX mostrando Ti-Jean de camisa listrada mexendo um caldeirão de sopa das três pedras num porto de granito, cercado por marinheiros e moradores trazendo legumes e pão',
    plateCaption: 'Prancha 35 — A maravilhosa sopa das três pedras a caminho do mar.',
    sourceOrAdaptation: 'Conto tradicional, versão oral de Gaëtane Breton',
  },
  '36': {
    title: 'A caixa mágica',
    origin: 'Conto tradicional (tradição mi’kmaw · Acádia) · Narrado por Nelson Michaud',
    teaser:
      'De arco e aljava às costas, Aquele-que-limpa-os-mocassins atravessa a floresta rumo a uma aldeia mi’kmaw, onde um encontro inesperado ilumina sua jornada.',
    summaryParagraphs: [
      'De arco e aljava às costas, Aquele-que-limpa-os-mocassins segue seu destino pela mata até a aldeia mi’kmaw, à procura de uma mulher de cabelos negros como asa de corvo. Pelo caminho, um encontro inesperado torna-se uma ajuda preciosa em sua busca!',
      'Transmitido com respeito e entrega pelo contador acadiano Nelson Michaud, este relato envolvente honra a humildade, a confiança e as mãos amigas que encontramos ao longo da estrada.',
    ],
    wisdomTheme: 'Confiança, humildade e ajuda inesperada',
    wisdomQuestion:
      'Por que muitas vezes é um encontro inesperado pelo caminho que nos ajuda a vencer nossos maiores desafios?',
    imageAlt:
      'Ilustração no estilo artesanal indígena da Côte-Nord de Quebec mostrando uma caixa mágica de casca de bétula costurada com raízes e bordada com miçangas florais, brilhando sobre o musgo boreal ao lado de um arco, aljava e mocassins bordados sob a aurora boreal',
    plateCaption: 'Prancha 36 — O brilho misterioso da caixa mágica no coração da floresta.',
    sourceOrAdaptation:
      'Conto tradicional de inspiração mi’kmaw, narrado por Nelson Michaud',
  },
  '37': {
    title: 'As três fadas e o novelo de lã',
    origin: 'Conto tradicional acadiano · Narrado por Anne Godin',
    teaser:
      'Mandada embora com um novelo de lã e duas agulhas, a pequena Anna não sabe tricotar — mas três fadas bondosas vão ajudá-la a realizar um milagre.',
    summaryParagraphs: [
      'Enquanto o pai da pequena Anna está viajando, sua madrasta malvada a expulsa de casa e proíbe que ela volte antes de tricotar uma manta inteira usando um par de agulhas e um novelo de lã. Anna se desespera porque nunca aprendeu a tricotar, mas com três fadas gentis ao seu lado vencerá a tarefa custe o que custar! Palavra de fada!',
      'Narrado pela voz acolhedora da contadora e pesquisadora acadiana Anne Godin, este conto encantador celebra a coragem diante do impossível e a generosidade que responde a um bom coração.',
    ],
    wisdomTheme: 'Coragem, entreajuda e esperança',
    wisdomQuestion:
      'Quando uma tarefa parece impossível à primeira vista, como a perseverança e a ajuda dos amigos podem mudar todo o desfecho?',
    imageAlt:
      'Ilustração no estilo dos contos franceses do século XVIII mostrando a pequena Anna sentada num banco de pedra ao luar enquanto três fadas em vestidos pastel tricotam magicamente uma manta rosada com um novelo luminoso',
    plateCaption: 'Prancha 37 — Palavra de fada em torno do novelo de lã e da manta.',
    sourceOrAdaptation: 'Conto tradicional acadiano, narrado por Anne Godin',
  },
};
