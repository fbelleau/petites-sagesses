import type { Part2PlateId } from '../components/StoryPlateIllustrationPart2';
import type { Part3PlateId } from '../components/StoryPlateIllustrationPart3';
import type { TaleArtworkPlateId } from '../components/TaleCoverArtwork';
import { STORY_IMAGES } from './images';
import { ILLUSTRATED_STORIES_PART_2 } from './illustratedStoriesPart2';
import { ILLUSTRATED_STORIES_PART_3A } from './illustratedStoriesPart3A';
import { ILLUSTRATED_STORIES_PART_3B } from './illustratedStoriesPart3B';
import { Language, LocalizedText, TrilingualText } from './tales';
import {
  ILLUSTRATED_STORIES_DE_PART_1,
  type IllustratedStoryDe,
} from './translationsDeStoriesPart1';
import { ILLUSTRATED_STORIES_DE_PART_2 } from './translationsDeStoriesPart2';
import {
  ILLUSTRATED_STORIES_AR_PART_1,
  type IllustratedStoryAr,
} from './translationsArStoriesPart1';
import { ILLUSTRATED_STORIES_AR_PART_2 } from './translationsArStoriesPart2';
import {
  ILLUSTRATED_STORIES_PT_PART_1,
  type IllustratedStoryPt,
} from './translationsPtStoriesPart1';
import { ILLUSTRATED_STORIES_PT_PART_2 } from './translationsPtStoriesPart2';
import {
  ILLUSTRATED_STORIES_IU_PART_1,
  type IllustratedStoryIu,
} from './translationsIuStoriesPart1';
import { ILLUSTRATED_STORIES_IU_PART_2 } from './translationsIuStoriesPart2';
import { ILLUSTRATED_STORIES_IU_PART_3 } from './translationsIuStoriesPart3';
import {
  ILLUSTRATED_STORIES_KO_PART_1,
  type IllustratedStoryKo,
} from './translationsKoStoriesPart1';
import { ILLUSTRATED_STORIES_KO_PART_2 } from './translationsKoStoriesPart2';
import { ILLUSTRATED_STORIES_KO_PART_3 } from './translationsKoStoriesPart3';
import {
  ILLUSTRATED_STORIES_UK_PART_1,
  type IllustratedStoryUk,
} from './translationsUkStoriesPart1';
import { ILLUSTRATED_STORIES_UK_PART_2 } from './translationsUkStoriesPart2';
import { ILLUSTRATED_STORIES_UK_PART_3 } from './translationsUkStoriesPart3';

export type CustomPlateId =
  | 'mamie-sylvette'
  | 'aspan-sylvette'
  | 'masha-cabane'
  | 'masha-souche'
  | 'masha-village'
  | 'soupe-poulailler'
  | 'soupe-sauvetage'
  | 'soupe-bol'
  | 'poule-semailles'
  | 'poule-parfum'
  | 'poule-table'
  | 'chevreuil-soleil'
  | 'chevreuil-preparation'
  | Part2PlateId
  | Part3PlateId;

export interface TrilingualIllustratedPage {
  pageNumber: number;
  chapterTitle: TrilingualText;
  paragraphs: {
    fr: string[];
    en: string[];
    es: string[];
  };
  highlightQuote?: TrilingualText;
  image?: string;
  customPlate?: CustomPlateId;
  imageAlt: TrilingualText;
  caption: TrilingualText;
}

export interface TrilingualIllustratedStory {
  taleId: string;
  sourceNote: TrilingualText;
  pages: TrilingualIllustratedPage[];
}

export type SixLangText = Omit<LocalizedText, 'iu' | 'ko' | 'uk'>;

export interface SixLangIllustratedPage {
  pageNumber: number;
  chapterTitle: SixLangText;
  paragraphs: {
    fr: string[];
    en: string[];
    es: string[];
    de: string[];
    ar: string[];
    pt: string[];
  };
  highlightQuote?: SixLangText;
  image?: string;
  coverPlate?: TaleArtworkPlateId;
  customPlate?: CustomPlateId;
  imageAlt: SixLangText;
  caption: SixLangText;
}

export interface SixLangIllustratedStory {
  taleId: string;
  sourceNote: SixLangText;
  pages: SixLangIllustratedPage[];
}

export interface IllustratedPage {
  pageNumber: number;
  chapterTitle: LocalizedText;
  paragraphs: {
    fr: string[];
    en: string[];
    es: string[];
    de: string[];
    ar: string[];
    pt: string[];
    iu: string[];
    ko: string[];
    uk: string[];
  };
  highlightQuote?: LocalizedText;
  image?: string;
  coverPlate?: TaleArtworkPlateId;
  customPlate?: CustomPlateId;
  imageAlt: LocalizedText;
  caption: LocalizedText;
}

export interface IllustratedStory {
  taleId: string;
  sourceNote: LocalizedText;
  pages: IllustratedPage[];
}

export const STORYBOOK_UI = {
  readIllustratedBtn: {
    fr: 'Lire le conte illustré',
    en: 'Read the Illustrated Tale',
    es: 'Leer el cuento ilustrado',
    de: 'Illustriertes Märchen lesen',
    pt: 'Ler o conto ilustrado',
    ar: 'اقرأ الحكاية المصوّرة',
    iu: 'ᐅᖃᓕᒫᕆᑦ ᑎᑎᕋᐅᔭᖅᓯᒪᔪᒥᒃ ᐅᓂᒃᑳᒥᒃ',
    ko: '그림 동화 읽기',
    uk: 'Читати ілюстровану казку',
  },
  comingSoonBtn: {
    fr: 'Conte illustré à venir',
    en: 'Illustrated Tale Coming Soon',
    es: 'Cuento ilustrado próximamente',
    de: 'Illustriertes Märchen folgt bald',
    pt: 'Conto ilustrado em breve',
    ar: 'الحكاية المصوّرة قريبًا',
    iu: 'ᑎᑎᕋᐅᔭᖅᓯᒪᔪᖅ ᐅᓂᒃᑳᖅ ᓴᖅᑭᓛᖅᑐᖅ',
    ko: '그림 동화 준비 중',
    uk: 'Ілюстрована казка незабаром',
  },
  pageLabel: {
    fr: 'Page',
    en: 'Page',
    es: 'Página',
    de: 'Seite',
    pt: 'Página',
    ar: 'الصفحة',
    iu: 'ᒪᒃᐱᒐᖅ',
    ko: '쪽',
    uk: 'Сторінка',
  },
  ofLabel: {
    fr: 'sur',
    en: 'of',
    es: 'de',
    de: 'von',
    pt: 'de',
    ar: 'من',
    iu: '/',
    ko: '/',
    uk: 'з',
  },
  previousBtn: {
    fr: 'Précédent',
    en: 'Previous',
    es: 'Anterior',
    de: 'Zurück',
    pt: 'Anterior',
    ar: 'السابق',
    iu: 'ᓯᕗᓂᐊᓂ',
    ko: '이전',
    uk: 'Назад',
  },
  nextBtn: {
    fr: 'Suivant',
    en: 'Next',
    es: 'Siguiente',
    de: 'Weiter',
    pt: 'Próxima',
    ar: 'التالي',
    iu: 'ᑐᒡᓕᐊ',
    ko: '다음',
    uk: 'Далі',
  },
  returnBtn: {
    fr: 'Retour',
    en: 'Back',
    es: 'Volver',
    de: 'Übersicht',
    pt: 'Voltar',
    ar: 'العودة',
    iu: 'ᐅᑎᕆᑦ',
    ko: '돌아가기',
    uk: 'Назад до казки',
  },
  keyboardHint: {
    fr: 'Utilisez les flèches du clavier ou les boutons ci-dessous pour tourner les pages.',
    en: 'Use your keyboard arrow keys or the buttons below to turn the pages.',
    es: 'Use las flechas del teclado o los botones inferiores para pasar las páginas.',
    de: 'Nutzen Sie die Pfeiltasten oder die Schaltflächen unten, um umzublättern.',
    pt: 'Use as setas do teclado ou os botões abaixo para virar as páginas.',
    ar: 'استخدم أسهم لوحة المفاتيح أو الأزرار أدناه لتقليب الصفحات.',
    iu: 'ᐊᑐᕆᑦ ᓇᕿᑦᑕᕈᑎᒥ ᓇᓗᓇᐃᒃᑯᑕᕐᓂᒃ ᐅᕝᕙᓘᓐᓃᑦ ᓇᕿᑦᑕᒐᕐᓂᒃ ᐊᑖᓂ ᒪᒃᐱᒐᕐᓂᒃ ᐊᓯᔾᔩᖁᓪᓗᑎᑦ.',
    ko: '키보드 화살표 키나 아래 버튼을 사용해 페이지를 넘길 수 있습니다.',
    uk: 'Використовуйте клавіші зі стрілками або кнопки нижче, щоб гортати сторінки.',
  },
  adaptedFromVideo: {
    fr: 'Adaptation illustrée d’après la capsule vidéo Petites sagesses',
    en: 'Illustrated adaptation based on the Petites sagesses video episode',
    es: 'Adaptación ilustrada a partir del episodio en video de Petites sagesses',
    de: 'Illustrierte Fassung nach der Videoepisode von Petites sagesses',
    pt: 'Adaptação ilustrada baseada no episódio em vídeo de Petites sagesses',
    ar: 'اقتباس مصوّر مستوحى من حلقة الفيديو لحكم صغيرة',
    iu: 'ᑎᑎᕋᐅᔭᖅᓯᒪᔪᖅ ᐅᓂᒃᑳᖅ ᒪᓕᒃᖢᒍ ᑕᕐᕆᔭᐅᑎ ᓯᓚᑐᓂᕋᓛᑦ',
    ko: 'Petites sagesses 영상 에피소드를 바탕으로 한 그림 동화 각색',
    uk: 'Ілюстрована адаптація за мотивами відеоепізоду Petites sagesses',
  },
  listenPageBtn: {
    fr: 'Écouter cette page',
    en: 'Listen to this page',
    es: 'Escuchar esta página',
    de: 'Diese Seite anhören',
    pt: 'Ouvir esta página',
    ar: 'استمع إلى هذه الصفحة',
    iu: 'ᓈᓚᒍᒃ ᑖᓐᓇ ᒪᒃᐱᒐᖅ',
    ko: '이 페이지 듣기',
    uk: 'Слухати цю сторінку',
  },
  stopReadingBtn: {
    fr: 'Arrêter la lecture',
    en: 'Stop reading',
    es: 'Detener la lectura',
    de: 'Vorlesen stoppen',
    pt: 'Parar leitura',
    ar: 'إيقاف القراءة',
    iu: 'ᓄᖅᑲᖅᑎᒍᒃ ᐅᖃᓕᒫᕐᓂᖅ',
    ko: '읽기 멈추기',
    uk: 'Зупинити читання',
  },
};

const ILLUSTRATED_STORIES_PART_1_RAW: Record<string, TrilingualIllustratedStory> = {
  '01': {
    taleId: '01',
    sourceNote: {
      fr: 'D’après le conte raconté par Judith Poirier (recueil de Geneviève Massignon) — Petites sagesses.',
      en: 'Based on the tale told by Judith Poirier (from Geneviève Massignon’s collection) — Petites sagesses.',
      es: 'Basado en el cuento narrado por Judith Poirier (antología de Geneviève Massignon) — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: 'Un mal de tête et un grand départ',
          en: 'A Stubborn Headache and a Journey Begins',
          es: 'Un dolor de cabeza y el inicio del viaje',
        },
        paragraphs: {
          fr: [
            'Ce matin d’automne, Mamie Poulette se réveille avec un terrible mal de tête qui lui tambourine sous les plumes. Impossible de rester à se lamenter dans sa basse-cour : elle noue solidement son châle à carreaux, glisse son petit panier sous l’aile et décide de partir à pied jusqu’au village de Sainte-Pétronille pour y trouver un bon remède.',
            'La route est longue et serpente entre les érables dorés, mais Mamie Poulette avance d’un pas décidé. Elle ignore encore que ce voyage solitaire va bientôt se transformer en une aventure inoubliable.',
          ],
          en: [
            'On a crisp autumn morning, Granny Hen wakes up with a dreadful headache pounding beneath her feathers. Refusing to sit around sighing in the farmyard, she ties on her checkered linen shawl, tucks her small basket under her wing, and sets off on foot toward the village of Sainte-Pétronille to find a remedy.',
            'The country road winds far among the golden maples, yet Granny Hen marches ahead with quiet resolve—never guessing that her solitary walk is about to turn into a remarkable shared adventure.',
          ],
          es: [
            'Una fresca mañana de otoño, la Abuela Pollita despierta con un terrible dolor de cabeza bajo sus plumas. Sin querer quedarse lamentándose en el corral, se anuda su chal a cuadros, toma su pequeña cesta y decide caminar hasta el pueblo de Sainte-Pétronille en busca de un buen remedio.',
            'El camino rural serpentea largamente entre arces dorados, pero la Abuela Pollita avanza con paso firme, sin imaginar aún que su paseo solitario pronto se convertirá en una aventura inolvidable.',
          ],
        },
        highlightQuote: {
          fr: '« Puisque la douleur ne veut pas partir, j’irai moi-même chercher un remède à Sainte-Pétronille ! »',
          en: '“If this headache refuses to leave, I shall walk to Sainte-Pétronille and fetch a cure myself!”',
          es: '«¡Si el dolor no quiere irse, iré yo misma a buscar un remedio a Sainte-Pétronille!»',
        },
        image: STORY_IMAGES.mamieP1,
        imageAlt: {
          fr: 'Mamie Poulette marchant sur un chemin d’automne vers le village de Sainte-Pétronille',
          en: 'Granny Hen walking along an autumn lane toward the village of Sainte-Pétronille',
          es: 'La Abuela Pollita caminando por un sendero otoñal hacia el pueblo de Sainte-Pétronille',
        },
        caption: {
          fr: 'Page 1 — Mamie Poulette quitte la cour pour prendre la route de Sainte-Pétronille.',
          en: 'Page 1 — Granny Hen leaves the farmyard for the road to Sainte-Pétronille.',
          es: 'Página 1 — La Abuela Pollita parte por el camino hacia Sainte-Pétronille.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'Petit Chat Noir, Mouton Frisé et Madame Vache',
          en: 'Little Black Cat, Curly Sheep, and Madame Cow',
          es: 'El Gato Negro, el Cordero Rizado y la Señora Vaca',
        },
        paragraphs: {
          fr: [
            'À peine a-t-elle dépassé la première clôture qu’elle croise Petit Chat Noir, curieux de savoir où elle court si tôt. Quand Mamie Poulette lui confie son mal de tête et sa route vers Sainte-Pétronille, le petit félin décide aussitôt de l’accompagner pour veiller sur elle.',
            'Un peu plus loin, Mouton Frisé tend l’oreille au bord du pré et se joint joyeusement à la marche, bientôt suivi par l’imposante et bienveillante Madame Vache. Ce qui devait être une marche solitaire devient une joyeuse petite troupe soudée.',
          ],
          en: [
            'No sooner has she passed the first wooden fence than she meets Little Black Cat, curious to know where she is hurrying so early. Hearing of her headache and her trek to Sainte-Pétronille, the sleek cat immediately offers to walk beside her and keep watch.',
            'Farther along the meadow, Curly Sheep perks up his ears and happily joins the march, soon followed by kind-hearted Madame Cow. What began as a lonely errand blossoms into a cheerful, close-knit band of companions.',
          ],
          es: [
            'Apenas cruza la primera cerca, se encuentra con el Pequeño Gato Negro, curioso por saber adónde va tan temprano. Al conocer su dolor de cabeza y su viaje a Sainte-Pétronille, el felino decide acompañarla para cuidarla.',
            'Más adelante, el Cordero Rizado se une con alegría a la caminata, seguido muy pronto por la bondadosa Señora Vaca. Lo que empezó como un trayecto solitario se transforma en una alegre comitiva muy unida.',
          ],
        },
        image: STORY_IMAGES.mamieP2,
        imageAlt: {
          fr: 'Mamie Poulette marchant joyeusement avec Petit Chat Noir, Mouton Frisé et Madame Vache sur un chemin d’automne',
          en: 'Granny Hen walking cheerfully along an autumn road with Little Black Cat, Curly Sheep, and Madame Cow',
          es: 'La Abuela Pollita caminando alegremente con el Gato Negro, el Cordero Rizado y la Señora Vaca',
        },
        caption: {
          fr: 'Page 2 — La petite troupe s’agrandit au fil des rencontres sur le chemin.',
          en: 'Page 2 — The traveling company grows with every friendly meeting along the lane.',
          es: 'Página 2 — El pequeño grupo crece con cada encuentro amistoso en el camino.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'La forêt sombre et la lueur au bout du chemin',
          en: 'The Dark Forest and the Distant Glow',
          es: 'El bosque oscuro y el resplandor al final del sendero',
        },
        paragraphs: {
          fr: [
            'À force de bavarder et de marcher ensemble, les quatre amis ne voient pas le soleil décliner derrière les collines. Bientôt, le chemin s’enfonce dans une forêt sombre où les grands pins murmurent dans la brise fraîche du soir.',
            'Serrés les uns contre les autres pour se donner du courage, Mamie Poulette, Petit Chat Noir, Mouton Frisé et Madame Vache scrutent l’obscurité… jusqu’au moment où une petite lueur dorée apparaît au loin, filtrant par la fenêtre d’une cabane isolée.',
          ],
          en: [
            'Chatting and strolling together, the four friends hardly notice the sun dipping behind the hills. Soon the trail enters a deep, shadowy woodland where tall pines whisper in the cool evening breeze.',
            'Huddling close for warmth and reassurance, Granny Hen, Little Black Cat, Curly Sheep, and Madame Cow peer into the dusk—until a gentle golden glow catches their eyes at the end of the path, shining from a lone cottage window.',
          ],
          es: [
            'Entre risas y conversaciones, los cuatro amigos no notan que el sol cae detrás de las colinas. Pronto el camino se adentra en un bosque oscuro donde los grandes pinos murmuran con la brisa nocturna.',
            'Apretados unos contra otros para darse ánimo, la Abuela Pollita, el Gato Negro, el Cordero Rizado y la Señora Vaca escrutan las sombras… hasta divisar a lo lejos una cálida luz dorada que brilla en la ventana de una cabaña.',
          ],
        },
        image: STORY_IMAGES.mamieP3,
        imageAlt: {
          fr: 'Mamie Poulette et ses trois amis dans une forêt sombre apercevant la lumière d’une cabane au loin',
          en: 'Granny Hen and her three companions in a dark forest spotting the warm glow of a distant woodland cottage',
          es: 'La Abuela Pollita y sus tres compañeros en el bosque oscuro observando la luz de una cabaña lejana',
        },
        caption: {
          fr: 'Page 3 — À la tombée de la nuit, une lumière rassurante brille entre les arbres.',
          en: 'Page 3 — As night settles over the woods, a welcoming light glimmers between the trees.',
          es: 'Página 3 — Al caer la noche, un resplandor esperanzador brilla entre los árboles.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: 'L’union fait le grand tintamarre',
          en: 'A Clever Chorus in the Starry Night',
          es: 'La unión hace el gran alboroto',
        },
        paragraphs: {
          fr: [
            'En s’approchant de la cabane, les compagnons découvrent que l’endroit est occupé par des intrus bruyants qui ne les laisseraient jamais entrer en paix. Plutôt que de faire demi-tour dans la nuit glaciale, Mamie Poulette imagine un plan malicieux où chacun a un rôle précis.',
            'Madame Vache se campe devant la porte, Mouton Frisé se serre à ses côtés, Mamie Poulette se perche bien haut et Petit Chat Noir bondit sur le rebord de la fenêtre. Au signal convenu, tous entonnent un concert tonitruant — « Meuh ! Bêêê ! Cot-cot ! Miaou ! » — qui fait détaler les trouble-fête dans la forêt en un clin d’œil.',
          ],
          en: [
            'Drawing near the cottage, the friends realize noisy intruders have taken over inside and would never welcome weary travelers. Rather than turning back into the chilly woods, Granny Hen devises a clever plan where every companion plays a vital part.',
            'Madame Cow plants herself before the door, Curly Sheep stands beside her, Granny Hen perches up high, and Little Black Cat leaps onto the windowsill. At the signal, they burst into a thunderous chorus—“Moo! Baa! Cluck! Meow!”—sending the startled intruders racing away into the night.',
          ],
          es: [
            'Al acercarse a la cabaña, descubren que unos intrusos bulliciosos ocupan el lugar y no los dejarían descansar en paz. En lugar de retroceder en la noche fría, la Abuela Pollita idea un plan ingenioso en el que cada amigo cumple un papel esencial.',
            'La Señora Vaca se planta ante la puerta, el Cordero Rizado se coloca a su lado, la Abuela Pollita sube a lo alto y el Gato Negro salta al alféizar de la ventana. A la señal, lanzan un coro estruendoso que hace huir a los intrusos hacia el bosque en un instante.',
          ],
        },
        image: STORY_IMAGES.mamieP4,
        imageAlt: {
          fr: 'Mamie Poulette, Mouton Frisé, Madame Vache et Petit Chat Noir chantant ensemble devant la cabane illuminée sous les étoiles',
          en: 'Granny Hen, Curly Sheep, Madame Cow, and Little Black Cat performing their lively chorus outside the glowing woodland cottage',
          es: 'La Abuela Pollita, el Cordero Rizado, la Señora Vaca y el Gato Negro cantando juntos frente a la cabaña iluminada',
        },
        caption: {
          fr: 'Page 4 — Ensemble, les quatre compagnons transforment la peur en victoire joyeuse.',
          en: 'Page 4 — Together, the four companions turn fright into a joyful triumph.',
          es: 'Página 4 — Juntos, los cuatro compañeros transforman el temor en una alegre victoria.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'L’aube douce sur Sainte-Pétronille',
          en: 'A Gentle Dawn Over Sainte-Pétronille',
          es: 'Un dulce amanecer sobre Sainte-Pétronille',
        },
        paragraphs: {
          fr: [
            'Après une nuit bien au chaud et reposante dans la cabane, les quatre amis reprennent le sentier baigné par les premiers rayons du matin. Au détour d’une courbe, le clocher blanc de Sainte-Pétronille se dresse enfin dans la lumière dorée.',
            'Mamie Poulette s’arrête, porte une aile à son front et éclate de rire : entre le grand air, les fous rires et la solidarité de ses nouveaux amis, son mal de tête a complètement disparu ! Le plus doux des remèdes voyageait à ses côtés depuis le début.',
          ],
          en: [
            'After a warm, restful night inside the cottage, the four companions step back onto the trail bathed in morning sunlight. Around the next bend, the white steeple of Sainte-Pétronille rises at last against the golden sky.',
            'Granny Hen pauses, lifts a wing to her forehead, and laughs aloud: between the crisp air, their shared laughter, and the loyal kindness of her friends, her headache has completely vanished! The finest cure had been walking beside her all along.',
          ],
          es: [
            'Tras una noche cálida y reparadora en la cabaña, los cuatro amigos retoman el sendero bajo los primeros rayos de la mañana. Al girar una curva, el campanario blanco de Sainte-Pétronille aparece por fin iluminado de oro.',
            'La Abuela Pollita se detiene, se lleva un ala a la frente y rompe a reír: entre el aire fresco, las risas y el apoyo de sus nuevos amigos, ¡su dolor de cabeza ha desaparecido por completo! El mejor remedio había caminado a su lado desde el principio.',
          ],
        },
        image: STORY_IMAGES.mamieP5,
        imageAlt: {
          fr: 'Illustration à la gouache de Mamie Poulette riant de soulagement avec Petit Chat Noir, Mouton Frisé et Madame Vache devant le village de Sainte-Pétronille à l’aube',
          en: 'Gouache illustration of Granny Hen laughing with relief beside Little Black Cat, Curly Sheep, and Madame Cow overlooking the village of Sainte-Pétronille at dawn',
          es: 'Ilustración al gouache de la Abuela Pollita riendo aliviada junto al Gato Negro, el Cordero Rizado y la Señora Vaca frente al pueblo de Sainte-Pétronille al amanecer',
        },
        caption: {
          fr: 'Page 5 — Le clocher de Sainte-Pétronille au petit matin, quand l’amitié guérit tous les maux.',
          en: 'Page 5 — The steeple of Sainte-Pétronille at dawn, when friendship proves the sweetest remedy.',
          es: 'Página 5 — El campanario de Sainte-Pétronille al alba, cuando la amistad es el mejor remedio.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse avec Sylvette la chouette',
          en: 'Small Wisdom with Sylvette the Owl',
          es: 'La pequeña sabiduría con Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'Une fois le conte terminé, Sylvette la chouette ouvre ses grands yeux curieux pour en discuter avec Mark Kuzmin. Ensemble, ils remarquent que Mamie Poulette n’avait pas besoin d’être la plus forte pour réussir : elle a su accueillir l’aide de chacun et reconnaître les talents uniques de Petit Chat Noir, de Mouton Frisé et de Madame Vache.',
            'C’est toute la petite sagesse de l’histoire : lorsqu’on ose demander de l’aide et qu’on unit ses forces avec bienveillance, même les forêts les plus sombres deviennent moins effrayantes.',
          ],
          en: [
            'When the tale concludes, Sylvette the Owl opens her wide curious eyes to chat with guest child Mark Kuzmin. Together, they notice that Granny Hen did not need to be the biggest or strongest to succeed—she welcomed each companion and trusted the unique strengths of Little Black Cat, Curly Sheep, and Madame Cow.',
            'That is the small wisdom tucked inside the story: when we welcome help and join our strengths in kindness, even the darkest woods feel far less frightening.',
          ],
          es: [
            'Al concluir el relato, Sylvette la lechuza abre sus grandes ojos curiosos para conversar con Mark Kuzmin. Juntos descubren que la Abuela Pollita no necesitaba ser la más fuerte para lograrlo: supo aceptar ayuda y valorar los talentos únicos del Gato Negro, del Cordero Rizado y de la Señora Vaca.',
            'Esa es la pequeña sabiduría del cuento: cuando nos apoyamos y unimos nuestras fuerzas con cariño, hasta los bosques más oscuros dejan de dar miedo.',
          ],
        },
        highlightQuote: {
          fr: '« Et toi, quand une route te semble longue ou difficile, qui aimerais-tu emmener avec toi pour te donner du courage ? »',
          en: '“And you—when a road feels long or daunting, who would you invite to walk alongside you for courage?”',
          es: '«Y tú, cuando un camino parece largo o difícil, ¿a quién invitarías a caminar contigo para darte valor?»',
        },
        image: STORY_IMAGES.mamieP6,
        imageAlt: {
          fr: 'Illustration à la gouache de Sylvette la chouette perchée sur une branche d’érable dorée près d’une lanterne et d’un livre ouvert devant Sainte-Pétronille',
          en: 'Gouache illustration of Sylvette the Owl perched on an autumn maple bough beside a lantern and open storybook overlooking Sainte-Pétronille',
          es: 'Ilustración al gouache de Sylvette la lechuza posada en una rama de arce dorada junto a una linterna y un libro abierto frente a Sainte-Pétronille',
        },
        caption: {
          fr: 'Page 6 — L’échange philosophique de Sylvette la chouette et de Mark Kuzmin.',
          en: 'Page 6 — The philosophical conversation between Sylvette the Owl and Mark Kuzmin.',
          es: 'Página 6 — El diálogo filosófico entre Sylvette la lechuza y Mark Kuzmin.',
        },
      },
    ],
  },
  '02': {
    taleId: '02',
    sourceNote: {
      fr: 'D’après la légende de Guna Yala racontée par Saulo Olmedo Evans — Petites sagesses.',
      en: 'Based on the Guna Yala legend told by Saulo Olmedo Evans — Petites sagesses.',
      es: 'Basado en la leyenda de Guna Yala narrada por Saulo Olmedo Evans — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: 'La nuit où Igarobandu a volé le feu',
          en: 'The Night Igarobandu Stole the Fire',
          es: 'La noche en que Igarobandu robó el fuego',
        },
        paragraphs: {
          fr: [
            'C’est la panique au village de Guna Yala ! À la tombée du crépuscule, Igarobandu, un jaguar aussi redoutable qu’égoïste, s’est emparé du feu de toutes les maisons et l’a emporté au fond de la forêt tropicale.',
            'Sans flammes pour cuisiner, s’éclairer ou réchauffer la nuit humide, les foyers restent noirs et froids. Les familles se serrent sous les toits de palmes en se demandant comment survivre sans cette précieuse lumière.',
          ],
          en: [
            'Panic sweeps across the village of Guna Yala! At twilight, Igarobandu—a fierce and selfish jaguar—has stolen the fire from every single home and carried it deep into the tropical rainforest.',
            'With no flames left for cooking, lighting the dark, or warming the damp night air, every hearth lies cold and still. Families gather beneath their palm-thatched roofs, wondering how they will endure without their precious fire.',
          ],
          es: [
            '¡Cunde el pánico en la aldea de Guna Yala! Al caer el crepúsculo, Igarobandu, un jaguar temible y egoísta, ha robado el fuego de todas las casas y se lo ha llevado a lo profundo de la selva tropical.',
            'Sin llamas para cocinar, iluminar la oscuridad ni templar la noche húmeda, los fogones quedan fríos y apagados. Las familias se reúnen bajo los techos de palma preguntándose cómo podrán vivir sin su valiosa luz.',
          ],
        },
        image: STORY_IMAGES.aspanP1,
        imageAlt: {
          fr: 'Le village de Guna Yala plongé dans le froid nocturne tandis que le jaguar Igarobandu emporte le feu dans la jungle',
          en: 'The thatched village of Guna Yala in cold blue twilight while Igarobandu the jaguar carries away the fire into the jungle',
          es: 'La aldea de Guna Yala sumida en el frío nocturno mientras el jaguar Igarobandu se lleva el fuego hacia la selva',
        },
        caption: {
          fr: 'Page 1 — Les foyers éteints de Guna Yala après le passage du jaguar Igarobandu.',
          en: 'Page 1 — The darkened hearths of Guna Yala after Igarobandu the jaguar steals the fire.',
          es: 'Página 1 — Los fogones apagados de Guna Yala tras el robo del jaguar Igarobandu.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'Le plus petit des volontaires',
          en: 'The Smallest Volunteer of All',
          es: 'El voluntario más pequeño',
        },
        paragraphs: {
          fr: [
            'Sous la pleine lune, tout le village et les animaux de la forêt se rassemblent pour chercher un héros capable d’affronter Igarobandu. Mais les plus grands reculent devant les griffes et la puissance du jaguar.',
            'C’est alors qu’Aspan, le plus petit des lézards, s’avance sur une pierre moussue au centre du cercle. Lui qui n’a même pas besoin de feu pour se nourrir déclare d’une voix calme qu’il ira reprendre la flamme pour sauver son village. Certains sourient de sa petite taille, mais Aspan sait que la force ne se mesure pas en centimètres.',
          ],
          en: [
            'Beneath the full moon, villagers and forest creatures gather in a clearing to find a champion brave enough to confront Igarobandu. Yet even the largest animals shrink back at the thought of the jaguar’s strength.',
            'Suddenly, Aspan—the tiniest lizard of all, who does not even need fire to prepare his own food—steps onto a mossy stone at the center of the circle. Calmly, he volunteers to recover the flame and save the village. Some marvel at how small he is, yet Aspan knows true courage is never measured by size.',
          ],
          es: [
            'Bajo la luna llena, los aldeanos y los animales de la selva se reúnen para buscar a alguien capaz de enfrentarse a Igarobandu. Sin embargo, los más grandes retroceden ante las garras y la fuerza del jaguar.',
            'Entonces Aspan, el más pequeño de los lagartos —que ni siquiera necesita fuego para alimentarse—, sube con serenidad a una piedra musgosa en el centro y se ofrece para recuperar la llama y salvar a su pueblo. Algunos se sorprenden por su diminuto tamaño, pero Aspan sabe que la valentía no se mide por la estatura.',
          ],
        },
        highlightQuote: {
          fr: '« Je suis tout petit, c’est vrai… mais c’est justement ce qui me permettra d’approcher le jaguar sans être vu ! »',
          en: '“I may be very small—yet that is the very reason I can slip close to the jaguar unseen!”',
          es: '«Soy muy pequeño, es cierto… ¡pero precisamente por eso podré acercarme al jaguar sin ser visto!»',
        },
        image: STORY_IMAGES.aspanP2,
        imageAlt: {
          fr: 'Les habitants de Guna Yala et les animaux de la jungle regardant avec surprise le petit lézard Aspan sur une pierre au clair de lune',
          en: 'Guna Yala villagers and rainforest animals looking in surprise at tiny emerald lizard Aspan stepping onto a mossy stone under moonlight',
          es: 'Habitantes de Guna Yala y animales de la selva mirando con asombro al pequeño lagarto Aspan bajo la luna llena',
        },
        caption: {
          fr: 'Page 2 — Aspan se porte volontaire devant le village et les animaux assemblés.',
          en: 'Page 2 — Aspan steps forward as a volunteer before the gathered village and forest animals.',
          es: 'Página 2 — Aspan se ofrece como voluntario ante la aldea y los animales reunidos.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'L’étincelle reprise sous les yeux du jaguar',
          en: 'Reclaiming the Spark Beneath the Jaguar’s Watch',
          es: 'La chispa recuperada ante los ojos del jaguar',
        },
        paragraphs: {
          fr: [
            'Dans la fraîcheur bleutée de la jungle, Aspan glisse de liane en liane sans faire frémir une seule feuille. Là où un grand animal aurait fait craquer les branches, le petit lézard avance aussi silencieusement qu’une ombre.',
            'Arrivé près du repaire où Igarobandu s’est assoupi auprès du feu dérobé, Aspan observe, respire doucement et choisit l’instant parfait. D’un geste vif et délicat, il s’empare d’une étincelle ardente qui brille comme un soleil minuscule dans la nuit.',
          ],
          en: [
            'Through the cool indigo shadows of the rainforest, Aspan glides from vine to vine without stirring a single leaf. Where a larger creature would snap twigs beneath heavy paws, the little lizard moves as silently as a whisper.',
            'Reaching the lair where Igarobandu rests beside the stolen blaze, Aspan watches patiently and chooses the exact right moment. With one nimble, careful motion, he lifts a glowing ember that shines like a tiny sun in the dark.',
          ],
          es: [
            'En la frescura azulada de la selva, Aspan se desliza de liana en liana sin mover una sola hoja. Donde un animal grande habría roto ramas, el pequeño lagarto avanza tan silencioso como una sombra.',
            'Al llegar a la guarida donde Igarobandu dormita junto al fuego robado, Aspan observa con paciencia y elige el instante preciso. Con un gesto ágil y delicado, atrapa una chispa encendida que brilla como un diminuto sol en la noche.',
          ],
        },
        image: STORY_IMAGES.aspanP3,
        imageAlt: {
          fr: 'Aspan le petit lézard tenant une étincelle de feu brillante sur une branche moussue près du jaguar endormi',
          en: 'Aspan the little lizard holding a glowing spark of fire on a mossy branch near the resting jaguar',
          es: 'Aspan el pequeño lagarto sosteniendo una chispa brillante de fuego en una rama junto al jaguar dormido',
        },
        caption: {
          fr: 'Page 3 — Avec patience et agilité, Aspan reprend une étincelle au cœur de la nuit.',
          en: 'Page 3 — With patience and agility, Aspan reclaims a single bright spark in the night.',
          es: 'Página 3 — Con paciencia y agilidad, Aspan recupera una chispa en medio de la noche.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: 'La course fulgurante à travers la forêt',
          en: 'The Swift Race Back Through the Jungle',
          es: 'La veloz carrera a través de la selva',
        },
        paragraphs: {
          fr: [
            'Soudain, Igarobandu ouvre un œil doré et aperçoit la lueur qui s’éloigne ! Furieux, le grand jaguar bondit à la poursuite du petit lézard, faisant trembler les fougères sur son passage.',
            'Mais Aspan connaît chaque recoin de la forêt : il file entre les racines entrelacées, bondit sur les feuilles humides et se faufile dans des passages minuscules où le puissant félin reste bloqué. Protégeant précieusement la petite flamme, Aspan file droit vers les toits du village.',
          ],
          en: [
            'Suddenly, Igarobandu blinks open a golden eye and spots the fleeing spark! With a roar of surprise, the mighty jaguar bounds after the tiny lizard, shaking the ferns along the jungle floor.',
            'Yet Aspan knows every secret pathway of the forest: he darts between tangled roots, leaps across dewy leaves, and slips through narrow crevices where the great cat cannot follow. Guarding the glowing ember with all his care, Aspan races straight toward the village rooftops.',
          ],
          es: [
            '¡De pronto, Igarobandu abre un ojo dorado y descubre la chispa que se aleja! Furioso, el gran jaguar salta en persecución del pequeño lagarto, haciendo temblar los helechos a su paso.',
            'Pero Aspan conoce cada rincón de la selva: se escabulle entre las raíces enredadas, salta sobre las hojas húmedas y cruza pasajes diminutos donde el poderoso felino no puede seguirlo. Protegiendo con esmero la llama, Aspan corre directo hacia la aldea.',
          ],
        },
        image: STORY_IMAGES.aspanP4,
        imageAlt: {
          fr: 'Aspan bondissant à travers les racines moussues avec une flamme lumineuse vers le village tandis que le jaguar reste derrière les lianes',
          en: 'Aspan leaping swiftly across mossy roots carrying a glowing ember toward the village while the jaguar stays caught behind jungle vines',
          es: 'Aspan saltando ágilmente entre raíces con la llama encendida hacia la aldea mientras el jaguar queda atrás entre las lianas',
        },
        caption: {
          fr: 'Page 4 — La vitesse et l’adresse d’Aspan déjouent la poursuite d’Igarobandu.',
          en: 'Page 4 — Aspan’s speed and nimbleness outwit Igarobandu’s chase.',
          es: 'Página 4 — La rapidez y destreza de Aspan burlan la persecución de Igarobandu.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'Le retour du feu — Rira bien qui rira le dernier',
          en: 'The Return of the Flame to Every Hearth',
          es: 'El regreso del fuego a cada hogar',
        },
        paragraphs: {
          fr: [
            'Dès qu’Aspan dépose l’étincelle au cœur du village, des brindilles sèches s’embrasent et la chaleur revient aussitôt dans chaque maison de Guna Yala. Les rires, les chants et la lumière dorent à nouveau les visages soulagés.',
            'Les villageois acclament le petit lézard qui a su rester humble et généreux. Comme le rappelle la morale du conte — « Rira bien qui rira le dernier » — la ruse, la détermination et le cœur du plus petit ont triomphé de la force brute.',
          ],
          en: [
            'The moment Aspan sets the glowing ember down in the village square, dry twigs catch flame and warmth returns to every home in Guna Yala. Laughter, song, and golden firelight dance once more across relieved faces.',
            'The villagers cheer for the little lizard who remained humble and generous throughout. As the tale’s proverb reminds us—“he who laughs last, laughs best”—cleverness, determination, and a generous heart have triumphed over brute force.',
          ],
          es: [
            'En cuanto Aspan deposita la chispa en el centro de la aldea, las ramas secas se encienden y el calor vuelve a cada hogar de Guna Yala. Las risas, los cantos y la luz dorada iluminan de nuevo los rostros aliviados.',
            'Los aldeanos celebran al pequeño lagarto que actuó con humildad y generosidad. Como recuerda la moraleja del cuento —«Quien ríe último, ríe mejor»—, la astucia, la determinación y el corazón del más pequeño vencieron a la fuerza bruta.',
          ],
        },
        image: STORY_IMAGES.aspanP5,
        imageAlt: {
          fr: 'Illustration à la gouache des habitants de Guna Yala et des animaux de la jungle célébrant joyeusement autour du feu rallumé avec le petit lézard Aspan sur une pierre',
          en: 'Gouache illustration of joyful Guna Yala villagers and rainforest animals celebrating around the rekindled village fire with tiny lizard Aspan resting on a stone',
          es: 'Ilustración al gouache de los habitantes de Guna Yala y los animales de la selva celebrando alrededor del fuego reavivado junto al pequeño lagarto Aspan sobre una piedra',
        },
        caption: {
          fr: 'Page 5 — La flamme retrouvée rassemble à nouveau tout le village de Guna Yala.',
          en: 'Page 5 — The restored flame gathers all of Guna Yala back around the warm hearth.',
          es: 'Página 5 — La llama recuperada vuelve a reunir a toda la aldea de Guna Yala.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse avec Sylvette la chouette',
          en: 'Small Wisdom with Sylvette the Owl',
          es: 'La pequeña sabiduría con Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'Après le récit de Saulo Olmedo Evans, Sylvette la chouette et Gloria Nathan s’émerveillent du geste d’Aspan. Pourquoi un si petit lézard, qui n’a pourtant pas besoin de feu pour lui-même, a-t-il pris un tel risque ?',
            'Parce que le véritable courage ne consiste pas à être le plus fort ni à chercher une récompense : c’est oser mettre ses qualités — même discrètes — au service de toute sa communauté.',
          ],
          en: [
            'Following Saulo Olmedo Evans’s storytelling, Sylvette the Owl and guest child Gloria Nathan marvel at Aspan’s choice. Why would such a tiny lizard, who doesn’t even need fire for himself, take such a daring risk?',
            'Because true courage is neither about being the biggest nor chasing a reward: it is choosing to put our gifts—no matter how quiet or small—in service of our whole community.',
          ],
          es: [
            'Tras el relato de Saulo Olmedo Evans, Sylvette la lechuza y Gloria Nathan se maravillan ante el gesto de Aspan. ¿Por qué un lagarto tan pequeño, que ni siquiera necesita el fuego para sí mismo, asumió un riesgo tan grande?',
            'Porque la verdadera valentía no consiste en ser el más fuerte ni en buscar recompensa, sino en poner nuestras cualidades —por discretas que sean— al servicio de toda la comunidad.',
          ],
        },
        highlightQuote: {
          fr: '« Quelle qualité discrète possèdes-tu qui peut rendre un grand service autour de toi ? »',
          en: '“What quiet gift do you carry inside that could bring a big help to the people around you?”',
          es: '«¿Qué cualidad discreta llevas dentro que podría ser de gran ayuda para quienes te rodean?»',
        },
        image: STORY_IMAGES.aspanP6,
        imageAlt: {
          fr: 'Illustration à la gouache de Sylvette la chouette perchée sur une branche moussue de la forêt tropicale de Guna Yala avec une lanterne et un livre ouvert',
          en: 'Gouache illustration of Sylvette the Owl perched on a mossy tropical branch in the Guna Yala rainforest beside a lantern and open storybook',
          es: 'Ilustración al gouache de Sylvette la lechuza posada en una rama musgosa de la selva de Guna Yala junto a una linterna y un libro abierto',
        },
        caption: {
          fr: 'Page 6 — L’échange philosophique de Sylvette la chouette et de Gloria Nathan.',
          en: 'Page 6 — The philosophical conversation between Sylvette the Owl and Gloria Nathan.',
          es: 'Página 6 — El diálogo filosófico entre Sylvette la lechuza y Gloria Nathan.',
        },
      },
    ],
  },
  '03': {
    taleId: '03',
    sourceNote: {
      fr: 'D’après le conte traditionnel russe raconté par Céline Jantet — Petites sagesses.',
      en: 'Based on the traditional Russian folktale told by Céline Jantet — Petites sagesses.',
      es: 'Basado en el cuento tradicional ruso narrado por Céline Jantet — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: 'Égarée dans la forêt de bouleaux',
          en: 'Lost in the Silver-Birch Forest',
          es: 'Perdida en el bosque de abedules',
        },
        paragraphs: {
          fr: [
            'Un matin d’été, la petite Masha part cueillir des baies sauvages dans les bois avec ses amies. Attirée d’un buisson à l’autre par les fruits rouges et sucrés, elle s’éloigne peu à peu du sentier et se retrouve bientôt toute seule au milieu des grands bouleaux blancs.',
            'En cherchant son chemin entre les fougères et les fleurs des bois, Masha aperçoit une petite cabane en rondins dont la cheminée laisse échapper un mince filet de fumée. Soulagée, elle s’approche pour demander de l’aide.',
          ],
          en: [
            'One bright summer morning, little Masha sets off with her friends to gather wild forest berries. Drawn from bush to bush by ripe red fruit, she wanders deeper among the tall silver birches and soon realizes she has lost her way.',
            'Searching for the path home through ferns and wildflowers, Masha spots a cozy timber cabin with a wisp of smoke curling from its chimney. Relieved, she steps closer to ask for help.',
          ],
          es: [
            'Una mañana de verano, la pequeña Masha sale con sus amigas a recoger bayas silvestres. Atraída de un arbusto a otro por los frutos rojos, se aleja sin darse cuenta del sendero y pronto se queda sola entre los altos abedules.',
            'Mientras busca el camino de regreso entre helechos y flores, Masha descubre una cabaña de madera con un fino hilo de humo saliendo de la chimenea. Aliviada, se acerca para pedir ayuda.',
          ],
        },
        image: STORY_IMAGES.mashaP1,
        imageAlt: {
          fr: 'Masha avec son foulard rouge et son panier de baies découvrant la cabane en bois dans la forêt de bouleaux',
          en: 'Masha in her red headscarf holding a berry basket as she spots the log cabin in the birch forest',
          es: 'Masha con su pañuelo rojo y su cesta de bayas descubriendo la cabaña de madera en el bosque de abedules',
        },
        caption: {
          fr: 'Page 1 — Masha découvre la cabane isolée au cœur des bouleaux.',
          en: 'Page 1 — Masha discovers the lone log cabin deep among the birches.',
          es: 'Página 1 — Masha descubre la cabaña solitaria en el corazón del bosque.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'La maison d’un énorme ours',
          en: 'The Home of an Enormous Bear',
          es: 'La casa de un enorme oso',
        },
        paragraphs: {
          fr: [
            'La porte est entrouverte, mais personne ne répond. Masha ignore qu’elle vient d’entrer chez un grand ours des bois. Lorsqu’il rentre le soir, l’ours est ravi de trouver de la compagnie et déclare d’une grosse voix qu’il la garde avec lui pour cuisiner et entretenir sa maison.',
            'Loin de céder à la peur ou au découragement, la fillette observe calmement son hôte jour après jour. Elle comprend qu’elle ne pourra pas le vaincre par la force, mais qu’une idée bien pensée peut ouvrir toutes les portes.',
          ],
          en: [
            'The wooden door stands ajar, yet no one answers. Masha does not realize she has stepped into the home of an enormous woodland bear. Returning at dusk, the bear is delighted to find company and announces he will keep her there to cook and tend his cabin.',
            'Refusing to give in to fear or despair, clever Masha watches her host patiently day by day. She knows she cannot outmatch his strength, yet one bright idea can unlock even the heaviest door.',
          ],
          es: [
            'La puerta está entreabierta, pero nadie responde. Masha no sabe que acaba de entrar en la casa de un enorme oso del bosque. Al regresar, el oso se alegra de tener compañía y decide quedarse con ella para que cocine y cuide la cabaña.',
            'Lejos de rendirse al miedo, la niña observa con calma a su anfitrión día tras día. Comprende que no podrá vencerlo por la fuerza, pero una buena idea puede abrir cualquier puerta.',
          ],
        },
        image: STORY_IMAGES.mashaP2,
        imageAlt: {
          fr: 'Masha dans la cabane en rondins face au grand ours dans l’encadrement de la porte, près de la table avec un samovar et un pot de miel',
          en: 'Masha inside the wooden log cabin facing the large brown bear in the doorway beside a table with a samovar and honey pot',
          es: 'Masha dentro de la cabaña de madera frente al gran oso en la puerta, junto a una mesa con un samovar y un tarro de miel',
        },
        caption: {
          fr: 'Page 2 — Dans la cabane de l’ours, Masha garde son calme et prépare un plan.',
          en: 'Page 2 — Inside the bear’s cabin, Masha keeps calm and forms a clever plan.',
          es: 'Página 2 — En la cabaña del oso, Masha mantiene la calma y trama un plan.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'La ruse du panier de brioches',
          en: 'The Basket of Warm Pastries',
          es: 'La astucia de la cesta de pastelillos',
        },
        paragraphs: {
          fr: [
            'Un matin, Masha demande gentiment à l’ours de porter un grand panier de brioches toutes chaudes à ses grands-parents au village. L’ours accepte, à condition qu’elle reste à la cabane.',
            'Dès que l’ours sort regarder s’il pleut, Masha saute agilement au fond du grand panier d’écorce, recouvre sa tête du plat de brioches dorées et attend sans bouger. L’ours revient, soulève le lourd panier sur son dos et se met en route vers le village !',
          ],
          en: [
            'One morning, Masha politely asks the bear to deliver a large basket of freshly baked pastries to her grandparents in the village. The bear agrees, as long as she stays behind in the cabin.',
            'The moment the bear steps outside to check the sky for rain, Masha hops neatly inside the woven birch-bark basket, places the tray of golden pastries over her head, and sits perfectly still. Back comes the bear, hoisting the heavy basket onto his shoulders and setting off down the trail!',
          ],
          es: [
            'Una mañana, Masha le pide amablemente al oso que lleve una gran cesta de pastelillos recién horneados a sus abuelos en el pueblo. El oso acepta, con la condición de que ella se quede en la cabaña.',
            'En cuanto el oso sale a mirar si llueve, Masha salta con agilidad dentro de la cesta tejida, coloca encima la bandeja de pastelillos dorados y aguarda en silencio. El oso regresa, carga la pesada cesta a la espalda y emprende el camino.',
          ],
        },
        image: STORY_IMAGES.mashaP3,
        imageAlt: {
          fr: 'Masha cachée dans le grand panier tressé en tenant le plateau de brioches au-dessus de sa tête pendant que l’ours regarde le ciel sur le perron',
          en: 'Masha tucked inside the woven birch-bark basket holding a tray of golden pastries above her head while the bear checks the sky outside the doorway',
          es: 'Masha escondida dentro de la cesta sosteniendo la bandeja de pastelillos sobre su cabeza mientras el oso mira al cielo en el porche',
        },
        caption: {
          fr: 'Page 3 — Cachée sous les brioches, Masha embarque pour le voyage du retour.',
          en: 'Page 3 — Tucked beneath the pastries, Masha begins her clever ride home.',
          es: 'Página 3 — Escondida bajo los pastelillos, Masha emprende el regreso a casa.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: '« Ne t’assois pas sur la souche ! »',
          en: '“Don’t Sit on the Stump!”',
          es: '«¡No te sientes en el tronco!»',
        },
        paragraphs: {
          fr: [
            'En marchant entre les bouleaux, l’ours commence à fatiguer et sent le doux parfum des brioches. Il s’arrête près d’une vieille souche moussue en marmonnant qu’il s’assiérait bien un instant pour en croquer une seule.',
            'Aussitôt, une petite voix claire s’élève depuis le panier : « Je te vois, je te vois ! Ne t’assois pas sur la souche, ne mange pas la brioche ! » Stupéfait par la vue perçante de Masha, l’ours secoue la tête, reprend son pas et mène sa charge droit vers le village sans y toucher.',
          ],
          en: [
            'Trudging through the birches, the bear grows weary and catches the irresistible scent of warm pastries. He pauses by a mossy tree stump, grumbling that he might rest for just a minute and nibble one.',
            'At once, a clear little voice rings out from the basket: “I see you, I see you! Don’t sit on the stump, don’t eat a pastry!” Amazed by Masha’s sharp eyesight, the bear shakes his head, marches onward, and carries the basket straight toward the village without touching a crumb.',
          ],
          es: [
            'Al caminar entre los abedules, el oso se cansa y percibe el delicioso aroma de los pastelillos. Se detiene junto a un tronco musgoso pensando en sentarse un instante para probar siquiera uno.',
            'Al instante suena una vocecita clara desde la cesta: «¡Te veo, te veo! ¡No te sientes en el tronco, no te comas el pastelillo!» Asombrado por la vista aguda de Masha, el oso sacude la cabeza y sigue caminando sin tocar ni una miga.',
          ],
        },
        image: STORY_IMAGES.mashaP4,
        imageAlt: {
          fr: 'L’ours portant le grand panier de brioches sur son dos s’arrêtant surpris près d’une souche moussue dans la forêt de bouleaux',
          en: 'The brown bear carrying the woven pastry basket on his back pausing startled beside a mossy stump in the birch forest',
          es: 'El oso cargando la cesta de pastelillos en su espalda deteniéndose sorprendido junto a un tronco musgoso en el bosque de abedules',
        },
        caption: {
          fr: 'Page 4 — Masha mène l’ours par le bout du nez jusqu’au bout du sentier.',
          en: 'Page 4 — Masha leads the bear all the way home with her quick wit.',
          es: 'Página 4 — Con su ingenio, Masha guía al oso hasta el final del sendero.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'Les joyeuses retrouvailles au village',
          en: 'A Joyful Homecoming at the Village',
          es: 'El alegre reencuentro en la aldea',
        },
        paragraphs: {
          fr: [
            'Arrivé devant le portail des grands-parents, l’ours frappe fort pour livrer le panier. Mais les chiens du village se mettent à aboyer de toutes leurs forces ! Effrayé, l’ours dépose le panier devant la barrière et détale vers la forêt sans demander son reste.',
            'Les grands-parents ouvrent le portail, soulèvent le couvercle… et découvrent leur petite Masha saine et sauve, toute souriante ! Ils la serrent dans leurs bras en célébrant son courage et son esprit vif.',
          ],
          en: [
            'Arriving at the grandparents’ garden gate, the bear knocks loudly to leave the basket. Instantly, the village dogs burst into lively barking! Startled, the bear sets the basket down by the fence and dashes back to the woods without looking back.',
            'Out rush the grandparents, lifting the basket lid—and out pops Masha, safe, sound, and beaming! They wrap her in a warm embrace, cheering for her bravery and quick thinking.',
          ],
          es: [
            'Al llegar a la cerca de los abuelos, el oso llama con fuerza para entregar la cesta. ¡Pero los perros de la aldea empiezan a ladrar sin descanso! Asustado, el oso deja la cesta junto al portón y corre de regreso al bosque.',
            'Los abuelos abren el portón, levantan la tapa… ¡y encuentran a su querida Masha sana, salva y sonriente! La abrazan emocionados celebrando su valentía y su ingenio.',
          ],
        },
        image: STORY_IMAGES.mashaP5,
        imageAlt: {
          fr: 'Les grands-parents serrant joyeusement Masha dans leurs bras devant le portail du village pendant que les chiens font fuir l’ours vers la forêt',
          en: 'Masha’s joyful grandparents hugging her outside the village garden gate while two dogs chase the startled bear back toward the birch forest',
          es: 'Los abuelos abrazando alegremente a Masha frente al portón del pueblo mientras dos perros ahuyentan al oso hacia el bosque',
        },
        caption: {
          fr: 'Page 5 — Le retour tant attendu devant le portail des grands-parents.',
          en: 'Page 5 — A joyful homecoming right outside the grandparents’ gate.',
          es: 'Página 5 — El esperado regreso frente al portón de los abuelos.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse de Sylvette la chouette',
          en: 'Sylvette the Owl’s Small Wisdom',
          es: 'La pequeña sabiduría de Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'Lorsque Céline Jantet referme l’histoire, Sylvette la chouette félicite Masha avec un clin d’œil complice. Même face à un ours immense, la petite fille n’a pas paniqué : elle a pris le temps d’observer, de réfléchir et d’inventer une solution pleine de douceur et d’esprit.',
            'Comme en discutent Sylvette et l’enfant invité, garder son calme et faire confiance à son imagination aide souvent à retrouver son chemin — même quand un obstacle paraît plus grand que soi.',
          ],
          en: [
            'As Céline Jantet closes the tale, Sylvette the Owl gives a warm, admiring nod to clever Masha. Even facing a towering bear, the little girl never panicked—she took time to observe, think calmly, and invent a gentle, witty way home.',
            'As Sylvette and her young guest reflect together, keeping a cool head and trusting our imagination helps us find a way forward—even when an obstacle looks much bigger than we are.',
          ],
          es: [
            'Cuando Céline Jantet cierra el relato, Sylvette la lechuza aplaude con cariño la astucia de Masha. Incluso frente a un oso enorme, la niña no entró en pánico: se tomó el tiempo de observar, pensar con serenidad e idear una salida ingeniosa.',
            'Como conversan Sylvette y su joven invitado, mantener la calma y confiar en nuestra imaginación nos ayuda a encontrar el camino incluso ante los obstáculos más grandes.',
          ],
        },
        image: STORY_IMAGES.mashaP6,
        imageAlt: {
          fr: 'Sylvette la chouette perchée sur une branche de bouleau argenté au crépuscule avec une lanterne et un livre ouvert',
          en: 'Sylvette the Owl perched on a silver-birch branch at dusk beside a warm lantern and an open folktale book',
          es: 'Sylvette la lechuza posada en una rama de abedul al anochecer junto a una linterna encendida y un libro abierto',
        },
        caption: {
          fr: 'Page 6 — Le commentaire philosophique de Sylvette la chouette.',
          en: 'Page 6 — Sylvette the Owl’s philosophical reflection.',
          es: 'Página 6 — El comentario filosófico de Sylvette la lechuza.',
        },
      },
    ],
  },
  '04': {
    taleId: '04',
    sourceNote: {
      fr: 'D’après le conte de création écrit et raconté par Renée Robitaille — Petites sagesses.',
      en: 'Based on the original tale written and told by Renée Robitaille — Petites sagesses.',
      es: 'Basado en el cuento de creación escrito y narrado por Renée Robitaille — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: '« Beurk ! La soupe aux gourganes ! »',
          en: '“Yuck! Broad-Bean Muscle Soup!”',
          es: '«¡Puaj! ¡Sopa de habas para los músculos!»',
        },
        paragraphs: {
          fr: [
            'Dans la cuisine chaleureuse, la maman d’Arthur pose devant lui un grand bol fumant de soupe verte aux gourganes. Elle la surnomme avec fierté la « soupe aux muscles », parce qu’elle rend grand et fort.',
            'Mais Arthur fronce le nez et fait la grimace : « Beurk ! » Il n’a pas la moindre envie d’avaler ces petites fèves vertes et cherche aussitôt une idée pour s’en débarrasser sans se faire remarquer.',
          ],
          en: [
            'In the cozy farmhouse kitchen, Arthur’s mother sets down a steaming ceramic bowl of bright green broad-bean soup. She lovingly calls it “muscle soup” because it helps children grow tall and strong.',
            'Yet Arthur wrinkles his nose and mutters, “Yuck!” He has zero intention of swallowing a single green bean and immediately begins plotting how to make them vanish unnoticed.',
          ],
          es: [
            'En la cálida cocina familiar, la mamá de Arthur le sirve un gran tazón humeante de sopa verde de habas. La llama cariñosamente la «sopa de los músculos» porque hace crecer fuerte y sano.',
            'Pero Arthur arruga la nariz y exclama: «¡Puaj!» No tiene ganas de probar ni una sola haba y busca enseguida una forma de librarse de ellas sin que nadie lo note.',
          ],
        },
        image: STORY_IMAGES.soupeP1,
        imageAlt: {
          fr: 'Arthur assis à la table de cuisine en bois regardant son bol fumant de soupe verte aux gourganes',
          en: 'Arthur seated at the wooden kitchen table gazing at his steaming bowl of green broad-bean soup',
          es: 'Arthur sentado en la mesa de madera observando su tazón humeante de sopa verde de habas',
        },
        caption: {
          fr: 'Page 1 — Le fameux bol de soupe aux gourganes devant Arthur.',
          en: 'Page 1 — The famous steaming bowl of broad-bean soup before Arthur.',
          es: 'Página 1 — El famoso tazón de sopa de habas frente a Arthur.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'Le stratagème au poulailler de Rouspète',
          en: 'A Secret Delivery to Rouspète’s Coop',
          es: 'El plan secreto en el gallinero de Rouspète',
        },
        paragraphs: {
          fr: [
            'Dès que sa maman tourne le dos, Arthur glisse discrètement les gourganes dans ses poches. Aussitôt sorti de table, il file sur la pointe des pieds jusqu’au poulailler au fond de la cour.',
            'Là, il vide toutes les fèves vertes dans la mangeoire de Rouspète, sa poule préférée, qui les picore jusqu’à la dernière avec appétit. Arthur retourne se coucher, persuadé d’avoir réussi le coup du siècle.',
          ],
          en: [
            'As soon as his mother looks away, Arthur sneaks the broad beans straight into his pockets. Slipping out of the kitchen, he tiptoes across the yard to the wooden henhouse.',
            'There, he pours every last green bean into the feeding trough of Rouspète, his favorite hen, who pecks them all up eagerly. Arthur heads to bed convinced he has pulled off the cleverest trick ever.',
          ],
          es: [
            'En cuanto su mamá se da la vuelta, Arthur esconde discretamente las habas en sus bolsillos y sale de puntillas hasta el gallinero del patio.',
            'Allí vacía todas las habas verdes en el comedero de Rouspète, su gallina favorita, que se las come todas con entusiasmo. Arthur se acuesta convencido de haber tenido una idea brillante.',
          ],
        },
        image: STORY_IMAGES.soupeP2,
        imageAlt: {
          fr: 'Arthur accroupi devant le poulailler en bois versant discrètement ses gourganes vertes dans la mangeoire de la poule Rouspète',
          en: 'Arthur crouching beside the wooden henhouse secretly pouring green broad beans from his pockets into Rouspète the hen’s feeding trough',
          es: 'Arthur agachado junto al gallinero de madera vaciando discretamente sus habas verdes en el comedero de la gallina Rouspète',
        },
        caption: {
          fr: 'Page 2 — Arthur confie ses gourganes à la mangeoire de Rouspète.',
          en: 'Page 2 — Arthur empties his pocketful of beans into Rouspète’s trough.',
          es: 'Página 2 — Arthur vacía sus habas en el comedero de Rouspète.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'Rouspète devient une poule géante !',
          en: 'Rouspète Grows Into a Giant Hen!',
          es: '¡Rouspète se convierte en una gallina gigante!',
        },
        paragraphs: {
          fr: [
            'Le lendemain matin, une surprise gigantesque attend Arthur devant le poulailler ! La « soupe aux muscles » a bel et bien tenu sa promesse : Rouspète a grandi de façon démesurée, devenant aussi haute qu’une autruche et dotée d’une force herculéenne !',
            'Avant qu’Arthur ait le temps de dire ouf, la poule géante — toute fière de sa nouvelle vigueur — attrape son petit frère Gustave par le collet de sa salopette et le soulève dans les airs comme un ballon qui rigole !',
          ],
          en: [
            'The very next morning, an enormous surprise greets Arthur at the henhouse! The “muscle soup” truly kept its promise: Rouspète has grown to giant size, towering like an ostrich and brimming with super-strength!',
            'Before Arthur can even blink, the giant hen—bursting with pride over her new muscles—scoops up his little brother Gustave by his overalls and lifts him giggling into the air like a bouncing balloon!',
          ],
          es: [
            'A la mañana siguiente, ¡una sorpresa colosal espera a Arthur en el gallinero! La «sopa de los músculos» cumplió su promesa: Rouspète ha crecido de forma descomunal, tan alta como un avestruz y con una fuerza hercúlea.',
            'Antes de que Arthur pueda reaccionar, la gallina gigante atrapa a su hermanito Gustave por el tirante del peto y lo hace volar entre risas por los aires como si fuera un globo.',
          ],
        },
        image: STORY_IMAGES.soupeP3,
        imageAlt: {
          fr: 'La poule géante Rouspète tenant le petit Gustave riant dans les airs sous les yeux ébahis d’Arthur devant le poulailler',
          en: 'Giant ostrich-sized hen Rouspète lifting giggling toddler Gustave into the air as startled Arthur watches beside the coop',
          es: 'La gallina gigante Rouspète levantando al pequeño Gustave entre risas ante la mirada asombrada de Arthur',
        },
        caption: {
          fr: 'Page 3 — La soupe aux muscles transforme Rouspète en géante de la basse-cour.',
          en: 'Page 3 — Muscle soup transforms Rouspète into the strongest giant in the barnyard.',
          es: 'Página 3 — La sopa de los músculos transforma a Rouspète en una gigante del corral.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: 'Un sauvetage plein d’ingéniosité',
          en: 'A Clever Barnyard Rescue',
          es: 'Un rescate lleno de ingenio',
        },
        paragraphs: {
          fr: [
            'Arthur réalise aussitôt que sa petite ruse de la veille vient de déclencher une aventure rocambolesque. Il faut absolument faire redescendre Gustave en douceur sans effrayer Rouspète !',
            'En faisant appel à tout son sang-froid et à sa tendresse pour son petit frère, Arthur invente une diversion astucieuse près d’une grosse meule de foin bien moelleuse pour récupérer Gustave sain et sauf et calmer la poule super-musclée.',
          ],
          en: [
            'Arthur instantly realizes that yesterday’s sneaky trick has sparked a wild barnyard adventure. Somehow he must bring Gustave safely back to earth without startling Rouspète!',
            'Summoning all his wit and love for his little brother, Arthur hatches a playful diversion beside a soft golden haystack, guiding Gustave gently back down and soothing the super-strong hen.',
          ],
          es: [
            'Arthur comprende al instante que su travesura de la víspera ha desatado una gran aventura. ¡Debe lograr que Gustave baje sano y salvo sin asustar a Rouspète!',
            'Recurriendo a todo su ingenio y cariño por su hermano pequeño, Arthur improvisa una distracción junto a un suave pajar dorado para recuperar a Gustave y tranquilizar a la gallina forzuda.',
          ],
        },
        image: STORY_IMAGES.soupeP4,
        imageAlt: {
          fr: 'Arthur aidant le petit Gustave riant sur une grosse meule de foin dorée pendant que la poule géante Rouspète picore calmement des graines',
          en: 'Arthur catching giggling toddler Gustave safely on a large golden haystack while giant hen Rouspète calmly pecks scattered treats nearby',
          es: 'Arthur ayudando al pequeño Gustave entre risas sobre un gran pajar dorado mientras la gallina gigante Rouspète picotea tranquila unas semillas',
        },
        caption: {
          fr: 'Page 4 — Arthur rivalise d’astuce pour ramener Gustave en douceur.',
          en: 'Page 4 — Arthur uses quick thinking to bring Gustave safely back down.',
          es: 'Página 4 — Arthur usa todo su ingenio para rescatar con cuidado a Gustave.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'Une première cuillerée de curiosité',
          en: 'A Brave First Spoonful',
          es: 'Una primera cucharada de curiosidad',
        },
        paragraphs: {
          fr: [
            'De retour dans la cuisine après toutes ces émotions, Arthur regarde son bol d’un tout nouvel œil. Si la soupe aux gourganes donne autant d’énergie à une petite poule, peut-être vaut-elle finalement la peine d’y goûter !',
            'Devant le sourire amusé de sa maman, Arthur plonge courageusement sa cuillère dans le bouillon vert… et découvre avec surprise que ce qu’il jugeait « beurk ! » sans y avoir goûté est en réalité délicieux.',
          ],
          en: [
            'Back inside the warm kitchen after all the excitement, Arthur looks at his soup bowl with brand-new eyes. If broad-bean soup can pack that much energy into one little hen, perhaps it truly is worth a taste!',
            'Under his mother’s amused smile, Arthur bravely dips his spoon into the green broth—and discovers to his delight that what he had called “yuck!” before even trying it is actually delicious.',
          ],
          es: [
            'De vuelta en la cocina tras tantas emociones, Arthur mira su tazón con otros ojos. Si la sopa de habas le dio tanta energía a una pequeña gallina, ¡tal vez merezca la pena probarla!',
            'Bajo la sonrisa divertida de su mamá, Arthur sumerge con valentía la cuchara en el caldo verde y descubre con sorpresa que aquello que llamaba «¡puaj!» sin probarlo está realmente delicioso.',
          ],
        },
        image: STORY_IMAGES.soupeP5,
        imageAlt: {
          fr: 'Arthur goûtant avec surprise et plaisir une première cuillerée de soupe verte aux gourganes sous le regard souriant de sa maman dans la cuisine en bois',
          en: 'Arthur happily tasting his first spoonful of steaming green broad-bean soup under his mother’s warm amused smile in the rustic wooden kitchen',
          es: 'Arthur probando con sorpresa y alegría su primera cucharada de sopa verde de habas bajo la mirada sonriente de su mamá en la cocina de madera',
        },
        caption: {
          fr: 'Page 5 — Oser goûter réserve parfois la plus belle des surprises.',
          en: 'Page 5 — Daring to take a first taste can bring the sweetest surprise.',
          es: 'Página 5 — Atreverse a probar por primera vez trae gratas sorpresas.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse de Sylvette la chouette',
          en: 'Sylvette the Owl’s Small Wisdom',
          es: 'La pequeña sabiduría de Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'En riant encore des exploits de Rouspète la poule géante, Sylvette la chouette invite son jeune invité à réfléchir : pourquoi dit-on souvent « je n’aime pas ça » avant même d’avoir essayé une nouvelle saveur ou une nouvelle activité ?',
            'La petite sagesse de l’histoire d’Arthur nous rappelle qu’assumer ses bêtises avec courage et rester curieux devant l’inconnu nous aide à grandir — avec ou sans muscles de poule géante !',
          ],
          en: [
            'Still chuckling at giant Rouspète’s barnyard antics, Sylvette the Owl invites her young guest to wonder: why do we so often say “I don’t like it” before we have even tried a new food or a new adventure?',
            'The small wisdom of Arthur’s story reminds us that owning up to our mischief bravely and staying curious toward new things helps us grow—even without giant-hen muscles!',
          ],
          es: [
            'Aún riendo con las hazañas de la gallina gigante Rouspète, Sylvette la lechuza invita a reflexionar: ¿por qué solemos decir «no me gusta» antes siquiera de probar un sabor o una experiencia nueva?',
            'La pequeña sabiduría de la historia de Arthur nos recuerda que asumir nuestras travesuras con valentía y mantener la curiosidad ante lo desconocido nos ayuda a crecer.',
          ],
        },
        image: STORY_IMAGES.sylvetteGeneral,
        imageAlt: {
          fr: 'Illustration à la gouache de Sylvette la chouette perchée sur une branche d’érable avec une lanterne et un livre ouvert sous le ciel étoilé',
          en: 'Gouache illustration of Sylvette the Owl perched on a maple branch beside a glowing lantern and open storybook under a starry sky',
          es: 'Ilustración al gouache de Sylvette la lechuza posada en una rama de arce junto a una linterna y un libro abierto bajo el cielo estrellado',
        },
        caption: {
          fr: 'Page 6 — Le commentaire philosophique de Sylvette la chouette.',
          en: 'Page 6 — Sylvette the Owl’s philosophical reflection.',
          es: 'Página 6 — El comentario filosófico de Sylvette la lechuza.',
        },
      },
    ],
  },
  '05': {
    taleId: '05',
    sourceNote: {
      fr: 'D’après le conte traditionnel raconté par Marta Saenz de la Calzada — Petites sagesses.',
      en: 'Based on the traditional folktale told by Marta Saenz de la Calzada — Petites sagesses.',
      es: 'Basado en el cuento tradicional narrado por Marta Saenz de la Calzada — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: 'Un grain de blé et trois « Pas moi ! »',
          en: 'A Grain of Wheat and Three “Not I!”',
          es: 'Un grano de trigo y tres «¡Yo no!»',
        },
        paragraphs: {
          fr: [
            'En picorant tranquillement dans la cour de ferme, la petite poule rouge trouve un beau grain de blé doré. Toute enthousiaste, elle demande à ses voisins qui souhaite l’aider à le semer pour le faire grandir.',
            '« Pas moi ! » ronronne le chat paresseux sur sa botte de foin. « Pas moi ! » soupire le chien endormi à l’ombre. « Pas moi ! » répond le canard installé dans sa flaque. « Très bien, je le ferai toute seule », dit la petite poule rouge.',
          ],
          en: [
            'Scratching happily in the sunlit farmyard, the Little Red Hen discovers a shining golden grain of wheat. Excitedly, she asks her neighbors who will help her plant it so it can grow.',
            '“Not I!” purrs the lazy cat curled on a hay bale. “Not I!” sighs the sleepy farm dog in the shade. “Not I!” quacks the duck lounging in a puddle. “Very well then, I shall plant it myself,” says the Little Red Hen.',
          ],
          es: [
            'Mientras pasea por el patio de la granja, la gallinita roja encuentra un reluciente grano de trigo. Entusiasmada, pregunta a sus vecinos quién quiere ayudarla a sembrarlo para verlo crecer.',
            '«¡Yo no!», ronronea el gato perezoso sobre el heno. «¡Yo no!», bosteza el perro dormido a la sombra. «¡Yo no!», responde el pato en su charco. «Pues bien, lo haré yo sola», dice la gallinita roja.',
          ],
        },
        image: STORY_IMAGES.pouleP1,
        imageAlt: {
          fr: 'La petite poule rouge tenant un grain de blé dans son bec devant le chat, le chien et le canard endormis dans la cour',
          en: 'The Little Red Hen holding a golden wheat grain in her beak before the sleepy cat, dog, and duck in the farmyard',
          es: 'La gallinita roja con un grano de trigo en el pico frente al gato, el perro y el pato descansando en la granja',
        },
        caption: {
          fr: 'Page 1 — La découverte du grain de blé dans la cour de ferme.',
          en: 'Page 1 — Discovering the golden grain of wheat in the farmyard.',
          es: 'Página 1 — El hallazgo del grano de trigo en el patio de la granja.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'Semer, arroser et veiller avec patience',
          en: 'Sowing, Watering, and Tending With Care',
          es: 'Sembrar, regar y cuidar con paciencia',
        },
        paragraphs: {
          fr: [
            'La petite poule rouge prépare la terre avec soin, plante son grain et l’arrose chaque jour sous le soleil du matin. Elle arrache patiemment les mauvaises herbes et veille sur les jeunes pousses vertes.',
            'Au fil des semaines, sa persévérance porte ses fruits : de magnifiques tiges de blé s’élèvent vers le ciel et se couvrent d’épis lourds et dorés.',
          ],
          en: [
            'Carefully, the Little Red Hen turns the soil, plants the grain, and waters it beneath the morning sun. She pulls every weed with patience and watches gently over the tender green shoots.',
            'Week after week, her steady dedication pays off: tall stalks of wheat rise toward the sky, crowned with full, shining golden ears.',
          ],
          es: [
            'Con esmero, la gallinita roja prepara la tierra, siembra el grano y lo riega cada mañana bajo el sol. Arranca las malas hierbas con paciencia y vigila los tiernos brotes verdes.',
            'Con el paso de las semanas, su constancia da fruto: hermosos tallos de trigo crecen hacia el cielo coronados de espigas doradas.',
          ],
        },
        image: STORY_IMAGES.pouleP2,
        imageAlt: {
          fr: 'La petite poule rouge arrosant ses jeunes pousses de blé dans la cour de ferme pendant que le chat, le chien et le canard dorment à l’ombre',
          en: 'The Little Red Hen watering rows of green sprouting wheat shoots in the sunlit farmyard while the cat, dog, and duck nap in the shade',
          es: 'La gallinita roja regando los brotes verdes de trigo en el patio de la granja mientras el gato, el perro y el pato duermen a la sombra',
        },
        caption: {
          fr: 'Page 2 — Grâce aux soins patients de la petite poule, le blé grandit.',
          en: 'Page 2 — Thanks to the Little Red Hen’s patient care, the wheat thrives.',
          es: 'Página 2 — Gracias al cuidado paciente de la gallinita, el trigo crece.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'De la moisson jusqu’au four à pain',
          en: 'From Golden Harvest to the Bread Oven',
          es: 'De la cosecha dorada al horno de pan',
        },
        paragraphs: {
          fr: [
            'Vient le moment de moissonner les gerbes, de moudre les grains pour en faire une fine farine, puis de pétrir la pâte et d’allumer le grand four en brique. À chaque étape, la petite poule redemande de l’aide — et reçoit toujours les mêmes « Pas moi ! ».',
            'Sans jamais se plaindre, elle lie ses gerbes de blé, prépare sa pâte avec cœur et glisse son pain dans la chaleur rougeoyante du four au crépuscule.',
          ],
          en: [
            'Soon it is time to reap the golden sheaves, mill the wheat into fine flour, knead the dough, and fire up the rustic brick oven. At every single step, the hen asks once more for help—and hears the very same chorus of “Not I!”.',
            'Without complaining, she ties her wheat sheaves, kneads the loaf wholeheartedly, and slides it into the warm glowing oven as evening settles over the farm.',
          ],
          es: [
            'Llega el momento de cosechar las gavillas, moler el trigo en harina fina, amasar y encender el horno de barro. En cada paso la gallinita vuelve a pedir ayuda y vuelve a escuchar los mismos «¡Yo no!».',
            'Sin quejarse jamás, ata sus gavillas de trigo, amasa con dedicación y mete su pan en el calor rojizo del horno al caer la tarde.',
          ],
        },
        image: STORY_IMAGES.pouleP3,
        imageAlt: {
          fr: 'La petite poule rouge fière près de ses gerbes de blé doré et du four à pain rougeoyant pendant que le chat et le canard observent de la clôture',
          en: 'The Little Red Hen standing proudly beside golden wheat sheaves and a glowing brick bread oven as the cat and duck watch from the fence',
          es: 'La gallinita roja orgullosa junto a las gavillas de trigo y el horno de pan encendido mientras el gato y el pato miran desde la cerca',
        },
        caption: {
          fr: 'Page 3 — La petite poule accomplit courageusement chaque étape jusqu’à la cuisson.',
          en: 'Page 3 — The Little Red Hen sees every task through to the warm oven.',
          es: 'Página 3 — La gallinita completa con esfuerzo cada etapa hasta hornear el pan.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: 'Le parfum irrésistible du pain chaud',
          en: 'The Irresistible Scent of Warm Bread',
          es: 'El aroma irresistible del pan recién horneado',
        },
        paragraphs: {
          fr: [
            'Bientôt, une odeur merveilleuse de pain frais et doré s’échappe du four et flotte au-dessus des clôtures, jusqu’aux moustaches du chat, au museau du chien et au bec du canard.',
            'Comme par magie, les trois paresseux retrouvent aussitôt toute leur énergie ! Lorsque la petite poule demande qui veut l’aider à manger le bon pain chaud, ils accourent tous en criant : « Moi ! Moi ! Moi ! »',
          ],
          en: [
            'Before long, an irresistible aroma of fresh golden bread drifts out of the oven and floats across the fences—straight to the cat’s whiskers, the dog’s nose, and the duck’s bill.',
            'As if by magic, the three sleepy neighbors suddenly burst with energy! When the Little Red Hen asks who wants to help eat the warm loaf, all three rush over shouting, “I will! I will! I will!”',
          ],
          es: [
            'Muy pronto, un aroma maravilloso a pan recién horneado sale del horno y cruza las cercas hasta llegar a los bigotes del gato, el hocico del perro y el pico del pato.',
            'Como por arte de magia, los tres perezosos recuperan toda su energía. Cuando la gallinita pregunta quién quiere ayudarla a comer el pan caliente, corren gritando: «¡Yo! ¡Yo! ¡Yo!»',
          ],
        },
        image: STORY_IMAGES.pouleP4,
        imageAlt: {
          fr: 'La petite poule rouge près de sa miche de pain chaud fumant tandis que le chat, le chien et le canard accourent attirés par le parfum',
          en: 'The Little Red Hen beside her freshly baked steaming loaf of bread as the cat, dog, and duck hurry excitedly toward the warm aroma',
          es: 'La gallinita roja junto a su hogaza de pan caliente humeante mientras el gato, el perro y el pato corren atraídos por el aroma',
        },
        caption: {
          fr: 'Page 4 — Le doux parfum du pain réveille soudain toute la basse-cour.',
          en: 'Page 4 — The delicious scent of fresh bread suddenly wakes the whole barnyard.',
          es: 'Página 4 — El dulce aroma del pan despierta de pronto a toda la granja.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'La valeur de l’effort et de la coopération',
          en: 'The Value of Effort and Teamwork',
          es: 'El valor del esfuerzo y la cooperación',
        },
        paragraphs: {
          fr: [
            'Devant la grande miche dorée posée sur la table, la petite poule rouge regarde ses amis avec douceur et fermeté. Elle leur rappelle qu’elle a semé, arrosé, moissonné, moulu et cuit ce pain toute seule pendant qu’ils se reposaient.',
            'Les animaux comprennent alors leur maladresse, un peu gênés : un vrai festin a encore meilleur goût lorsqu’on a mis la main à la pâte ensemble dès le premier grain !',
          ],
          en: [
            'Standing beside the golden loaf on the wooden table, the Little Red Hen looks at her neighbors with gentle firmness. She reminds them that she planted, watered, harvested, milled, and baked the bread all alone while they rested.',
            'Feeling sheepish, the farmyard friends finally understand the lesson: a shared feast tastes far sweeter when everyone pitches in together right from the very first seed!',
          ],
          es: [
            'Frente a la gran hogaza dorada sobre la mesa, la gallinita roja mira a sus vecinos con dulzura y firmeza. Les recuerda que sembró, regó, cosechó, molió y horneó aquel pan completamente sola mientras ellos descansaban.',
            'Un poco avergonzados, los animales comprenden la lección: un banquete sabe mucho mejor cuando todos colaboran juntos desde el primer grano.',
          ],
        },
        image: STORY_IMAGES.pouleP5,
        imageAlt: {
          fr: 'La petite poule rouge devant la table dressée avec le pain doré tranché parlant avec douceur au chat, au chien et au canard un peu gênés',
          en: 'The Little Red Hen beside the farm table set with sliced golden bread speaking gently to the sheepish cat, dog, and duck',
          es: 'La gallinita roja frente a la mesa con el pan dorado rebanado hablando con serenidad al gato, al perro y al pato avergonzados',
        },
        caption: {
          fr: 'Page 5 — Le pain doré ouvre une belle leçon sur l’entraide.',
          en: 'Page 5 — The golden loaf opens a memorable lesson on helping one another.',
          es: 'Página 5 — El pan dorado deja una valiosa enseñanza sobre la ayuda mutua.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse de Sylvette la chouette',
          en: 'Sylvette the Owl’s Small Wisdom',
          es: 'La pequeña sabiduría de Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'Après le récit vivant de Marta Saenz de la Calzada, Sylvette la chouette pose une vraie question de philosophe : à la place de la petite poule rouge, aurais-tu gardé tout le pain pour toi ou aurais-tu partagé une tranche en invitant tes amis à aider la prochaine fois ?',
            'Cette petite sagesse invite chacun à réfléchir à la justice, à l’importance de participer au travail d’équipe et à la joie qu’on ressent lorsqu’on crée quelque chose ensemble.',
          ],
          en: [
            'Following Marta Saenz de la Calzada’s spirited telling, Sylvette the Owl raises a true philosopher’s question: in the Little Red Hen’s place, would you keep the whole loaf yourself, or share a slice while inviting your friends to help next time?',
            'This small wisdom invites everyone to reflect on fairness, pitching in as a team, and the joy we feel when we create something wonderful together.',
          ],
          es: [
            'Tras la expresiva narración de Marta Saenz de la Calzada, Sylvette la lechuza plantea una auténtica pregunta filosófica: en el lugar de la gallinita roja, ¿guardarías todo el pan o compartirías un trozo invitando a tus amigos a colaborar la próxima vez?',
            'Esta pequeña sabiduría invita a reflexionar sobre la justicia, la importancia del trabajo en equipo y la alegría de construir algo juntos.',
          ],
        },
        image: STORY_IMAGES.pouleP6,
        imageAlt: {
          fr: 'Illustration à l’aquarelle de Sylvette la chouette perchée sur la branche du grand chêne au-dessus de la ferme et des champs de blé dorés avec sa lanterne et un livre ouvert',
          en: 'Watercolor illustration of Sylvette the Owl perched on the oak tree branch overlooking the stone farmhouse and golden wheat fields beside a brass lantern and open book',
          es: 'Ilustración en acuarela de Sylvette la lechuza posada en la rama del roble sobre la granja de piedra y los campos de trigo dorado con su linterna y un libro abierto',
        },
        caption: {
          fr: 'Page 6 — Le commentaire philosophique de Sylvette la chouette.',
          en: 'Page 6 — Sylvette the Owl’s philosophical reflection.',
          es: 'Página 6 — El comentario filosófico de Sylvette la lechuza.',
        },
      },
    ],
  },
  '06': {
    taleId: '06',
    sourceNote: {
      fr: 'D’après le conte de création écrit et raconté par Ariane Labonté — Petites sagesses.',
      en: 'Based on the original tale written and told by Ariane Labonté — Petites sagesses.',
      es: 'Basado en el cuento de creación escrito y narrado por Ariane Labonté — Petites sagesses.',
    },
    pages: [
      {
        pageNumber: 1,
        chapterTitle: {
          fr: 'La rencontre dans la clairière',
          en: 'The Encounter in the Forest Clearing',
          es: 'El encuentro en el claro del bosque',
        },
        paragraphs: {
          fr: [
            'À la lisière du bois, un enfant portant sa petite lanterne croise un chevreuil immobile qui le regarde de ses grands yeux doux. En s’approchant lentement pour ne pas l’effrayer, l’enfant découvre que le chevreuil est blessé : sa patte a été prise dans un piège !',
            'Ému par la détresse silencieuse de l’animal, l’enfant lui murmure de ne pas avoir peur. Il promet de tout faire pour trouver un remède capable de le guérir et de lui rendre sa liberté.',
          ],
          en: [
            'At the edge of the quiet woods, a child carrying a warm lantern meets a still white-tailed deer gazing back with gentle eyes. Stepping softly so as not to startle it, the child discovers the deer is hurt—its leg has been caught in a trap!',
            'Moved by the animal’s quiet distress, the child whispers reassuring words and promises to find a remedy that will heal the deer and restore its freedom.',
          ],
          es: [
            'Al borde del bosque sereno, un niño con su pequeña linterna se encuentra con un ciervo inmóvil que lo observa con ojos mansos. Al acercarse despacio para no asustarlo, descubre que está herido: ¡su pata quedó atrapada en una trampa!',
            'Conmovido por su tristeza silenciosa, el niño le susurra que no tema y le promete buscar un remedio capaz de curarlo y devolverle su libertad.',
          ],
        },
        image: STORY_IMAGES.chevreuilP1,
        imageAlt: {
          fr: 'Un enfant tenant une lanterne dorée face à un chevreuil dans une clairière forestière au crépuscule',
          en: 'A child holding a golden lantern facing a white-tailed deer in a quiet twilight forest clearing',
          es: 'Un niño sosteniendo una linterna dorada frente a un ciervo en un claro del bosque al anochecer',
        },
        caption: {
          fr: 'Page 1 — L’enfant promet d’aider le chevreuil blessé.',
          en: 'Page 1 — The child promises to help the injured deer.',
          es: 'Página 1 — El niño promete ayudar al ciervo herido.',
        },
      },
      {
        pageNumber: 2,
        chapterTitle: {
          fr: 'La quête des trois gouttes de soleil',
          en: 'The Quest for Three Drops of Sunlight',
          es: 'La búsqueda de tres gotas de sol',
        },
        paragraphs: {
          fr: [
            'Pour soigner une blessure si délicate, un remède ordinaire ne suffit pas : il faut partir en quête de trois gouttes de soleil aux propriétés merveilleuses, capables de réchauffer la vie et d’apaiser la douleur.',
            'L’enfant s’élance donc sur les sentiers au lever du jour, le cœur rempli d’espoir et les yeux grands ouverts sur les petits miracles que la nature réserve à ceux qui savent écouter.',
          ],
          en: [
            'To mend such a fragile wound, no ordinary medicine will do: the child must set out in search of three wondrous drops of sunlight, blessed with the power to warm life back into strength and soothe pain.',
            'At daybreak, the child heads along the sunlit trails, heart full of hope and eyes wide open to the quiet wonders nature shares with those who listen closely.',
          ],
          es: [
            'Para sanar una herida tan delicada no basta un remedio común: es preciso partir en busca de tres gotas de sol con propiedades maravillosas, capaces de devolver el calor y aliviar el dolor.',
            'Al amanecer, el niño emprende la marcha por los senderos con el corazón lleno de esperanza y la mirada atenta a los pequeños milagros de la naturaleza.',
          ],
        },
        image: STORY_IMAGES.chevreuilP2,
        imageAlt: {
          fr: 'L’enfant en chandail de laine et tuque marchant sur un sentier enneigé à l’aube en levant les yeux vers trois gouttes lumineuses de soleil',
          en: 'The child in a knit beanie and brown cable-knit sweater walking along a snowy forest trail at dawn looking up at three glowing drops of sunlight',
          es: 'El niño con gorro y suéter de lana caminando por un sendero nevado al alba mientras observa tres gotas luminosas de sol',
        },
        caption: {
          fr: 'Page 2 — Trois gouttes de soleil pour redonner vie et chaleur.',
          en: 'Page 2 — Three drops of sunlight to bring back warmth and healing.',
          es: 'Página 2 — Tres gotas de sol para devolver el calor y la salud.',
        },
      },
      {
        pageNumber: 3,
        chapterTitle: {
          fr: 'Les trésors dorés de la nature',
          en: 'Nature’s Golden Treasures',
          es: 'Los tesoros dorados de la naturaleza',
        },
        paragraphs: {
          fr: [
            'En traversant la prairie baignée de lumière, l’enfant découvre que la nature tout entière souhaite l’aider à sauver le chevreuil. Un grand champ lui offre un bel épi de blé mûr, gorgé de soleil d’été.',
            'Un peu plus loin, une abeille généreuse dépose dans son panier un peu de miel ambré, et une poule bienveillante lui confie le jaune doré d’un œuf tout frais. Chaque être vivant apporte sa propre goutte de lumière !',
          ],
          en: [
            'Crossing a sunlit meadow, the child discovers that all of nature wishes to help heal the deer. A swaying field offers a ripe golden ear of wheat steeped in summer sunshine.',
            'Just beyond, a generous honeybee adds a jar of amber honey to the basket, and a friendly hen gifts a warm fresh egg with a bright golden yolk. Every living creature offers its own drop of light!',
          ],
          es: [
            'Al cruzar la pradera iluminada, el niño descubre que toda la naturaleza desea ayudar a salvar al ciervo. Un campo dorado le regala una espiga de trigo maduro colmada de sol.',
            'Un poco más adelante, una abeja generosa comparte su miel ambarina y una gallina bondadosa le confía el dorado de un huevo fresco. ¡Cada ser vivo aporta su propia gota de luz!',
          ],
        },
        image: STORY_IMAGES.chevreuilP3,
        imageAlt: {
          fr: 'L’enfant dans une prairie dorée tenant un panier avec un épi de blé, du miel offert par une abeille et un œuf confié par une poule',
          en: 'The child in a sunlit meadow holding a woven basket with a golden ear of wheat, amber honey from a bee, and a fresh egg from a hen',
          es: 'El niño en una pradera dorada sosteniendo una cesta con una espiga de trigo, miel de una abeja y un huevo de una gallina',
        },
        caption: {
          fr: 'Page 3 — Le blé, le miel de l’abeille et l’œuf de la poule illuminent le panier.',
          en: 'Page 3 — Wheat, honey from the bee, and an egg from the hen brighten the basket.',
          es: 'Página 3 — El trigo, la miel de la abeja y el huevo iluminan la cesta.',
        },
      },
      {
        pageNumber: 4,
        chapterTitle: {
          fr: 'La recette du gâteau de lumière',
          en: 'Baking the Cake of Sunlight',
          es: 'La receta del pastel de luz',
        },
        paragraphs: {
          fr: [
            'De retour avec son précieux panier, l’enfant réunit délicatement tous les cadeaux reçus : la farine dorée de l’épi de blé, la douceur du miel, le jaune lumineux de l’œuf et les trois gouttes de soleil scintillantes.',
            'En les mêlant avec tendresse et patience, il voit naître un petit gâteau rond et doré qui rayonne d’une chaleur douce et bienfaisante, comme un rayon de soleil qu’on pourrait tenir entre ses mains.',
          ],
          en: [
            'Returning with the precious basket, the child gently gathers every gift received: fine golden flour from the wheat, sweet amber honey, the glowing egg yolk, and the three shimmering drops of sunlight.',
            'Blending them with tenderness and patience, a small round golden cake takes shape—radiating gentle, comforting warmth, like a beam of sunshine held right inside two hands.',
          ],
          es: [
            'De regreso con su valiosa cesta, el niño reúne con delicadeza todos los regalos recibidos: la harina dorada del trigo, la dulzura de la miel, la yema luminosa del huevo y las tres gotas de sol.',
            'Al mezclarlos con ternura y paciencia, nace un pequeño pastel dorado que irradia un calor suave y sanador, como un rayo de sol sostenido entre las manos.',
          ],
        },
        image: STORY_IMAGES.chevreuilP4,
        imageAlt: {
          fr: 'L’enfant préparant la pâte du gâteau magique dans une cabane en bois à la lueur de la lanterne tandis que trois gouttes de soleil descendent dans le bol',
          en: 'The child stirring golden cake batter inside a cozy wooden cabin by lantern light as three shimmering drops of sunlight descend into the bowl',
          es: 'El niño mezclando la masa del pastel mágico en una cabaña de madera a la luz de la linterna mientras tres gotas de sol descienden hacia el cuenco',
        },
        caption: {
          fr: 'Page 4 — Les trésors dorés s’unissent pour former un gâteau magique.',
          en: 'Page 4 — Nature’s golden treasures come together in a magical cake.',
          es: 'Página 4 — Los tesoros dorados se unen para crear un pastel mágico.',
        },
      },
      {
        pageNumber: 5,
        chapterTitle: {
          fr: 'Le gâteau magique et la guérison',
          en: 'The Magic Cake and a Gentle Healing',
          es: 'El pastel mágico y la curación',
        },
        paragraphs: {
          fr: [
            'Dans la clairière étoilée, l’enfant s’agenouille doucement et tend le gâteau rayonnant au chevreuil. Attiré par cette lumière apaisante, l’animal s’approche avec confiance et y goûte.',
            'Aussitôt, une chaleur dorée parcourt sa patte blessée et le guérit comme par enchantement ! Le chevreuil se redresse avec grâce, remercie l’enfant d’un long regard lumineux, puis bondit librement dans la nuit paisible.',
          ],
          en: [
            'In the starlit clearing, the child kneels gently and holds out the radiant cake to the deer. Drawn by its soothing golden glow, the animal steps forward in trust and takes a bite.',
            'At once, healing warmth flows through its injured leg and mends it as if by magic! Standing tall and graceful once more, the deer offers the child a long, grateful gaze before bounding freely into the peaceful night.',
          ],
          es: [
            'En el claro estrellado, el niño se arrodilla suavemente y ofrece el pastel resplandeciente al ciervo. Atraído por aquella luz serena, el animal se acerca con confianza y lo prueba.',
            'Al instante, un calor dorado recorre su pata herida y la sana como por arte de magia. El ciervo se yergue con elegancia, agradece al niño con una mirada luminosa y salta libre hacia el bosque tranquilo.',
          ],
        },
        image: STORY_IMAGES.chevreuilP5,
        imageAlt: {
          fr: 'L’enfant agenouillé dans la clairière étoilée offrant un gâteau doré lumineux au chevreuil guéri',
          en: 'The child kneeling in the starlit maple clearing offering a glowing golden sun-cake to the healed white-tailed deer',
          es: 'El niño arrodillado en el claro estrellado ofreciendo un pastel dorado luminoso al ciervo sanado',
        },
        caption: {
          fr: 'Page 5 — Le gâteau de soleil guérit le chevreuil et lui rend sa liberté.',
          en: 'Page 5 — The sunlight cake heals the deer and returns its freedom.',
          es: 'Página 5 — El pastel de sol sana al ciervo y le devuelve la libertad.',
        },
      },
      {
        pageNumber: 6,
        chapterTitle: {
          fr: 'La petite sagesse de Sylvette la chouette',
          en: 'Sylvette the Owl’s Small Wisdom',
          es: 'La pequeña sabiduría de Sylvette la lechuza',
        },
        paragraphs: {
          fr: [
            'Sous le ciel étoilé, Sylvette la chouette s’émerveille de la douceur du conte d’Ariane Labonté. Pour sauver le chevreuil, l’enfant a su demander de l’aide aux champs, aux abeilles et aux animaux — montrant que tout est relié dans la nature.',
            'La petite sagesse de cette histoire nous enseigne que la compassion, l’attention au vivant et le partage des petits trésors du quotidien peuvent accomplir de véritables merveilles.',
          ],
          en: [
            'Beneath the starry sky, Sylvette the Owl marvels at the tenderness of Ariane Labonté’s story. To heal the deer, the child turned with gratitude to the fields, the bees, and the animals—showing how deeply all living things are connected.',
            'This small wisdom teaches us that compassion, caring attentively for the living world, and sharing everyday gifts can work true wonders.',
          ],
          es: [
            'Bajo el cielo estrellado, Sylvette la lechuza se maravilla ante la ternura del cuento de Ariane Labonté. Para salvar al ciervo, el niño supo pedir ayuda al campo, a las abejas y a los animales, mostrando que toda la naturaleza está conectada.',
            'La pequeña sabiduría de este relato enseña que la compasión, el cuidado por los seres vivos y compartir los pequeños tesoros cotidianos hacen verdaderas maravillas.',
          ],
        },
        image: STORY_IMAGES.chevreuilP6,
        imageAlt: {
          fr: 'Illustration à l’aquarelle de Sylvette la chouette perchée sur une branche enneigée dans la forêt hivernale étoilée avec sa lanterne, un livre ouvert et trois lueurs dorées',
          en: 'Watercolor illustration of Sylvette the Owl perched on a snow-dusted branch in the starlit winter forest beside her brass lantern, open storybook, and three golden lights',
          es: 'Ilustración en acuarela de Sylvette la lechuza posada en una rama nevada del bosque invernal estrellado junto a su linterna, un libro abierto y tres destellos dorados',
        },
        caption: {
          fr: 'Page 6 — Le commentaire philosophique de Sylvette la chouette.',
          en: 'Page 6 — Sylvette the Owl’s philosophical reflection.',
          es: 'Página 6 — El comentario filosófico de Sylvette la lechuza.',
        },
      },
    ],
  },
};

const ALL_STORIES_DE: Record<string, IllustratedStoryDe> = {
  ...ILLUSTRATED_STORIES_DE_PART_1,
  ...ILLUSTRATED_STORIES_DE_PART_2,
};

const ALL_STORIES_AR: Record<string, IllustratedStoryAr> = {
  ...ILLUSTRATED_STORIES_AR_PART_1,
  ...ILLUSTRATED_STORIES_AR_PART_2,
};

const ALL_STORIES_PT: Record<string, IllustratedStoryPt> = {
  ...ILLUSTRATED_STORIES_PT_PART_1,
  ...ILLUSTRATED_STORIES_PT_PART_2,
};

const ALL_STORIES_IU: Record<string, IllustratedStoryIu> = {
  ...ILLUSTRATED_STORIES_IU_PART_1,
  ...ILLUSTRATED_STORIES_IU_PART_2,
  ...ILLUSTRATED_STORIES_IU_PART_3,
};

const ALL_STORIES_KO: Record<string, IllustratedStoryKo> = {
  ...ILLUSTRATED_STORIES_KO_PART_1,
  ...ILLUSTRATED_STORIES_KO_PART_2,
  ...ILLUSTRATED_STORIES_KO_PART_3,
};

const ALL_STORIES_UK: Record<string, IllustratedStoryUk> = {
  ...ILLUSTRATED_STORIES_UK_PART_1,
  ...ILLUSTRATED_STORIES_UK_PART_2,
  ...ILLUSTRATED_STORIES_UK_PART_3,
};

function hydrateIllustratedStory(
  story: TrilingualIllustratedStory,
  deStory: IllustratedStoryDe,
  arStory: IllustratedStoryAr,
  ptStory: IllustratedStoryPt,
  iuStory: IllustratedStoryIu,
  koStory: IllustratedStoryKo,
  ukStory: IllustratedStoryUk,
): IllustratedStory {
  return {
    taleId: story.taleId,
    sourceNote: {
      ...story.sourceNote,
      de: deStory.sourceNote,
      ar: arStory.sourceNote,
      pt: ptStory.sourceNote,
      iu: iuStory.sourceNote,
      ko: koStory.sourceNote,
      uk: ukStory.sourceNote,
    },
    pages: story.pages.map((page, index) => {
      const dePage = deStory.pages[index];
      const arPage = arStory.pages[index];
      const ptPage = ptStory.pages[index];
      const iuPage = iuStory.pages[index];
      const koPage = koStory.pages[index];
      const ukPage = ukStory.pages[index];
      return {
        pageNumber: page.pageNumber,
        chapterTitle: {
          ...page.chapterTitle,
          de: dePage.chapterTitle,
          ar: arPage.chapterTitle,
          pt: ptPage.chapterTitle,
          iu: iuPage.chapterTitle,
          ko: koPage.chapterTitle,
          uk: ukPage.chapterTitle,
        },
        paragraphs: {
          ...page.paragraphs,
          de: dePage.paragraphs,
          ar: arPage.paragraphs,
          pt: ptPage.paragraphs,
          iu: iuPage.paragraphs,
          ko: koPage.paragraphs,
          uk: ukPage.paragraphs,
        },
        highlightQuote: page.highlightQuote
          ? {
              ...page.highlightQuote,
              de: dePage.highlightQuote ?? '',
              ar: arPage.highlightQuote ?? '',
              pt: ptPage.highlightQuote ?? '',
              iu: iuPage.highlightQuote ?? '',
              ko: koPage.highlightQuote ?? '',
              uk: ukPage.highlightQuote ?? '',
            }
          : undefined,
        image: page.image,
        customPlate: page.customPlate,
        imageAlt: {
          ...page.imageAlt,
          de: dePage.imageAlt,
          ar: arPage.imageAlt,
          pt: ptPage.imageAlt,
          iu: iuPage.imageAlt,
          ko: koPage.imageAlt,
          uk: ukPage.imageAlt,
        },
        caption: {
          ...page.caption,
          de: dePage.caption,
          ar: arPage.caption,
          pt: ptPage.caption,
          iu: iuPage.caption,
          ko: koPage.caption,
          uk: ukPage.caption,
        },
      };
    }),
  };
}

function hydrateSixLangStory(
  story: SixLangIllustratedStory,
  iuStory: IllustratedStoryIu,
  koStory: IllustratedStoryKo,
  ukStory: IllustratedStoryUk,
): IllustratedStory {
  return {
    taleId: story.taleId,
    sourceNote: {
      ...story.sourceNote,
      iu: iuStory.sourceNote,
      ko: koStory.sourceNote,
      uk: ukStory.sourceNote,
    },
    pages: story.pages.map((page, index) => {
      const iuPage = iuStory.pages[index];
      const koPage = koStory.pages[index];
      const ukPage = ukStory.pages[index];
      return {
        ...page,
        chapterTitle: {
          ...page.chapterTitle,
          iu: iuPage.chapterTitle,
          ko: koPage.chapterTitle,
          uk: ukPage.chapterTitle,
        },
        paragraphs: {
          ...page.paragraphs,
          iu: iuPage.paragraphs,
          ko: koPage.paragraphs,
          uk: ukPage.paragraphs,
        },
        highlightQuote: page.highlightQuote
          ? {
              ...page.highlightQuote,
              iu: iuPage.highlightQuote ?? '',
              ko: koPage.highlightQuote ?? '',
              uk: ukPage.highlightQuote ?? '',
            }
          : undefined,
        imageAlt: {
          ...page.imageAlt,
          iu: iuPage.imageAlt,
          ko: koPage.imageAlt,
          uk: ukPage.imageAlt,
        },
        caption: {
          ...page.caption,
          iu: iuPage.caption,
          ko: koPage.caption,
          uk: ukPage.caption,
        },
      };
    }),
  };
}

const RAW_ILLUSTRATED_STORIES: Record<string, TrilingualIllustratedStory> = {
  ...ILLUSTRATED_STORIES_PART_1_RAW,
  ...ILLUSTRATED_STORIES_PART_2,
};

const SIX_LANG_ILLUSTRATED_STORIES: Record<string, SixLangIllustratedStory> = {
  ...ILLUSTRATED_STORIES_PART_3A,
  ...ILLUSTRATED_STORIES_PART_3B,
};

export const ILLUSTRATED_STORIES: Record<string, IllustratedStory> = {
  ...Object.fromEntries(
    Object.entries(RAW_ILLUSTRATED_STORIES).map(([id, story]) => [
      id,
      hydrateIllustratedStory(
        story,
        ALL_STORIES_DE[id],
        ALL_STORIES_AR[id],
        ALL_STORIES_PT[id],
        ALL_STORIES_IU[id],
        ALL_STORIES_KO[id],
        ALL_STORIES_UK[id],
      ),
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(SIX_LANG_ILLUSTRATED_STORIES).map(([id, story]) => [
      id,
      hydrateSixLangStory(story, ALL_STORIES_IU[id], ALL_STORIES_KO[id], ALL_STORIES_UK[id]),
    ]),
  ),
};

export function hasIllustratedStory(taleId: string): boolean {
  return Boolean(ILLUSTRATED_STORIES[taleId]);
}

export function getIllustratedStory(taleId: string): IllustratedStory | null {
  return ILLUSTRATED_STORIES[taleId] ?? null;
}

export function getStorySourceNote(taleId: string, lang: Language): string {
  const story = ILLUSTRATED_STORIES[taleId];
  return story ? story.sourceNote[lang] : '';
}
