import type { LocalizedText } from './tales';

export type ParticipantRole = 'storyteller' | 'host' | 'storytellerAndHost' | 'childGuest';

export interface ArtistPortrait {
  name: string;
  photoUrl: string;
  location: string;
  copyright: string;
}

export interface TaleParticipant extends ArtistPortrait {
  role: ParticipantRole;
}

export const PARTICIPANTS_UI: {
  heading: LocalizedText;
  subtitle: LocalizedText;
  roles: Record<ParticipantRole, LocalizedText>;
} = {
  heading: {
    fr: 'Les artistes de ce conte',
    en: 'Artists in this tale',
    es: 'Artistas de este cuento',
    de: 'Mitwirkende dieses Märchens',
    pt: 'Artistas deste conto',
    ar: 'الفنانون المشاركون في هذه الحكاية',
    iu: 'ᐅᓂᒃᑳᖅᑎᑦ ᐱᓕᕆᖃᑕᐅᔪᑦ ᑖᔅᓱᒪᓂ ᐅᓂᒃᑳᒥ',
    ko: '이 이야기에 참여한 예술가들',
    uk: 'Учасники цієї казки',
  },
  subtitle: {
    fr: 'Survolez une photo pour afficher le nom et le crédit photographique.',
    en: 'Hover over a portrait to display the participant’s name and photo copyright.',
    es: 'Pase el cursor sobre una foto para ver el nombre y los derechos de autor.',
    de: 'Fahren Sie mit der Maus über ein Foto, um Namen und Bildnachweis anzuzeigen.',
    pt: 'Passe o rato sobre uma foto para ver o nome e os direitos de autor.',
    ar: 'مرّر المؤشر فوق الصورة لعرض الاسم وحقوق التصوير.',
    iu: 'ᐊᔾᔨᙳᐊᖅ ᑐᕌᕐᕕᒋᓗᒍ ᑕᑯᖁᓪᓗᑎᑦ ᐊᑎᖓᓂᒃ ᐊᒻᒪ ᐊᔾᔨᓕᐅᖅᑎᐅᑉ ᐊᑎᖓᓂᒃ.',
    ko: '사진 위에 마우스를 올리면 참여자 이름과 사진 저작권이 표시됩니다.',
    uk: 'Наведіть курсор на світлину, щоб побачити ім’я учасника та авторські права на фото.',
  },
  roles: {
    storyteller: {
      fr: 'Conte',
      en: 'Storyteller',
      es: 'Narración',
      de: 'Erzählung',
      pt: 'Narração',
      ar: 'الراوي',
      iu: 'ᐅᓂᒃᑳᖅᑎ',
      ko: '이야기꾼',
      uk: 'Оповідач',
    },
    host: {
      fr: 'Animation (Sylvette)',
      en: 'Host (Sylvette)',
      es: 'Conducción (Sylvette)',
      de: 'Moderation (Sylvette)',
      pt: 'Apresentação (Sylvette)',
      ar: 'التقديم (سيلفيت)',
      iu: 'ᐅᖃᖅᑎ (ᓯᐅᕙᑦ)',
      ko: '진행 (부엉이 실베트)',
      uk: 'Ведуча (Сова Сільветта)',
    },
    storytellerAndHost: {
      fr: 'Conte et animation (Sylvette)',
      en: 'Storyteller & Host (Sylvette)',
      es: 'Narración y conducción (Sylvette)',
      de: 'Erzählung & Moderation (Sylvette)',
      pt: 'Narração e apresentação (Sylvette)',
      ar: 'الراوية والتقديم (سيلفيت)',
      iu: 'ᐅᓂᒃᑳᖅᑎ ᐊᒻᒪ ᐅᖃᖅᑎ (ᓯᐅᕙᑦ)',
      ko: '이야기꾼 및 진행 (부엉이 실베트)',
      uk: 'Оповідачка та ведуча (Сова Сільветта)',
    },
    childGuest: {
      fr: 'Animation (enfant invité·e)',
      en: 'Co-host (Guest child)',
      es: 'Conducción (niño/a invitado/a)',
      de: 'Moderation (Gastkind)',
      pt: 'Apresentação (criança convidada)',
      ar: 'التقديم (الطفل الضيف)',
      iu: 'ᐅᖃᖃᑎ (ᓄᑕᕋᖅ ᖃᐃᖁᔭᐅᔪᖅ)',
      ko: '공동 진행 (초대 어린이)',
      uk: 'Співведучий / співведуча (запрошена дитина)',
    },
  },
};

const ARTIST_PORTRAITS: Record<string, ArtistPortrait> = {
  'Sylvi Belleau': {
    name: 'Sylvi Belleau',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0609-2c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Judith Poirier': {
    name: 'Judith Poirier',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-4-16-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Saulo Olmedo Evans': {
    name: 'Saulo Olmedo Evans',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-5-67-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Céline Jantet': {
    name: 'Céline Jantet',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-6-83-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Renée Robitaille': {
    name: 'Renée Robitaille',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-8-68-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Marta Saenz de la Calzada': {
    name: 'Marta Saenz de la Calzada',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-7-39-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Ariane Labonté': {
    name: 'Ariane Labonté',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Ariane-Labonte-@-Festilou-c-Madeleine-Guastavino-1-1024x681.jpg',
    location: 'Parc des Hirondelles',
    copyright: '© Madeleine Guastavino',
  },
  'Eric Michaud': {
    name: 'Eric Michaud',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-12-44-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Nadine Walsh': {
    name: 'Nadine Walsh',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-10-37-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Sylvain Rivard': {
    name: 'Sylvain Rivard',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0323-2-2c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Carine Kasparian': {
    name: 'Carine Kasparian',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0284-2c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Eveline Ménard': {
    name: 'Eveline Ménard',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-1-57-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Mireya Bayancela': {
    name: 'Mireya Bayancela',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-6-98-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Franck Sylvestre': {
    name: 'Franck Sylvestre',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-12-89-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Myriame El Yamani': {
    name: 'Myriame El Yamani',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-20-02-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Le Père Garneau': {
    name: 'Le Père Garneau',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-17-9-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Daniel Richer': {
    name: 'Daniel Richer',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_1462-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Djennie Laguerre': {
    name: 'Djennie Laguerre',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-18-03-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Marylyn Peringer': {
    name: 'Marylyn Peringer',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0048-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Alexandre Matte': {
    name: 'Alexandre Matte',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-16-1-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Stéphanie Bénéteau': {
    name: 'Stéphanie Bénéteau',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-851-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Steven SLAB': {
    name: 'Steven SLAB',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-916-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Judith Patouma': {
    name: 'Judith Patouma',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-362-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Sheila LeBlanc': {
    name: 'Sheila LeBlanc',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-375-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Clara Dugas': {
    name: 'Clara Dugas',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-336-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'François Lavallée': {
    name: 'François Lavallée',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-004-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Isabelle Crépeau': {
    name: 'Isabelle Crépeau',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios.-Septembre-2025_34-c-Ilya-Krouglikov-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Robert Payant': {
    name: 'Robert Payant',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_1889-c-Ilya-Krouglikov-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Oro Anahory-Librowicz': {
    name: 'Oro Anahory-Librowicz',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/DSC00732-2-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Françoise Crête': {
    name: 'Françoise Crête',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/DSC00740-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Rodrigue Barbé': {
    name: 'Rodrigue Barbé',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studio-579-_2026-c-Ilya-Krouglikov-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Marie-France Comeau': {
    name: 'Marie-France Comeau',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/DSC02078-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Jérome Bérubé': {
    name: 'Jérome Bérubé',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios-2026-10-24_754-1024x684.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Gaëtane Breton': {
    name: 'Gaëtane Breton',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Studio-SANAAQ-2026_2249-c-Ilya-Krouglikov-1024x683.jpg',
    location: 'Musilab du centre SANAAQ',
    copyright: '© Ilya Krouglikov',
  },
  'Nelson Michaud': {
    name: 'Nelson Michaud',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/DSC02088-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Anne Godin': {
    name: 'Anne Godin',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/DSC02034-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Mark Kuzmin': {
    name: 'Mark Kuzmin',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0606-2c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Gloria Nathan': {
    name: 'Gloria Nathan',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-14-14-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Yoan Belhumeur': {
    name: 'Yoan Belhumeur',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-1-65-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Maëlle Fernandez': {
    name: 'Maëlle Fernandez',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-22-01-c-Madeleine-Guastavino-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Madeleine Guastavino',
  },
  'Laurence Chartré': {
    name: 'Laurence Chartré',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-22-06-c-Madeleine-Guastavino-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Madeleine Guastavino',
  },
  'Gaspard Pietrantoni': {
    name: 'Gaspard Pietrantoni',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_0889-c-Ilya-Krouglikov-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Marguerite Berg': {
    name: 'Marguerite Berg',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-018-c-Ilya-Krouglikov-1-1024x681.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Timothée Housset': {
    name: 'Timothée Housset',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios_1860-c-Ilya-Krouglikov-1024x683.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Alegria Elliott-Navarro': {
    name: 'Alegria Elliott-Navarro',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-2026.11.08_957-c-Ilya-Krouglikov-1024x684.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Anna Brunet': {
    name: 'Anna Brunet',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-Sagesses-@-Planet-Studios-2026.11.08_920-c-Ilya-Krouglikov-1024x684.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
  'Rayan Reghini': {
    name: 'Rayan Reghini',
    photoUrl:
      'https://berceursdutemps.ca/wp-content/uploads/2025/03/Petites-sagesses-@-Planet-Studios-2026-10-24_670-1-1024x684.jpg',
    location: 'Planet Studios',
    copyright: '© Ilya Krouglikov',
  },
};

interface TaleCastEntry {
  storyteller: string;
  childGuest: string;
}

/** Exact episode credits from https://berceursdutemps.ca/en/petites-sagesses */
export const TALE_CAST: Record<string, TaleCastEntry> = {
  '01': { storyteller: 'Judith Poirier', childGuest: 'Mark Kuzmin' },
  '02': { storyteller: 'Saulo Olmedo Evans', childGuest: 'Gloria Nathan' },
  '03': { storyteller: 'Céline Jantet', childGuest: 'Mark Kuzmin' },
  '04': { storyteller: 'Renée Robitaille', childGuest: 'Mark Kuzmin' },
  '05': { storyteller: 'Marta Saenz de la Calzada', childGuest: 'Yoan Belhumeur' },
  '06': { storyteller: 'Ariane Labonté', childGuest: 'Mark Kuzmin' },
  '07': { storyteller: 'Eric Michaud', childGuest: 'Gloria Nathan' },
  '08': { storyteller: 'Nadine Walsh', childGuest: 'Mark Kuzmin' },
  '09': { storyteller: 'Sylvain Rivard', childGuest: 'Gloria Nathan' },
  '10': { storyteller: 'Carine Kasparian', childGuest: 'Gloria Nathan' },
  '11': { storyteller: 'Eveline Ménard', childGuest: 'Yoan Belhumeur' },
  '12': { storyteller: 'Mireya Bayancela', childGuest: 'Yoan Belhumeur' },
  '13': { storyteller: 'Sylvi Belleau', childGuest: 'Mark Kuzmin' },
  '14': { storyteller: 'Franck Sylvestre', childGuest: 'Gloria Nathan' },
  '15': { storyteller: 'Myriame El Yamani', childGuest: 'Maëlle Fernandez' },
  '16': { storyteller: 'Le Père Garneau', childGuest: 'Laurence Chartré' },
  '17': { storyteller: 'Daniel Richer', childGuest: 'Laurence Chartré' },
  '18': { storyteller: 'Djennie Laguerre', childGuest: 'Maëlle Fernandez' },
  '19': { storyteller: 'Marylyn Peringer', childGuest: 'Laurence Chartré' },
  '20': { storyteller: 'Alexandre Matte', childGuest: 'Maëlle Fernandez' },
  '21': { storyteller: 'Stéphanie Bénéteau', childGuest: 'Gaspard Pietrantoni' },
  '22': { storyteller: 'Steven SLAB', childGuest: 'Marguerite Berg' },
  '23': { storyteller: 'Judith Patouma', childGuest: 'Marguerite Berg' },
  '24': { storyteller: 'Sheila LeBlanc', childGuest: 'Gaspard Pietrantoni' },
  '25': { storyteller: 'Clara Dugas', childGuest: 'Marguerite Berg' },
  '26': { storyteller: 'François Lavallée', childGuest: 'Marguerite Berg' },
  '27': { storyteller: 'Claudette L’Heureux', childGuest: 'Timothée Housset' },
  '28': { storyteller: 'Isabelle Crépeau', childGuest: 'Timothée Housset' },
  '29': { storyteller: 'Robert Payant', childGuest: 'Gaspard Pietrantoni' },
  '30': { storyteller: 'Oro Anahory-Librowicz', childGuest: 'Timothée Housset' },
  '31': { storyteller: 'Françoise Crête', childGuest: 'Gaspard Pietrantoni' },
  '32': { storyteller: 'Rodrigue Barbé', childGuest: 'Timothée Housset' },
  '33': { storyteller: 'Marie-France Comeau', childGuest: 'Alegria Elliott-Navarro' },
  '34': { storyteller: 'Jérome Bérubé', childGuest: 'Anna Brunet' },
  '35': { storyteller: 'Gaëtane Breton', childGuest: 'Rayan Reghini' },
  '36': { storyteller: 'Nelson Michaud', childGuest: 'Anna Brunet' },
  '37': { storyteller: 'Anne Godin', childGuest: 'Rayan Reghini' },
};

export function getTaleChildGuest(taleId: string): string | null {
  return TALE_CAST[taleId]?.childGuest ?? null;
}

export function getTaleParticipants(taleId: string): TaleParticipant[] {
  const cast = TALE_CAST[taleId];
  if (!cast) return [];

  const result: TaleParticipant[] = [];
  const storytellerPortrait = ARTIST_PORTRAITS[cast.storyteller];
  const hostPortrait = ARTIST_PORTRAITS['Sylvi Belleau'];
  const childPortrait = ARTIST_PORTRAITS[cast.childGuest];

  if (cast.storyteller === 'Sylvi Belleau') {
    if (hostPortrait) {
      result.push({ ...hostPortrait, role: 'storytellerAndHost' });
    }
  } else {
    if (storytellerPortrait) {
      result.push({ ...storytellerPortrait, role: 'storyteller' });
    }
    if (hostPortrait) {
      result.push({ ...hostPortrait, role: 'host' });
    }
  }

  if (childPortrait) {
    result.push({ ...childPortrait, role: 'childGuest' });
  }

  return result;
}
