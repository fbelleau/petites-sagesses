import type { Language, LocalizedText } from './tales';
import { TALE_KEYWORDS_IU } from './translationsIuExtras';
import { TALE_KEYWORDS_KO } from './translationsKoExtras';
import { TALE_KEYWORDS_UK } from './translationsUkExtras';

export type TaleKeywordPair = Record<Language, [string, string]>;
type BaseTaleKeywordPair = Omit<TaleKeywordPair, 'iu' | 'ko' | 'uk'>;

export const SEARCH_UI: {
  placeholder: LocalizedText;
  clearLabel: LocalizedText;
  resultsCount: {
    singular: LocalizedText;
    plural: LocalizedText;
  };
  emptyHeading: LocalizedText;
  emptySubtext: LocalizedText;
  resetBtn: LocalizedText;
} = {
  placeholder: {
    fr: 'Rechercher par titre, conteur ou mot-clé…',
    en: 'Search by title, storyteller, or keyword…',
    es: 'Buscar por título, narrador o palabra clave…',
    de: 'Nach Titel, Erzähler oder Stichwort suchen…',
    pt: 'Pesquisar por título, contador ou palavra-chave…',
    ar: 'ابحث بالعنوان أو الراوي أو الكلمة المفتاحية…',
    iu: 'ᕿᓂᕆᑦ ᐊᑎᖓᒍᑦ, ᐅᓂᒃᑳᖅᑎᑯᑦ ᐅᕝᕙᓘᓐᓃᑦ ᐅᖃᐅᓯᒃᑯᑦ…',
    ko: '제목, 이야기꾼 또는 주제어로 검색…',
    uk: 'Пошук за назвою, оповідачем або ключовим словом…',
  },
  clearLabel: {
    fr: 'Effacer la recherche',
    en: 'Clear search',
    es: 'Borrar búsqueda',
    de: 'Suche löschen',
    pt: 'Limpar pesquisa',
    ar: 'مسح البحث',
    iu: 'ᐲᔭᕈᒃ ᕿᓂᕐᓂᖅ',
    ko: '검색어 지우기',
    uk: 'Очистити пошук',
  },
  resultsCount: {
    singular: {
      fr: 'conte trouvé',
      en: 'tale found',
      es: 'cuento encontrado',
      de: 'Märchen gefunden',
      pt: 'conto encontrado',
      ar: 'حكاية واحدة',
      iu: 'ᐅᓂᒃᑳᖅ ᓇᓂᔭᐅᔪᖅ',
      ko: '편의 이야기 검색됨',
      uk: 'казку знайдено',
    },
    plural: {
      fr: 'contes trouvés',
      en: 'tales found',
      es: 'cuentos encontrados',
      de: 'Märchen gefunden',
      pt: 'contos encontrados',
      ar: 'حكايات',
      iu: 'ᐅᓂᒃᑳᑦ ᓇᓂᔭᐅᔪᑦ',
      ko: '편의 이야기 검색됨',
      uk: 'казок знайдено',
    },
  },
  emptyHeading: {
    fr: 'Aucun conte ne correspond à votre recherche',
    en: 'No tales match your search',
    es: 'Ningún cuento coincide con tu búsqueda',
    de: 'Kein Märchen entspricht Ihrer Suche',
    pt: 'Nenhum conto corresponde à sua pesquisa',
    ar: 'لا توجد حكايات مطابقة لبحثك',
    iu: 'ᐅᓂᒃᑳᒥᒃ ᓇᓂᓯᙱᓚᖅ ᕿᓂᖅᑕᕐᓄᑦ',
    ko: '검색어와 일치하는 이야기가 없습니다',
    uk: 'За вашим запитом казок не знайдено',
  },
  emptySubtext: {
    fr: 'Essayez un autre mot-clé, un nom de conteur ou réinitialisez les filtres.',
    en: 'Try another keyword, storyteller name, or reset the filters.',
    es: 'Prueba otra palabra clave, otro narrador o restablece los filtros.',
    de: 'Versuchen Sie ein anderes Stichwort oder setzen Sie die Filter zurück.',
    pt: 'Tente outra palavra-chave, outro contador ou reponha os filtros.',
    ar: 'جرّب كلمة مفتاحية أخرى أو اسم راوٍ آخر أو أعد ضبط المرشّحات.',
    iu: 'ᐆᒃᑐᕆᑦ ᐊᓯᐊᓂᒃ ᐅᖃᐅᓯᕐᒥᒃ, ᐅᓂᒃᑳᖅᑎᐅᑉ ᐊᑎᖓᓂᒃ ᐅᕝᕙᓘᓐᓃᑦ ᐅᑎᖅᑎᓪᓗᒋᑦ ᓂᕈᐊᖅᓯᒪᔪᑦ.',
    ko: '다른 주제어나 이야기꾼 이름을 입력하거나 필터를 초기화해 보세요.',
    uk: 'Спробуйте інше ключове слово, ім’я оповідача або скиньте фільтри.',
  },
  resetBtn: {
    fr: 'Afficher tous les contes',
    en: 'Show all tales',
    es: 'Mostrar todos los cuentos',
    de: 'Alle Märchen anzeigen',
    pt: 'Mostrar todos os contos',
    ar: 'عرض جميع الحكايات',
    iu: 'ᑕᑯᑎᓪᓗᒋᑦ ᑕᒪᕐᒥᒃ ᐅᓂᒃᑳᑦ',
    ko: '모든 이야기 보기',
    uk: 'Показати всі казки',
  },
};

export const WORD_CLOUD_UI: {
  kicker: LocalizedText;
  heading: LocalizedText;
  intro: LocalizedText;
  activeFilterLabel: LocalizedText;
  clearFilterBtn: LocalizedText;
} = {
  kicker: {
    fr: 'Constellation des petites sagesses',
    en: 'Constellation of Small Wisdoms',
    es: 'Constelación de pequeñas sabidurías',
    de: 'Konstellation kleiner Weisheiten',
    pt: 'Constelação de pequenas sabedorias',
    ar: 'كوكبة الحِكَم الصغيرة',
    iu: 'ᓯᓚᑐᓂᕋᓛᑦ ᐅᖃᐅᓯᖏᑦ',
    ko: '작은 지혜의 별자리',
    uk: 'Сузір’я маленьких мудростей',
  },
  heading: {
    fr: 'Explorez les contes par thème',
    en: 'Explore the tales by theme',
    es: 'Explora los cuentos por tema',
    de: 'Märchen nach Themen entdecken',
    pt: 'Explore os contos por tema',
    ar: 'استكشف الحكايات حسب الموضوع',
    iu: 'ᕿᓂᕆᑦ ᐅᓂᒃᑳᓂᒃ ᐅᖃᐅᓯᒃᑯᑦ',
    ko: '주제어로 이야기 탐색하기',
    uk: 'Досліджуйте казки за темами',
  },
  intro: {
    fr: 'Cliquez sur un mot du nuage pour filtrer les contes correspondants dans la bibliothèque.',
    en: 'Click any word in the cloud to select the matching tales in the anthology below.',
    es: 'Haz clic en cualquier palabra de la nube para seleccionar los cuentos correspondientes en la lista.',
    de: 'Klicken Sie auf ein Wort in der Wolke, um die passenden Märchen in der Sammlung auszuwählen.',
    pt: 'Clique numa palavra da nuvem para selecionar os contos correspondentes na biblioteca.',
    ar: 'انقر على أي كلمة في السحابة لتحديد الحكايات المطابقة في القائمة أدناه.',
    iu: 'ᓇᕿᓪᓗᒍ ᓇᓕᐊᒃ ᐅᖃᐅᓯᖅ ᓂᕈᐊᖁᓪᓗᑎᑦ ᐅᓂᒃᑳᓂᒃ ᐊᑖᓂ ᑎᑎᕋᖅᓯᒪᔪᓂ.',
    ko: '단어 구름에서 원하는 주제어를 클릭하면 아래 목록에서 해당하는 이야기만 골라 볼 수 있습니다.',
    uk: 'Натисніть будь-яке слово у хмарі, щоб відібрати відповідні казки у бібліотеці нижче.',
  },
  activeFilterLabel: {
    fr: 'Thème sélectionné',
    en: 'Selected theme',
    es: 'Tema seleccionado',
    de: 'Ausgewähltes Thema',
    pt: 'Tema selecionado',
    ar: 'الموضوع المحدد',
    iu: 'ᐅᖃᐅᓯᖅ ᓂᕈᐊᖅᓯᒪᔪᖅ',
    ko: '선택된 주제어',
    uk: 'Обрана тема',
  },
  clearFilterBtn: {
    fr: 'Effacer le thème',
    en: 'Clear theme',
    es: 'Quitar tema',
    de: 'Thema zurücksetzen',
    pt: 'Limpar tema',
    ar: 'إزالة الموضوع',
    iu: 'ᐲᔭᕈᒃ ᐅᖃᐅᓯᖅ',
    ko: '주제어 지우기',
    uk: 'Скинути тему',
  },
};

const TALE_KEYWORDS_BASE: Record<string, BaseTaleKeywordPair> = {
  '01': {
    fr: ['Entraide', 'Persévérance'],
    en: ['Mutual help', 'Perseverance'],
    es: ['Ayuda mutua', 'Perseverancia'],
    de: ['Hilfsbereitschaft', 'Ausdauer'],
    pt: ['Entreajuda', 'Perseverança'],
    ar: ['التعاون', 'المثابرة'],
  },
  '02': {
    fr: ['Courage', 'Partage'],
    en: ['Courage', 'Sharing'],
    es: ['Valentía', 'Generosidad'],
    de: ['Mut', 'Teilen'],
    pt: ['Coragem', 'Partilha'],
    ar: ['الشجاعة', 'المشاركة'],
  },
  '03': {
    fr: ['Ingéniosité', 'Sang-froid'],
    en: ['Ingenuity', 'Calmness'],
    es: ['Ingenio', 'Serenidad'],
    de: ['Klugheit', 'Ruhe'],
    pt: ['Engenho', 'Calma'],
    ar: ['الذكاء', 'الهدوء'],
  },
  '04': {
    fr: ['Curiosité', 'Nouveauté'],
    en: ['Curiosity', 'Discovery'],
    es: ['Curiosidad', 'Novedad'],
    de: ['Neugier', 'Entdeckung'],
    pt: ['Curiosidade', 'Novidade'],
    ar: ['الفضول', 'الاكتشاف'],
  },
  '05': {
    fr: ['Coopération', 'Justice'],
    en: ['Cooperation', 'Fairness'],
    es: ['Cooperación', 'Justicia'],
    de: ['Teamarbeit', 'Gerechtigkeit'],
    pt: ['Cooperação', 'Justiça'],
    ar: ['التعاون', 'الإنصاف'],
  },
  '06': {
    fr: ['Patience', 'Nature'],
    en: ['Patience', 'Nature'],
    es: ['Paciencia', 'Naturaleza'],
    de: ['Geduld', 'Natur'],
    pt: ['Paciência', 'Natureza'],
    ar: ['الصبر', 'الطبيعة'],
  },
  '07': {
    fr: ['Humour', 'Soin de soi'],
    en: ['Humor', 'Self-care'],
    es: ['Humor', 'Cuidado'],
    de: ['Humor', 'Selbstfürsorge'],
    pt: ['Humor', 'Cuidado'],
    ar: ['الدعابة', 'العناية بالنفس'],
  },
  '08': {
    fr: ['Entraide', 'Bienveillance'],
    en: ['Helping', 'Kindness'],
    es: ['Ayuda', 'Bondad'],
    de: ['Hilfe', 'Fürsorge'],
    pt: ['Entreajuda', 'Bondade'],
    ar: ['المساعدة', 'اللطف'],
  },
  '09': {
    fr: ['Imagination', 'Partage'],
    en: ['Imagination', 'Sharing'],
    es: ['Imaginación', 'Compartir'],
    de: ['Fantasie', 'Teilen'],
    pt: ['Imaginação', 'Partilha'],
    ar: ['الخيال', 'المشاركة'],
  },
  '10': {
    fr: ['Attention', 'Discernement'],
    en: ['Mindfulness', 'Wisdom'],
    es: ['Atención', 'Criterio'],
    de: ['Achtsamkeit', 'Klugheit'],
    pt: ['Atenção', 'Discernimento'],
    ar: ['الانتباه', 'الحكمة'],
  },
  '11': {
    fr: ['Voyage', 'Curiosité'],
    en: ['Journey', 'Curiosity'],
    es: ['Viaje', 'Curiosidad'],
    de: ['Reise', 'Neugier'],
    pt: ['Viagem', 'Curiosidade'],
    ar: ['السفر', 'الفضول'],
  },
  '12': {
    fr: ['Liberté', 'Respect'],
    en: ['Freedom', 'Respect'],
    es: ['Libertad', 'Respeto'],
    de: ['Freiheit', 'Respekt'],
    pt: ['Liberdade', 'Respeito'],
    ar: ['الحرية', 'الاحترام'],
  },
  '13': {
    fr: ['Générosité', 'Accueil'],
    en: ['Generosity', 'Welcome'],
    es: ['Generosidad', 'Hospitalidad'],
    de: ['Großzügigkeit', 'Willkommen'],
    pt: ['Generosidade', 'Acolhimento'],
    ar: ['الكرم', 'الترحيب'],
  },
  '14': {
    fr: ['Coopération', 'Solidarité'],
    en: ['Teamwork', 'Solidarity'],
    es: ['Cooperación', 'Unión'],
    de: ['Zusammenhalt', 'Teamgeist'],
    pt: ['Cooperação', 'Solidariedade'],
    ar: ['التعاون', 'التضامن'],
  },
  '15': {
    fr: ['Famille', 'Astuce'],
    en: ['Family', 'Cleverness'],
    es: ['Familia', 'Astucia'],
    de: ['Familie', 'Schlauheit'],
    pt: ['Família', 'Astúcia'],
    ar: ['العائلة', 'الفطنة'],
  },
  '16': {
    fr: ['Tendresse', 'Différence'],
    en: ['Tenderness', 'Uniqueness'],
    es: ['Ternura', 'Singularidad'],
    de: ['Zärtlichkeit', 'Einzigartigkeit'],
    pt: ['Ternura', 'Diferença'],
    ar: ['الحنان', 'التفرّد'],
  },
  '17': {
    fr: ['Confiance', 'Nature'],
    en: ['Trust', 'Nature'],
    es: ['Confianza', 'Naturaleza'],
    de: ['Vertrauen', 'Natur'],
    pt: ['Confiança', 'Natureza'],
    ar: ['الثقة', 'الطبيعة'],
  },
  '18': {
    fr: ['Partage', 'Eau'],
    en: ['Sharing', 'Water'],
    es: ['Compartir', 'Agua'],
    de: ['Teilen', 'Wasser'],
    pt: ['Partilha', 'Água'],
    ar: ['المشاركة', 'الماء'],
  },
  '19': {
    fr: ['Honnêteté', 'Justice'],
    en: ['Honesty', 'Fairness'],
    es: ['Honestidad', 'Justicia'],
    de: ['Ehrlichkeit', 'Gerechtigkeit'],
    pt: ['Honestidade', 'Justiça'],
    ar: ['الصدق', 'العدالة'],
  },
  '20': {
    fr: ['Résilience', 'Persévérance'],
    en: ['Resilience', 'Perseverance'],
    es: ['Resiliencia', 'Perseverancia'],
    de: ['Mut', 'Ausdauer'],
    pt: ['Resiliência', 'Perseverança'],
    ar: ['الصمود', 'المثابرة'],
  },
  '21': {
    fr: ['Courage', 'Justice'],
    en: ['Courage', 'Justice'],
    es: ['Valentía', 'Justicia'],
    de: ['Mut', 'Gerechtigkeit'],
    pt: ['Coragem', 'Justiça'],
    ar: ['الشجاعة', 'العدالة'],
  },
  '22': {
    fr: ['Amitié', 'Écoute'],
    en: ['Friendship', 'Listening'],
    es: ['Amistad', 'Escucha'],
    de: ['Freundschaft', 'Zuhören'],
    pt: ['Amizade', 'Escuta'],
    ar: ['الصداقة', 'الإصغاء'],
  },
  '23': {
    fr: ['Espoir', 'Quête'],
    en: ['Hope', 'Quest'],
    es: ['Esperanza', 'Búsqueda'],
    de: ['Hoffnung', 'Suche'],
    pt: ['Esperança', 'Busca'],
    ar: ['الأمل', 'البحث'],
  },
  '24': {
    fr: ['Confiance', 'Transformation'],
    en: ['Confidence', 'Growth'],
    es: ['Confianza', 'Transformación'],
    de: ['Vertrauen', 'Wandel'],
    pt: ['Confiança', 'Transformação'],
    ar: ['الثقة', 'التحوّل'],
  },
  '25': {
    fr: ['Empathie', 'Différence'],
    en: ['Empathy', 'Difference'],
    es: ['Empatía', 'Diferencia'],
    de: ['Mitgefühl', 'Vielfalt'],
    pt: ['Empatia', 'Diferença'],
    ar: ['التعاطف', 'الاختلاف'],
  },
  '26': {
    fr: ['Bonheur', 'Émerveillement'],
    en: ['Happiness', 'Wonder'],
    es: ['Felicidad', 'Asombro'],
    de: ['Glück', 'Staunen'],
    pt: ['Felicidade', 'Encanto'],
    ar: ['السعادة', 'الدهشة'],
  },
  '27': {
    fr: ['Prévoyance', 'Équilibre'],
    en: ['Foresight', 'Balance'],
    es: ['Previsión', 'Equilibrio'],
    de: ['Weitsicht', 'Balance'],
    pt: ['Previsão', 'Equilíbrio'],
    ar: ['التبصّر', 'التوازن'],
  },
  '28': {
    fr: ['Tendresse', 'Famille'],
    en: ['Tenderness', 'Family'],
    es: ['Ternura', 'Familia'],
    de: ['Zärtlichkeit', 'Familie'],
    pt: ['Ternura', 'Família'],
    ar: ['الحنان', 'العائلة'],
  },
  '29': {
    fr: ['Patience', 'Initiative'],
    en: ['Patience', 'Initiative'],
    es: ['Paciencia', 'Iniciativa'],
    de: ['Geduld', 'Eigeninitiative'],
    pt: ['Paciência', 'Iniciativa'],
    ar: ['الصبر', 'المبادرة'],
  },
  '30': {
    fr: ['Malice', 'Générosité'],
    en: ['Wit', 'Generosity'],
    es: ['Ingenio', 'Generosidad'],
    de: ['Schalk', 'Großzügigkeit'],
    pt: ['Astúcia', 'Generosidade'],
    ar: ['الفكاهة', 'الكرم'],
  },
  '31': {
    fr: ['Prudence', 'Amitié'],
    en: ['Caution', 'Friendship'],
    es: ['Prudencia', 'Amistad'],
    de: ['Vorsicht', 'Freundschaft'],
    pt: ['Prudência', 'Amizade'],
    ar: ['الحذر', 'الصداقة'],
  },
  '32': {
    fr: ['Discernement', 'Richesse'],
    en: ['Wisdom', 'True wealth'],
    es: ['Criterio', 'Riqueza'],
    de: ['Weisheit', 'Reichtum'],
    pt: ['Discernimento', 'Riqueza'],
    ar: ['الحكمة', 'الثروة'],
  },
  '33': {
    fr: ['Calme', 'Écoute'],
    en: ['Calm', 'Listening'],
    es: ['Calma', 'Escucha'],
    de: ['Ruhe', 'Zuhören'],
    pt: ['Calma', 'Escuta'],
    ar: ['السكينة', 'الإصغاء'],
  },
  '34': {
    fr: ['Gratitude', 'Promesse'],
    en: ['Gratitude', 'Promise'],
    es: ['Gratitud', 'Promesa'],
    de: ['Dankbarkeit', 'Versprechen'],
    pt: ['Gratidão', 'Promessa'],
    ar: ['الامتنان', 'الوعد'],
  },
  '35': {
    fr: ['Partage', 'Hospitalité'],
    en: ['Sharing', 'Hospitality'],
    es: ['Compartir', 'Hospitalidad'],
    de: ['Teilen', 'Gastfreundschaft'],
    pt: ['Partilha', 'Hospitalidade'],
    ar: ['المشاركة', 'الضيافة'],
  },
  '36': {
    fr: ['Confiance', 'Humilité'],
    en: ['Trust', 'Humility'],
    es: ['Confianza', 'Humildad'],
    de: ['Vertrauen', 'Bescheidenheit'],
    pt: ['Confiança', 'Humildade'],
    ar: ['الثقة', 'التواضع'],
  },
  '37': {
    fr: ['Espoir', 'Entraide'],
    en: ['Hope', 'Helping'],
    es: ['Esperanza', 'Ayuda'],
    de: ['Hoffnung', 'Hilfsbereitschaft'],
    pt: ['Esperança', 'Entreajuda'],
    ar: ['الأمل', 'التعاون'],
  },
};

export const TALE_KEYWORDS: Record<string, TaleKeywordPair> = Object.fromEntries(
  Object.entries(TALE_KEYWORDS_BASE).map(([id, pair]) => [
    id,
    {
      ...pair,
      iu: TALE_KEYWORDS_IU[id],
      ko: TALE_KEYWORDS_KO[id],
      uk: TALE_KEYWORDS_UK[id],
    },
  ]),
);

export function getTaleKeywords(taleId: string, lang: Language): [string, string] {
  return TALE_KEYWORDS[taleId]?.[lang] ?? ['', ''];
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .trim();
}
