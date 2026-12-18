import type { Language, LocalizedText } from './tales';
import {
  DISCUSSION_QUESTIONS_PART1,
  type DiscussionQuestionSet,
} from './discussionQuestionsPart1';
import { DISCUSSION_QUESTIONS_PART2 } from './discussionQuestionsPart2';
import { DISCUSSION_QUESTIONS_IU } from './translationsIuExtras';
import { DISCUSSION_QUESTIONS_KO } from './translationsKoExtras';
import { DISCUSSION_QUESTIONS_UK } from './translationsUkExtras';

export type FullDiscussionQuestionSet = Record<Language, [string, string, string]>;

export const DISCUSSION_UI: {
  heading: LocalizedText;
  subtitle: LocalizedText;
} = {
  heading: {
    fr: 'Questions pour discuter en groupe',
    en: 'Group Discussion Questions',
    es: 'Preguntas para conversar en grupo',
    de: 'Gesprächsfragen für die Gruppe',
    pt: 'Perguntas para conversar em grupo',
    ar: 'أسئلة للنقاش الجماعي',
    iu: 'ᐊᐱᖅᑯᑏᑦ ᑲᑎᙵᓪᓗᓂ ᐅᖃᖃᑎᒌᒍᑎᒃᓴᑦ',
    ko: '함께 나누는 이야기 질문',
    uk: 'Запитання для обговорення в групі',
  },
  subtitle: {
    fr: 'Pour amorcer l’échange avec des enfants de 4 à 8 ans',
    en: 'To spark conversation with children aged 4 to 8',
    es: 'Para iniciar el diálogo con niños y niñas de 4 a 8 años',
    de: 'Um ein Gespräch mit Kindern von 4 bis 8 Jahren anzuregen',
    pt: 'Para iniciar a conversa com crianças dos 4 aos 8 anos',
    ar: 'لفتح باب الحوار مع الأطفال من عمر 4 إلى 8 سنوات',
    iu: 'ᐅᖃᖃᑎᒌᖕᓂᕐᒥᒃ ᐱᒋᐊᖅᑎᑦᑎᔾᔪᑎ ᓄᑕᖅᑲᓄᑦ 4-ᒥᑦ 8-ᒧᑦ ᐅᑭᐅᓕᖕᓄᑦ',
    ko: '만 4~8세 어린이와 대화를 시작하기 위한 질문',
    uk: 'Щоб розпочати бесіду з дітьми віком від 4 до 8 років',
  },
};

const BASE_DISCUSSION_QUESTIONS: Record<string, DiscussionQuestionSet> = {
  ...DISCUSSION_QUESTIONS_PART1,
  ...DISCUSSION_QUESTIONS_PART2,
};

export const TALE_DISCUSSION_QUESTIONS: Record<string, FullDiscussionQuestionSet> =
  Object.fromEntries(
    Object.entries(BASE_DISCUSSION_QUESTIONS).map(([id, set]) => [
      id,
      {
        ...set,
        iu: DISCUSSION_QUESTIONS_IU[id],
        ko: DISCUSSION_QUESTIONS_KO[id],
        uk: DISCUSSION_QUESTIONS_UK[id],
      },
    ]),
  );

export function getTaleDiscussionQuestions(
  taleId: string,
  lang: Language,
): [string, string, string] | null {
  const entry = TALE_DISCUSSION_QUESTIONS[taleId];
  return entry ? entry[lang] : null;
}
