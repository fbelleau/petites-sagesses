import type { TaleArtworkPlateId } from '../components/TaleCoverArtwork';
import { createAdditionalTales } from './additionalTales';
import { STORY_IMAGES } from './images';
import { TALES_AR } from './translationsArTales';
import { TALES_IU } from './translationsIuTales';
import { TALES_KO } from './translationsKoTales';
import { TALES_PT } from './translationsPtTales';
import { TALES_UK } from './translationsUkTales';

export type Language = 'fr' | 'en' | 'es' | 'de' | 'pt' | 'ar' | 'iu' | 'ko' | 'uk';

export type TaleCategory = 'traditional' | 'creation';

export interface TrilingualText {
  fr: string;
  en: string;
  es: string;
}

export interface QuadrilingualText extends TrilingualText {
  de: string;
}

export interface LocalizedText extends QuadrilingualText {
  ar: string;
  pt: string;
  iu: string;
  ko: string;
  uk: string;
}

export interface ListenLink {
  id: string;
  platform: string;
  url: string;
  note: LocalizedText;
  primary?: boolean;
}

interface CoreTaleSeed {
  id: string;
  slug: string;
  number: string;
  category: TaleCategory;
  durationMinutes: number;
  ageRange: string;
  image: string;
  artworkPlate?: TaleArtworkPlateId;
  title: QuadrilingualText;
  origin: QuadrilingualText;
  teaser: QuadrilingualText;
  summaryParagraphs: {
    fr: string[];
    en: string[];
    es: string[];
    de: string[];
  };
  wisdomTheme: QuadrilingualText;
  wisdomQuestion: QuadrilingualText;
  imageAlt: QuadrilingualText;
  plateCaption: QuadrilingualText;
  authors: {
    storyteller: string;
    sourceOrAdaptation: QuadrilingualText;
    host: string;
    childGuest: string;
    conceptAndDirection: string;
    soundDesign: string;
    illustrations: string;
    production: string;
  };
  listenLinks: ListenLink[];
}

export interface Tale {
  id: string;
  slug: string;
  number: string;
  category: TaleCategory;
  durationMinutes: number;
  ageRange: string;
  image: string;
  artworkPlate?: TaleArtworkPlateId;
  title: LocalizedText;
  origin: LocalizedText;
  teaser: LocalizedText;
  summaryParagraphs: {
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
  wisdomTheme: LocalizedText;
  wisdomQuestion: LocalizedText;
  imageAlt: LocalizedText;
  plateCaption: LocalizedText;
  authors: {
    storyteller: string;
    sourceOrAdaptation: LocalizedText;
    host: string;
    childGuest: string;
    conceptAndDirection: string;
    soundDesign: string;
    illustrations: string;
    production: string;
  };
  listenLinks: ListenLink[];
}

export const LANGUAGE_LABELS: Record<Language, { code: string; name: string }> = {
  fr: { code: 'FR', name: 'Français' },
  en: { code: 'EN', name: 'English' },
  es: { code: 'ES', name: 'Español' },
  de: { code: 'DE', name: 'Deutsch' },
  pt: { code: 'PT', name: 'Português' },
  ar: { code: 'AR', name: 'العربية' },
  iu: { code: 'IU', name: 'ᐃᓄᒃᑐᑦ' },
  ko: { code: 'KO', name: '한국어' },
  uk: { code: 'UK', name: 'Українська' },
};

export const UI_COPY = {
  siteTitle: {
    fr: 'Petites sagesses',
    en: 'Petites sagesses',
    es: 'Petites sagesses',
    de: 'Petites sagesses',
    pt: 'Petites sagesses',
    ar: 'حِكَم صغيرة',
    iu: 'ᓯᓚᑐᓂᕋᓛᑦ',
    ko: '작은 지혜',
    uk: 'Маленькі мудрості',
  },
  nav: {
    mission: { fr: 'Mission', en: 'Mission', es: 'Misión', de: 'Mission', pt: 'Missão', ar: 'الرسالة', iu: 'ᐱᓕᕆᐊᖅ', ko: '소개', uk: 'Місія' },
    tales: { fr: 'Les contes', en: 'The Tales', es: 'Los cuentos', de: 'Die Märchen', pt: 'Os contos', ar: 'الحكايات', iu: 'ᐅᓂᒃᑳᑦ', ko: '이야기 목록', uk: 'Казки' },
    team: { fr: 'L’équipe', en: 'Creative Team', es: 'El equipo', de: 'Das Team', pt: 'A equipe', ar: 'الفريق', iu: 'ᐱᓕᕆᖃᑎᒌᑦ', ko: '제작진', uk: 'Команда' },
    officialSite: {
      fr: 'Berceurs du temps',
      en: 'Berceurs du temps',
      es: 'Berceurs du temps',
      de: 'Berceurs du temps',
      pt: 'Berceurs du temps',
      ar: 'بيرسور دو تان',
      iu: 'Berceurs du temps',
      ko: 'Berceurs du temps',
      uk: 'Berceurs du temps',
    },
    languageAriaLabel: {
      fr: 'Choisir la langue',
      en: 'Select language',
      es: 'Seleccionar idioma',
      de: 'Sprache auswählen',
      pt: 'Selecionar idioma',
      ar: 'اختر اللغة',
      iu: 'ᓂᕈᐊᕆᑦ ᐅᖃᐅᓯᕐᒥᒃ',
      ko: '언어 선택',
      uk: 'Обрати мову',
    },
  },
  hero: {
    kicker: {
      fr: 'Berceurs du temps · Festilou · Balado 4 à 8 ans',
      en: 'Berceurs du temps · Festilou · Audio Tales Ages 4–8',
      es: 'Berceurs du temps · Festilou · Pódcast de 4 a 8 años',
      de: 'Berceurs du temps · Festilou · Hörgeschichten ab 4 bis 8 Jahren',
      pt: 'Berceurs du temps · Festilou · Podcast de 4 a 8 anos',
      ar: 'بيرسور دو تان · فيستيلو · حكايات صوتية من 4 إلى 8 سنوات',
      iu: 'Berceurs du temps · Festilou · ᓂᐱᓕᐅᖅᓯᒪᔪᑦ ᐅᓂᒃᑳᑦ 4–8 ᐅᑭᐅᓕᖕᓄᑦ',
      ko: 'Berceurs du temps · Festilou · 4~8세 어린이 오디오 동화',
      uk: 'Berceurs du temps · Festilou · Аудіоказки для дітей 4–8 років',
    },
    headline: {
      fr: 'Des contes à écouter pour grandir et mieux vivre ensemble',
      en: 'Spoken tales to listen to, wonder at, and live better together',
      es: 'Cuentos para escuchar, imaginar y aprender a convivir mejor',
      de: 'Geschichten zum Zuhören, Staunen und besseren Miteinander',
      pt: 'Contos para ouvir, imaginar e aprender a conviver melhor',
      ar: 'حكايات مسموعة للنمو والدهشة وحُسن العيش معًا',
      iu: 'ᐅᓂᒃᑳᑦ ᓈᓚᒐᒃᓴᑦ ᐱᕈᖅᐸᓪᓕᐊᓂᕐᒧᑦ ᐱᐅᔪᒥᒡᓗ ᐃᓅᖃᑎᒌᖕᓂᕐᒧᑦ',
      ko: '함께 듣고 자라며 더 조화롭게 살아가는 법을 배우는 이야기',
      uk: 'Казки для слухання, подиву та доброго життя разом',
    },
    missionLead: {
      fr: 'Né de la rencontre entre Berceurs du temps et le festival de contes pour la jeunesse Festilou, Petites sagesses offre aux enfants de 4 à 8 ans et à leurs familles un rendez-vous sonore poétique, ludique et philosophique.',
      en: 'Born from the collaboration between Berceurs du temps and the Festilou youth storytelling festival, Petites sagesses offers children aged 4 to 8 and their families a poetic, playful, and philosophical audio gathering.',
      es: 'Nacido del encuentro entre Berceurs du temps y el festival de cuentos juveniles Festilou, Petites sagesses ofrece a niños de 4 a 8 años y a sus familias una cita sonora poética, lúdica y filosófica.',
      de: 'Aus der Zusammenarbeit zwischen Berceurs du temps und dem Kinder-Erzählfestival Festilou entstanden, schenkt Petites sagesses Kindern von 4 bis 8 Jahren und ihren Familien eine poetische, spielerische und philosophische Hörreise.',
      pt: 'Nascido do encontro entre Berceurs du temps e o festival de contos infantojuvenis Festilou, Petites sagesses oferece às crianças de 4 a 8 anos e às suas famílias um encontro sonoro poético, lúdico e filosófico.',
      ar: 'وُلدت سلسلة «حِكَم صغيرة» من التعاون بين «بيرسور دو تان» ومهرجان حكايات الطفولة «فيستيلو»، لتقدم للأطفال من 4 إلى 8 سنوات وعائلاتهم موعدًا صوتيًا شاعريًا ومرحًا وفلسفيًا.',
      iu: 'ᐱᓕᕆᖃᑎᒌᖕᓂᒃᑯᑦ Berceurs du temps ᐊᒻᒪ Festilou ᓄᑕᖅᑲᓄᑦ ᐅᓂᒃᑳᖅᑐᐊᓕᕆᓂᕐᒧᑦ, ᓯᓚᑐᓂᕋᓛᑦ ᑐᓂᓯᕗᖅ ᓄᑕᖅᑲᓄᑦ 4-ᒥᑦ 8-ᒧᑦ ᐅᑭᐅᓕᖕᓄᑦ ᐃᓚᖏᓐᓄᓪᓗ ᖁᕕᐊᓇᖅᑐᒥᒃ ᓯᓚᑐᔪᒥᒡᓗ ᓈᓚᒐᒃᓴᒥᒃ.',
      ko: 'Berceurs du temps과 청소년 이야기 축제 Festilou의 만남으로 탄생한 «작은 지혜(Petites sagesses)»는 만 4~8세 어린이와 가족들에게 시적이고 유쾌하며 철학적인 소리 이야기 시간을 선사합니다.',
      uk: 'Народжена зі співпраці Berceurs du temps і дитячого фестивалю оповідання Festilou, серія «Маленькі мудрості» дарує дітям від 4 до 8 років та їхнім родинам поетичну, грайливу й філософську аудіозустріч.',
    },
    missionBody: {
      fr: 'Dans chaque épisode, une conteuse ou un conteur du Québec ou du Canada francophone partage un conte traditionnel ou de création, suivi d’une conversation complice entre Sylvette la chouette et un enfant invité pour révéler les petites sagesses cachées dans l’histoire.',
      en: 'In every episode, a storyteller from Québec or Francophone Canada shares a traditional or original tale, followed by a warm conversation between Sylvette the Owl and a guest child to uncover the small wisdoms tucked inside the story.',
      es: 'En cada episodio, una narradora o un narrador de Quebec o del Canadá francófono comparte un cuento tradicional o de creación, seguido de una charla cómplice entre Sylvette la lechuza y un niño invitado para descubrir las pequeñas sabidurías ocultas en la historia.',
      de: 'In jeder Folge erzählt eine Erzählerin oder ein Erzähler aus Québec oder dem französischsprachigen Kanada ein traditionelles oder neu erschaffenes Märchen — gefolgt von einem herzlichen Gespräch zwischen Sylvette der Eule und einem Gastkind über die kleinen Weisheiten in der Geschichte.',
      pt: 'Em cada episódio, uma contadora ou um contador de histórias do Quebec ou do Canadá francófono partilha um conto tradicional ou de criação, seguido de uma conversa cúmplice entre Sylvette a coruja e uma criança convidada para revelar as pequenas sabedorias guardadas na história.',
      ar: 'في كل حلقة، يروي حكواتي أو حكواتية من كيبيك أو كندا الفرنكوفونية حكاية تراثية أو مؤلفة، يتبعها حوار دافئ بين سيلفيت البومة وطفل ضيف لاكتشاف الحِكَم الصغيرة المخبأة في القصة.',
      iu: 'ᐊᑐᓂ ᐅᓂᒃᑳᒥ, ᐅᓂᒃᑳᖅᑎ ᑯᐯᖕᒥᑦ ᑲᓇᑕᒥᓪᓘᓐᓃᑦ ᐅᓂᒃᑳᖅᐳᖅ ᐅᓂᒃᑳᖅᑐᐊᒥᒃ ᓄᑖᒥᒡᓘᓐᓃᑦ ᐅᓂᒃᑳᒥᒃ, ᑭᖑᓂᐊᒍᓪᓗ ᓯᐅᕙᑦ ᐅᒃᐱᒃ ᐅᖃᖃᑎᖃᖅᐳᖅ ᓄᑕᕋᕐᒥᒃ ᖃᐃᖁᔭᐅᔪᒥᒃ ᖃᐅᔨᖁᓪᓗᒋᑦ ᓯᓚᑐᓂᕋᓛᓂᒃ ᐅᓂᒃᑳᒥ ᐃᔨᖅᓯᒪᔪᓂᒃ.',
      ko: '각 에피소드에서는 퀘벡과 캐나다 프랑스어권의 이야기꾼이 전래동화나 창작 동화를 들려준 뒤, 올빼미 실베트와 초대 어린이가 다정한 대화를 나누며 이야기 속에 담긴 작은 지혜를 함께 발견합니다.',
      uk: 'У кожному епізоді оповідач або оповідачка з Квебеку чи франкомовної Канади ділиться народною або авторською казкою, після чого сова Сільветта тепло розмовляє з дитиною-гостем, щоб відкрити маленькі мудрості, приховані в історії.',
    },
    primaryCta: {
      fr: 'Découvrir les 37 contes',
      en: 'Explore All 37 Tales',
      es: 'Descubrir los 37 cuentos',
      de: 'Alle 37 Märchen entdecken',
      pt: 'Descobrir os 37 contos',
      ar: 'استكشاف الحكايات الـ 37',
      iu: 'ᑕᑯᔭᖅᑐᕆᑦ 37-ᓂᒃ ᐅᓂᒃᑳᓂᒃ',
      ko: '37편의 이야기 모두 보기',
      uk: 'Відкрити всі 37 казок',
    },
    secondaryCta: {
      fr: 'Écouter toute la série',
      en: 'Listen to the Full Series',
      es: 'Escuchar toda la serie',
      de: 'Die ganze Reihe anhören',
      pt: 'Ouvir toda a série',
      ar: 'الاستماع إلى السلسلة كاملة',
      iu: 'ᓈᓚᒍᒃ ᑕᒪᕐᒥᒃ ᐅᓂᒃᑳᑦ',
      ko: '전체 시리즈 듣기',
      uk: 'Слухати всю серію',
    },
    featuredLabel: {
      fr: 'Aperçu de la collection',
      en: 'Collection Preview',
      es: 'Vista previa de la colección',
      de: 'Einblick in die Sammlung',
      pt: 'Prévia da coleção',
      ar: 'لمحة عن المجموعة',
      iu: 'ᑲᑎᖅᓱᖅᓯᒪᔪᑦ ᑕᑯᒃᓴᐅᓂᖏᑦ',
      ko: '컬렉션 미리보기',
      uk: 'Огляд колекції',
    },
    openTale: {
      fr: 'Ouvrir la fiche',
      en: 'Open Tale',
      es: 'Abrir la ficha',
      de: 'Märchen öffnen',
      pt: 'Abrir o conto',
      ar: 'فتح البطاقة',
      iu: 'ᒪᑐᐃᕈᒃ ᐅᓂᒃᑳᖅ',
      ko: '이야기 열기',
      uk: 'Відкрити казку',
    },
  },
  collection: {
    kicker: {
      fr: 'Collection complète · Les 37 contes de la série',
      en: 'Complete Collection · All 37 Tales of the Series',
      es: 'Colección completa · Los 37 cuentos de la serie',
      de: 'Vollständige Sammlung · Alle 37 Märchen der Reihe',
      pt: 'Coleção completa · Todos os 37 contos da série',
      ar: 'المجموعة الكاملة · جميع حكايات السلسلة الـ 37',
      iu: 'ᑲᑎᖅᓱᖅᓯᒪᔪᓕᒫᑦ · 37 ᐅᓂᒃᑳᑦ',
      ko: '전체 컬렉션 · 시리즈 37편의 이야기',
      uk: 'Повна колекція · Усі 37 казок серії',
    },
    heading: {
      fr: 'La bibliothèque des Petites sagesses',
      en: 'The Petites sagesses Anthology',
      es: 'La biblioteca de Petites sagesses',
      de: 'Die Bibliothek der Petites sagesses',
      pt: 'A biblioteca de Petites sagesses',
      ar: 'مكتبة حِكَم صغيرة',
      iu: 'ᐅᖃᓕᒫᒐᖃᕐᕕᒃ ᓯᓚᑐᓂᕋᓛᓄᑦ',
      ko: '작은 지혜 이야기 도서관',
      uk: 'Бібліотека «Маленьких мудростей»',
    },
    intro: {
      fr: 'Sélectionnez une fiche illustrée pour lire le résumé du conte, découvrir les artistes qui lui donnent voix et accéder aux plateformes d’écoute.',
      en: 'Select an illustrated plate to read the story summary, meet the artists who bring it to life, and listen on your favorite audio platform.',
      es: 'Seleccione una ficha ilustrada para leer el resumen del cuento, conocer a los artistas que le dan voz y acceder a las plataformas de escucha.',
      de: 'Wählen Sie eine illustrierte Karte, um die Zusammenfassung zu lesen, die Erzählerinnen und Erzähler kennenzulernen und das Märchen auf Ihrer Lieblingsplattform anzuhören.',
      pt: 'Selecione uma ficha ilustrada para ler o resumo do conto, conhecer os artistas que lhe dão voz e acessar as plataformas de áudio.',
      ar: 'اختر بطاقة مصوّرة لقراءة ملخص الحكاية، والتعرّف إلى الفنانين الذين يمنحونها الحياة، والوصول إلى منصات الاستماع.',
      iu: 'ᓂᕈᐊᕆᑦ ᑎᑎᕋᐅᔭᖅᓯᒪᔪᒥᒃ ᒪᒃᐱᒐᕐᒥᒃ ᐅᖃᓕᒫᖁᓪᓗᑎᑦ ᐅᓂᒃᑳᑉ ᓇᐃᓈᖅᓯᒪᓂᖓᓂᒃ, ᖃᐅᔨᓗᑎᓪᓗ ᐅᓂᒃᑳᖅᑎᓂᒃ ᓈᓚᒡᓗᑎᓪᓗ.',
      ko: '일러스트 카드를 선택해 이야기 줄거리를 읽고, 목소리를 불어넣은 예술가들을 만나며, 원하는 오디오 플랫폼에서 감상해 보세요.',
      uk: 'Оберіть ілюстровану картку, щоб прочитати короткий зміст казки, познайомитися з митцями, які дарують їй голос, і послухати її на улюбленій платформі.',
    },
    filters: {
      all: { fr: 'Tous les contes', en: 'All Tales', es: 'Todos los cuentos', de: 'Alle Märchen', pt: 'Todos os contos', ar: 'جميع الحكايات', iu: 'ᑕᒪᕐᒥᒃ ᐅᓂᒃᑳᑦ', ko: '전체 이야기', uk: 'Усі казки' },
      traditional: {
        fr: 'Contes traditionnels',
        en: 'Traditional Tales',
        es: 'Cuentos tradicionales',
        de: 'Traditionelle Märchen',
        pt: 'Contos tradicionais',
        ar: 'حكايات تراثية',
        iu: 'ᐅᓂᒃᑳᖅᑐᐊᑦ',
        ko: '전래동화',
        uk: 'Народні казки',
      },
      creation: {
        fr: 'Contes de création',
        en: 'Original Creations',
        es: 'Cuentos de creación',
        de: 'Eigene Erzählungen',
        pt: 'Contos de criação',
        ar: 'حكايات مؤلفة',
        iu: 'ᓄᑖᑦ ᐅᓂᒃᑳᑦ',
        ko: '창작 동화',
        uk: 'Авторські казки',
      },
    },
    byPrefix: { fr: 'Raconté par', en: 'Told by', es: 'Narrado por', de: 'Erzählt von', pt: 'Narrado por', ar: 'رواية', iu: 'ᐅᓂᒃᑳᖅᑎ:', ko: '구연', uk: 'Оповідає' },
    readMore: {
      fr: 'Lire la fiche et écouter',
      en: 'Read & Listen',
      es: 'Ver ficha y escuchar',
      de: 'Lesen & anhören',
      pt: 'Ler e ouvir',
      ar: 'اقرأ واستمع',
      iu: 'ᐅᖃᓕᒫᕆᑦ ᓈᓚᒡᓗᑎᓪᓗ',
      ko: '이야기 읽기 및 듣기',
      uk: 'Читати і слухати',
    },
    minutesUnit: { fr: 'min', en: 'min', es: 'min', de: 'Min.', pt: 'min', ar: 'د', iu: 'ᒥᓂᑦ', ko: '분', uk: 'хв' },
  },
  categories: {
    traditional: {
      fr: 'Conte traditionnel',
      en: 'Traditional tale',
      es: 'Cuento tradicional',
      de: 'Traditionelles Märchen',
      pt: 'Conto tradicional',
      ar: 'حكاية تراثية',
      iu: 'ᐅᓂᒃᑳᖅᑐᐊᖅ',
      ko: '전래동화',
      uk: 'Народна казка',
    },
    creation: {
      fr: 'Conte de création',
      en: 'Original creation',
      es: 'Cuento de creación',
      de: 'Eigene Erzählung',
      pt: 'Conto de criação',
      ar: 'حكاية مؤلفة',
      iu: 'ᓄᑖᖅ ᐅᓂᒃᑳᖅ',
      ko: '창작 동화',
      uk: 'Авторська казка',
    },
  },
  missionSection: {
    kicker: {
      fr: 'Voix, transmission et médiation culturelle',
      en: 'Voice, Transmission & Cultural Mediation',
      es: 'Voz, transmisión y mediación cultural',
      de: 'Stimme, Überlieferung & kulturelle Vermittlung',
      pt: 'Voz, transmissão e mediação cultural',
      ar: 'الصوت والتراث والوساطة الثقافية',
      iu: 'ᓂᐱ, ᐃᓕᖅᑯᓯᑐᖃᖅ ᐊᒻᒪ ᐅᓂᒃᑳᖅᑐᐊᓕᕆᓂᖅ',
      ko: '목소리, 전승과 문화적 소통',
      uk: 'Голос, передача традиції та культурна медіація',
    },
    heading: {
      fr: 'La voix comme lien entre les générations',
      en: 'The voice as a bridge across generations',
      es: 'La voz como puente entre generaciones',
      de: 'Die Stimme als Brücke zwischen den Generationen',
      pt: 'A voz como ponte entre gerações',
      ar: 'الصوت جسرًا بين الأجيال',
      iu: 'ᓂᐱ ᐊᑕᔾᔪᑕᐅᓪᓗᓂ ᑭᖑᕚᕇᓄᑦ',
      ko: '세대와 세대를 잇는 따뜻한 목소리',
      uk: 'Голос як міст між поколіннями',
    },
    quote: {
      fr: '« Chaque conte renferme une petite sagesse qui éclaire le monde — il suffit parfois d’écouter ensemble, avec la curiosité d’un enfant et le regard attentif d’une chouette. »',
      en: '“Every tale holds a small piece of wisdom that illuminates the world — sometimes all it takes is listening together, with a child’s curiosity and an owl’s attentive gaze.”',
      es: '«Cada cuento encierra una pequeña sabiduría que ilumina el mundo; a veces basta con escuchar juntos, con la curiosidad de un niño y la mirada atenta de una lechuza.»',
      de: '„Jedes Märchen birgt eine kleine Weisheit, die die Welt erhellt — manchmal genügt es, gemeinsam zuzuhören, mit der Neugier eines Kindes und dem aufmerksamen Blick einer Eule.“',
      pt: '“Cada conto guarda uma pequena sabedoria que ilumina o mundo — às vezes basta escutar juntos, com a curiosidade de uma criança e o olhar atento de uma coruja.”',
      ar: '«تحمل كل حكاية حكمة صغيرة تنير العالم؛ وأحيانًا يكفي أن نصغي معًا بفضول طفل ونظرة بومة متأملة.»',
      iu: '“ᐊᑐᓂ ᐅᓂᒃᑳᖅ ᓯᓚᑐᓂᕋᓛᒥᒃ ᐃᓗᓕᖃᖅᐳᖅ ᓄᓇᕐᔪᐊᕐᒥᒃ ᖃᐅᒪᑎᑦᑎᔪᒥᒃ — ᓈᓚᖃᑎᒌᖕᓂᑐᐃᓐᓇᖅ ᓈᒻᒪᒃᐳᖅ, ᓄᑕᕋᐅᑉ ᖃᐅᔨᒍᒪᓂᖓᑎᑐᑦ ᐅᒃᐱᐅᓪᓗ ᐅᔾᔨᖅᓱᑦᑎᐊᕐᓂᖓᑎᑐᑦ.”',
      ko: '“모든 이야기에는 세상을 환히 밝히는 작은 지혜가 담겨 있습니다. 때로는 아이의 호기심과 올빼미의 세심한 시선으로 함께 귀 기울이는 것만으로 충분하지요.”',
      uk: '«У кожній казці прихована маленька мудрість, що осяває світ — інколи достатньо просто послухати разом із дитячою допитливістю та уважним поглядом сови.»',
    },
    quoteAttribution: {
      fr: 'L’esprit de Sylvette la chouette · Berceurs du temps & Festilou',
      en: 'The spirit of Sylvette the Owl · Berceurs du temps & Festilou',
      es: 'El espíritu de Sylvette la lechuza · Berceurs du temps y Festilou',
      de: 'Im Geiste von Sylvette der Eule · Berceurs du temps & Festilou',
      pt: 'O espírito de Sylvette a coruja · Berceurs du temps & Festilou',
      ar: 'روح سيلفيت البومة · بيرسور دو تان وفيستيلو',
      iu: 'ᓯᐅᕙᑦ ᐅᒃᐱᐅᑉ ᐃᓱᒪᖓ · Berceurs du temps & Festilou',
      ko: '올빼미 실베트의 마음 · Berceurs du temps & Festilou',
      uk: 'Дух сови Сільветти · Berceurs du temps і Festilou',
    },
    pillarsTitle: {
      fr: 'Trois repères de la série',
      en: 'Three pillars of the series',
      es: 'Tres pilares de la serie',
      de: 'Drei Säulen der Reihe',
      pt: 'Três pilares da série',
      ar: 'ثلاث ركائز للسلسلة',
      iu: 'ᐱᖓᓱᑦ ᑐᙵᕕᖏᑦ ᐅᓂᒃᑳᑦ',
      ko: '시리즈를 이루는 세 가지 기둥',
      uk: 'Три опори серії',
    },
    pillars: [
      {
        index: '01',
        title: {
          fr: 'L’oralité vivante du Québec et de la francophonie',
          en: 'Living oral storytelling across Francophone Canada',
          es: 'Oralidad viva de Quebec y la francofonía',
          de: 'Lebendige Erzählkunst aus Québec und der Frankophonie',
          pt: 'A oralidade viva do Quebec e da francofonia',
          ar: 'فن الحكي الشفهي الحي في كيبيك والفرنكوفونية',
          iu: 'ᐅᓂᒃᑳᖅᑐᐊᓕᕆᓂᖅ ᑯᐯᖕᒥᑦ ᑲᓇᑕᒥᓪᓗ',
          ko: '퀘벡과 프랑스어권의 살아 있는 구전 예술',
          uk: 'Живе усне оповідання Квебеку та франкомовного світу',
        },
        text: {
          fr: 'Des conteuses et conteurs chevronnés transmettent des récits venus du Québec, de Guna Yala, de Russie et d’ailleurs.',
          en: 'Seasoned storytellers pass down stories from Québec, Guna Yala, Russia, and beyond.',
          es: 'Narradoras y narradores experimentados transmiten relatos de Quebec, Guna Yala, Rusia y otros horizontes.',
          de: 'Erfahrene Erzählerinnen und Erzähler geben Geschichten aus Québec, Guna Yala, Russland und aller Welt weiter.',
          pt: 'Contadoras e contadores experientes transmitem histórias vindas do Quebec, de Guna Yala, da Rússia e de outros horizontes.',
          ar: 'ينقل رواة وراويات متمرسون حكايات من كيبيك وغونا يالا وروسيا والمغرب وإفريقيا وأنحاء العالم.',
          iu: 'ᐅᓂᒃᑳᖅᑎᑦ ᐱᓕᕆᑦᑎᐊᖅᑐᑦ ᐅᓂᒃᑳᖅᐳᑦ ᐅᓂᒃᑳᓂᒃ ᑯᐯᖕᒥᑦ, ᒍᓇ ᔭᓚᒥᑦ, ᕋᓴᒥᑦ ᓄᓇᕐᔪᐊᓕᒫᒥᓪᓗ.',
          ko: '노련한 이야기꾼들이 퀘벡과 구나 얄라, 유럽과 아프리카 등 세계 곳곳의 이야기를 생생히 전합니다.',
          uk: 'Досвідчені оповідачі та оповідачки передають історії з Квебеку, Гуна-Яли, Європи, Африки та різних куточків світу.',
        },
      },
      {
        index: '02',
        title: {
          fr: 'La conversation philosophique avec Sylvette',
          en: 'Philosophical dialogue with Sylvette the Owl',
          es: 'El diálogo filosófico con Sylvette',
          de: 'Das philosophische Gespräch mit Sylvette',
          pt: 'A conversa filosófica com Sylvette',
          ar: 'الحوار الفلسفي مع سيلفيت البومة',
          iu: 'ᓯᓚᑐᔪᒥᒃ ᐅᖃᖃᑎᒌᖕᓂᖅ ᓯᐅᕙᑦ ᐅᒃᐱᖕᒥᒃ',
          ko: '올빼미 실베트와의 철학 대화',
          uk: 'Філософська бесіда із совою Сільветтою',
        },
        text: {
          fr: 'Après le récit, Sylvi Belleau prête sa voix à Sylvette la chouette pour échanger librement avec un enfant invité.',
          en: 'After each story, Sylvi Belleau voices Sylvette the Owl in an open, joyful dialogue with a guest child.',
          es: 'Después del relato, Sylvi Belleau presta su voz a Sylvette la lechuza para conversar con un niño invitado.',
          de: 'Nach jeder Geschichte leiht Sylvi Belleau Sylvette der Eule ihre Stimme, um offen und spielerisch mit einem Gastkind zu plaudern.',
          pt: 'Depois de cada relato, Sylvi Belleau empresta sua voz a Sylvette a coruja para conversar livremente com uma criança convidada.',
          ar: 'بعد كل حكاية، تمنح سيلفي بيلو صوتها لسيلفيت البومة في حوار حر ومرح مع طفل ضيف.',
          iu: 'ᐅᓂᒃᑳᑉ ᑭᖑᓂᐊᒍᑦ, ᓯᐅᕕ ᐱᓗ ᓂᐱᖃᖅᑎᑦᑎᕗᖅ ᓯᐅᕙᑦ ᐅᒃᐱᖕᒥᒃ ᐅᖃᖃᑎᖃᖅᖢᓂ ᓄᑕᕋᕐᒥᒃ ᖃᐃᖁᔭᐅᔪᒥᒃ.',
          ko: '이야기가 끝나면 실비 벨로가 올빼미 실베트의 목소리로 초대 어린이와 자유롭고 즐거운 대화를 나눕니다.',
          uk: 'Після кожної історії Сільві Белло дарує свій голос сові Сільветті для відкритої й життєрадісної розмови з дитиною-гостем.',
        },
      },
      {
        index: '03',
        title: {
          fr: 'Une écoute libre en famille ou en classe',
          en: 'Free listening at home or in the classroom',
          es: 'Escucha libre en familia o en el aula',
          de: 'Freies Zuhören in der Familie oder im Klassenzimmer',
          pt: 'Escuta gratuita em família ou na sala de aula',
          ar: 'استماع مجاني في العائلة أو في الفصل الدراسي',
          iu: 'ᐊᑭᖃᙱᑦᑐᒥᒃ ᓈᓚᖕᓂᖅ ᐊᖏᕐᕋᒥ ᐃᓕᓐᓂᐊᕐᕕᖕᒥᓘᓐᓃᑦ',
          ko: '가정과 교실에서 자유롭게 듣는 무료 감상',
          uk: 'Вільне слухання вдома або у класі',
        },
        text: {
          fr: 'Accessible gratuitement sur les grandes plateformes de baladodiffusion pour accompagner les moments calmes et les discussions.',
          en: 'Freely accessible across major podcast platforms to accompany quiet moments and meaningful conversations.',
          es: 'Disponible gratuitamente en las principales plataformas de pódcast para acompañar momentos tranquilos y conversaciones.',
          de: 'Kostenlos auf den großen Podcast-Plattformen verfügbar — ideal für ruhige Momente und gemeinsame Gespräche.',
          pt: 'Disponível gratuitamente nas principais plataformas de podcast para acompanhar momentos tranquilos e boas conversas.',
          ar: 'متاح مجانًا على أبرز منصات البودكاست لمرافقة اللحظات الهادئة والحوارات الشيقة.',
          iu: 'ᐊᑭᖃᙱᑦᑐᒥᒃ ᓈᓚᒃᑕᐅᔪᓐᓇᖅᐳᖅ ᓂᐱᓕᐅᖅᓯᒪᔪᓄᑦ ᖃᕋᓴᐅᔭᒃᑯᑦ ᓴᐃᓕᓇᖅᑐᓄᑦ ᐅᖃᖃᑎᒌᖕᓂᕐᓄᓪᓗ.',
          ko: '주요 팟캐스트 플랫폼에서 무료로 감상할 수 있어 고요한 휴식 시간과 뜻깊은 대화에 함께합니다.',
          uk: 'Безкоштовно доступно на провідних подкаст-платформах для затишних хвилин і змістовних бесід.',
        },
      },
    ],
    teamTitle: {
      fr: 'Équipe de création de la série',
      en: 'Series Creative Team',
      es: 'Equipo creativo de la serie',
      de: 'Kreativteam der Reihe',
      pt: 'Equipe criativa da série',
      ar: 'فريق إبداع السلسلة',
      iu: 'ᐅᓂᒃᑳᓕᐅᖅᑎᑦ ᐱᓕᕆᖃᑎᒌᑦ',
      ko: '시리즈 제작진',
      uk: 'Творча команда серії',
    },
    teamRows: [
      {
        role: {
          fr: 'Idée originale, concept et réalisation',
          en: 'Original Idea, Concept & Direction',
          es: 'Idea original, concepto y dirección',
          de: 'Ursprungsidee, Konzept & Regie',
          pt: 'Ideia original, conceito e direção',
          ar: 'الفكرة الأصلية والتصور والإخراج',
          iu: 'ᐃᓱᒪᒋᔭᖅ, ᐋᖅᑭᒃᓱᐃᓂᖅ ᐊᒻᒪ ᐊᐅᓚᑦᑎᓂᖅ',
          ko: '원안, 기획 및 연출',
          uk: 'Оригінальна ідея, концепція та режисура',
        },
        value: 'Sylvi Belleau, Ilya Krouglikov',
      },
      {
        role: {
          fr: 'Animation (Sylvette la chouette)',
          en: 'Host (Sylvette the Owl)',
          es: 'Conducción (Sylvette la lechuza)',
          de: 'Moderation (Sylvette die Eule)',
          pt: 'Apresentação (Sylvette a coruja)',
          ar: 'التقديم (سيلفيت البومة)',
          iu: 'ᐅᖃᖅᑎ (ᓯᐅᕙᑦ ᐅᒃᐱᒃ)',
          ko: '진행 (올빼미 실베트)',
          uk: 'Ведуча (сова Сільветта)',
        },
        value: 'Sylvi Belleau',
      },
      {
        role: {
          fr: 'Conception sonore et musique',
          en: 'Sound Design & Music',
          es: 'Diseño sonoro y música',
          de: 'Klanggestaltung & Musik',
          pt: 'Desenho sonoro e música',
          ar: 'التصميم الصوتي والموسيقى',
          iu: 'ᓂᐱᓕᐅᕐᓂᖅ ᐊᒻᒪ ᓂᔾᔭᐅᓯᔭᕐᓂᖅ',
          ko: '음향 디자인 및 음악',
          uk: 'Звуковий дизайн і музика',
        },
        value: 'Nathan Giroux (Pur Pasteur), Olivier Girouard',
      },
      {
        role: {
          fr: 'Illustrations originales de la série',
          en: 'Original Series Illustrations',
          es: 'Ilustraciones originales de la serie',
          de: 'Original-Illustrationen der Reihe',
          pt: 'Ilustrações originais da série',
          ar: 'الرسوم الأصلية للسلسلة',
          iu: 'ᑎᑎᕋᐅᔭᒐᑦ ᓯᕗᓪᓖᑦ',
          ko: '시리즈 원작 일러스트',
          uk: 'Оригінальні ілюстрації серії',
        },
        value: 'Sylvain Rivard',
      },
      {
        role: {
          fr: 'Coproduction',
          en: 'Co-production',
          es: 'Coproducción',
          de: 'Koproduktion',
          pt: 'Coprodução',
          ar: 'الإنتاج المشترك',
          iu: 'ᓴᓇᖃᑎᒌᖕᓂᖅ',
          ko: '공동 제작',
          uk: 'Спільне виробництво',
        },
        value: 'Berceurs du temps & Festilou',
      },
      {
        role: {
          fr: 'Création du site web multilingue',
          en: 'Multilingual Website Creation',
          es: 'Creación del sitio web multilingüe',
          de: 'Erstellung der mehrsprachigen Website',
          pt: 'Criação do site multilíngue',
          ar: 'إنشاء الموقع الإلكتروني متعدد اللغات',
          iu: 'ᖃᕋᓴᐅᔭᒃᑯᑦ ᐊᒥᓱᓂᒃ ᐅᖃᐅᓯᓕᖕᒥᒃ ᓴᓇᓂᖅ',
          ko: '다국어 웹사이트 제작',
          uk: 'Створення багатомовного вебсайту',
        },
        value: 'François Belleau',
        note: {
          fr: 'assisté de Gemini',
          en: 'assisted by Gemini',
          es: 'con la asistencia de Gemini',
          de: 'mit Unterstützung von Gemini',
          pt: 'assistido por Gemini',
          ar: 'بمساعدة Gemini',
          iu: 'ᐃᑲᔪᖅᑕᐅᓪᓗᓂ Gemini-ᒧᑦ',
          ko: 'Gemini의 지원으로',
          uk: 'за підтримки Gemini',
        },
      },
    ],
  },
  detail: {
    backToList: {
      fr: 'Retour aux contes',
      en: 'Back to all tales',
      es: 'Volver a los cuentos',
      de: 'Zurück zu allen Märchen',
      pt: 'Voltar aos contos',
      ar: 'العودة إلى الحكايات',
      iu: 'ᐅᑎᕆᑦ ᐅᓂᒃᑳᓄᑦ',
      ko: '이야기 목록으로 돌아가기',
      uk: 'Назад до всіх казок',
    },
    taleCounter: {
      fr: 'Conte',
      en: 'Tale',
      es: 'Cuento',
      de: 'Märchen',
      pt: 'Conto',
      ar: 'حكاية',
      iu: 'ᐅᓂᒃᑳᖅ',
      ko: '이야기',
      uk: 'Казка',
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
    agesLabel: {
      fr: '4 à 8 ans',
      en: 'Ages 4–8',
      es: '4 a 8 años',
      de: '4 bis 8 Jahre',
      pt: '4 a 8 anos',
      ar: 'من 4 إلى 8 سنوات',
      iu: '4–8 ᐅᑭᐅᓕᖕᓄᑦ',
      ko: '만 4~8세',
      uk: '4–8 років',
    },
    summaryHeading: {
      fr: 'Résumé du conte',
      en: 'Story Summary',
      es: 'Resumen del cuento',
      de: 'Zusammenfassung des Märchens',
      pt: 'Resumo do conto',
      ar: 'ملخص الحكاية',
      iu: 'ᐅᓂᒃᑳᑉ ᓇᐃᓈᖅᓯᒪᓂᖓ',
      ko: '이야기 줄거리',
      uk: 'Короткий зміст казки',
    },
    wisdomHeading: {
      fr: 'La petite sagesse de Sylvette',
      en: 'Sylvette’s Small Wisdom',
      es: 'La pequeña sabiduría de Sylvette',
      de: 'Sylvettes kleine Weisheit',
      pt: 'A pequena sabedoria de Sylvette',
      ar: 'حكمة سيلفيت الصغيرة',
      iu: 'ᓯᐅᕙᑦ ᓯᓚᑐᓂᕋᓛᖓ',
      ko: '올빼미 실베트의 작은 지혜',
      uk: 'Маленька мудрість Сільветти',
    },
    authorsHeading: {
      fr: 'Auteurs et crédits',
      en: 'Authors & Credits',
      es: 'Autores y créditos',
      de: 'Autorinnen, Autoren & Mitwirkende',
      pt: 'Autores e créditos',
      ar: 'المؤلفون وفريق العمل',
      iu: 'ᑎᑎᕋᖅᑏᑦ ᐊᒻᒪ ᐱᓕᕆᖃᑎᒌᑦ',
      ko: '창작자 및 제작진',
      uk: 'Автори та учасники',
    },
    listenHeading: {
      fr: 'Écouter le conte',
      en: 'Listen to This Tale',
      es: 'Escuchar el cuento',
      de: 'Märchen anhören',
      pt: 'Ouvir este conto',
      ar: 'الاستماع إلى الحكاية',
      iu: 'ᓈᓚᒍᒃ ᑖᓐᓇ ᐅᓂᒃᑳᖅ',
      ko: '이 이야기 듣기',
      uk: 'Слухати цю казку',
    },
    listenSubtext: {
      fr: 'Retrouvez cet épisode de la série Petites sagesses sur le site officiel de Berceurs du temps et sur vos plateformes de balado préférées.',
      en: 'Listen to this episode of Petites sagesses on the official Berceurs du temps website and on your preferred podcast platforms.',
      es: 'Encuentre este episodio de la serie Petites sagesses en el sitio oficial de Berceurs du temps y en sus plataformas de pódcast favoritas.',
      de: 'Hören Sie diese Folge von Petites sagesses auf der offiziellen Website von Berceurs du temps und auf Ihren bevorzugten Podcast-Plattformen.',
      pt: 'Ouça este episódio da série Petites sagesses no site oficial de Berceurs du temps e nas suas plataformas de podcast preferidas.',
      ar: 'استمع إلى هذه الحلقة من سلسلة «حِكَم صغيرة» على الموقع الرسمي لـ Berceurs du temps وعلى منصات البودكاست المفضلة لديك.',
      iu: 'ᓈᓚᒍᒃ ᑖᓐᓇ ᐅᓂᒃᑳᖅ ᓯᓚᑐᓂᕋᓛᓂᑦ Berceurs du temps ᖃᕋᓴᐅᔭᒃᑯᑦ ᐊᓯᖏᓐᓂᒡᓗ ᓈᓚᒐᒃᓴᓂ.',
      ko: 'Berceurs du temps 공식 웹사이트와 즐겨 이용하시는 팟캐스트 플랫폼에서 이 에피소드를 감상하실 수 있습니다.',
      uk: 'Слухайте цей епізод серії Petites sagesses на офіційному сайті Berceurs du temps та на ваших улюблених подкаст-платформах.',
    },
    creditLabels: {
      storyteller: { fr: 'Interprétation / Conte', en: 'Storyteller', es: 'Narración', de: 'Erzählung', pt: 'Narração / Conto', ar: 'الراوي / الأداء', iu: 'ᐅᓂᒃᑳᖅᑎ', ko: '구연 / 이야기꾼', uk: 'Оповідач / Виконання' },
      source: { fr: 'Origine / Auteur', en: 'Origin / Author', es: 'Origen / Autoría', de: 'Herkunft / Autor:in', pt: 'Origem / Autoria', ar: 'الأصل / المؤلف', iu: 'ᐱᒋᐊᕐᕕᖓ / ᑎᑎᕋᖅᑎ', ko: '출처 / 원작자', uk: 'Походження / Автор' },
      host: { fr: 'Animation (Sylvette)', en: 'Host (Sylvette)', es: 'Conducción (Sylvette)', de: 'Moderation (Sylvette)', pt: 'Apresentação (Sylvette)', ar: 'التقديم (سيلفيت)', iu: 'ᐅᖃᖅᑎ (ᓯᐅᕙᑦ)', ko: '진행 (실베트)', uk: 'Ведуча (Сільветта)' },
      childGuest: { fr: 'Enfant invité·e', en: 'Guest Child', es: 'Niño/a invitado/a', de: 'Gastkind', pt: 'Criança convidada', ar: 'الطفل الضيف', iu: 'ᓄᑕᕋᖅ ᖃᐃᖁᔭᐅᔪᖅ', ko: '초대 어린이', uk: 'Дитина-гість' },
      direction: { fr: 'Concept et réalisation', en: 'Concept & Direction', es: 'Concepto y dirección', de: 'Konzept & Regie', pt: 'Conceito e direção', ar: 'التصور والإخراج', iu: 'ᐋᖅᑭᒃᓱᐃᓂᖅ ᐊᐅᓚᑦᑎᓂᕐᓗ', ko: '기획 및 연출', uk: 'Концепція та режисура' },
      sound: { fr: 'Conception sonore et musique', en: 'Sound Design & Music', es: 'Diseño sonoro y música', de: 'Klanggestaltung & Musik', pt: 'Desenho sonoro e música', ar: 'التصميم الصوتي والموسيقى', iu: 'ᓂᐱᓕᐅᕐᓂᖅ ᓂᔾᔭᐅᓯᔭᕐᓂᕐᓗ', ko: '음향 디자인 및 음악', uk: 'Звуковий дизайн і музика' },
      production: { fr: 'Production', en: 'Production', es: 'Producción', de: 'Produktion', pt: 'Produção', ar: 'الإنتاج', iu: 'ᓴᓇᔨᑦ', ko: '제작', uk: 'Виробництво' },
    },
    previousTale: {
      fr: 'Conte précédent',
      en: 'Previous Tale',
      es: 'Cuento anterior',
      de: 'Vorheriges Märchen',
      pt: 'Conto anterior',
      ar: 'الحكاية السابقة',
      iu: 'ᐅᓂᒃᑳᖅ ᓯᕗᓂᐊᓂ',
      ko: '이전 이야기',
      uk: 'Попередня казка',
    },
    nextTale: {
      fr: 'Conte suivant',
      en: 'Next Tale',
      es: 'Cuento siguiente',
      de: 'Nächstes Märchen',
      pt: 'Próximo conto',
      ar: 'الحكاية التالية',
      iu: 'ᐅᓂᒃᑳᖅ ᑐᒡᓕᐊ',
      ko: '다음 이야기',
      uk: 'Наступна казка',
    },
  },
  footer: {
    tagline: {
      fr: 'Une coproduction de Berceurs du temps et du festival de contes pour la jeunesse Festilou.',
      en: 'A co-production by Berceurs du temps and the Festilou Youth Storytelling Festival.',
      es: 'Una coproducción de Berceurs du temps y el festival de cuentos para la juventud Festilou.',
      de: 'Eine Koproduktion von Berceurs du temps und dem Kinder-Erzählfestival Festilou.',
      pt: 'Uma coprodução de Berceurs du temps e do festival de contos para a juventude Festilou.',
      ar: 'إنتاج مشترك بين Berceurs du temps ومهرجان فيستيلو لحكايات الأطفال.',
      iu: 'ᓴᓇᖃᑎᒌᖕᓂᖅ Berceurs du temps ᐊᒻᒪ Festilou ᓄᑕᖅᑲᓄᑦ ᐅᓂᒃᑳᖅᑐᐊᓕᕆᓂᕐᒧᑦ.',
      ko: 'Berceurs du temps과 청소년 이야기 축제 Festilou의 공동 제작 시리즈입니다.',
      uk: 'Спільне виробництво Berceurs du temps та дитячого фестивалю оповідання Festilou.',
    },
    officialPage: {
      fr: 'Page officielle Petites sagesses',
      en: 'Official Petites sagesses Page',
      es: 'Página oficial Petites sagesses',
      de: 'Offizielle Seite Petites sagesses',
      pt: 'Página oficial Petites sagesses',
      ar: 'الصفحة الرسمية لسلسلة حِكَم صغيرة',
      iu: 'ᓯᓚᑐᓂᕋᓛᑦ ᖃᕋᓴᐅᔭᒃᑯᑦ ᒪᒃᐱᒐᖓ',
      ko: 'Petites sagesses 공식 페이지',
      uk: 'Офіційна сторінка Petites sagesses',
    },
    allPlatforms: {
      fr: 'Toutes les plateformes d’écoute',
      en: 'All Listening Platforms',
      es: 'Todas las plataformas de escucha',
      de: 'Alle Hörplattformen',
      pt: 'Todas as plataformas de áudio',
      ar: 'جميع منصات الاستماع',
      iu: 'ᑕᒪᕐᒥᒃ ᓈᓚᒐᒃᓴᐃᑦ ᐃᓂᖏᑦ',
      ko: '모든 오디오 플랫폼 보기',
      uk: 'Усі платформи для слухання',
    },
    prototypeNote: {
      fr: 'Collection complète présentant les 37 contes de la série Petites sagesses.',
      en: 'Complete anthology showcasing all 37 tales of the Petites sagesses series.',
      es: 'Antología completa con los 37 cuentos de la serie Petites sagesses.',
      de: 'Vollständige Anthologie mit allen 37 Märchen der Reihe Petites sagesses.',
      pt: 'Coleção completa apresentando todos os 37 contos da série Petites sagesses.',
      ar: 'المجموعة الكاملة التي تضم جميع حكايات سلسلة «حِكَم صغيرة» الـ 37.',
      iu: 'ᑲᑎᖅᓱᖅᓯᒪᔪᓕᒫᑦ 37-ᓂᒃ ᐅᓂᒃᑳᓂᒃ ᓯᓚᑐᓂᕋᓛᓂᑦ.',
      ko: 'Petites sagesses 시리즈의 37편 이야기를 모두 모은 완전체 아카이브입니다.',
      uk: 'Повна антологія, що представляє всі 37 казок серії Petites sagesses.',
    },
  },
};

function buildListenLinks(frenchTitle: string): ListenLink[] {
  const encodedQuery = encodeURIComponent(`Petites sagesses ${frenchTitle}`);
  return [
    {
      id: 'berceurs',
      platform: 'Berceurs du temps',
      url: 'https://berceursdutemps.ca/petites-sagesses/',
      primary: true,
      note: {
        fr: 'Portail officiel de la série',
        en: 'Official series portal',
        es: 'Portal oficial de la serie',
        de: 'Offizielles Portal der Reihe',
        pt: 'Portal oficial da série',
        ar: 'البوابة الرسمية للسلسلة',
        iu: 'ᐅᓂᒃᑳᑦ ᖃᕋᓴᐅᔭᒃᑯᑦ ᐃᓂᖓ',
        ko: '시리즈 공식 포털',
        uk: 'Офіційний портал серії',
      },
    },
    {
      id: 'linktr',
      platform: 'Linktree — Petites sagesses',
      url: 'https://linktr.ee/petites.sagesses',
      note: {
        fr: 'Répertoire officiel de tous les liens',
        en: 'Official directory of all links',
        es: 'Directorio oficial de todos los enlaces',
        de: 'Offizielles Verzeichnis aller Links',
        pt: 'Diretório oficial de todos os links',
        ar: 'الدليل الرسمي لجميع الروابط',
        iu: 'ᑕᒪᕐᒥᒃ ᐊᑕᔾᔪᑏᑦ ᑎᑎᕋᖅᓯᒪᓂᖏᑦ',
        ko: '전체 링크 공식 디렉터리',
        uk: 'Офіційний каталог усіх посилань',
      },
    },
    {
      id: 'baladoquebec',
      platform: 'BaladoQuébec',
      url: 'https://baladoquebec.ca/petites-sagesses',
      note: {
        fr: 'Écoute directe sur le web',
        en: 'Direct web streaming',
        es: 'Escucha directa en la web',
        de: 'Direkt im Web anhören',
        pt: 'Escuta direta na web',
        ar: 'استماع مباشر عبر الويب',
        iu: 'ᖃᕋᓴᐅᔭᒃᑯᑦ ᓈᓚᖕᓂᖅ',
        ko: '웹에서 바로 듣기',
        uk: 'Пряме прослуховування у вебі',
      },
    },
    {
      id: 'ohdio',
      platform: 'Radio-Canada OHdio',
      url: `https://ici.radio-canada.ca/ohdio/recherche?q=${encodedQuery}`,
      note: {
        fr: 'Plateforme audio de Radio-Canada',
        en: 'Radio-Canada audio platform',
        es: 'Plataforma de audio de Radio-Canada',
        de: 'Audioplattform von Radio-Canada',
        pt: 'Plataforma de áudio da Radio-Canada',
        ar: 'منصة راديو كندا الصوتية',
        iu: 'Radio-Canada ᓂᐱᓕᐅᖅᓯᒪᔪᑦ ᐃᓂᖓ',
        ko: 'Radio-Canada 오디오 플랫폼',
        uk: 'Аудіоплатформа Radio-Canada',
      },
    },
    {
      id: 'spotify',
      platform: 'Spotify',
      url: `https://open.spotify.com/search/${encodedQuery}`,
      note: {
        fr: 'Écoute sur Spotify',
        en: 'Listen on Spotify',
        es: 'Escuchar en Spotify',
        de: 'Auf Spotify anhören',
        pt: 'Ouvir no Spotify',
        ar: 'استمع عبر Spotify',
        iu: 'ᓈᓚᒍᒃ Spotify-ᑯᑦ',
        ko: 'Spotify에서 듣기',
        uk: 'Слухати на Spotify',
      },
    },
    {
      id: 'apple',
      platform: 'Apple Podcasts',
      url: `https://podcasts.apple.com/ca/search?term=${encodedQuery}`,
      note: {
        fr: 'Écoute sur Apple Podcasts',
        en: 'Listen on Apple Podcasts',
        es: 'Escuchar en Apple Podcasts',
        de: 'Auf Apple Podcasts anhören',
        pt: 'Ouvir no Apple Podcasts',
        ar: 'استمع عبر Apple Podcasts',
        iu: 'ᓈᓚᒍᒃ Apple Podcasts-ᑯᑦ',
        ko: 'Apple Podcasts에서 듣기',
        uk: 'Слухати в Apple Podcasts',
      },
    },
    {
      id: 'youtube',
      platform: 'YouTube',
      url: `https://www.youtube.com/results?search_query=${encodedQuery}`,
      note: {
        fr: 'Version audio sur YouTube',
        en: 'Audio stream on YouTube',
        es: 'Versión de audio en YouTube',
        de: 'Hörfassung auf YouTube',
        pt: 'Versão em áudio no YouTube',
        ar: 'النسخة الصوتية على YouTube',
        iu: 'ᓈᓚᒍᒃ YouTube-ᑯᑦ',
        ko: 'YouTube에서 오디오 듣기',
        uk: 'Аудіоверсія на YouTube',
      },
    },
  ];
}

const CORE_TALE_SEEDS: CoreTaleSeed[] = [
  {
    id: '01',
    slug: 'mamie-poulette',
    number: '01',
    category: 'traditional',
    durationMinutes: 12,
    ageRange: '4–8',
    image: STORY_IMAGES.mamieP1,
    title: {
      fr: 'Mamie Poulette',
      en: 'Granny Hen (Mamie Poulette)',
      es: 'Abuela Pollita (Mamie Poulette)',
      de: 'Oma Hühnchen (Mamie Poulette)',
    },
    origin: {
      fr: 'Tradition orale francophone · Adapté du recueil de Geneviève Massignon',
      en: 'Francophone oral tradition · Adapted from Geneviève Massignon',
      es: 'Tradición oral francófona · Adaptado de la antología de Geneviève Massignon',
      de: 'Frankophone Erzähltradition · Nach der Sammlung von Geneviève Massignon',
    },
    teaser: {
      fr: 'En chemin vers le village de Sainte-Pétronille pour soigner son mal de tête, Mamie Poulette multiplie les rencontres étonnantes.',
      en: 'On her way to the village of Sainte-Pétronille to cure her headache, Granny Hen meets an unexpected trail of companions.',
      es: 'De camino al pueblo de Sainte-Pétronille para curar su dolor de cabeza, la Abuela Pollita vive encuentros sorprendentes.',
      de: 'Auf dem Weg ins Dorf Sainte-Pétronille, um ihre Kopfschmerzen zu heilen, begegnet Oma Hühnchen einer wunderbaren Schar von Gefährten.',
    },
    summaryParagraphs: {
      fr: [
        'Un beau matin, Mamie Poulette se réveille avec un fichu mal de tête. Bien décidée à trouver un remède, elle noue son châle et se met en route vers le village de Sainte-Pétronille. Sur le chemin sinueux qui longe le fleuve, chaque rencontre devient l’occasion d’un échange plein d’esprit, de solidarité et de rebondissements savoureux.',
        'Porté par la voix chaleureuse et rythmée de Judith Poirier, ce conte randonnée issu du patrimoine oral invite les enfants à suivre les pas obstinés d’une petite héroïne débrouillarde. Après l’histoire, Sylvette la chouette et Mark Kuzmin s’interrogent avec humour sur l’entraide, la persévérance et la façon dont on prend soin les uns des autres.',
      ],
      en: [
        'One bright morning, Granny Hen wakes up with a stubborn headache. Determined to find a remedy, she ties on her linen shawl and sets off down the country lane toward the river village of Sainte-Pétronille. Along the winding road, every encounter sparks witty banter, unexpected alliances, and lively twists.',
        'Carried by the warm, rhythmic voice of Judith Poirier, this cumulative folktale from the Francophone oral heritage invites young listeners to follow a resourceful little heroine. Afterward, Sylvette the Owl and guest child Mark Kuzmin chat playfully about mutual help, determination, and caring for one another.',
      ],
      es: [
        'Una mañana luminosa, la Abuela Pollita despierta con un molesto dolor de cabeza. Decidida a encontrar un remedio, se anuda su chal y emprende el camino hacia el pueblo de Sainte-Pétronille. A lo largo del sendero rural, cada encuentro da lugar a intercambios ingeniosos, solidaridad y giros llenos de gracia.',
        'Interpretado por la voz cálida y rítmica de Judith Poirier, este cuento acumulativo del patrimonio oral francófono invita a seguir los pasos decididos de una pequeña heroína ingeniosa. Al finalizar, Sylvette la lechuza y Mark Kuzmin conversan con humor sobre la ayuda mutua, la perseverancia y el cuidado hacia los demás.',
      ],
      de: [
        'Eines hellen Morgens wacht Oma Hühnchen mit heftigen Kopfschmerzen auf. Entschlossen, ein Heilmittel zu finden, bindet sie ihr Tuch um und macht sich auf den Weg ins Dorf Sainte-Pétronille. Auf dem gewundenen Landweg wird jede Begegnung zum Anlass für Witz, Zusammenhalt und köstliche Wendungen.',
        'Getragen von Judith Poiriers warmer, rhythmischer Stimme lädt dieses traditionelle Kettenmärchen Kinder dazu ein, den mutigen Schritten einer findigen kleinen Heldin zu folgen. Anschließend plaudern Sylvette die Eule und Mark Kuzmin mit Humor über gegenseitige Hilfe, Ausdauer und Fürsorge.',
      ],
    },
    wisdomTheme: {
      fr: 'Entraide et débrouillardise',
      en: 'Mutual help & resourcefulness',
      es: 'Ayuda mutua e ingenio',
      de: 'Hilfsbereitschaft & Einfallsreichtum',
    },
    wisdomQuestion: {
      fr: 'Quand quelque chose ne va pas, comment nos amis et les rencontres du chemin peuvent-ils nous aider à aller mieux ?',
      en: 'When something feels wrong, how can our friends and the people we meet along the way help us feel better?',
      es: 'Cuando algo no va bien, ¿cómo pueden ayudarnos nuestros amigos y quienes encontramos en el camino?',
      de: 'Wenn es uns nicht gut geht — wie können unsere Freunde und die Begegnungen unterwegs uns helfen, dass es uns wieder besser geht?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache de Mamie Poulette portant un châle sur un chemin automnal menant au village de Sainte-Pétronille',
      en: 'Gouache illustration of Granny Hen wearing a shawl along an autumn lane leading toward the river village of Sainte-Pétronille',
      es: 'Ilustración al gouache de la Abuela Pollita con un chal caminando por un sendero otoñal hacia el pueblo de Sainte-Pétronille',
      de: 'Gouache-Illustration von Oma Hühnchen mit einem Tuch auf einem herbstlichen Weg Richtung Dorf Sainte-Pétronille',
    },
    plateCaption: {
      fr: 'Planche 01 — Sur la route de Sainte-Pétronille, d’après l’univers de Mamie Poulette.',
      en: 'Plate 01 — Along the road to Sainte-Pétronille, inspired by the world of Mamie Poulette.',
      es: 'Lámina 01 — Camino a Sainte-Pétronille, inspirada en el universo de Mamie Poulette.',
      de: 'Tafel 01 — Auf dem Weg nach Sainte-Pétronille, inspiriert von Oma Hühnchen.',
    },
    authors: {
      storyteller: 'Judith Poirier',
      sourceOrAdaptation: {
        fr: 'Conte traditionnel, adapté du recueil de Geneviève Massignon',
        en: 'Traditional folktale, adapted from Geneviève Massignon’s collection',
        es: 'Cuento tradicional, adaptado de la recopilación de Geneviève Massignon',
        de: 'Traditionelles Märchen, nach der Sammlung von Geneviève Massignon',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Mark Kuzmin',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('Mamie Poulette Judith Poirier'),
  },
  {
    id: '02',
    slug: 'aspan-petit-lezard',
    number: '02',
    category: 'traditional',
    durationMinutes: 13,
    ageRange: '4–8',
    image: STORY_IMAGES.aspanP3,
    title: {
      fr: 'Aspan petit lézard',
      en: 'Aspan the Little Lizard',
      es: 'Aspan, el pequeño lagarto',
      de: 'Aspan, die kleine Eidechse',
    },
    origin: {
      fr: 'Légende traditionnelle de Guna Yala (Panama)',
      en: 'Traditional legend from Guna Yala (Panama)',
      es: 'Leyenda tradicional de Guna Yala (Panamá)',
      de: 'Traditionelle Legende aus Guna Yala (Panama)',
    },
    teaser: {
      fr: 'Au cœur de la forêt tropicale, le minuscule lézard Aspan ose affronter le redoutable jaguar pour rapporter le feu aux siens.',
      en: 'Deep in the tropical forest, tiny Aspan the lizard dares to outwit the fearsome jaguar to bring fire back to his people.',
      es: 'En el corazón de la selva tropical, el diminuto lagarto Aspan se atreve a desafiar al temible jaguar para devolver el fuego a los suyos.',
      de: 'Tief im Regenwald wagt es die winzige Eidechse Aspan, den furchtbaren Jaguar zu überlisten und seinem Dorf das Feuer zurückzubringen.',
    },
    summaryParagraphs: {
      fr: [
        'Il y a très longtemps, sur les terres de Guna Yala, le feu précieux a été dérobé et gardé jalousement par un puissant jaguar au fond de la forêt. Alors que les plus grands animaux hésitent devant sa force, Aspan, un tout petit lézard agile et vif d’esprit, se porte volontaire pour tenter l’impossible.',
        'Racontée avec finesse et musicalité par Saulo Olmedo Evans, cette légende panaméenne célèbre le courage tranquille et l’intelligence face à la peur. Dans l’échange qui suit le conte, Sylvette la chouette et Gloria Nathan réfléchissent à ce que signifie être brave — même lorsqu’on est tout petit.',
      ],
      en: [
        'Long ago in the lands of Guna Yala, precious fire was stolen and jealously guarded by a mighty jaguar deep within the rainforest. While the largest animals hesitate before his strength, Aspan — a tiny, quick-witted lizard — steps forward to attempt the impossible.',
        'Told with warmth and musical cadence by Saulo Olmedo Evans, this Panamanian legend celebrates quiet bravery and cleverness in the face of fear. In the conversation following the story, Sylvette the Owl and guest child Gloria Nathan reflect on what it truly means to be courageous, even when you are small.',
      ],
      es: [
        'Hace mucho tiempo, en las tierras de Guna Yala, el fuego preciado fue robado y custodiado celosamente por un poderoso jaguar en lo profundo de la selva. Mientras los animales más grandes dudan ante su fuerza, Aspan, un pequeño lagarto ágil e ingenioso, se ofrece para intentar lo imposible.',
        'Narrada con musicalidad y delicadeza por Saulo Olmedo Evans, esta leyenda panameña celebra la valentía serena y la astucia frente al miedo. En el diálogo posterior, Sylvette la lechuza y Gloria Nathan reflexionan sobre lo que significa ser valiente, incluso cuando uno es muy pequeño.',
      ],
      de: [
        'Vor langer Zeit wurde im Land Guna Yala das kostbare Feuer gestohlen und tief im Regenwald von einem mächtigen Jaguar eifersüchtig bewacht. Während selbst die größten Tiere vor seiner Stärke zurückschrecken, meldet sich Aspan — eine winzige, flinke und kluge Eidechse — freiwillig für das Unmögliche.',
        'Mit Feingefühl und musikalischer Kraft von Saulo Olmedo Evans erzählt, feiert diese panamaische Legende den stillen Mut und die Klugheit angesichts der Angst. Im Gespräch danach denken Sylvette die Eule und Gloria Nathan darüber nach, was Mut bedeutet — selbst wenn man ganz klein ist.',
      ],
    },
    wisdomTheme: {
      fr: 'Courage et partage',
      en: 'Courage & sharing',
      es: 'Valentía y generosidad',
      de: 'Mut & Teilen',
    },
    wisdomQuestion: {
      fr: 'Faut-il être grand et fort pour accomplir de grandes choses, ou la ruse et le courage suffisent-ils ?',
      en: 'Do you need to be big and strong to accomplish great things, or can quick thinking and courage be enough?',
      es: '¿Hay que ser grande y fuerte para lograr grandes hazañas, o bastan la astucia y el valor?',
      de: 'Muss man groß und stark sein, um Großes zu vollbringen, oder genügen Klugheit und Mut?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache d’Aspan le petit lézard tenant une étincelle de feu sur une branche moussue devant un jaguar endormi',
      en: 'Gouache illustration of Aspan the little lizard holding a glowing spark of fire on a mossy branch near a resting jaguar',
      es: 'Ilustración al gouache de Aspan el pequeño lagarto sosteniendo una chispa de fuego en una rama musgosa cerca de un jaguar',
      de: 'Gouache-Illustration der kleinen Eidechse Aspan mit einem leuchtenden Feuerfunken auf einem moosigen Ast neben einem schlafenden Jaguar',
    },
    plateCaption: {
      fr: 'Planche 02 — L’étincelle d’Aspan dans la nuit de Guna Yala.',
      en: 'Plate 02 — Aspan’s glowing spark in the twilight of Guna Yala.',
      es: 'Lámina 02 — La chispa de Aspan en la noche de Guna Yala.',
      de: 'Tafel 02 — Aspans leuchtender Funke in der Nacht von Guna Yala.',
    },
    authors: {
      storyteller: 'Saulo Olmedo Evans',
      sourceOrAdaptation: {
        fr: 'Légende traditionnelle du peuple Guna (Guna Yala, Panama)',
        en: 'Traditional legend of the Guna people (Guna Yala, Panama)',
        es: 'Leyenda tradicional del pueblo Guna (Guna Yala, Panamá)',
        de: 'Traditionelle Legende des Guna-Volkes (Guna Yala, Panama)',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Gloria Nathan',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('Aspan petit lezard Saulo Olmedo Evans'),
  },
  {
    id: '03',
    slug: 'masha-et-l-ours',
    number: '03',
    category: 'traditional',
    durationMinutes: 14,
    ageRange: '4–8',
    image: STORY_IMAGES.mashaP1,
    title: {
      fr: 'Masha et l’ours',
      en: 'Masha and the Bear',
      es: 'Masha y el oso',
      de: 'Mascha und der Bär',
    },
    origin: {
      fr: 'Conte traditionnel russe',
      en: 'Traditional Russian folktale',
      es: 'Cuento tradicional ruso',
      de: 'Traditionelles russisches Volksmärchen',
    },
    teaser: {
      fr: 'Égarée dans la forêt de bouleaux, la vive Masha imagine une ruse savoureuse à base de brioches pour retrouver ses grands-parents.',
      en: 'Lost in a birch forest, clever Masha devises a delicious plan with freshly baked pastries to find her way back to her grandparents.',
      es: 'Perdida en un bosque de abedules, la ingeniosa Masha trama una astuta idea con pastelillos recién horneados para volver con sus abuelos.',
      de: 'Im Birkenwald verirrt, ersinnt die kluge Mascha eine köstliche List mit warmen Küchlein, um zu ihren Großeltern zurückzukehren.',
    },
    summaryParagraphs: {
      fr: [
        'Partie cueillir des baies dans les bois avec ses amies, la petite Masha s’égare et arrive devant la cabane d’un ours imposant qui refuse de la laisser repartir. Plutôt que de céder au découragement, la fillette observe patiemment son hôte et prépare un panier de galettes chaudes destiné à ses grands-parents… en s’y cachant elle-même.',
        'Interprété avec tendresse et vivacité par Céline Jantet, ce grand classique de la tradition orale russe fait sourire petits et grands. À la fin de l’épisode, Sylvette la chouette et Yoan Belhumeur explorent ensemble la force de l’imagination, le calme face aux imprévus et le goût de la liberté.',
      ],
      en: [
        'While gathering berries in the woods with her friends, little Masha loses her way and comes upon the timber cabin of a towering bear who refuses to let her leave. Rather than giving in to worry, the clever girl observes him carefully and bakes a basket of warm pastries for her grandparents — tucking herself right inside.',
        'Performed with warmth and lively charm by Céline Jantet, this beloved classic of Russian oral folklore delights listeners of every age. At the close of the episode, Sylvette the Owl and guest child Yoan Belhumeur explore the power of imagination, keeping calm in tricky moments, and treasuring freedom.',
      ],
      es: [
        'Mientras recoge bayas en el bosque con sus amigas, la pequeña Masha se extravía y llega a la cabaña de un gran oso que no quiere dejarla marchar. En lugar de rendirse al miedo, la niña observa con atención y prepara una cesta de pastelillos tibios para sus abuelos… escondiéndose ella misma en su interior.',
        'Narrado con ternura y brío por Céline Jantet, este clásico de la tradición oral rusa despierta sonrisas en pequeños y mayores. Al cierre del episodio, Sylvette la lechuza y Yoan Belhumeur conversan sobre el poder de la imaginación, la calma ante los imprevistos y el valor de la libertad.',
      ],
      de: [
        'Beim Beerensammeln im Wald verliert die kleine Mascha den Weg und gelangt zur Holzhütte eines großen Bären, der sie nicht mehr gehen lassen will. Statt den Mut zu verlieren, beobachtet sie ihn geduldig und backt einen Korb voller warmer Küchlein für ihre Großeltern — und versteckt sich selbst darin.',
        'Mit Wärme und Lebendigkeit von Céline Jantet erzählt, zaubert dieser russische Märchenklassiker Groß und Klein ein Lächeln ins Gesicht. Am Ende sprechen Sylvette die Eule und Yoan Belhumeur über die Kraft der Fantasie, Ruhe in kniffligen Momenten und die Liebe zur Freiheit.',
      ],
    },
    wisdomTheme: {
      fr: 'Ingéniosité et sang-froid',
      en: 'Ingenuity & calm thinking',
      es: 'Ingenio y serenidad',
      de: 'Klugheit & kühler Kopf',
    },
    wisdomQuestion: {
      fr: 'Comment utiliser son imagination et garder son calme pour sortir d’une situation difficile ?',
      en: 'How can using our imagination and staying calm help us find a way out of a tricky situation?',
      es: '¿Cómo podemos usar nuestra imaginación y mantener la calma para salir de una situación difícil?',
      de: 'Wie können Fantasie und Ruhe uns helfen, einen Ausweg aus einer schwierigen Lage zu finden?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache de Masha cachée dans un panier près d’une cabane en bois et de l’ours marchant dans la forêt de bouleaux',
      en: 'Gouache illustration of Masha peeking from a woven basket by a log cabin while a brown bear walks through a birch forest',
      es: 'Ilustración al gouache de Masha escondida en una cesta junto a una cabaña mientras el oso camina por un bosque de abedules',
      de: 'Gouache-Illustration von Mascha mit ihrem Beerenkorb vor der Blockhütte des Bären im Birkenwald',
    },
    plateCaption: {
      fr: 'Planche 03 — La ruse du panier dans la forêt de bouleaux.',
      en: 'Plate 03 — The woven-basket ruse in the birch forest.',
      es: 'Lámina 03 — La astucia de la cesta en el bosque de abedules.',
      de: 'Tafel 03 — Die List mit dem Korb im Birkenwald.',
    },
    authors: {
      storyteller: 'Céline Jantet',
      sourceOrAdaptation: {
        fr: 'Conte traditionnel russe, version orale de Céline Jantet',
        en: 'Traditional Russian folktale, oral retelling by Céline Jantet',
        es: 'Cuento tradicional ruso, versión oral de Céline Jantet',
        de: 'Traditionelles russisches Märchen, mündlich erzählt von Céline Jantet',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Yoan Belhumeur',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('Masha et l ours Celine Jantet'),
  },
  {
    id: '04',
    slug: 'la-soupe-aux-muscles',
    number: '04',
    category: 'creation',
    durationMinutes: 11,
    ageRange: '4–8',
    image: STORY_IMAGES.soupeP1,
    title: {
      fr: 'La soupe aux muscles',
      en: 'The Muscle Soup',
      es: 'La sopa de los músculos',
      de: 'Die Muskelsuppe',
    },
    origin: {
      fr: 'Conte de création québécois · Renée Robitaille',
      en: 'Original Québec tale · Renée Robitaille',
      es: 'Cuento de creación quebequense · Renée Robitaille',
      de: 'Eigene Erzählung aus Québec · Renée Robitaille',
    },
    teaser: {
      fr: 'Le jeune Arthur invente mille stratagèmes pour éviter de goûter à la soupe verte aux gourganes que sa maman lui a préparée.',
      en: 'Young Arthur invents a thousand clever excuses to avoid tasting the steaming green broad-bean soup his mother has cooked.',
      es: 'El pequeño Arthur inventa mil excusas para evitar probar la humeante sopa verde de habas que preparó su mamá.',
      de: 'Der kleine Arthur erfindet tausend Tricks, um die dampfende grüne Bohnensuppe seiner Mutter nicht probieren zu müssen.',
    },
    summaryParagraphs: {
      fr: [
        'Devant son grand bol fumant de soupe verte aux gourganes, Arthur fait la moue. Décidé à ne pas en avaler une seule cuillerée, le petit garçon déploie toute son énergie pour négocier, détourner l’attention et trouver des prétextes plus inventifs les uns que les autres — jusqu’à ce que la curiosité l’emporte.',
        'Écrit et raconté avec un humour pétillant par Renée Robitaille, ce conte de création ancré dans la chaleur familiale du Québec transforme un défi quotidien en aventure réjouissante. Sylvette la chouette et Maëlle Fernandez discutent ensuite du plaisir d’oser goûter la nouveauté et de dépasser ses appréhensions.',
      ],
      en: [
        'Faced with a steaming ceramic bowl of bright green broad-bean soup, young Arthur wrinkles his nose. Determined not to swallow a single spoonful, he deploys every trick he knows to negotiate and stall — until curiosity quietly gets the better of him.',
        'Written and told with sparkling humor by Renée Robitaille, this original Québec tale turns an everyday family moment into a joyful adventure. Afterward, Sylvette the Owl and guest child Maëlle Fernandez talk about the courage it takes to try something unfamiliar and move past our first hesitations.',
      ],
      es: [
        'Frente a su humeante tazón de sopa verde de habas, el pequeño Arthur arruga la nariz. Decidido a no probar ni una sola cucharada, despliega toda su imaginación para negociar y distraer la atención, hasta que la curiosidad termina ganando la partida.',
        'Escrito y narrado con humor chispeante por Renée Robitaille, este cuento de creación arraigado en la calidez familiar de Quebec convierte un reto cotidiano en una aventura encantadora. Luego, Sylvette la lechuza y Maëlle Fernandez conversan sobre animarse a probar cosas nuevas y superar los prejuicios.',
      ],
      de: [
        'Vor seiner dampfenden Schüssel grüner Ackerbohnensuppe rümpft Arthur die Nase. Fest entschlossen, keinen einzigen Löffel zu schlucken, setzt der Junge all seinen Einfallsreichtum ein — bis am Ende doch die Neugier siegt.',
        'Mit sprühendem Humor geschrieben und erzählt von Renée Robitaille, verwandelt diese Geschichte aus Québec einen vertrauten Alltagsmoment in ein turbulentes Abenteuer. Danach sprechen Sylvette die Eule und Maëlle Fernandez über die Freude, Neues zu probieren und Vorurteile abzulegen.',
      ],
    },
    wisdomTheme: {
      fr: 'Curiosité et ouverture à la nouveauté',
      en: 'Curiosity & trying new things',
      es: 'Curiosidad y apertura a lo nuevo',
      de: 'Neugier & Offenheit für Neues',
    },
    wisdomQuestion: {
      fr: 'Pourquoi hésite-t-on parfois avant d’essayer quelque chose d’inconnu, et que découvre-t-on quand on ose goûter ?',
      en: 'Why do we sometimes hesitate before trying something new, and what surprises await when we dare to taste it?',
      es: '¿Por qué dudamos a veces antes de probar algo desconocido y qué descubrimos cuando nos animamos a hacerlo?',
      de: 'Warum zögern wir manchmal, etwas Unbekanntes zu probieren — und welche Überraschung wartet, wenn wir es wagen?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache du jeune Arthur à une table de cuisine en bois observant un bol fumant de soupe verte aux gourganes',
      en: 'Gouache illustration of young Arthur seated at a rustic wooden kitchen table looking curiously at a steaming bowl of green broad-bean soup',
      es: 'Ilustración al gouache del niño Arthur sentado en una mesa de cocina mirando con curiosidad un tazón humeante de sopa verde',
      de: 'Gouache-Illustration des kleinen Arthur an einem hölzernen Küchentisch vor einer dampfenden Schüssel grüner Bohnensuppe',
    },
    plateCaption: {
      fr: 'Planche 04 — Le bol fumant d’Arthur dans la cuisine d’hiver.',
      en: 'Plate 04 — Arthur’s steaming bowl in the winter kitchen.',
      es: 'Lámina 04 — El tazón humeante de Arthur en la cocina de invierno.',
      de: 'Tafel 04 — Arthurs dampfende Suppenschüssel in der Winterküche.',
    },
    authors: {
      storyteller: 'Renée Robitaille',
      sourceOrAdaptation: {
        fr: 'Conte de création originale par Renée Robitaille',
        en: 'Original story created by Renée Robitaille',
        es: 'Cuento de creación original de Renée Robitaille',
        de: 'Eigene Erzählung von Renée Robitaille',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Maëlle Fernandez',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('La soupe aux muscles Renee Robitaille'),
  },
  {
    id: '05',
    slug: 'la-petite-poule-rouge',
    number: '05',
    category: 'traditional',
    durationMinutes: 11,
    ageRange: '4–8',
    image: STORY_IMAGES.pouleP3,
    title: {
      fr: 'La petite poule rouge',
      en: 'The Little Red Hen',
      es: 'La gallinita roja',
      de: 'Das kleine rote Huhn',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Marta Saenz de la Calzada',
      en: 'Traditional folktale · Told by Marta Saenz de la Calzada',
      es: 'Cuento tradicional · Narrado por Marta Saenz de la Calzada',
      de: 'Traditionelles Märchen · Erzählt von Marta Saenz de la Calzada',
    },
    teaser: {
      fr: 'De la graine de blé jusqu’au pain doré qui parfume la cour de ferme, la petite poule rouge découvre la valeur de l’effort et de la coopération.',
      en: 'From a single grain of wheat to warm golden bread filling the farmyard with its scent, the Little Red Hen explores effort and cooperation.',
      es: 'Desde un grano de trigo hasta el pan dorado que perfuma la granja, la gallinita roja revela el valor del esfuerzo y la cooperación.',
      de: 'Vom einzelnen Weizenkorn bis zum duftenden goldbraunen Brot entdeckt das kleine rote Huhn den Wert von Mühe und Zusammenarbeit.',
    },
    summaryParagraphs: {
      fr: [
        'En grattant la terre de la cour, la petite poule rouge trouve quelques grains de blé. À chaque étape — semer, moissonner, moudre la farine puis pétrir et cuire le pain — elle demande un coup de main aux autres habitants de la ferme, qui préfèrent se reposer. Pourtant, lorsque l’odeur du pain chaud se répand, tout le monde accourt.',
        'Animé par l’expressivité lumineuse de Marta Saenz de la Calzada, ce récit intemporel suscite toujours de riches réflexions chez les enfants. Avec Sylvette la chouette et Laurence Chartré, l’épisode s’ouvre sur un débat sincère autour de la justice, du travail d’équipe et du plaisir de partager.',
      ],
      en: [
        'Scratching in the farmyard earth, the Little Red Hen discovers a handful of wheat grains. At every step — planting, harvesting, milling the flour, and baking the loaf — she asks her farmyard neighbors for a helping hand, only to meet sleepy refusals. Yet when the aroma of fresh bread drifts across the fence, everyone suddenly arrives.',
        'Brought to life by the luminous expressiveness of Marta Saenz de la Calzada, this timeless tale always sparks thoughtful dialogue among children. Together with Sylvette the Owl and guest child Laurence Chartré, the episode invites honest questions about fairness, teamwork, and the joy of sharing.',
      ],
      es: [
        'Escarbando en el patio de la granja, la gallinita roja encuentra unos granos de trigo. En cada paso —sembrar, cosechar, moler la harina y hornear el pan— pide ayuda a los demás animales, que prefieren descansar. Sin embargo, cuando el aroma del pan recién salido del horno llena el aire, todos acuden enseguida.',
        'Con la expresividad luminosa de Marta Saenz de la Calzada, este relato atemporal despierta profundas reflexiones en los más pequeños. Junto a Sylvette la lechuza y Laurence Chartré, el episodio abre una charla sincera sobre la justicia, el trabajo en equipo y el placer de compartir.',
      ],
      de: [
        'Beim Scharren auf dem Bauernhof findet das kleine rote Huhn ein paar Weizenkörner. Bei jedem Schritt — säen, ernten, mahlen und backen — bittet es seine Nachbarn um Hilfe, doch alle ruhen sich lieber aus. Kaum aber zieht der Duft von frischem Brot über den Hof, laufen plötzlich alle herbei.',
        'Lebendig erzählt von Marta Saenz de la Calzada, regt dieses zeitlose Märchen Kinder stets zum Nachdenken an. Gemeinsam mit Sylvette der Eule und Laurence Chartré eröffnet die Folge ein ehrliches Gespräch über Gerechtigkeit, Teamarbeit und die Freude am Teilen.',
      ],
    },
    wisdomTheme: {
      fr: 'Coopération, justice et partage',
      en: 'Cooperation, fairness & sharing',
      es: 'Cooperación, justicia y generosidad',
      de: 'Zusammenarbeit, Gerechtigkeit & Teilen',
    },
    wisdomQuestion: {
      fr: 'Est-ce juste de partager quand personne n’a voulu aider, et comment donner envie aux autres de participer ?',
      en: 'Is it fair to share when no one wanted to help, and how can we inspire others to pitch in together?',
      es: '¿Es justo compartir cuando nadie quiso ayudar, y cómo podemos animar a los demás a colaborar?',
      de: 'Ist es gerecht zu teilen, wenn niemand helfen wollte — und wie können wir andere dazu anregen mitzumachen?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache de la petite poule rouge près de gerbes de blé doré et d’un four à pain rougeoyant au crépuscule',
      en: 'Gouache illustration of the Little Red Hen standing beside golden wheat sheaves and a glowing rustic bread oven at dusk',
      es: 'Ilustración al gouache de la gallinita roja junto a gavillas de trigo dorado y un horno de pan encendido al atardecer',
      de: 'Gouache-Illustration des kleinen roten Huhns neben goldenen Weizengarben und einem glühenden Backofen in der Abenddämmerung',
    },
    plateCaption: {
      fr: 'Planche 05 — La moisson et le four à pain de la petite poule rouge.',
      en: 'Plate 05 — The harvest and bread oven of the Little Red Hen.',
      es: 'Lámina 05 — La cosecha y el horno de pan de la gallinita roja.',
      de: 'Tafel 05 — Die Ernte und der Backofen des kleinen roten Huhns.',
    },
    authors: {
      storyteller: 'Marta Saenz de la Calzada',
      sourceOrAdaptation: {
        fr: 'Conte traditionnel, interprétation de Marta Saenz de la Calzada',
        en: 'Traditional folktale, retold by Marta Saenz de la Calzada',
        es: 'Cuento tradicional, interpretación de Marta Saenz de la Calzada',
        de: 'Traditionelles Märchen, neu erzählt von Marta Saenz de la Calzada',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Laurence Chartré',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('La petite poule rouge Marta Saenz de la Calzada'),
  },
  {
    id: '06',
    slug: 'le-chevreuil-et-l-enfant',
    number: '06',
    category: 'creation',
    durationMinutes: 12,
    ageRange: '4–8',
    image: STORY_IMAGES.chevreuilP1,
    title: {
      fr: 'Le chevreuil et l’enfant',
      en: 'The Deer and the Child',
      es: 'El ciervo y el niño',
      de: 'Das Reh und das Kind',
    },
    origin: {
      fr: 'Conte de création · Ariane Labonté',
      en: 'Original creation · Ariane Labonté',
      es: 'Cuento de creación · Ariane Labonté',
      de: 'Eigene Erzählung · Ariane Labonté',
    },
    teaser: {
      fr: 'Dans le silence feutré d’une clairière hivernale, un enfant et un chevreuil s’observent et apprennent le langage de la confiance.',
      en: 'In the hushed stillness of a winter forest clearing, a child and a white-tailed deer meet and learn the quiet language of trust.',
      es: 'En el silencio sereno de un claro invernal, un niño y un ciervo se observan y descubren el lenguaje pausado de la confianza.',
      de: 'In der stillen Winterlichtung begegnen sich ein Kind und ein Reh und entdecken die leise Sprache des Vertrauens.',
    },
    summaryParagraphs: {
      fr: [
        'À la lisière des érables enneigés, à l’heure où le ciel prend la teinte du crépuscule, un enfant muni d’une petite lanterne croise le regard d’un chevreuil immobile. Pour apprivoiser cet instant fragile, il faut apprendre à ralentir, à écouter le souffle du bois et à respecter l’espace de l’autre.',
        'Tissé d’images sensibles par Ariane Labonté, ce conte de création célèbre le lien discret qui unit l’humain à la nature sauvage. À sa suite, Sylvette la chouette prolonge l’émerveillement avec un enfant invité autour de la patience, de l’écoute et du respect du vivant.',
      ],
      en: [
        'At the edge of the snow-dusted maples, just as the sky deepens into twilight, a child holding a small lantern meets the steady gaze of a white-tailed deer. To honor this fragile moment, the child learns to slow down, listen to the breathing woods, and respect another creature’s space.',
        'Woven with gentle imagery by Ariane Labonté, this original tale celebrates the quiet kinship between human beings and the wild world. Following the story, Sylvette the Owl and her young guest reflect on patience, deep listening, and caring for all living things.',
      ],
      es: [
        'Al borde de los arces nevados, cuando el cielo se tiñe de crepúsculo, un niño con una pequeña linterna cruza la mirada con un ciervo inmóvil. Para honrar ese instante frágil, hay que aprender a bajar el ritmo, escuchar el aliento del bosque y respetar el espacio del otro.',
        'Tejido con imágenes delicadas por Ariane Labonté, este cuento de creación celebra el vínculo sutil entre el ser humano y la naturaleza. A continuación, Sylvette la lechuza prolonga el asombro junto a un niño invitado en torno a la paciencia, la escucha y el respeto por la vida.',
      ],
      de: [
        'Am Rand der verschneiten Ahornbäume, wenn der Himmel sich dämmerblau färbt, begegnet ein Kind mit einer kleinen Laterne dem ruhigen Blick eines Rehs. Um diesen kostbaren Augenblick zu bewahren, lernt es langsamer zu werden, dem Atem des Waldes zu lauschen und den Raum des anderen zu achten.',
        'Mit zarten Bildern von Ariane Labonté gewoben, feiert diese Erzählung die stille Verbundenheit zwischen Mensch und Natur. Anschließend denkt Sylvette die Eule mit einem Gastkind über Geduld, Zuhören und Achtung vor allem Lebendigen nach.',
      ],
    },
    wisdomTheme: {
      fr: 'Patience, écoute et respect du vivant',
      en: 'Patience, listening & respect for nature',
      es: 'Paciencia, escucha y respeto por la vida',
      de: 'Geduld, Zuhören & Achtung vor der Natur',
    },
    wisdomQuestion: {
      fr: 'Que nous apprend le silence lorsque nous rencontrons un animal ou quelqu’un qui a besoin d’être rassuré ?',
      en: 'What does silence teach us when we meet a wild animal — or someone who needs to feel safe?',
      es: '¿Qué nos enseña el silencio cuando nos encontramos con un animal o con alguien que necesita sentirse seguro?',
      de: 'Was lehrt uns die Stille, wenn wir einem wilden Tier begegnen — oder jemandem, der Vertrauen fassen möchte?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache d’un enfant tenant une lanterne dans une clairière enneigée face à un chevreuil sous un ciel étoilé',
      en: 'Gouache illustration of a child holding a warm lantern in a snowy maple clearing sharing a peaceful gaze with a deer under a starlit sky',
      es: 'Ilustración al gouache de un niño con una linterna en un claro nevado compartiendo una mirada serena con un ciervo bajo el cielo estrellado',
      de: 'Gouache-Illustration eines Kindes mit einer Laterne auf einer verschneiten Waldlichtung gegenüber einem Reh unter dem Sternenhimmel',
    },
    plateCaption: {
      fr: 'Planche 06 — Rencontre à la lanterne dans la clairière d’hiver.',
      en: 'Plate 06 — Lantern encounter in the winter clearing.',
      es: 'Lámina 06 — Encuentro a la luz de la linterna en el claro de invierno.',
      de: 'Tafel 06 — Begegnung im Laternenschein auf der Winterlichtung.',
    },
    authors: {
      storyteller: 'Ariane Labonté',
      sourceOrAdaptation: {
        fr: 'Conte de création originale par Ariane Labonté',
        en: 'Original story created by Ariane Labonté',
        es: 'Cuento de creación original de Ariane Labonté',
        de: 'Eigene Erzählung von Ariane Labonté',
      },
      host: 'Sylvi Belleau (Sylvette la chouette)',
      childGuest: 'Enfant invité·e de la série Festilou',
      conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
      soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
      illustrations: 'Sylvain Rivard (identité visuelle de la série)',
      production: 'Berceurs du temps & Festilou',
    },
    listenLinks: buildListenLinks('Le chevreuil et l enfant Ariane Labonte'),
  },
];

function hydrateCoreTales(seeds: CoreTaleSeed[]): Tale[] {
  return seeds.map((seed) => {
    const ar = TALES_AR[seed.id];
    const pt = TALES_PT[seed.id];
    const iu = TALES_IU[seed.id];
    const ko = TALES_KO[seed.id];
    const uk = TALES_UK[seed.id];
    return {
      ...seed,
      title: { ...seed.title, ar: ar.title, pt: pt.title, iu: iu.title, ko: ko.title, uk: uk.title },
      origin: { ...seed.origin, ar: ar.origin, pt: pt.origin, iu: iu.origin, ko: ko.origin, uk: uk.origin },
      teaser: { ...seed.teaser, ar: ar.teaser, pt: pt.teaser, iu: iu.teaser, ko: ko.teaser, uk: uk.teaser },
      summaryParagraphs: {
        ...seed.summaryParagraphs,
        ar: ar.summaryParagraphs,
        pt: pt.summaryParagraphs,
        iu: iu.summaryParagraphs,
        ko: ko.summaryParagraphs,
        uk: uk.summaryParagraphs,
      },
      wisdomTheme: {
        ...seed.wisdomTheme,
        ar: ar.wisdomTheme,
        pt: pt.wisdomTheme,
        iu: iu.wisdomTheme,
        ko: ko.wisdomTheme,
        uk: uk.wisdomTheme,
      },
      wisdomQuestion: {
        ...seed.wisdomQuestion,
        ar: ar.wisdomQuestion,
        pt: pt.wisdomQuestion,
        iu: iu.wisdomQuestion,
        ko: ko.wisdomQuestion,
        uk: uk.wisdomQuestion,
      },
      imageAlt: {
        ...seed.imageAlt,
        ar: ar.imageAlt,
        pt: pt.imageAlt,
        iu: iu.imageAlt,
        ko: ko.imageAlt,
        uk: uk.imageAlt,
      },
      plateCaption: {
        ...seed.plateCaption,
        ar: ar.plateCaption,
        pt: pt.plateCaption,
        iu: iu.plateCaption,
        ko: ko.plateCaption,
        uk: uk.plateCaption,
      },
      authors: {
        ...seed.authors,
        sourceOrAdaptation: {
          ...seed.authors.sourceOrAdaptation,
          ar: ar.sourceOrAdaptation,
          pt: pt.sourceOrAdaptation,
          iu: iu.sourceOrAdaptation,
          ko: ko.sourceOrAdaptation,
          uk: uk.sourceOrAdaptation,
        },
      },
    };
  });
}

export const TALES: Tale[] = [
  ...hydrateCoreTales(CORE_TALE_SEEDS),
  ...createAdditionalTales(buildListenLinks),
];
