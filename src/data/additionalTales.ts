import type { TaleArtworkPlateId } from '../components/TaleCoverArtwork';
import { STORY_IMAGES } from './images';
import type { ListenLink, Tale, TaleCategory, TrilingualText } from './tales';
import { ADDITIONAL_TALES_DE } from './translationsDeAdditionalTales';
import { TALES_AR } from './translationsArTales';
import { TALES_IU } from './translationsIuTales';
import { TALES_KO } from './translationsKoTales';
import { TALES_PT } from './translationsPtTales';
import { TALES_UK } from './translationsUkTales';

interface CompactTaleSeed {
  id: string;
  slug: string;
  category: TaleCategory;
  durationMinutes: number;
  image?: string;
  artworkPlate?: TaleArtworkPlateId;
  title: TrilingualText;
  origin: TrilingualText;
  teaser: TrilingualText;
  summaryParagraphs: {
    fr: string[];
    en: string[];
    es: string[];
  };
  wisdomTheme: TrilingualText;
  wisdomQuestion: TrilingualText;
  imageAlt: TrilingualText;
  plateCaption: TrilingualText;
  storyteller: string;
  sourceOrAdaptation: TrilingualText;
  searchQuery: string;
}

const DEFAULT_CHILD_GUEST = 'Enfant invité·e de la série Festilou';

function hydrateAdditionalTales(
  seeds: CompactTaleSeed[],
  buildLinks: (query: string) => ListenLink[],
): Tale[] {
  return seeds.map((seed) => {
    const de = ADDITIONAL_TALES_DE[seed.id];
    const ar = TALES_AR[seed.id];
    const pt = TALES_PT[seed.id];
    const iu = TALES_IU[seed.id];
    const ko = TALES_KO[seed.id];
    const uk = TALES_UK[seed.id];
    return {
      id: seed.id,
      slug: seed.slug,
      number: seed.id,
      category: seed.category,
      durationMinutes: seed.durationMinutes,
      ageRange: '4–8',
      image: seed.image ?? '',
      artworkPlate: seed.artworkPlate,
      title: {
        ...seed.title,
        de: de.title,
        ar: ar.title,
        pt: pt.title,
        iu: iu.title,
        ko: ko.title,
        uk: uk.title,
      },
      origin: {
        ...seed.origin,
        de: de.origin,
        ar: ar.origin,
        pt: pt.origin,
        iu: iu.origin,
        ko: ko.origin,
        uk: uk.origin,
      },
      teaser: {
        ...seed.teaser,
        de: de.teaser,
        ar: ar.teaser,
        pt: pt.teaser,
        iu: iu.teaser,
        ko: ko.teaser,
        uk: uk.teaser,
      },
      summaryParagraphs: {
        ...seed.summaryParagraphs,
        de: de.summaryParagraphs,
        ar: ar.summaryParagraphs,
        pt: pt.summaryParagraphs,
        iu: iu.summaryParagraphs,
        ko: ko.summaryParagraphs,
        uk: uk.summaryParagraphs,
      },
      wisdomTheme: {
        ...seed.wisdomTheme,
        de: de.wisdomTheme,
        ar: ar.wisdomTheme,
        pt: pt.wisdomTheme,
        iu: iu.wisdomTheme,
        ko: ko.wisdomTheme,
        uk: uk.wisdomTheme,
      },
      wisdomQuestion: {
        ...seed.wisdomQuestion,
        de: de.wisdomQuestion,
        ar: ar.wisdomQuestion,
        pt: pt.wisdomQuestion,
        iu: iu.wisdomQuestion,
        ko: ko.wisdomQuestion,
        uk: uk.wisdomQuestion,
      },
      imageAlt: {
        ...seed.imageAlt,
        de: de.imageAlt,
        ar: ar.imageAlt,
        pt: pt.imageAlt,
        iu: iu.imageAlt,
        ko: ko.imageAlt,
        uk: uk.imageAlt,
      },
      plateCaption: {
        ...seed.plateCaption,
        de: de.plateCaption,
        ar: ar.plateCaption,
        pt: pt.plateCaption,
        iu: iu.plateCaption,
        ko: ko.plateCaption,
        uk: uk.plateCaption,
      },
      authors: {
        storyteller: seed.storyteller,
        sourceOrAdaptation: {
          ...seed.sourceOrAdaptation,
          de: de.sourceOrAdaptation,
          ar: ar.sourceOrAdaptation,
          pt: pt.sourceOrAdaptation,
          iu: iu.sourceOrAdaptation,
          ko: ko.sourceOrAdaptation,
          uk: uk.sourceOrAdaptation,
        },
        host: 'Sylvi Belleau (Sylvette la chouette)',
        childGuest: DEFAULT_CHILD_GUEST,
        conceptAndDirection: 'Sylvi Belleau & Ilya Krouglikov',
        soundDesign: 'Nathan Giroux (Pur Pasteur) & Olivier Girouard',
        illustrations: 'Sylvain Rivard (identité visuelle de la série)',
        production: 'Berceurs du temps & Festilou',
      },
      listenLinks: buildLinks(seed.searchQuery),
    };
  });
}

const ADDITIONAL_TALE_SEEDS: CompactTaleSeed[] = [
  {
    id: '07',
    slug: 'la-gougou-de-la-montagne',
    category: 'creation',
    durationMinutes: 12,
    image: STORY_IMAGES.tale07,
    title: {
      fr: 'La Gougou de la montagne',
      en: 'The Gougou of the Mountain',
      es: 'La Gougou de la montaña',
    },
    origin: {
      fr: 'Conte de création québécois · Eric Michaud',
      en: 'Original Québec tale · Eric Michaud',
      es: 'Cuento de creación quebequense · Eric Michaud',
    },
    teaser: {
      fr: 'Douze frères et sœurs refusent obstinément de prendre leur bain — au grand bonheur de la Gougou de la montagne qui flaire un festin.',
      en: 'Twelve stubborn siblings refuse to take a bath — much to the delight of the mountain Gougou, who sniffs out a feast.',
      es: 'Doce hermanos y hermanas se niegan a bañarse, para alegría de la Gougou de la montaña, que olfatea un festín.',
    },
    summaryParagraphs: {
      fr: [
        'Douze frères et sœurs refusent obstinément de prendre leur bain, convaincus qu’ils finiront de toute façon par se resalir. Mais sur les hauteurs boisées veille la Gougou de la montagne, une créature friande d’enfants sales qui flaire aussitôt un repas de rêve.',
        'Raconté avec l’énergie malicieuse d’Eric Michaud, ce récit plein de suspense et de rires entraîne toute la fratrie dans une course rocambolesque. Avec Sylvette la chouette, les enfants s’interrogent avec humour sur les habitudes du quotidien et le soin de soi.',
      ],
      en: [
        'Twelve brothers and sisters stubbornly refuse to take their bath, convinced they will only get muddy all over again. Yet up on the wooded peaks lurks the mountain Gougou—a creature with a taste for messy children who catches wind of an irresistible feast.',
        'Told with Eric Michaud’s mischievous verve, this suspenseful and giggly adventure sends all twelve siblings scrambling to outwit the creature. Afterward, Sylvette the Owl chats playfully about everyday routines and taking good care of ourselves.',
      ],
      es: [
        'Doce hermanos se niegan rotundamente a bañarse, convencidos de que tarde o temprano volverán a ensuciarse. Sin embargo, en las alturas del bosque acecha la Gougou de la montaña, una criatura aficionada a los niños sucios que pronto olfatea un banquete.',
        'Narrado con la picardía de Eric Michaud, este relato lleno de risas y suspenso embarca a los doce hermanos en una escapada disparatada. Después, Sylvette la lechuza conversa con humor sobre los hábitos cotidianos y el cuidado personal.',
      ],
    },
    wisdomTheme: {
      fr: 'Soin de soi et sens de l’humour',
      en: 'Self-care & sense of humor',
      es: 'Cuidado personal y sentido del humor',
    },
    wisdomQuestion: {
      fr: 'Pourquoi certaines règles du quotidien nous agacent-elles au début, même lorsqu’elles servent à nous protéger ?',
      en: 'Why do everyday routines feel annoying at first, even when they help keep us healthy and safe?',
      es: '¿Por qué a veces nos molestan las rutinas diarias aunque sirvan para cuidarnos y protegernos?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache de la Gougou de la montagne flairant l’air au-dessus d’un chalet illuminé où des enfants rient près de baignoires moussantes',
      en: 'Matte gouache illustration of the shaggy mountain Gougou sniffing above a glowing hillside cottage with foaming wooden tubs and laughing children',
      es: 'Ilustración al gouache de la Gougou de la montaña olfateando sobre una cabaña iluminada con bañeras espumosas y niños riendo',
    },
    plateCaption: {
      fr: 'Planche 07 — La Gougou flaire le parfum du soir au-dessus du chalet.',
      en: 'Plate 07 — The Gougou catches the evening scent above the hillside cottage.',
      es: 'Lámina 07 — La Gougou olfatea la brisa nocturna sobre la cabaña.',
    },
    storyteller: 'Eric Michaud',
    sourceOrAdaptation: {
      fr: 'Conte de création par Eric Michaud',
      en: 'Original tale created by Eric Michaud',
      es: 'Cuento de creación de Eric Michaud',
    },
    searchQuery: 'La Gougou de la montagne Eric Michaud',
  },
  {
    id: '08',
    slug: 'lili-et-son-petit-frere',
    category: 'traditional',
    durationMinutes: 13,
    image: STORY_IMAGES.tale08,
    title: {
      fr: 'Lili et son petit frère',
      en: 'Lili and Her Little Brother',
      es: 'Lili y su hermanito',
    },
    origin: {
      fr: 'Conte traditionnel russe · Raconté par Nadine Walsh',
      en: 'Traditional Russian folktale · Told by Nadine Walsh',
      es: 'Cuento tradicional ruso · Narrado por Nadine Walsh',
    },
    teaser: {
      fr: 'Quand des outardes sauvages emportent son petit frère vers la forêt, Lili part courageusement à sa recherche jusqu’à une étrange cabane sur pattes de poule.',
      en: 'When wild geese carry her little brother away toward the woods, Lili bravely sets off after them to a strange hut on chicken legs.',
      es: 'Cuando unos gansos silvestres se llevan a su hermanito hacia el bosque, Lili sale valientemente tras ellos hasta una cabaña sobre patas de gallina.',
    },
    summaryParagraphs: {
      fr: [
        'Pendant que ses parents travaillent, Lili doit veiller sur son petit frère au jardin. Il suffit d’un bref instant d’inattention pour que des outardes sauvages enlèvent le bambin et l’emportent au loin vers la grande forêt.',
        'Bien décidée à le ramener sain et sauf, Lili s’élance sur leur piste et croise mille épreuves jusqu’à découvrir une mystérieuse maison montée sur des pattes de poule. Porté par Nadine Walsh, ce conte traditionnel célèbre la solidarité fraternelle, la politesse et le courage.',
      ],
      en: [
        'While her parents are away working, Lili is entrusted with watching her little brother in the garden. One brief moment of distraction is all it takes for wild geese to swoop down and carry the toddler off toward the deep forest.',
        'Determined to bring him safely home, Lili follows their trail through surprising encounters until she spies a peculiar timber hut standing on giant chicken legs. Told by Nadine Walsh, this classic tale celebrates sibling devotion, kindness, and bravery.',
      ],
      es: [
        'Mientras sus padres trabajan, Lili debe cuidar a su hermanito en el jardín. Basta un instante de distracción para que unos gansos salvajes rapten al pequeño y se lo lleven rumbo al bosque.',
        'Decidida a rescatarlo, Lili sigue sus huellas hasta descubrir una extraña cabaña sostenida sobre patas de gallina. Narrado por Nadine Walsh, este cuento tradicional celebra el cariño entre hermanos, la cortesía y la valentía.',
      ],
    },
    wisdomTheme: {
      fr: 'Responsabilité, bienveillance et entraide',
      en: 'Responsibility, kindness & helping others',
      es: 'Responsabilidad, bondad y ayuda mutua',
    },
    wisdomQuestion: {
      fr: 'En quoi aider ceux que l’on croise en chemin peut-il nous rendre plus forts lorsque nous avons besoin d’aide à notre tour ?',
      en: 'How does helping others along the road make us stronger when we need a helping hand ourselves?',
      es: '¿Cómo nos fortalece ayudar a quienes encontramos en el camino cuando luego necesitamos apoyo?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle de la jeune Lili suivant des outardes sauvages vers une cabane en bois sur pattes de poule dans la forêt',
      en: 'Watercolor illustration of brave young Lili following wild geese along a woodland trail toward a timber hut perched on chicken legs',
      es: 'Ilustración en acuarela de la pequeña Lili siguiendo a los gansos silvestres hacia una cabaña sobre patas de gallina en el bosque',
    },
    plateCaption: {
      fr: 'Planche 08 — Sur les traces des outardes jusqu’à la cabane sur pattes de poule.',
      en: 'Plate 08 — Following the wild geese to the hut on chicken legs.',
      es: 'Lámina 08 — Siguiendo a los gansos hasta la cabaña sobre patas de gallina.',
    },
    storyteller: 'Nadine Walsh',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel russe, version orale de Nadine Walsh',
      en: 'Traditional Russian folktale, oral retelling by Nadine Walsh',
      es: 'Cuento tradicional ruso, versión oral de Nadine Walsh',
    },
    searchQuery: 'Lili et son petit frere Nadine Walsh',
  },
  {
    id: '09',
    slug: 'la-sirene-de-gougounequit',
    category: 'creation',
    durationMinutes: 11,
    image: STORY_IMAGES.tale09,
    title: {
      fr: 'La sirène de Gougounequit',
      en: 'The Mermaid of Gougounequit',
      es: 'La sirena de Gougounequit',
    },
    origin: {
      fr: 'Conte de création québécois · Sylvain Rivard',
      en: 'Original Québec tale · Sylvain Rivard',
      es: 'Cuento de creación quebequense · Sylvain Rivard',
    },
    teaser: {
      fr: 'À Gougounequit, une sirène qui chante à la lune collectionne une montagne de sandales solitaires… sans avoir de pieds !',
      en: 'In Gougounequit, a moon-singing mermaid collects a mountain of stray flip-flops—even though she has no feet!',
      es: 'En Gougounequit, una sirena que canta a la luna colecciona montañas de sandalias perdidas… ¡sin tener pies!',
    },
    summaryParagraphs: {
      fr: [
        'Sur son rocher de Gougounequit, une sirène un peu particulière passe ses soirées à chanter à la lune et à collectionner toutes les sandales solitaires emportées par les vagues. Un petit détail la chiffonne pourtant : elle possède une montagne de gougounes, mais aucun pied pour les chausser !',
        'Heureusement, son fidèle ami le chat-poisson a une idée lumineuse en tête. Imaginé et conté par Sylvain Rivard — également illustrateur de la série — ce récit maritime pétillant célèbre la créativité, l’amitié et l’art d’inventer des solutions inattendues.',
      ],
      en: [
        'On her sea rock in Gougounequit, an eccentric mermaid spends her evenings singing to the moon and collecting every lonely flip-flop swept away by the tide. One tiny puzzle troubles her, though: she owns a mountain of sandals and not a single foot to wear them!',
        'Luckily, her clever friend the catfish has a bright idea up his fin. Created and told by Sylvain Rivard—also the series’ visual illustrator—this sparkling seaside tale celebrates friendship, imagination, and joyful problem-solving.',
      ],
      es: [
        'Sobre su roca de Gougounequit, una sirena muy particular canta a la luna y colecciona todas las sandalias solitarias que arrastra el mar. Solo hay un pequeño problema: tiene una montaña de sandalias, ¡pero ningún pie para ponérselas!',
        'Por suerte, su amigo el pez gato tiene una idea brillante. Creado y narrado por Sylvain Rivard, este relato marino chispeante celebra la amistad, la creatividad y la alegría de compartir.',
      ],
    },
    wisdomTheme: {
      fr: 'Imagination, amitié et partage',
      en: 'Imagination, friendship & sharing',
      es: 'Imaginación, amistad y generosidad',
    },
    wisdomQuestion: {
      fr: 'Que peut-on faire des objets qui ne nous servent plus pour qu’ils rendent quelqu’un d’autre heureux ?',
      en: 'What can we do with things we no longer need so they can bring joy to someone else?',
      es: '¿Qué podemos hacer con las cosas que ya no usamos para que hagan feliz a otra persona?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle et gouache d’une sirène joyeuse entourée de sandales colorées sur un rocher sous la lune avec son ami le chat-poisson',
      en: 'Watercolor and pastel gouache illustration of a joyful mermaid surrounded by colorful flip-flops on a moonlit sea rock beside her clever catfish friend',
      es: 'Ilustración en acuarela y gouache de una sirena alegre rodeada de sandalias coloridas bajo la luna junto a su amigo el pez gato',
    },
    plateCaption: {
      fr: 'Planche 09 — Chant à la lune et collection de sandales à Gougounequit.',
      en: 'Plate 09 — Moonlit song and stray sandals in Gougounequit.',
      es: 'Lámina 09 — Canto a la luna y sandalias perdidas en Gougounequit.',
    },
    storyteller: 'Sylvain Rivard',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Sylvain Rivard',
      en: 'Original tale created by Sylvain Rivard',
      es: 'Cuento de creación original de Sylvain Rivard',
    },
    searchQuery: 'La sirene de Gougounequit Sylvain Rivard',
  },
  {
    id: '10',
    slug: 'le-poirier-de-jacqueline',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale10,
    title: {
      fr: 'Le poirier de Jacqueline',
      en: 'Jacqueline’s Pear Tree',
      es: 'El peral de Jacqueline',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Carine Kasparian',
      en: 'Traditional folktale · Told by Carine Kasparian',
      es: 'Cuento tradicional · Narrado por Carine Kasparian',
    },
    teaser: {
      fr: 'La tête dans les nuages, Jacqueline applique à la lettre les conseils de sa maman sur le chemin du marché — avec des résultats fort inattendus.',
      en: 'With her head in the clouds, Jacqueline follows her mother’s advice to the letter on the walk home from market—with hilariously unexpected results.',
      es: 'Con la cabeza en las nubes, Jacqueline sigue al pie de la letra los consejos de su mamá al volver del mercado, con resultados sorprendentes.',
    },
    summaryParagraphs: {
      fr: [
        'Chaque jour, Jacqueline travaille au marché et rapporte chez elle de petits cadeaux. Pour ne rien perdre en chemin, elle s’applique à suivre scrupuleusement les consignes de sa maman — mais comme elle a toujours la tête dans les nuages, chaque conseil arrive un jour trop tard et elle rentre bredouille… sauf un jour bien particulier !',
        'Interprété avec tendresse et fantaisie par Carine Kasparian, ce conte traditionnel plein d’humour invite les enfants à rire des malentendus et à réfléchir avec Sylvette la chouette au sens des conseils qu’on reçoit.',
      ],
      en: [
        'Every day, Jacqueline helps at the market and heads home carrying little gifts. Determined not to lose a thing along the road, she follows her mother’s instructions to the letter—yet with her head always in the clouds, each tip gets applied to the wrong gift until one truly remarkable day!',
        'Told with warmth and playful rhythm by Carine Kasparian, this classic comic folktale delights young listeners while inviting them to wonder with Sylvette the Owl about listening closely and adapting to each situation.',
      ],
      es: [
        'Cada día, Jacqueline trabaja en el mercado y regresa a casa con pequeños obsequios. Para no perder nada por el camino, sigue exactamente las instrucciones de su mamá, pero como siempre anda con la cabeza en las nubes, suele volver con las manos vacías… ¡hasta un día muy especial!',
        'Interpretado con encanto por Carine Kasparian, este cuento tradicional lleno de humor invita a reír con los malentendidos y a reflexionar junto a Sylvette sobre cómo adaptar cada consejo al momento.',
      ],
    },
    wisdomTheme: {
      fr: 'Attention, discernement et émerveillement',
      en: 'Mindfulness, discernment & wonder',
      es: 'Atención, discernimiento y asombro',
    },
    wisdomQuestion: {
      fr: 'Est-ce que la même solution fonctionne pour toutes les situations, ou faut-il parfois réfléchir autrement ?',
      en: 'Does the exact same solution work in every situation, or do we sometimes need to think freshly?',
      es: '¿Sirve siempre la misma solución para todas las situaciones, o a veces hay que pensar de otra manera?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle botanique de Jacqueline marchant avec son panier sous un grand poirier doré en fleurs le long d’un chemin de campagne',
      en: 'Botanical watercolor illustration of dreamy young Jacqueline walking with her market basket beneath a sunlit blossoming pear tree along a country lane',
      es: 'Ilustración en acuarela botánica de la soñadora Jacqueline caminando con su cesta bajo un gran peral en flor junto al camino',
    },
    plateCaption: {
      fr: 'Planche 10 — Jacqueline sur le chemin fleuri du grand poirier.',
      en: 'Plate 10 — Jacqueline along the wildflower lane of the pear tree.',
      es: 'Lámina 10 — Jacqueline por el sendero florido del peral.',
    },
    storyteller: 'Carine Kasparian',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, adaptation orale de Carine Kasparian',
      en: 'Traditional folktale, oral adaptation by Carine Kasparian',
      es: 'Cuento tradicional, adaptación oral de Carine Kasparian',
    },
    searchQuery: 'Le poirier de Jacqueline Carine Kasparian',
  },
  {
    id: '11',
    slug: 'la-plume-magique',
    category: 'creation',
    durationMinutes: 12,
    image: STORY_IMAGES.tale11,
    title: {
      fr: 'La plume magique',
      en: 'The Magic Feather',
      es: 'La pluma mágica',
    },
    origin: {
      fr: 'Conte de création · Eveline Ménard',
      en: 'Original creation · Eveline Ménard',
      es: 'Cuento de creación · Eveline Ménard',
    },
    teaser: {
      fr: '« Plume, fais-moi découvrir le monde ! » Des plaines enneigées aux terres arides, un enfant s’envole à la rencontre de l’inconnu.',
      en: '“Feather, show me the world!” From snowy plains to sunlit desert sands, a child sets off to meet the unknown.',
      es: '«¡Pluma, enséñame el mundo!» De llanuras nevadas a paisajes áridos, un niño emprende un gran viaje hacia lo desconocido.',
    },
    summaryParagraphs: {
      fr: [
        '« Plume, fais-moi découvrir le monde ! » À ces mots, un enfant et sa plume magique s’élancent dans un grand voyage poétique au-dessus des plaines enneigées et des paysages arides, à la rencontre de contrées insoupçonnées.',
        'Raconté avec sensibilité par Eveline Ménard, ce conte de création rappelle qu’il faut parfois un peu d’audace pour quitter son cocon et explorer l’inconnu. Sylvette la chouette prolonge ensuite le voyage en questionnant le goût de la découverte et le courage d’oser.',
      ],
      en: [
        '“Feather, show me the world!” With those words, a child and a shimmering magic feather set out on a sweeping journey across snowy plains and sun-drenched deserts, discovering landscapes beyond imagination.',
        'Told with luminous grace by Eveline Ménard, this original story reminds us that exploring the unknown asks for a spark of courage. Afterward, Sylvette the Owl reflects with her young guest on curiosity, wonder, and daring to venture out.',
      ],
      es: [
        '«¡Pluma, enséñame el mundo!» Al pronunciar esas palabras, un niño y su pluma mágica emprenden un gran viaje por llanuras nevadas y paisajes áridos al encuentro de lo desconocido.',
        'Narrado con delicadeza por Eveline Ménard, este cuento de creación muestra que hace falta valor para abrirse al mundo. Luego, Sylvette la lechuza invita a reflexionar sobre el asombro y la valentía de explorar.',
      ],
    },
    wisdomTheme: {
      fr: 'Courage d’explorer et ouverture au monde',
      en: 'Courage to explore & openness to the world',
      es: 'Valentía para explorar y apertura al mundo',
    },
    wisdomQuestion: {
      fr: 'Si une plume magique pouvait t’emporter n’importe où sur Terre, quel endroit voudrais-tu découvrir en premier ?',
      en: 'If a magic feather could carry you anywhere on Earth, what new place would you love to discover first?',
      es: 'Si una pluma mágica pudiera llevarte a cualquier lugar de la Tierra, ¿qué rincón te gustaría descubrir primero?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle poétique d’un enfant voguant dans les airs auprès d’une grande plume lumineuse entre montagnes enneigées et dunes dorées',
      en: 'Poetic cold-press watercolor illustration of a curious child soaring beside a giant shimmering feather above snowy plains and golden desert dunes',
      es: 'Ilustración en acuarela poética de un niño volando junto a una gran pluma luminosa entre llanuras nevadas y dunas doradas',
    },
    plateCaption: {
      fr: 'Planche 11 — L’envol de la plume magique entre neige et désert.',
      en: 'Plate 11 — Flight of the magic feather between snow and sand.',
      es: 'Lámina 11 — El vuelo de la pluma mágica entre la nieve y el desierto.',
    },
    storyteller: 'Eveline Ménard',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Eveline Ménard',
      en: 'Original tale created by Eveline Ménard',
      es: 'Cuento de creación original de Eveline Ménard',
    },
    searchQuery: 'La plume magique Eveline Menard',
  },
  {
    id: '12',
    slug: 'nino-samik',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale12,
    title: {
      fr: 'Niño Samik',
      en: 'Niño Samik',
      es: 'Niño Samik',
    },
    origin: {
      fr: 'Conte traditionnel équatorien · Raconté par Mireya Bayancela',
      en: 'Traditional Ecuadorian tale · Told by Mireya Bayancela',
      es: 'Cuento tradicional ecuatoriano · Narrado por Mireya Bayancela',
    },
    teaser: {
      fr: 'L’oiseau bleu qui venait chaque matin chanter à la fenêtre du jeune Samik a soudainement disparu, semant l’inquiétude dans tout le village.',
      en: 'The blue bird that came to sing at young Samik’s window every morning has suddenly vanished, leaving everyone deeply worried.',
      es: 'El pájaro azul que venía cada mañana a cantar a la ventana del pequeño Samik ha desaparecido de repente, preocupando a todos.',
    },
    summaryParagraphs: {
      fr: [
        'Chaque matin dans les montagnes d’Équateur, un merveilleux oiseau bleu vient chanter à la fenêtre du jeune Samik pour saluer le jour. Mais un matin, le chant se tait et l’oiseau ne revient plus, plongeant le garçon et son entourage dans l’inquiétude.',
        'Porté par la voix chaleureuse de Mireya Bayancela, ce conte traditionnel équatorien aborde avec délicatesse la liberté, l’attachement et le respect des êtres qu’on aime. Sylvette la chouette invite ensuite à réfléchir à la différence entre aimer et retenir.',
      ],
      en: [
        'Every morning in the mountains of Ecuador, a radiant blue songbird visits young Samik’s window to greet the sunrise. Yet one morning the melody falls silent and the bird disappears, leaving Samik and everyone around him anxious.',
        'Told with warmth and lyricism by Mireya Bayancela, this traditional Ecuadorian story gently explores love, freedom, and caring for living creatures. Sylvette the Owl then reflects on what it means to love someone while respecting their wings.',
      ],
      es: [
        'Cada mañana, en las montañas de Ecuador, un hermoso pájaro azul canta en la ventana del niño Samik para saludar el día. Pero una mañana el canto cesa y el pájaro desaparece, llenando de preocupación al pequeño y a los suyos.',
        'Narrado con calidez por Mireya Bayancela, este cuento tradicional ecuatoriano habla con ternura sobre el amor, la libertad y el respeto por la naturaleza. Al final, Sylvette invita a pensar en cómo cuidar sin encerrar.',
      ],
    },
    wisdomTheme: {
      fr: 'Liberté, attachement et respect',
      en: 'Freedom, love & respect',
      es: 'Libertad, afecto y respeto',
    },
    wisdomQuestion: {
      fr: 'Comment peut-on montrer qu’on aime un oiseau ou un ami tout en respectant sa liberté ?',
      en: 'How can we show we love a wild bird or a dear friend while still honoring their freedom?',
      es: '¿Cómo podemos demostrar cariño a un pájaro o a un amigo respetando siempre su libertad?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache andine du jeune Samik en poncho regardant par une fenêtre sculptée vers les montagnes et un oiseau bleu lumineux',
      en: 'Andean opaque gouache illustration of young Samik in a woven poncho gazing through a carved wooden window toward green mountains and a luminous blue songbird',
      es: 'Ilustración al gouache andino del niño Samik con poncho mirando por una ventana tallada hacia las montañas y un pájaro azul luminoso',
    },
    plateCaption: {
      fr: 'Planche 12 — À la fenêtre de Samik, le chant de l’oiseau bleu des Andes.',
      en: 'Plate 12 — At Samik’s window, the song of the Andean blue bird.',
      es: 'Lámina 12 — En la ventana de Samik, el canto del pájaro azul andino.',
    },
    storyteller: 'Mireya Bayancela',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel équatorien, version orale de Mireya Bayancela',
      en: 'Traditional Ecuadorian folktale, oral retelling by Mireya Bayancela',
      es: 'Cuento tradicional ecuatoriano, versión oral de Mireya Bayancela',
    },
    searchQuery: 'Nino Samik Mireya Bayancela',
  },
  {
    id: '13',
    slug: 'la-legende-du-petit-sapin',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.sapinP5,
    title: {
      fr: 'La légende du petit sapin',
      en: 'The Legend of the Little Fir Tree',
      es: 'La leyenda del pequeño abeto',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Sylvi Belleau',
      en: 'Traditional folktale · Told by Sylvi Belleau',
      es: 'Cuento tradicional · Narrado por Sylvi Belleau',
    },
    teaser: {
      fr: 'Au cœur de l’hiver, un petit oiseau blessé cherche refuge auprès des arbres de la forêt — jusqu’à rencontrer un humble sapin au grand cœur.',
      en: 'In the heart of winter, an injured little bird searches the forest for shelter—until it meets a humble fir tree with a generous heart.',
      es: 'En pleno invierno, un pajarito herido busca refugio entre los árboles del bosque hasta encontrar a un humilde abeto de gran corazón.',
    },
    summaryParagraphs: {
      fr: [
        'Lorsque le vent glacial d’hiver balaie la forêt, un petit oiseau à l’aile blessée demande l’hospitalité aux grands arbres orgueilleux, qui refusent de l’abriter. Seul un modeste petit sapin lui ouvre chaleureusement ses branches vertes pour le protéger du froid.',
        'Conté avec douceur par Sylvi Belleau, co-créatrice de la série, ce récit hivernal explique poétiquement pourquoi le sapin garde sa belle parure verte toute l’année. Un échange lumineux sur la générosité, l’accueil et la gratitude.',
      ],
      en: [
        'When icy winter winds sweep across the forest, a tiny bird with an injured wing asks the tall, proud trees for shelter, only to be turned away. Only a modest little fir tree opens its soft green boughs warmly to keep the bird safe from the frost.',
        'Told gently by series co-creator Sylvi Belleau, this winter legend poetically tells why evergreens stay bright green all year long—opening a warm dialogue on generosity, welcome, and gratitude.',
      ],
      es: [
        'Cuando el viento helado del invierno sopla en el bosque, un pajarito con el ala herida pide refugio a los árboles orgullosos, que se lo niegan. Solo un modesto abeto le abre con cariño sus ramas verdes para protegerlo del frío.',
        'Narrado con ternura por Sylvi Belleau, cocreadora de la serie, este relato poético celebra la generosidad, la hospitalidad y la gratitud.',
      ],
    },
    wisdomTheme: {
      fr: 'Générosité et accueil de l’autre',
      en: 'Generosity & welcoming others',
      es: 'Generosidad y hospitalidad',
    },
    wisdomQuestion: {
      fr: 'Pourquoi un petit geste d’accueil peut-il réchauffer tout un hiver ?',
      en: 'How can a single small gesture of welcome warm an entire winter?',
      es: '¿Cómo puede un pequeño gesto de hospitalidad dar calor a todo un invierno?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’un petit sapin enneigé abritant un oiseau rouge-gorge sous une étoile d’hiver',
      en: 'Illustrated storybook plate of a snow-dusted little fir tree sheltering a warm robin beneath a winter star',
      es: 'Lámina ilustrada de un pequeño abeto nevado protegiendo a un pajarito bajo una estrella invernal',
    },
    plateCaption: {
      fr: 'Planche 13 — Les branches hospitalières du petit sapin dans la nuit d’hiver.',
      en: 'Plate 13 — The welcoming boughs of the little fir tree in winter.',
      es: 'Lámina 13 — Las ramas hospitalarias del pequeño abeto en invierno.',
    },
    storyteller: 'Sylvi Belleau',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel hivernal, interprétation de Sylvi Belleau',
      en: 'Traditional winter legend, retold by Sylvi Belleau',
      es: 'Leyenda tradicional invernal, narrada por Sylvi Belleau',
    },
    searchQuery: 'La legende du petit sapin Sylvi Belleau',
  },
  {
    id: '14',
    slug: 'le-ciel-et-les-enfants',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.cielP4,
    title: {
      fr: 'Le ciel et les enfants',
      en: 'The Sky and the Children',
      es: 'El cielo y los niños',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Franck Sylvestre',
      en: 'Traditional folktale · Told by Franck Sylvestre',
      es: 'Cuento tradicional · Narrado por Franck Sylvestre',
    },
    teaser: {
      fr: 'Il y a très longtemps, le ciel était si bas que les adultes s’y cognaient la tête. Les enfants décident alors d’unir leurs forces et leurs bâtons.',
      en: 'Long ago, the sky hung so low that grown-ups bumped their heads against it—until the children joined forces with their wooden sticks.',
      es: 'Hace mucho tiempo, el cielo estaba tan bajo que los adultos se golpeaban la cabeza; entonces los niños unieron sus fuerzas y sus bastones.',
    },
    summaryParagraphs: {
      fr: [
        'Il y a très, très longtemps, le ciel pendait si bas au-dessus de la terre que les adultes devaient marcher courbés pour ne pas s’y cogner le front. Inquiets pour leur monde, les enfants rassemblent leurs bâtons et conjuguent leur imagination pour soulever le ciel tous ensemble.',
        'Porté par la voix puissante et rythmée de Franck Sylvestre, ce conte traditionnel célèbre la force de l’action collective et la sagesse des enfants. Sylvette la chouette invite ensuite à imaginer tout ce qu’on peut déplacer quand on agit à l’unisson.',
      ],
      en: [
        'Long, long ago, the sky hung so close to the ground that adults had to stoop just to avoid bumping their heads. Concerned for their world, the children gather their sticks and join forces, inventing a clever way to push the sky high overhead together.',
        'Carried by the rich, rhythmic voice of Franck Sylvestre, this traditional story honors teamwork and the bright ideas of children—followed by Sylvette’s playful reflection on what becomes possible when we act as one.',
      ],
      es: [
        'Hace muchísimo tiempo, el cielo estaba tan cerca del suelo que los adultos debían agacharse para no golpearse la cabeza. Decididos a cambiar las cosas, los niños reúnen sus bastones y unen su ingenio para elevar juntos el cielo.',
        'Narrado con fuerza y musicalidad por Franck Sylvestre, este cuento tradicional celebra el poder de la cooperación y la iniciativa infantil.',
      ],
    },
    wisdomTheme: {
      fr: 'Coopération et pouvoir d’agir ensemble',
      en: 'Cooperation & acting together',
      es: 'Cooperación y fuerza colectiva',
    },
    wisdomQuestion: {
      fr: 'Qu’est-ce qui devient possible lorsque plusieurs enfants unissent leurs idées et leurs forces ?',
      en: 'What becomes possible when children combine their ideas and work together?',
      es: '¿Qué se vuelve posible cuando varios niños unen sus ideas y sus esfuerzos?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’enfants unissant leurs longs bâtons pour soulever un ciel étoilé au-dessus des collines dorées',
      en: 'Illustrated storybook plate of children raising long wooden sticks together to lift a starry sky above warm savanna hills',
      es: 'Lámina ilustrada de niños levantando juntos sus bastones hacia un cielo estrellado sobre colinas doradas',
    },
    plateCaption: {
      fr: 'Planche 14 — Tous ensemble pour soulever le ciel plus haut.',
      en: 'Plate 14 — Lifting the sky higher together.',
      es: 'Lámina 14 — Elevando el cielo todos juntos.',
    },
    storyteller: 'Franck Sylvestre',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, interprétation de Franck Sylvestre',
      en: 'Traditional folktale, retold by Franck Sylvestre',
      es: 'Cuento tradicional, narrado por Franck Sylvestre',
    },
    searchQuery: 'Le ciel et les enfants Franck Sylvestre',
  },
  {
    id: '15',
    slug: 'maman-souris',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.sourisP1,
    title: {
      fr: 'Maman Souris',
      en: 'Mama Mouse',
      es: 'Mamá Ratona',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Myriame El Yamani',
      en: 'Traditional folktale · Told by Myriame El Yamani',
      es: 'Cuento tradicional · Narrado por Myriame El Yamani',
    },
    teaser: {
      fr: 'Comment veiller sur une ribambelle de 123 souriceaux espiègles quand le chat n’est pas loin ? Maman Souris ne manque pas d’astuce !',
      en: 'How do you keep track of 123 lively little mice when the cat is prowling nearby? Mama Mouse has plenty of clever tricks!',
      es: '¿Cómo cuidar a 123 ratoncitos traviesos cuando el gato anda cerca? ¡Mamá Ratona derrocha ingenio!',
    },
    summaryParagraphs: {
      fr: [
        'Un, deux, trois… jusqu’à cent vingt-trois petits souriceaux ! Débordée par sa joyeuse tribu qui trottine dans tous les recoins dès que le chat a le dos tourné, Maman Souris déploie des trésors de tendresse et de débrouillardise pour protéger tout son petit monde.',
        'Interprété avec vivacité et humour par Myriame El Yamani, ce conte traditionnel fait rire petits et grands tout en célébrant l’amour maternel et la vigilance en famille.',
      ],
      en: [
        'One, two, three… all the way to one hundred and twenty-three lively baby mice! Overwhelmed by her joyful brood scampering into every corner whenever the cat steps away, Mama Mouse calls on boundless warmth and cleverness to keep everyone safe.',
        'Performed with sparkling energy by Myriame El Yamani, this traditional tale delights listeners while celebrating family care, patience, and quick thinking.',
      ],
      es: [
        'Uno, dos, tres… ¡hasta ciento veintitrés ratoncitos! Rodeada por su inmensa familia que corretea por todas partes en cuanto el gato se distrae, Mamá Ratona despliega ingenio y ternura para proteger a todos sus pequeños.',
        'Narrado con brío y humor por Myriame El Yamani, este cuento tradicional celebra el amor familiar y la astucia cotidiana.',
      ],
    },
    wisdomTheme: {
      fr: 'Protection, entraide familiale et astuce',
      en: 'Care, family teamwork & cleverness',
      es: 'Protección, unión familiar e ingenio',
    },
    wisdomQuestion: {
      fr: 'Comment chacun peut-il aider sa famille quand il y a beaucoup de monde à la maison ?',
      en: 'How can everyone lend a hand when the whole family is busy together?',
      es: '¿Cómo puede ayudar cada uno en casa cuando hay muchas cosas por hacer en familia?',
    },
    imageAlt: {
      fr: 'Planche illustrée de Maman Souris en tablier entourée de ses nombreux petits souriceaux près d’une grande tasse en porcelaine',
      en: 'Illustrated storybook plate of Mama Mouse in an apron surrounded by playful little mice peeking from a giant porcelain teacup',
      es: 'Lámina ilustrada de Mamá Ratona con delantal rodeada de sus pequeños ratoncitos junto a una gran taza de porcelana',
    },
    plateCaption: {
      fr: 'Planche 15 — La joyeuse ribambelle de Maman Souris.',
      en: 'Plate 15 — Mama Mouse and her lively brood.',
      es: 'Lámina 15 — La alegre familia de Mamá Ratona.',
    },
    storyteller: 'Myriame El Yamani',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Myriame El Yamani',
      en: 'Traditional folktale, oral retelling by Myriame El Yamani',
      es: 'Cuento tradicional, versión oral de Myriame El Yamani',
    },
    searchQuery: 'Maman Souris Myriame El Yamani',
  },
  {
    id: '16',
    slug: 'la-petite-moufette',
    category: 'creation',
    durationMinutes: 12,
    image: STORY_IMAGES.moufetteP1,
    title: {
      fr: 'La petite moufette',
      en: 'The Little Skunk',
      es: 'La pequeña mofeta',
    },
    origin: {
      fr: 'Conte de création québécois · Le Père Garneau',
      en: 'Original Québec tale · Le Père Garneau',
      es: 'Cuento de creación quebequense · Le Père Garneau',
    },
    teaser: {
      fr: 'Pour rassurer sa grand-maman qui voit et entend de moins en moins bien, Sophia la petite moufette part demander conseil à Maman Nature.',
      en: 'To reassure her grandmother whose eyes and ears are growing dim, Sophia the little skunk sets off to find Mother Nature.',
      es: 'Para tranquilizar a su abuela, que ve y oye cada vez menos, la pequeña mofeta Sophia parte en busca de la Madre Naturaleza.',
    },
    summaryParagraphs: {
      fr: [
        'Sophia la petite moufette aime tendrement sa grand-maman, qui voit de moins en moins clair et entend de moins en moins bien, mais qui tient absolument à veiller sur elle. Pour la rassurer sans perdre sa liberté de jouer, Sophia suit son flair et part à la rencontre de Maman Nature.',
        'Raconté avec une chaleur malicieuse par Le Père Garneau, ce conte de création célèbre le lien tendre entre grands-parents et petits-enfants — et révèle avec humour pourquoi les moufettes possèdent un talent si unique !',
      ],
      en: [
        'Sophia the little skunk adores her grandmother, whose sight and hearing are fading yet who insists on keeping a protective eye on her granddaughter. Wanting to reassure her wholeheartedly, Sophia follows her keen nose into the woods to ask Mother Nature for help.',
        'Told with warm humor by Le Père Garneau, this original Québec tale honors the tender bond across generations and playfully celebrates what makes every creature unique.',
      ],
      es: [
        'Sophia la mofeta quiere muchísimo a su abuela, que cada vez ve y oye menos pero desea protegerla a toda costa. Para tranquilizarla, Sophia confía en su olfato y sale al bosque en busca de la Madre Naturaleza.',
        'Narrado con calidez y gracia por Le Père Garneau, este cuento de creación celebra el cariño entre generaciones y el valor de las cualidades únicas.',
      ],
    },
    wisdomTheme: {
      fr: 'Tendresse intergénérationnelle et singularité',
      en: 'Intergenerational love & uniqueness',
      es: 'Cariño entre generaciones y singularidad',
    },
    wisdomQuestion: {
      fr: 'Comment peut-on rassurer les personnes qu’on aime tout en restant fidèle à qui l’on est ?',
      en: 'How can we reassure the people we love while staying true to who we are?',
      es: '¿Cómo podemos dar tranquilidad a quienes queremos sin dejar de ser nosotros mismos?',
    },
    imageAlt: {
      fr: 'Planche illustrée de Sophia la petite moufette dans un bois de bouleaux dorés s’approchant de la silhouette lumineuse de Maman Nature',
      en: 'Illustrated storybook plate of little skunk Sophia in an autumn birch wood approaching the glowing figure of Mother Nature',
      es: 'Lámina ilustrada de la pequeña mofeta Sophia en un bosque de abedules dorados acercándose a la Madre Naturaleza',
    },
    plateCaption: {
      fr: 'Planche 16 — Sophia la moufette à la rencontre de Maman Nature.',
      en: 'Plate 16 — Sophia the little skunk meeting Mother Nature.',
      es: 'Lámina 16 — Sophia la mofeta al encuentro de la Madre Naturaleza.',
    },
    storyteller: 'Le Père Garneau',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Le Père Garneau',
      en: 'Original tale created by Le Père Garneau',
      es: 'Cuento de creación original de Le Père Garneau',
    },
    searchQuery: 'La petite moufette Pere Garneau',
  },
  {
    id: '17',
    slug: 'les-gardeurs-de-secrets',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.secretsP1,
    title: {
      fr: 'Les gardeurs de secrets',
      en: 'The Keepers of Secrets',
      es: 'Los guardianes de secretos',
    },
    origin: {
      fr: 'Conte traditionnel de l’Île de la Tortue · Daniel Richer',
      en: 'Traditional Turtle Island tale · Daniel Richer',
      es: 'Cuento tradicional de la Isla de la Tortuga · Daniel Richer',
    },
    teaser: {
      fr: 'Avec la grenouille, le poisson et l’arc-en-ciel, P’tit loup rassemble dans son sac magique un secret multicolore pour faire sourire les cœurs.',
      en: 'With help from the frog, the fish, and the rainbow, Little Wolf gathers a multicolored secret in his magic pouch to brighten every heart.',
      es: 'Con ayuda de la rana, el pez y el arcoíris, Lobito reúne en su bolsa mágica un secreto multicolor para alegrar los corazones.',
    },
    summaryParagraphs: {
      fr: [
        'P’tit loup parcourt la forêt pour préparer une surprise destinée aux adultes et aux enfants de l’Île de la Tortue. Avec la complicité de la grenouille, du poisson et de l’arc-en-ciel, il rassemble dans son sac magique un précieux secret multicolore capable de faire sourire les cœurs.',
        'Porté par la parole chaleureuse et imagée de Daniel Richer, ce récit traditionnel célèbre l’harmonie avec la nature, la confiance et la joie d’offrir une surprise bienveillante.',
      ],
      en: [
        'Little Wolf wanders through the woods preparing a special surprise for the grown-ups and children of Turtle Island. With help from the frog, the river fish, and the rainbow, he gathers a radiant multicolored secret inside his pouch to make hearts smile.',
        'Shared with warmth and wonder by Daniel Richer, this traditional tale honors harmony with nature, trust, and the joy of giving.',
      ],
      es: [
        'Lobito recorre el bosque preparando una sorpresa para los habitantes de la Isla de la Tortuga. Con la ayuda de la rana, el pez y el arcoíris, guarda en su bolsa mágica un secreto multicolor para hacer sonreír a los corazones.',
        'Narrado con calidez por Daniel Richer, este relato tradicional celebra la armonía con la naturaleza, la confianza y la alegría de compartir.',
      ],
    },
    wisdomTheme: {
      fr: 'Confiance, joie et lien à la nature',
      en: 'Trust, joy & connection with nature',
      es: 'Confianza, alegría y vínculo con la naturaleza',
    },
    wisdomQuestion: {
      fr: 'Quelle est la différence entre un beau secret qui fait plaisir et un secret qui pèse trop lourd ?',
      en: 'What is the difference between a joyful surprise secret and a secret that feels too heavy to keep alone?',
      es: '¿Cuál es la diferencia entre un secreto bonito que da alegría y uno que pesa demasiado?',
    },
    imageAlt: {
      fr: 'Planche illustrée de P’tit loup au bord d’une rivière sous un arc-en-ciel avec son sac lumineux, un poisson bondissant et une grenouille',
      en: 'Illustrated storybook plate of Little Wolf by a misty river beneath a glowing rainbow carrying his magic pouch beside a leaping fish and frog',
      es: 'Lámina ilustrada de Lobito junto al río bajo un arcoíris con su bolsa luminosa, un pez y una rana',
    },
    plateCaption: {
      fr: 'Planche 17 — Le secret multicolore de P’tit loup sur l’Île de la Tortue.',
      en: 'Plate 17 — Little Wolf’s multicolored secret on Turtle Island.',
      es: 'Lámina 17 — El secreto multicolor de Lobito en la Isla de la Tortuga.',
    },
    storyteller: 'Daniel Richer',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, interprétation de Daniel Richer',
      en: 'Traditional tale, retold by Daniel Richer',
      es: 'Cuento tradicional, narrado por Daniel Richer',
    },
    searchQuery: 'Les gardeurs de secrets Daniel Richer',
  },
  {
    id: '18',
    slug: 'le-crapaud-et-simbi',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.simbiP1,
    title: {
      fr: 'Le crapaud et Simbi',
      en: 'The Toad and Simbi',
      es: 'El sapo y Simbi',
    },
    origin: {
      fr: 'Conte traditionnel haïtien · Raconté par Djennie Laguerre',
      en: 'Traditional Haitian folktale · Told by Djennie Laguerre',
      es: 'Cuento tradicional haitiano · Narrado por Djennie Laguerre',
    },
    teaser: {
      fr: 'Exaspéré par le vacarme des animaux près de la rivière, Monsieur Crapaud subtilise la clef magique de Simbi, la sirène des eaux.',
      en: 'Annoyed by the lively chatter at the river, Mister Toad steals the magic key of Simbi, spirit of the waters—without thinking of the consequences.',
      es: 'Molesto por el bullicio junto al río, el Señor Sapo esconde la llave mágica de Simbi, la sirena de las aguas, sin medir las consecuencias.',
    },
    summaryParagraphs: {
      fr: [
        'Monsieur Crapaud adore le silence et ses longues siestes. Agacé par les rires et les jeux des animaux qui viennent s’abreuver à la rivière, il s’empare en cachette de la clef magique de Simbi, la sirène des eaux — sans songer que priver la forêt d’eau met tout le monde en péril.',
        'Animé par la verve musicale de Djennie Laguerre, ce conte traditionnel explore l’égoïsme, le partage des ressources communes et l’art de vivre ensemble malgré nos différences.',
      ],
      en: [
        'Mister Toad treasures silence and long afternoon naps. Irritated by the laughter of animals gathering at the river to drink and play, he secretly steals the magic key of Simbi, guardian of the waters—never pausing to consider what happens when the river stops flowing.',
        'Told with musical warmth by Djennie Laguerre, this traditional Haitian tale explores sharing vital resources and learning to live peacefully alongside our neighbors.',
      ],
      es: [
        'El Señor Sapo adora el silencio y sus siestas. Harto de las risas de los animales que acuden al río, roba a escondidas la llave mágica de Simbi, guardiana de las aguas, sin pensar en el daño que causa a todo el bosque.',
        'Narrado con musicalidad por Djennie Laguerre, este cuento tradicional reflexiona sobre compartir los bienes comunes y convivir en armonía.',
      ],
    },
    wisdomTheme: {
      fr: 'Partage des ressources et vivre-ensemble',
      en: 'Sharing common resources & coexistence',
      es: 'Compartir los recursos y convivencia',
    },
    wisdomQuestion: {
      fr: 'Comment trouver un équilibre entre notre besoin de calme et le droit des autres de profiter de la nature ?',
      en: 'How can we balance our need for quiet with everyone else’s right to enjoy nature too?',
      es: '¿Cómo encontrar un equilibrio entre nuestra necesidad de calma y el derecho de todos a disfrutar la naturaleza?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’un crapaud bougon sur un rocher près d’une rivière tropicale éclairée par la lune et de la clef dorée magique de Simbi',
      en: 'Illustrated storybook plate of a grumpy toad on a mossy river rock beside Simbi’s glowing golden key under a tropical moon',
      es: 'Lámina ilustrada de un sapo gruñón junto a un río tropical iluminado por la luna y la llave dorada mágica de Simbi',
    },
    plateCaption: {
      fr: 'Planche 18 — Monsieur Crapaud et la clef dorée de Simbi.',
      en: 'Plate 18 — Mister Toad and Simbi’s golden water key.',
      es: 'Lámina 18 — El Señor Sapo y la llave dorada de Simbi.',
    },
    storyteller: 'Djennie Laguerre',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Djennie Laguerre',
      en: 'Traditional Haitian folktale, oral retelling by Djennie Laguerre',
      es: 'Cuento tradicional haitiano, versión oral de Djennie Laguerre',
    },
    searchQuery: 'Le crapaud et Simbi Djennie Laguerre',
  },
  {
    id: '19',
    slug: 'les-trois-haches',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.hachesP5,
    title: {
      fr: 'Les trois haches',
      en: 'The Three Axes',
      es: 'Las tres hachas',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Marylyn Peringer',
      en: 'Traditional folktale · Told by Marylyn Peringer',
      es: 'Cuento tradicional · Narrado por Marylyn Peringer',
    },
    teaser: {
      fr: 'Lorsqu’un brave bûcheron laisse tomber sa hache dans la mer, une sirène bienveillante met sa sincérité à l’épreuve parmi des trésors d’or et d’argent.',
      en: 'When an honest woodcutter drops his axe into the sea, a kind mermaid tests his truthfulness with treasures of gold and silver.',
      es: 'Cuando un humilde leñador pierde su hacha en el mar, una sirena bondadosa pone a prueba su sinceridad entre tesoros de oro y plata.',
    },
    summaryParagraphs: {
      fr: [
        'Un brave bûcheron laisse accidentellement échapper sa modeste hache de fer dans les flots profonds de la mer. Incapable de la repêcher, il reçoit l’aide d’une sirène bienveillante qui plonge et lui présente tour à tour une hache d’or, une hache d’argent, puis son simple outil usé.',
        'Interprété avec finesse par Marylyn Peringer, ce grand classique de la tradition orale met en lumière la beauté de l’honnêteté et du contentement — prolongé par les questions malicieuses de Sylvette la chouette.',
      ],
      en: [
        'An honest woodcutter accidentally drops his trusty iron axe into the deep sea. Unable to retrieve it, he receives help from a benevolent mermaid who dives below and offers him a gleaming golden axe, then a silver one, before holding up his plain worn tool.',
        'Told with grace by Marylyn Peringer, this timeless folktale illuminates honesty, fairness, and appreciating what is truly ours.',
      ],
      es: [
        'Un buen leñador deja caer sin querer su humilde hacha de hierro al fondo del mar. Una sirena bondadosa acude en su ayuda y le ofrece primero un hacha de oro y luego una de plata para poner a prueba su honradez.',
        'Narrado con delicadeza por Marylyn Peringer, este relato clásico resalta la belleza de la sinceridad y la justicia.',
      ],
    },
    wisdomTheme: {
      fr: 'Honnêteté et justice',
      en: 'Honesty & fairness',
      es: 'Honestidad y justicia',
    },
    wisdomQuestion: {
      fr: 'Pourquoi est-ce parfois difficile de dire la vérité quand on nous propose quelque chose de très brillant ?',
      en: 'Why can it feel tricky to tell the truth when something shiny and tempting is offered instead?',
      es: '¿Por qué cuesta a veces decir la verdad cuando nos tientan con algo muy brillante?',
    },
    imageAlt: {
      fr: 'Planche illustrée de trois haches en fer, en argent et en or émergeant des vagues émeraude devant un quai en bois',
      en: 'Illustrated storybook plate of iron, silver, and golden axes rising above emerald coastal waves before a rustic wooden pier',
      es: 'Lámina ilustrada de tres hachas de hierro, plata y oro surgiendo sobre olas esmeralda frente a un muelle de madera',
    },
    plateCaption: {
      fr: 'Planche 19 — Fer, argent et or : l’épreuve des trois haches.',
      en: 'Plate 19 — Iron, silver, and gold: the test of the three axes.',
      es: 'Lámina 19 — Hierro, plata y oro: la prueba de las tres hachas.',
    },
    storyteller: 'Marylyn Peringer',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, interprétation de Marylyn Peringer',
      en: 'Traditional folktale, retold by Marylyn Peringer',
      es: 'Cuento tradicional, narrado por Marylyn Peringer',
    },
    searchQuery: 'Les trois haches Marylyn Peringer',
  },
  {
    id: '20',
    slug: 'castor-a-perdu-sa-maison',
    category: 'creation',
    durationMinutes: 11,
    image: STORY_IMAGES.castorP1,
    title: {
      fr: 'Castor a perdu sa maison',
      en: 'Beaver Lost His Home',
      es: 'Castor perdió su casa',
    },
    origin: {
      fr: 'Conte de création franco-ontarien · Alexandre Matte',
      en: 'Original Franco-Ontarian tale · Alexandre Matte',
      es: 'Cuento de creación franco-ontariano · Alexandre Matte',
    },
    teaser: {
      fr: 'Après trois jours de dur labeur, un terrible orage emporte le barrage de Castor. L’orignal, le lapin puis la tortue sauront-ils lui redonner le courage de rebâtir ?',
      en: 'After three days of hard work, a sudden storm sweeps away Beaver’s dam. Will Moose, Rabbit, and Turtle help him find the courage to rebuild?',
      es: 'Tras tres días de arduo trabajo, una tormenta arrastra el dique de Castor. ¿Podrán el alce, el conejo y la tortuga devolverle el ánimo para reconstruir?',
    },
    summaryParagraphs: {
      fr: [
        'Après trois jours entiers à bâtir solidement son barrage sur la rivière, Castor voit un terrible orage emporter toute sa maison en quelques instants. Dévasté, il pleure toute la journée ; tour à tour, un orignal, un lapin puis une patiente tortue viennent lui offrir leur aide pour tout reconstruire.',
        'Créé et raconté avec empathie par Alexandre Matte, ce conte de la série Petites sagesses aborde la résilience, le droit à la tristesse et la force de l’entraide lorsqu’il faut retrouver le courage de recommencer.',
      ],
      en: [
        'After three full days of building his sturdy dam-lodge on the river, Beaver watches a fierce storm sweep his entire home away in moments. Heartbroken, he cries all day long—until a moose, a rabbit, and a patient turtle each arrive to offer their help.',
        'Created and told with warmth by Alexandre Matte, this Petites sagesses story explores resilience, welcoming sadness, and how accepting helping hands gives us the courage to start again.',
      ],
      es: [
        'Tras tres días enteros construyendo su dique en el río, Castor ve cómo una terrible tormenta arrastra toda su casa en unos instantes. Desconsolado, llora todo el día mientras un alce, un conejo y una paciente tortuga acuden uno tras otro a ofrecerle ayuda.',
        'Creado y narrado con empatía por Alexandre Matte, este relato celebra la resiliencia, el valor de las emociones y la fuerza de la ayuda mutua para volver a empezar.',
      ],
    },
    wisdomTheme: {
      fr: 'Résilience, entraide et persévérance',
      en: 'Resilience, helping hands & perseverance',
      es: 'Resiliencia, ayuda mutua y perseverancia',
    },
    wisdomQuestion: {
      fr: 'Quand quelque chose que tu as construit se brise, qu’est-ce qui t’aide à accepter l’aide des autres et à retrouver l’envie de recommencer ?',
      en: 'When something you worked hard to build falls apart, what helps you accept a friend’s help and try again?',
      es: 'Cuando algo que construiste con esfuerzo se rompe, ¿qué te ayuda a aceptar la ayuda de tus amigos y volver a intentarlo?',
    },
    imageAlt: {
      fr: 'Illustration de style autochtone du Québec montrant Castor fier de poser la dernière branche sur son barrage au bord de la rivière',
      en: 'Quebec Indigenous Woodland-style illustration of Beaver proudly placing the final leafy branch on his river dam',
      es: 'Ilustración de estilo indígena de Quebec de Castor colocando orgulloso la última rama sobre su dique en el río',
    },
    plateCaption: {
      fr: 'Planche 20 — Après l’orage, Castor retrouve le courage de rebâtir avec ses amis.',
      en: 'Plate 20 — After the storm, Beaver finds the courage to rebuild with his friends.',
      es: 'Lámina 20 — Tras la tormenta, Castor recupera el valor para reconstruir con sus amigos.',
    },
    storyteller: 'Alexandre Matte',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Alexandre Matte (vidéo YouTube Petites sagesses)',
      en: 'Original tale created by Alexandre Matte (Petites sagesses YouTube episode)',
      es: 'Cuento de creación original de Alexandre Matte (episodio de YouTube Petites sagesses)',
    },
    searchQuery: 'Castor a perdu sa maison Alexandre Matte',
  },
  {
    id: '21',
    slug: 'le-petit-coq-et-le-sultan',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale21,
    title: {
      fr: 'Le petit coq et le sultan',
      en: 'The Little Rooster and the Sultan',
      es: 'El gallito y el sultán',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Stéphanie Bénéteau',
      en: 'Traditional folktale · Told by Stéphanie Bénéteau',
      es: 'Cuento tradicional · Narrado por Stéphanie Bénéteau',
    },
    teaser: {
      fr: 'Perché à la fenêtre du palais, un petit coq intrépide réclame haut et fort son trésor injustement confisqué par le puissant sultan.',
      en: 'Perched on the palace windowsill, a fearless little rooster loudly demands the treasure unfairly taken by the mighty sultan.',
      es: 'Posado en la ventana del palacio, un valiente gallito reclama sin miedo el tesoro que le arrebató el poderoso sultán.',
    },
    summaryParagraphs: {
      fr: [
        'À la fenêtre du somptueux palais, un petit coq refuse de se taire : il réclame haut et fort la pièce d’or qui lui a été injustement prise par le puissant sultan. Même lorsque les gardes tentent de l’écarter, sa voix opiniâtre finit toujours par revenir chanter la justice.',
        'Porté par l’énergie vibrante de Stéphanie Bénéteau, ce conte traditionnel savoureux rappelle que même le plus petit peut défendre ce qui est juste avec détermination et esprit.',
      ],
      en: [
        'Right outside the grand palace window, a fearless little rooster refuses to stay quiet: he loudly reclaims the shiny treasure unfairly taken by the mighty sultan. Even when the palace guards try to silence him, his brave voice keeps returning for justice.',
        'Told with lively spirit by Stéphanie Bénéteau, this classic folktale shows that even the smallest voice can stand up for fairness with wit and persistence.',
      ],
      es: [
        'En la ventana del lujoso palacio, un gallito intrépido reclama a viva voz el tesoro que el poderoso sultán le quitó injustamente. Aunque los guardias intenten silenciarlo, su voz valiente siempre regresa en busca de justicia.',
        'Narrado con brío por Stéphanie Bénéteau, este cuento tradicional demuestra que hasta la voz más pequeña puede defender lo justo.',
      ],
    },
    wisdomTheme: {
      fr: 'Courage, justice et persévérance',
      en: 'Courage, justice & persistence',
      es: 'Valentía, justicia y constancia',
    },
    wisdomQuestion: {
      fr: 'Comment peut-on défendre ce qui est juste lorsqu’on se trouve devant quelqu’un de plus grand ou de plus puissant ?',
      en: 'How can we stand up for what is fair when facing someone bigger or more powerful?',
      es: '¿Cómo podemos defender lo que es justo frente a alguien más grande o poderoso?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’un petit coq fier chantant sur le rebord d’une fenêtre ornée du palais doré du sultan',
      en: 'Illustrated storybook plate of a fearless crimson rooster crowing proudly on an ornate windowsill of the sultan’s golden palace',
      es: 'Lámina ilustrada de un gallito valiente cantando en el alféizar de una ventana del palacio dorado del sultán',
    },
    plateCaption: {
      fr: 'Planche 21 — Le chant intrépide du petit coq au palais du sultan.',
      en: 'Plate 21 — The fearless crow of the little rooster at the palace.',
      es: 'Lámina 21 — El canto intrépido del gallito ante el palacio del sultán.',
    },
    storyteller: 'Stéphanie Bénéteau',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Stéphanie Bénéteau',
      en: 'Traditional folktale, oral retelling by Stéphanie Bénéteau',
      es: 'Cuento tradicional, versión oral de Stéphanie Bénéteau',
    },
    searchQuery: 'Le petit coq et le sultan Stephanie Beneteau',
  },
  {
    id: '22',
    slug: 'les-herons-et-la-tortue',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale22,
    title: {
      fr: 'Les hérons et la tortue',
      en: 'The Herons and the Turtle',
      es: 'Las garzas y la tortuga',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Steven SLAB',
      en: 'Traditional folktale · Told by Steven SLAB',
      es: 'Cuento tradicional · Narrado por Steven SLAB',
    },
    teaser: {
      fr: 'Quand la sécheresse vide le marais, les hérons Schlick et Schlack imaginent un plan aérien pour emmener leur vieille amie la tortue Boubou.',
      en: 'When heat dries up the marsh, herons Schlick and Schlack hatch a sky-high plan to carry their old friend Boubou the turtle north.',
      es: 'Cuando la sequía vacía el pantano, las garzas Schlick y Schlack idean un plan aéreo para llevar consigo a su amiga la tortuga Boubou.',
    },
    summaryParagraphs: {
      fr: [
        'Sous une chaleur torride, le marais s’assèche et les hérons Schlick et Schlack doivent migrer vers le nord. Refusant d’abandonner leur vieille amie Boubou la tortue serpentine, ils inventent un stratagème ingénieux pour la faire voler avec eux — à une condition toute simple : garder le bec fermé !',
        'Interprété avec rythme et malice par Steven SLAB, ce conte traditionnel savoureux célèbre la loyauté entre amis et invite à réfléchir à la maîtrise de soi et à l’écoute.',
      ],
      en: [
        'Under a scorching sun, the marsh begins to dry up, forcing herons Schlick and Schlack to fly north. Determined not to leave their old friend Boubou the snapping turtle behind, they devise an ingenious airborne plan—with one crucial rule: hold tight and stay quiet!',
        'Performed with playful rhythm by Steven SLAB, this classic folktale celebrates true friendship while sparking fun reflections on self-control and listening carefully.',
      ],
      es: [
        'Bajo un calor intenso, el pantano se seca y las garzas Schlick y Schlack deben migrar hacia el norte. Sin querer dejar atrás a su amiga la tortuga Boubou, inventan una astuta manera de llevarla volando con ellas.',
        'Narrado con ritmo y chispa por Steven SLAB, este cuento tradicional celebra la lealtad entre amigos y el valor de la prudencia.',
      ],
    },
    wisdomTheme: {
      fr: 'Amitié fidèle et maîtrise de soi',
      en: 'Loyal friendship & self-control',
      es: 'Amistad leal y prudencia',
    },
    wisdomQuestion: {
      fr: 'Est-ce parfois difficile de résister à l’envie de parler quand on est très fier d’un exploit ?',
      en: 'Why can it be so hard to stay quiet when we feel really proud of something exciting?',
      es: '¿Por qué cuesta tanto guardar silencio cuando estamos muy orgullosos de una hazaña?',
    },
    imageAlt: {
      fr: 'Planche illustrée de deux grands hérons bleus transportant dans les airs la tortue Boubou agrippée à une branche au coucher du soleil',
      en: 'Illustrated storybook plate of two blue herons flying across a golden sunset carrying Boubou the turtle gripping a branch between them',
      es: 'Lámina ilustrada de dos garzas azules volando al atardecer mientras llevan a la tortuga Boubou sujeta a una rama',
    },
    plateCaption: {
      fr: 'Planche 22 — L’envolée de Schlick, Schlack et de la tortue Boubou.',
      en: 'Plate 22 — Schlick, Schlack, and Boubou taking flight.',
      es: 'Lámina 22 — El vuelo de Schlick, Schlack y la tortuga Boubou.',
    },
    storyteller: 'Steven SLAB',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, adaptation orale de Steven SLAB',
      en: 'Traditional folktale, oral adaptation by Steven SLAB',
      es: 'Cuento tradicional, adaptación oral de Steven SLAB',
    },
    searchQuery: 'Les herons et la tortue Steven SLAB',
  },
  {
    id: '23',
    slug: 'ti-jean-et-l-arbre-des-voeux',
    category: 'traditional',
    durationMinutes: 13,
    image: STORY_IMAGES.tale23,
    title: {
      fr: 'Ti-Jean et l’arbre des vœux',
      en: 'Ti-Jean and the Wishing Tree',
      es: 'Ti-Jean y el árbol de los deseos',
    },
    origin: {
      fr: 'Conte traditionnel francophone · Raconté par Judith Patouma',
      en: 'Francophone traditional tale · Told by Judith Patouma',
      es: 'Cuento tradicional francófono · Narrado por Judith Patouma',
    },
    teaser: {
      fr: 'L’arbre des vœux existe-t-il vraiment ou n’est-il qu’une légende ? Curieux et tenace, Ti-Jean prend la route pour le découvrir.',
      en: 'Does the wishing tree truly exist, or is it only a legend? Curious and determined, Ti-Jean sets out down the road to find out.',
      es: '¿Existe de verdad el árbol de los deseos o es solo una leyenda? Curioso y decidido, Ti-Jean emprende el camino para averiguarlo.',
    },
    summaryParagraphs: {
      fr: [
        'L’arbre des vœux existe-t-il vraiment au fond des bois, ou n’est-il qu’une belle histoire qu’on raconte le soir ? Bien décidé à en avoir le cœur net, le jeune Ti-Jean prépare son baluchon et se lance sur les sentiers à la recherche de cet arbre merveilleux.',
        'Conté avec poésie par Judith Patouma, ce récit initiatique célèbre l’espérance, la persévérance et la façon dont nos souhaits les plus sincères nous transforment en chemin.',
      ],
      en: [
        'Does the magical wishing tree really stand deep in the forest, or is it only an old fireside legend? Determined to discover the truth for himself, young Ti-Jean packs his knapsack and heads down the winding road.',
        'Told with warmth and poetic grace by Judith Patouma, this classic quest explores hope, perseverance, and how our truest wishes shape us along the journey.',
      ],
      es: [
        '¿Existe realmente el árbol de los deseos en lo profundo del bosque o es solo una leyenda? Decidido a descubrirlo, el joven Ti-Jean prepara su hatillo y se pone en marcha.',
        'Narrado con poesía por Judith Patouma, este relato iniciático aborda la esperanza, la perseverancia y el sentido de nuestros deseos.',
      ],
    },
    wisdomTheme: {
      fr: 'Espoir, quête et persévérance',
      en: 'Hope, curiosity & perseverance',
      es: 'Esperanza, búsqueda y perseverancia',
    },
    wisdomQuestion: {
      fr: 'Si tu trouvais l’arbre des vœux, quel souhait ferais-tu pour toi… et lequel ferais-tu pour les autres ?',
      en: 'If you found the wishing tree, what wish would you make for yourself—and what wish would you make for others?',
      es: 'Si encontraras el árbol de los deseos, ¿qué deseo pedirías para ti y cuál para los demás?',
    },
    imageAlt: {
      fr: 'Planche illustrée de Ti-Jean contemplant au sommet d’une colline un grand arbre des vœux illuminé de rubans dorés',
      en: 'Illustrated storybook plate of young Ti-Jean looking up at a glowing wishing tree draped in golden ribbons atop a twilight hill',
      es: 'Lámina ilustrada de Ti-Jean contemplando un gran árbol de los deseos iluminado con cintas doradas en la cima de una colina',
    },
    plateCaption: {
      fr: 'Planche 23 — Ti-Jean devant l’arbre des vœux au crépuscule.',
      en: 'Plate 23 — Ti-Jean before the wishing tree at twilight.',
      es: 'Lámina 23 — Ti-Jean frente al árbol de los deseos al atardecer.',
    },
    storyteller: 'Judith Patouma',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel de Ti-Jean, interprétation de Judith Patouma',
      en: 'Traditional Ti-Jean folktale, retold by Judith Patouma',
      es: 'Cuento tradicional de Ti-Jean, narrado por Judith Patouma',
    },
    searchQuery: 'Ti-Jean et l arbre des voeux Judith Patouma',
  },
  {
    id: '24',
    slug: 'bonnie-le-papillon',
    category: 'creation',
    durationMinutes: 11,
    image: STORY_IMAGES.tale24,
    title: {
      fr: 'Bonnie le papillon',
      en: 'Bonnie the Butterfly',
      es: 'Bonnie la mariposa',
    },
    origin: {
      fr: 'Conte de création acadien · Sheila LeBlanc',
      en: 'Original Acadian tale · Sheila LeBlanc',
      es: 'Cuento de creación acadiano · Sheila LeBlanc',
    },
    teaser: {
      fr: 'Au fil des saisons et des fleurs d’Acadie, Bonnie le papillon découvre la beauté de la transformation et sa place unique dans la nature.',
      en: 'Across blooming Acadian meadows, Bonnie the butterfly discovers the gentle wonder of transformation and finding her place in the world.',
      es: 'Entre las praderas floridas de Acadia, Bonnie la mariposa descubre la belleza de transformarse y encontrar su lugar en la naturaleza.',
    },
    summaryParagraphs: {
      fr: [
        'Au cœur des prairies fleuries, Bonnie le papillon s’éveille au monde et apprivoise peu à peu ses ailes lumineuses. À travers ses rencontres et ses envolées, elle découvre que grandir et se transformer demande parfois de la patience et de la confiance.',
        'Raconté avec la douceur chaleureuse de la conteuse acadienne Sheila LeBlanc, ce conte de création célèbre l’acceptation de soi, la légèreté et l’émerveillement devant le vivant.',
      ],
      en: [
        'Amid sunlit wildflower meadows, Bonnie the butterfly awakens to the world and learns to trust her bright wings. Through gentle encounters along the breeze, she discovers that growing and changing calls for patience and self-belief.',
        'Told with heartfelt warmth by Acadian storyteller Sheila LeBlanc, this original tale celebrates transformation, self-acceptance, and wonder in nature.',
      ],
      es: [
        'Entre praderas llenas de flores, Bonnie la mariposa despierta al mundo y aprende a confiar en sus alas luminosas. En su recorrido descubre que crecer y cambiar requiere paciencia y confianza.',
        'Narrado con calidez por la narradora acadiana Sheila LeBlanc, este cuento de creación celebra la transformación y la aceptación de uno mismo.',
      ],
    },
    wisdomTheme: {
      fr: 'Transformation et confiance en soi',
      en: 'Transformation & self-confidence',
      es: 'Transformación y confianza en uno mismo',
    },
    wisdomQuestion: {
      fr: 'Comment se sent-on lorsqu’on change en grandissant, et qu’est-ce qui rend chaque étape précieuse ?',
      en: 'How does it feel to change as we grow up, and what makes every stage special?',
      es: '¿Cómo se siente cambiar al crecer y qué hace valiosa cada etapa?',
    },
    imageAlt: {
      fr: 'Planche illustrée de Bonnie le papillon aux ailes dorées et turquoise volant au-dessus d’une prairie de lupins ensoleillée',
      en: 'Illustrated storybook plate of radiant butterfly Bonnie fluttering with golden and turquoise wings above a sunlit meadow of wild lupines',
      es: 'Lámina ilustrada de Bonnie la mariposa con alas doradas y turquesas volando sobre una pradera soleada de flores silvestres',
    },
    plateCaption: {
      fr: 'Planche 24 — L’envol de Bonnie au-dessus des prairies en fleurs.',
      en: 'Plate 24 — Bonnie taking wing above the blooming meadows.',
      es: 'Lámina 24 — El vuelo de Bonnie sobre las praderas en flor.',
    },
    storyteller: 'Sheila LeBlanc',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Sheila LeBlanc',
      en: 'Original tale created by Sheila LeBlanc',
      es: 'Cuento de creación original de Sheila LeBlanc',
    },
    searchQuery: 'Bonnie le papillon Sheila LeBlanc',
  },
  {
    id: '25',
    slug: 'le-bossu',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale25,
    title: {
      fr: 'Le Bossu',
      en: 'The Hunchback',
      es: 'El jorobado',
    },
    origin: {
      fr: 'Conte traditionnel acadien · Raconté par Clara Dugas',
      en: 'Acadian traditional tale · Told by Clara Dugas',
      es: 'Cuento tradicional acadiano · Narrado por Clara Dugas',
    },
    teaser: {
      fr: 'Rejeté par le village à cause de sa différence, un homme doux trouve réconfort auprès des animaux du bois — et d’une belle cygne blanche solitaire.',
      en: 'Shunned by the village because of his difference, a gentle woodland dweller finds friendship among forest creatures—and a solitary white swan.',
      es: 'Rechazado por la aldea a causa de su diferencia, un hombre bondadoso halla consuelo entre los animales del bosque y un cisne blanco solitario.',
    },
    summaryParagraphs: {
      fr: [
        'Rejeté par les habitants du village parce qu’il est bossu, sourd et muet, un homme au grand cœur vit paisiblement dans une petite cabane en lisière du bois. Tous les animaux de la forêt viennent lui tenir compagnie — sauf une belle cygne blanche qui demeure solitaire sur l’étang.',
        'Porté par la voix tendre de la conteuse acadienne Clara Dugas, ce conte touchant invite les enfants à regarder au-delà des apparences et à cultiver l’empathie envers ceux qui se sentent mis à l’écart.',
      ],
      en: [
        'Turned away by the villagers because he is hunchbacked, deaf, and mute, a gentle-hearted man lives quietly in a little cabin beside the woods. All the forest animals gather to keep him company—except one graceful white swan who glides alone upon the pond.',
        'Told with tenderness by Acadian storyteller Clara Dugas, this moving tale invites children to see beyond outward appearances and open their hearts to anyone who feels left out.',
      ],
      es: [
        'Rechazado por los habitantes del pueblo por ser jorobado, sordo y mudo, un hombre de gran corazón vive en una cabaña junto al bosque. Todos los animales le hacen compañía, salvo un hermoso cisne blanco que nada solitario en el estanque.',
        'Narrado con ternura por la narradora acadiana Clara Dugas, este relato conmovedor invita a mirar más allá de las apariencias y practicar la empatía.',
      ],
    },
    wisdomTheme: {
      fr: 'Empathie, différence et bienveillance',
      en: 'Empathy, difference & kindness',
      es: 'Empatía, diferencia y bondad',
    },
    wisdomQuestion: {
      fr: 'Comment pouvons-nous accueillir quelqu’un qui semble différent ou qui se sent seul ?',
      en: 'How can we welcome someone who seems different or who feels lonely?',
      es: '¿Cómo podemos acoger a alguien que parece diferente o que se siente solo?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’un étang forestier au clair de lune près d’une petite cabane éclairée où glisse un cygne blanc majestueux',
      en: 'Illustrated storybook plate of a moonlit woodland pond beside a warm timber cabin where a graceful solitary white swan glides',
      es: 'Lámina ilustrada de un estanque del bosque a la luz de la luna junto a una cabaña donde nada un cisne blanco solitario',
    },
    plateCaption: {
      fr: 'Planche 25 — La cabane du bois et la cygne blanche sur l’étang.',
      en: 'Plate 25 — The woodland cabin and the white swan on the pond.',
      es: 'Lámina 25 — La cabaña del bosque y el cisne blanco en el estanque.',
    },
    storyteller: 'Clara Dugas',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel acadien, interprétation de Clara Dugas',
      en: 'Traditional Acadian tale, retold by Clara Dugas',
      es: 'Cuento tradicional acadiano, narrado por Clara Dugas',
    },
    searchQuery: 'Le Bossu Clara Dugas',
  },
  {
    id: '26',
    slug: 'le-pantin-de-l-oncle-gerald',
    category: 'creation',
    durationMinutes: 12,
    image: STORY_IMAGES.tale26,
    title: {
      fr: 'Le pantin de l’oncle Gérald',
      en: 'Uncle Gérald’s Wooden Puppet',
      es: 'El títere del tío Gérald',
    },
    origin: {
      fr: 'Conte de création québécois · François Lavallée',
      en: 'Original Québec tale · François Lavallée',
      es: 'Cuento de creación quebequense · François Lavallée',
    },
    teaser: {
      fr: 'Sur la galerie de l’oncle Gérald, de merveilleux pantins de bois s’illuminent le jour où « le bonheur en personne » passe en sifflotant.',
      en: 'On Uncle Gérald’s wooden porch, finely carved puppets spring into wonder the day “Happiness in person” strolls by whistling.',
      es: 'En la galería del tío Gérald, unos maravillosos títeres de madera se iluminan el día en que «la felicidad en persona» pasa silbando.',
    },
    summaryParagraphs: {
      fr: [
        'Sur la galerie de l’oncle Gérald sont exposés de superbes pantins de bois sculptés avec patience qui émerveillent tous les passants. Mais la maisonnée tout entière s’illumine d’une magie nouvelle le jour où « le bonheur en personne » choisit de s’y arrêter en sifflotant.',
        'Imaginé et raconté avec la poésie chaleureuse de François Lavallée, ce conte de création célèbre la joie simple, l’artisanat du cœur et la capacité de s’émerveiller des petits riens du quotidien.',
      ],
      en: [
        'Along Uncle Gérald’s porch stand finely carved wooden puppets that delight every passerby. Yet the whole house glows with gentle wonder the day “Happiness in person” decides to pause right there, whistling a cheerful tune.',
        'Created and told with François Lavallée’s signature poetic warmth, this original Québec tale celebrates simple joy, heartfelt craft, and noticing everyday magic.',
      ],
      es: [
        'En la galería del tío Gérald lucen hermosos títeres de madera tallados con esmero que fascinan a quienes pasan. Todo se llena de luz el día en que «la felicidad en persona» se detiene allí silbando una alegre melodía.',
        'Creado y narrado con la poesía entrañable de François Lavallée, este cuento de creación celebra la alegría sencilla y el asombro cotidiano.',
      ],
    },
    wisdomTheme: {
      fr: 'Joie simple et émerveillement du quotidien',
      en: 'Simple joy & everyday wonder',
      es: 'Alegría sencilla y asombro cotidiano',
    },
    wisdomQuestion: {
      fr: 'À quoi reconnaît-on le bonheur lorsqu’il passe près de nous dans une journée ordinaire ?',
      en: 'How can we recognize happiness when it strolls past us on an ordinary day?',
      es: '¿Cómo reconocemos la felicidad cuando pasa cerca de nosotros en un día cualquiera?',
    },
    imageAlt: {
      fr: 'Planche illustrée de joyeux pantins de bois sculptés sur une galerie éclairée à la lanterne entourés de notes dorées',
      en: 'Illustrated storybook plate of whimsical carved wooden puppets dancing on a lantern-lit porch surrounded by golden whistling notes',
      es: 'Lámina ilustrada de alegres títeres de madera tallada en una galería iluminada con linterna rodeados de notas musicales doradas',
    },
    plateCaption: {
      fr: 'Planche 26 — Les pantins de bois sur la galerie de l’oncle Gérald.',
      en: 'Plate 26 — The wooden puppets on Uncle Gérald’s porch.',
      es: 'Lámina 26 — Los títeres de madera en la galería del tío Gérald.',
    },
    storyteller: 'François Lavallée',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par François Lavallée',
      en: 'Original tale created by François Lavallée',
      es: 'Cuento de creación original de François Lavallée',
    },
    searchQuery: 'Le pantin de l oncle Gerald Francois Lavallee',
  },
  {
    id: '27',
    slug: 'le-roi-et-les-souris',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale27,
    title: {
      fr: 'Le roi et les souris',
      en: 'The King and the Mice',
      es: 'El rey y los ratones',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Claudette L’Heureux',
      en: 'Traditional folktale · Told by Claudette L’Heureux',
      es: 'Cuento tradicional · Narrado por Claudette L’Heureux',
    },
    teaser: {
      fr: 'Misère ! Les souris ont envahi le château du roi pour grignoter sa grande réserve de fromage — et ses conseillers ont une idée tirée par les moustaches.',
      en: 'Good grief! Mice have invaded the king’s castle to nibble his grand cheese cellar—and his advisors hatch a whisker-wild plan.',
      es: '¡Qué apuro! Los ratones invaden el castillo del rey para comerse su gran reserva de queso, y sus consejeros proponen una idea disparatada.',
    },
    summaryParagraphs: {
      fr: [
        'Misère ! Les souris ont envahi le château du roi pour grignoter sa grande réserve de fromage. Quoi faire ? Le roi donne sa langue au chat, mais ses conseillers ont peut-être une idée tirée par les moustaches…',
        'Raconté avec la verve crue, poétique et joyeuse de Claudette L’Heureux, ce conte traditionnel plein d’humour invite les enfants à réfléchir avec Sylvette la chouette aux conséquences imprévues de nos solutions un peu trop rapides.',
      ],
      en: [
        'Good grief! Mice have overrun the king’s castle to feast on his treasured cellar of cheese. What can be done? The king is completely stumped, yet his royal advisors have a whisker-wild scheme up their sleeves…',
        'Told with Claudette L’Heureux’s poetic and playful flair, this classic comic folktale invites young listeners to ponder with Sylvette the Owl what happens when one hasty fix creates a whole chain of surprises.',
      ],
      es: [
        '¡Qué problema! Los ratones han invadido el castillo del rey para devorar su gran reserva de queso. ¿Qué hacer? El rey no sabe qué inventar, pero sus consejeros tienen una idea muy singular…',
        'Narrado con el humor poético de Claudette L’Heureux, este cuento tradicional invita a reflexionar con Sylvette sobre las consecuencias inesperadas de las soluciones apresuradas.',
      ],
    },
    wisdomTheme: {
      fr: 'Prévoyance, équilibre et discernement',
      en: 'Foresight, balance & wise problem-solving',
      es: 'Previsión, equilibrio y discernimiento',
    },
    wisdomQuestion: {
      fr: 'Avant d’appliquer une solution qui semble facile, pourquoi est-il utile d’imaginer ce qui pourrait arriver ensuite ?',
      en: 'Before jumping at an easy fix, why is it helpful to imagine what might happen next?',
      es: 'Antes de elegir una solución rápida, ¿por qué conviene pensar qué podría suceder después?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache d’un roi étonné debout sur un tabouret au château tandis que des souris malicieuses grignotent de grandes meules de fromage',
      en: 'Warm gouache illustration of a bewildered fairy-tale king perched on a stool inside his castle dining hall while cheeky mice nibble giant wheels of golden cheese',
      es: 'Ilustración al gouache de un rey sorprendido sobre un taburete en su castillo mientras alegres ratones mordisquean grandes quesos dorados',
    },
    plateCaption: {
      fr: 'Planche 27 — Grand remue-ménage au château autour de la réserve de fromage.',
      en: 'Plate 27 — Royal commotion in the castle over the grand cheese reserve.',
      es: 'Lámina 27 — Alboroto real en el castillo por la reserva de queso.',
    },
    storyteller: 'Claudette L’Heureux',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Claudette L’Heureux',
      en: 'Traditional folktale, oral retelling by Claudette L’Heureux',
      es: 'Cuento tradicional, versión oral de Claudette L’Heureux',
    },
    searchQuery: 'Le roi et les souris Claudette L Heureux',
  },
  {
    id: '28',
    slug: 'la-tarte-aux-fraises',
    category: 'creation',
    durationMinutes: 12,
    image: STORY_IMAGES.tale28,
    title: {
      fr: 'La tarte aux fraises',
      en: 'The Strawberry Pie',
      es: 'La tarta de fresas',
    },
    origin: {
      fr: 'Conte de création québécois · Isabelle Crépeau',
      en: 'Original Québec tale · Isabelle Crépeau',
      es: 'Cuento de creación quebequense · Isabelle Crépeau',
    },
    teaser: {
      fr: 'Pour réveiller son grand-père profondément endormi sur sa chaise berçante, Rose traverse la forêt à la recherche d’ingrédients pour une tarte aux fraises.',
      en: 'To wake her grandfather deeply asleep in his rocking chair, Rose ventures through the woods to gather ingredients for a fragrant strawberry pie.',
      es: 'Para despertar a su abuelo profundamente dormido en su mecedora, Rose cruza el bosque en busca de ingredientes para una tarta de fresas.',
    },
    summaryParagraphs: {
      fr: [
        'Le grand-père de Rose s’est profondément endormi sur sa chaise berçante. Impossible de le réveiller ! À moins que le parfum sucré d’une tarte aux fraises puisse le tirer de son sommeil ? Rose part cueillir les ingrédients de son dessert préféré, mais le chemin qui traverse la forêt lui réserve des rencontres inattendues.',
        'Imaginé et porté par la voix envoûtante d’Isabelle Crépeau, ce conte de création célèbre la tendresse entre générations, l’audace et la magie des petits gestes faits avec amour.',
      ],
      en: [
        'Rose’s grandfather has fallen into such a deep nap in his rocking chair that nothing can wake him! Could the sweet aroma of a fresh strawberry pie coax him awake? Rose sets off to gather ingredients for his favorite treat, meeting unexpected companions along the woodland path.',
        'Created and told with enchanting warmth by Isabelle Crépeau, this original story celebrates intergenerational love, resourcefulness, and the magic of caring gestures.',
      ],
      es: [
        'El abuelo de Rose se ha quedado profundamente dormido en su mecedora y nadie logra despertarlo. ¿Logrará hacerlo el dulce aroma de una tarta de fresas? Rose sale a recoger los ingredientes por un sendero del bosque lleno de encuentros inesperados.',
        'Creado y narrado con encanto por Isabelle Crépeau, este cuento celebra el cariño entre generaciones y la ternura de los gestos hechos con amor.',
      ],
    },
    wisdomTheme: {
      fr: 'Tendresse familiale et persévérance',
      en: 'Family tenderness & perseverance',
      es: 'Ternura familiar y perseverancia',
    },
    wisdomQuestion: {
      fr: 'Quel petit geste attentionné peux-tu préparer pour faire plaisir à une personne que tu aimes ?',
      en: 'What small, thoughtful gesture can you prepare to brighten the day of someone you love?',
      es: '¿Qué pequeño gesto cariñoso puedes preparar para alegrar el día de alguien a quien quieres?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle botanique de Rose portant un panier rempli de fraises sauvages dans un sentier boisé devant la galerie où son grand-père sommeille',
      en: 'Botanical watercolor illustration of young Rose carrying a wicker basket brimming with wild strawberries along a sunlit forest lane beside her grandfather napping on a cottage porch',
      es: 'Ilustración en acuarela botánica de Rose llevando una cesta de fresas silvestres por un sendero del bosque junto al porche donde duerme su abuelo',
    },
    plateCaption: {
      fr: 'Planche 28 — Rose cueille les fraises sauvages sur le chemin de la forêt.',
      en: 'Plate 28 — Rose gathers wild strawberries along the woodland path.',
      es: 'Lámina 28 — Rose recoge fresas silvestres por el camino del bosque.',
    },
    storyteller: 'Isabelle Crépeau',
    sourceOrAdaptation: {
      fr: 'Conte de création originale par Isabelle Crépeau',
      en: 'Original tale created by Isabelle Crépeau',
      es: 'Cuento de creación original de Isabelle Crépeau',
    },
    searchQuery: 'La tarte aux fraises Isabelle Crepeau',
  },
  {
    id: '29',
    slug: 'le-seigneur-de-vaudreuil-et-son-grain-d-avoine',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale29,
    title: {
      fr: 'Le seigneur de Vaudreuil et son grain d’avoine',
      en: 'The Seigneur of Vaudreuil and His Grain of Oats',
      es: 'El señor de Vaudreuil y su grano de avena',
    },
    origin: {
      fr: 'Conte traditionnel québécois · Raconté par Robert Payant',
      en: 'Traditional Québec folktale · Told by Robert Payant',
      es: 'Cuento tradicional quebequense · Narrado por Robert Payant',
    },
    teaser: {
      fr: 'Avant un long voyage, le seigneur de Vaudreuil confie trois grains d’avoine à ses trois fils. Qui saura le mieux faire fructifier ce modeste trésor ?',
      en: 'Before a long journey, the seigneur of Vaudreuil entrusts three grains of oats to his three sons. Who will discover the wisest way to care for them?',
      es: 'Antes de un largo viaje, el señor de Vaudreuil confía tres granos de avena a sus tres hijos. ¿Quién sabrá cuidarlos con mayor sabiduría?',
    },
    summaryParagraphs: {
      fr: [
        'À l’heure de son départ pour un long voyage, le seigneur de Vaudreuil confie à ses trois fils trois grains d’avoine. Comment les conserver précieusement jusqu’à son retour ? Chaque fils a une idée différente pour relever ce défi et impressionner leur père.',
        'Transmis avec l’énergie rythmée et la poésie du terroir de Robert Payant, ce conte traditionnel invite les enfants à découvrir comment la patience et le soin transforment une toute petite graine en abondance.',
      ],
      en: [
        'Setting off on a long voyage, the seigneur of Vaudreuil places three grains of oats into the hands of his three sons. How should they safeguard this humble gift until his return? Each brother chooses a different strategy to impress their father.',
        'Delivered with Robert Payant’s lively Québec storytelling rhythm, this classic folktale reveals how care, patience, and foresight can turn a tiny seed into true abundance.',
      ],
      es: [
        'Antes de emprender un largo viaje, el señor de Vaudreuil entrega tres granos de avena a sus tres hijos. ¿Cómo conservarlos hasta su regreso? Cada hermano imagina una manera distinta de cumplir el reto.',
        'Narrado con el ritmo festivo de Robert Payant, este cuento tradicional muestra cómo la paciencia y el trabajo hacen florecer la semilla más pequeña.',
      ],
    },
    wisdomTheme: {
      fr: 'Patience, initiative et sagesse',
      en: 'Patience, initiative & stewardship',
      es: 'Paciencia, iniciativa y sabiduría',
    },
    wisdomQuestion: {
      fr: 'Vaut-il mieux garder un trésor caché dans un coffre ou le faire grandir et le partager ?',
      en: 'Is it wiser to lock a tiny treasure safely in a box, or to plant it and help it grow?',
      es: '¿Es mejor guardar un pequeño tesoro encerrado o sembrarlo para verlo crecer?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache folklorique du seigneur de Vaudreuil confiant trois grains d’avoine dorés à ses trois fils devant un manoir de pierre et des champs dorés',
      en: 'Québec folk-art gouache illustration of the seigneur of Vaudreuil handing three glowing oat grains to his three sons outside a stone manor overlooking golden river fields',
      es: 'Ilustración al gouache del señor de Vaudreuil entregando tres granos dorados de avena a sus tres hijos frente a una casona de piedra y campos dorados',
    },
    plateCaption: {
      fr: 'Planche 29 — Les trois grains d’avoine confiés devant le manoir de Vaudreuil.',
      en: 'Plate 29 — Three golden grains of oats entrusted before the manor of Vaudreuil.',
      es: 'Lámina 29 — Tres granos de avena confiados frente al caserón de Vaudreuil.',
    },
    storyteller: 'Robert Payant',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel du Québec, version orale de Robert Payant',
      en: 'Traditional Québec folktale, oral retelling by Robert Payant',
      es: 'Cuento tradicional de Quebec, versión oral de Robert Payant',
    },
    searchQuery: 'Le seigneur de Vaudreuil et son grain d avoine Robert Payant',
  },
  {
    id: '30',
    slug: 'la-kass-a',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.tale30,
    title: {
      fr: 'La kass’a',
      en: 'The Kass’a',
      es: 'La kass’a',
    },
    origin: {
      fr: 'Conte traditionnel sépharade (Maroc) · Raconté par Oro Anahory-Librowicz',
      en: 'Traditional Sephardic tale (Morocco) · Told by Oro Anahory-Librowicz',
      es: 'Cuento tradicional sefardí (Marruecos) · Narrado por Oro Anahory-Librowicz',
    },
    teaser: {
      fr: 'Ch’a (Joha) emprunte la grande marmite à couscous de sa voisine — et la lui rapporte le lendemain avec une surprise tout à fait extraordinaire !',
      en: 'Clever Joha borrows his neighbor’s big couscous pot—and brings it back the very next day with an astonishing little surprise!',
      es: 'Un día Joha pide prestada la gran olla de cuscús a su vecina y se la devuelve al día siguiente con una sorpresa extraordinaria.',
    },
    summaryParagraphs: {
      fr: [
        'Un beau jour, Ch’a (Joha) cogne chez la voisine pour emprunter sa kass’a, une grande marmite pour préparer le couscous. Elle accepte, à condition qu’il la rapporte en parfait état. Une surprise exceptionnelle l’attend le lendemain, quand Ch’a revient avec la marmite !',
        'Interprété avec malice et chaleur par Oro Anahory-Librowicz, ce savoureux conte de la tradition orale sépharade marocaine fait rire aux éclats tout en interrogeant la crédulité, la convoitise et le sens de l’humour.',
      ],
      en: [
        'One sunny morning, Joha knocks on his neighbor’s door to borrow her kass’a, a grand pot for making couscous. She agrees on the condition that he return it spotless—never dreaming of the astonishing surprise awaiting her the very next day!',
        'Performed with sparkling warmth by Oro Anahory-Librowicz, this beloved Sephardic Moroccan folktale delights young listeners while playfully examining greed, cleverness, and fair play.',
      ],
      es: [
        'Un buen día, Joha llama a la puerta de su vecina para pedirle prestada su kass’a, una gran olla para preparar cuscús. Ella acepta con la condición de que la devuelva intacta, sin imaginar la gran sorpresa que la espera al día siguiente.',
        'Interpretado con picardía y calidez por Oro Anahory-Librowicz, este relato tradicional sefardí despierta risas mientras invita a reflexionar sobre la codicia y la astucia.',
      ],
    },
    wisdomTheme: {
      fr: 'Esprit critique, générosité et malice',
      en: 'Critical thinking, generosity & wit',
      es: 'Sentido crítico, generosidad e ingenio',
    },
    wisdomQuestion: {
      fr: 'Pourquoi faut-il parfois se méfier des promesses qui semblent trop belles pour être vraies ?',
      en: 'Why is it wise to pause and think when an offer sounds almost too good to be true?',
      es: '¿Por qué conviene pensar con calma cuando algo parece demasiado bueno para ser verdad?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle marocaine de Joha rapportant joyeusement une grande marmite de cuivre accompagnée d’une toute petite marmite à sa voisine émerveillée',
      en: 'Jewel-toned Moroccan watercolor illustration of mischievous Joha returning a gleaming hammered copper couscous pot and a tiny baby copper pot to his astonished neighbor in a tiled courtyard',
      es: 'Ilustración en acuarela marroquí de Joha devolviendo sonriente una gran olla de cobre junto a una ollita diminuta a su vecina asombrada en un patio de azulejos',
    },
    plateCaption: {
      fr: 'Planche 30 — L’étonnante surprise de la kass’a rapportée par Joha.',
      en: 'Plate 30 — The astonishing surprise of the kass’a returned by Joha.',
      es: 'Lámina 30 — La asombrosa sorpresa de la kass’a devuelta por Joha.',
    },
    storyteller: 'Oro Anahory-Librowicz',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel sépharade du Maroc, raconté par Oro Anahory-Librowicz',
      en: 'Traditional Moroccan Sephardic folktale, told by Oro Anahory-Librowicz',
      es: 'Cuento tradicional sefardí de Marruecos, narrado por Oro Anahory-Librowicz',
    },
    searchQuery: 'La kassa Oro Anahory Librowicz',
  },
  {
    id: '31',
    slug: 'le-petit-chat-perdu',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.tale31,
    title: {
      fr: 'Le petit chat perdu',
      en: 'The Lost Little Kitten',
      es: 'El gatito perdido',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Françoise Crête',
      en: 'Traditional folktale · Told by Françoise Crête',
      es: 'Cuento tradicional · Narrado por Françoise Crête',
    },
    teaser: {
      fr: 'Malgré les avertissements de sa maman, Gribouille le petit chat quitte la ferme pour explorer la forêt, où de curieux amis — et un loup — l’attendent.',
      en: 'Despite his mother’s warnings, little kitten Gribouille leaves the farm to explore the woods, meeting curious animals—and a lurking wolf.',
      es: 'Pese a los consejos de su mamá, el gatito Gribouille sale de la granja para explorar el bosque, donde encuentra nuevos amigos… y a un lobo.',
    },
    summaryParagraphs: {
      fr: [
        'Malgré les avertissements de sa maman, Gribouille le petit chat décide de sortir de la ferme pour explorer les alentours. Dans la forêt, il se lie d’amitié avec des animaux qui mangent toutes sortes de choses étranges. Mais attention, le grand méchant loup rôde aussi dans les parages…',
        'Conté avec la tendresse espiègle de Françoise Crête, ce récit plein de sourires et de suspense invite les enfants à découvrir le goût de la curiosité tout en apprenant la prudence.',
      ],
      en: [
        'Despite his mother’s gentle warnings, curious little kitten Gribouille slips away from the farmyard to explore the woods. Along the forest path he befriends woodland creatures with surprising tastes—yet the big sly wolf is prowling nearby…',
        'Told with Françoise Crête’s warm theatrical charm, this cozy woodland tale balances the joy of curiosity with learning how to stay safe.',
      ],
      es: [
        'A pesar de las advertencias de su mamá, el pequeño gato Gribouille sale de la granja para descubrir el bosque. Allí hace amistad con animales de costumbres sorprendentes, aunque el lobo también ronda cerca…',
        'Contado con la calidez traviesa de Françoise Crête, este relato equilibra la alegría de explorar con la importancia de la prudencia.',
      ],
    },
    wisdomTheme: {
      fr: 'Curiosité, prudence et amitié',
      en: 'Curiosity, caution & friendship',
      es: 'Curiosidad, prudencia y amistad',
    },
    wisdomQuestion: {
      fr: 'Comment peut-on explorer le monde avec curiosité tout en sachant reconnaître les situations où il faut être prudent ?',
      en: 'How can we explore the world curiously while still recognizing when it is time to be careful?',
      es: '¿Cómo podemos explorar con curiosidad sabiendo reconocer cuándo debemos tener cuidado?',
    },
    imageAlt: {
      fr: 'Illustration à l’aquarelle de Gribouille le petit chaton tigré rencontrant un hérisson et un écureuil en forêt pendant qu’un loup observe au loin',
      en: 'Soft watercolor illustration of curious tabby kitten Gribouille greeting a hedgehog and a squirrel in a sunlit forest clearing while a wolf watches in the distant pines',
      es: 'Ilustración en acuarela del gatito atigrado Gribouille saludando a un erizo y a una ardilla en el bosque mientras un lobo observa entre los pinos',
    },
    plateCaption: {
      fr: 'Planche 31 — Gribouille découvre la forêt et ses habitants.',
      en: 'Plate 31 — Gribouille discovers the woods and its woodland friends.',
      es: 'Lámina 31 — Gribouille descubre el bosque y a sus habitantes.',
    },
    storyteller: 'Françoise Crête',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Françoise Crête',
      en: 'Traditional folktale, oral retelling by Françoise Crête',
      es: 'Cuento tradicional, versión oral de Françoise Crête',
    },
    searchQuery: 'Le petit chat perdu Francoise Crete',
  },
  {
    id: '32',
    slug: 'le-roi-karinou-et-l-enfant',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale32,
    title: {
      fr: 'Le roi Karinou et l’enfant',
      en: 'King Karinou and the Child',
      es: 'El rey Karinou y el niño',
    },
    origin: {
      fr: 'Conte traditionnel d’Afrique centrale · Raconté par Rodrigue Barbé',
      en: 'Traditional Central African folktale · Told by Rodrigue Barbé',
      es: 'Cuento tradicional de África Central · Narrado por Rodrigue Barbé',
    },
    teaser: {
      fr: 'Assis sur son fauteuil, le roi Karinou doit choisir entre sauver sa richesse ou protéger sa vieillesse : écoutera-t-il le petit écureuil ou l’aigle affamé ?',
      en: 'Seated upon his throne, King Karinou faces a hard choice between guarding his wealth or honoring his old age—will he listen to the little squirrel or the hungry eagle?',
      es: 'Sentado en su trono, el rey Karinou debe decidir entre proteger su riqueza o cuidar su vejez: ¿escuchará a la ardilla o al águila hambrienta?',
    },
    summaryParagraphs: {
      fr: [
        'Assis sur son fauteuil en peau de panthère, le roi Karinou est bien embêté. Il doit faire un choix difficile pour sauver sa richesse ou protéger sa vieillesse. Et ses conseillères ne sont pas du même avis. Est-il mieux d’écouter le petit écureuil ou l’aigle affamé en haut de son arbre ?',
        'Porté par la voix noble et vivante de Rodrigue Barbé, conteur originaire de la République centrafricaine, ce récit d’Afrique centrale invite à réfléchir à ce qui compte vraiment dans la vie et à la sagesse des plus jeunes.',
      ],
      en: [
        'Seated upon his panther-skin throne, King Karinou is deeply troubled. He must make a difficult choice between preserving his riches or securing his old age, and his advisors cannot agree. Should he heed the clever little squirrel or the hungry eagle perched high above?',
        'Performed with commanding grace by Central African storyteller Rodrigue Barbé, this traditional tale invites listeners to weigh true wealth, empathy, and the clear-eyed wisdom of a child.',
      ],
      es: [
        'Sentado en su trono, el rey Karinou afronta un dilema difícil entre salvar su riqueza o proteger su vejez, mientras sus consejeras discrepan. ¿Conviene escuchar a la pequeña ardilla o al águila hambrienta en lo alto del árbol?',
        'Narrado con gran fuerza expresiva por Rodrigue Barbé, este cuento tradicional de África Central invita a reflexionar sobre el verdadero valor de las cosas y la sabiduría infantil.',
      ],
    },
    wisdomTheme: {
      fr: 'Discernement, écoute et vraies richesses',
      en: 'Discernment, listening & true wealth',
      es: 'Discernimiento, escucha y verdaderas riquezas',
    },
    wisdomQuestion: {
      fr: 'Lorsque plusieurs personnes te donnent des conseils contraires, comment choisis-tu celui qui est le plus juste ?',
      en: 'When different people give you opposite advice, how do you decide which path is truly fairest?',
      es: 'Cuando varias personas te dan consejos opuestos, ¿cómo eliges cuál es el más justo?',
    },
    imageAlt: {
      fr: 'Illustration à la gouache africaine du roi Karinou assis sur un trône de bois sculpté sous un grand arbre, écoutant un petit écureuil tandis qu’un aigle veille dans les hautes branches',
      en: 'Central African folk-art gouache illustration of dignified King Karinou seated on a carved wooden throne beneath a sprawling tropical tree listening to a lively squirrel while a watchful eagle perches above',
      es: 'Ilustración al gouache centroafricano del rey Karinou sentado en un trono tallado bajo un gran árbol, escuchando a una ardilla mientras un águila observa desde las ramas altas',
    },
    plateCaption: {
      fr: 'Planche 32 — Le roi Karinou entre le conseil de l’écureuil et le regard de l’aigle.',
      en: 'Plate 32 — King Karinou between the squirrel’s counsel and the eagle’s gaze.',
      es: 'Lámina 32 — El rey Karinou entre el consejo de la ardilla y la mirada del águila.',
    },
    storyteller: 'Rodrigue Barbé',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel d’Afrique centrale, raconté par Rodrigue Barbé',
      en: 'Traditional Central African folktale, told by Rodrigue Barbé',
      es: 'Cuento tradicional de África Central, narrado por Rodrigue Barbé',
    },
    searchQuery: 'Le roi Karinou et l enfant Rodrigue Barbe',
  },
  {
    id: '33',
    slug: 'l-arbre-de-la-sagesse',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.tale33,
    title: {
      fr: 'L’arbre de la sagesse',
      en: 'The Tree of Wisdom',
      es: 'El árbol de la sabiduría',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Marie-France Comeau',
      en: 'Traditional folktale · Told by Marie-France Comeau',
      es: 'Cuento tradicional · Narrado por Marie-France Comeau',
    },
    teaser: {
      fr: 'Épuisé par le vacarme à la maison, un bûcheron s’allonge sous son arbre préféré pour trouver la paix — mais soudain les feuilles se mettent à lui parler !',
      en: 'Exhausted by the noise at home, a woodcutter stretches out beneath his favorite tree seeking peace—until the leaves themselves begin to whisper!',
      es: 'Agotado por el bullicio en casa, un leñador se recuesta bajo su árbol favorito buscando paz… ¡hasta que las hojas empiezan a hablarle!',
    },
    summaryParagraphs: {
      fr: [
        'Quel vacarme insupportable ! Épuisé par l’agitation à la maison, le bûcheron part s’allonger sous son arbre préféré pour trouver un peu de tranquillité. La sainte paix. Mais soudain, les feuilles se mettent à lui parler, elles aussi…',
        'Raconté avec la douceur acadienne de Marie-France Comeau, ce conte traditionnel fait sourire petits et grands en rappelant que le calme intérieur ne dépend pas toujours du silence autour de soi.',
      ],
      en: [
        'What an unbearable racket! Worn out by the bustle at home, a woodcutter goes to lie beneath his favorite tree in search of sweet peace and quiet—only for the rustling leaves overhead to start talking to him as well…',
        'Told with Marie-France Comeau’s gentle Acadian warmth, this traditional tale brings knowing smiles while exploring inner calm and appreciating the lively world around us.',
      ],
      es: [
        '¡Qué alboroto insoportable! Cansado del ruido en casa, el leñador va a descansar bajo su árbol preferido en busca de calma. Pero de pronto, también las hojas comienzan a hablarle…',
        'Narrado con la calidez acadiense de Marie-France Comeau, este cuento tradicional recuerda que la verdadera paz se cultiva desde el corazón.',
      ],
    },
    wisdomTheme: {
      fr: 'Calme intérieur, écoute et sérénité',
      en: 'Inner calm, listening & serenity',
      es: 'Calma interior, escucha y serenidad',
    },
    wisdomQuestion: {
      fr: 'Quand tout semble trop bruyant autour de toi, qu’est-ce qui t’aide à retrouver un peu de calme à l’intérieur ?',
      en: 'When everything around you feels loud and busy, what helps you find a quiet moment inside?',
      es: 'Cuando todo parece demasiado ruidoso a tu alrededor, ¿qué te ayuda a encontrar calma por dentro?',
    },
    imageAlt: {
      fr: 'Illustration de style acadien au bord de la mer montrant un bûcheron allongé sous un grand arbre aux feuilles murmurantes, face à un village côtier coloré, un quai et un phare',
      en: 'Acadian folk-art seaside illustration of a resting woodcutter lying beneath a grand whispering tree overlooking colorful coastal houses, a wooden wharf, fishing boats, and a lighthouse',
      es: 'Ilustración de estilo acadiense junto al mar con un leñador descansando bajo un gran árbol de hojas susurrantes frente a casas costeras coloridas, un muelle y un faro',
    },
    plateCaption: {
      fr: 'Planche 33 — Sous le grand arbre où même les feuilles ont leur mot à dire.',
      en: 'Plate 33 — Beneath the grand tree where even the leaves whisper wisdom.',
      es: 'Lámina 33 — Bajo el gran árbol donde hasta las hojas susurran.',
    },
    storyteller: 'Marie-France Comeau',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Marie-France Comeau',
      en: 'Traditional folktale, oral retelling by Marie-France Comeau',
      es: 'Cuento tradicional, versión oral de Marie-France Comeau',
    },
    searchQuery: 'L arbre de la sagesse Marie France Comeau',
  },
  {
    id: '34',
    slug: 'le-lion-et-le-singe',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale34,
    title: {
      fr: 'Le lion et le singe',
      en: 'The Lion and the Monkey',
      es: 'El león y el mono',
    },
    origin: {
      fr: 'Conte traditionnel d’Afrique · Raconté par Jérome Bérubé',
      en: 'Traditional African folktale · Told by Jérome Bérubé',
      es: 'Cuento tradicional africano · Narrado por Jérome Bérubé',
    },
    teaser: {
      fr: 'Un redoutable lion est tombé au fond d’un trou. Le singe au grand cœur accepte de l’aider, mais la loi du plus fort ne durera pas longtemps !',
      en: 'A fearsome lion falls deep into a pit. A kind-hearted monkey steps in to help, yet the law of the strongest is in for a big surprise!',
      es: 'Un temible león cae al fondo de un pozo. Un mono de buen corazón decide ayudarlo, pero la ley del más fuerte pronto recibe una lección.',
    },
    summaryParagraphs: {
      fr: [
        'Quel animal voudra bien venir en aide au redoutable lion tombé au fond d’un trou ? Le singe a bon cœur, mais il lui faut négocier avec le ventre vide du lion. La loi du plus fort ne durera pas longtemps : ce jour-là, les deux en tireront une leçon !',
        'Porté par l’imaginaire bondissant de Jérome Bérubé, ce conte traditionnel africain mêle suspense et esprit vif pour montrer que la ruse et la reconnaissance valent bien mieux que la force brute.',
      ],
      en: [
        'Which creature would dare rescue a fearsome lion trapped at the bottom of a deep pit? The generous monkey has a kind heart, yet he must bargain carefully with the lion’s rumbling belly. The law of the strongest won’t last long—both animals are about to learn a lasting lesson!',
        'Delivered with Jérome Bérubé’s sparkling energy, this traditional African tale blends playful suspense with sharp wit to show how gratitude and intelligence outshine brute strength.',
      ],
      es: [
        '¿Qué animal se atreverá a rescatar al temible león caído en un hoyo? El mono tiene buen corazón, pero deberá lidiar con el hambre del león. Aquel día, ambos aprenderán una gran lección.',
        'Narrado con el dinamismo chispeante de Jérome Bérubé, este cuento tradicional africano demuestra que el ingenio y la gratitud valen más que la fuerza bruta.',
      ],
    },
    wisdomTheme: {
      fr: 'Gratitude, parole donnée et intelligence',
      en: 'Gratitude, keeping promises & quick wit',
      es: 'Gratitud, palabra cumplida e ingenio',
    },
    wisdomQuestion: {
      fr: 'Pourquoi est-il important de tenir sa promesse envers quelqu’un qui nous a tendu la main ?',
      en: 'Why does keeping your promise to someone who helped you matter so much?',
      es: '¿Por qué es tan importante cumplir nuestra palabra con quien nos tendió una mano?',
    },
    imageAlt: {
      fr: 'Planche illustrée d’un singe malicieux penché sur une branche d’acacia tenant une liane au-dessus d’une fosse d’où regarde un lion à la crinière dorée',
      en: 'Illustrated storybook plate of a clever monkey perched on an acacia branch dangling a vine above an earthen pit where a golden-maned lion looks up under the savanna sun',
      es: 'Lámina ilustrada de un mono ingenioso en una rama de acacia sosteniendo una liana sobre un hoyo desde donde mira un león bajo el sol de la sabana',
    },
    plateCaption: {
      fr: 'Planche 34 — Le singe, la liane et le lion au soleil de la savane.',
      en: 'Plate 34 — The monkey, the vine, and the lion beneath the savanna sun.',
      es: 'Lámina 34 — El mono, la liana y el león bajo el sol de la sabana.',
    },
    storyteller: 'Jérome Bérubé',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel d’Afrique, version orale de Jérome Bérubé',
      en: 'Traditional African folktale, oral retelling by Jérome Bérubé',
      es: 'Cuento tradicional de África, versión oral de Jérome Bérubé',
    },
    searchQuery: 'Le lion et le singe Jerome Berube',
  },
  {
    id: '35',
    slug: 'la-soupe-aux-trois-cailloux',
    category: 'traditional',
    durationMinutes: 11,
    image: STORY_IMAGES.tale35,
    title: {
      fr: 'La soupe aux trois cailloux',
      en: 'Three-Stone Soup',
      es: 'La sopa de las tres piedras',
    },
    origin: {
      fr: 'Conte traditionnel · Raconté par Gaëtane Breton',
      en: 'Traditional folktale · Told by Gaëtane Breton',
      es: 'Cuento tradicional · Narrado por Gaëtane Breton',
    },
    teaser: {
      fr: 'En route pour aller voir la mer, le jeune Ti-Jean n’a dans son baluchon qu’une pincée de charme et une fameuse recette de soupe aux trois cailloux.',
      en: 'Setting out to see the ocean, young Ti-Jean carries only a dash of charm and a clever family recipe for three-stone soup.',
      es: 'Camino a conocer el mar, el joven Ti-Jean solo lleva simpatía y una célebre receta familiar de sopa de tres piedras.',
    },
    summaryParagraphs: {
      fr: [
        'Jeune aventurier, Ti-Jean se met en route pour aller voir la mer. Dans son baluchon : une tasse de courage, une pincée de charme et une bonne recette familiale ! Il lui manque juste une cuisine accueillante pour apaiser sa faim.',
        'Interprété avec la chaleur musicale et folklorique de Gaëtane Breton, ce grand classique de la soupe aux cailloux rappelle joyeusement qu’en mettant chacun un petit ingrédient dans la marmite, tout le monde festoie ensemble.',
      ],
      en: [
        'Eager young traveler Ti-Jean sets off down the road to glimpse the sea. Tucked inside his bundle are a cup of courage, a pinch of charm, and a clever family recipe—all he needs now is a welcoming hearth to cook his famous stone soup.',
        'Told with Gaëtane Breton’s warm folkloric spirit, this beloved classic celebrates hospitality and shows how sharing even a tiny bit turns nothing into a feast for everyone.',
      ],
      es: [
        'El joven aventurero Ti-Jean emprende el camino para conocer el mar llevando valor, simpatía y una gran receta familiar. Solo necesita una cocina acogedora para preparar su famosa sopa de piedras.',
        'Narrado con la calidez tradicional de Gaëtane Breton, este relato celebra la hospitalidad y demuestra que compartiendo un poco entre todos se crea un banquete.',
      ],
    },
    wisdomTheme: {
      fr: 'Partage, hospitalité et coopération',
      en: 'Sharing, hospitality & cooperation',
      es: 'Generosidad, hospitalidad y cooperación',
    },
    wisdomQuestion: {
      fr: 'Comment un repas ou un jeu devient-il encore plus merveilleux lorsque chacun y apporte sa petite contribution ?',
      en: 'How does a meal or a game become twice as wonderful when everyone adds a small contribution of their own?',
      es: '¿Cómo se vuelve mucho más especial una comida o un juego cuando cada persona aporta algo suyo?',
    },
    imageAlt: {
      fr: 'Illustration dans le style des marins bretons du XIXe siècle montrant Ti-Jean en marinière remuant un chaudron de soupe aux trois cailloux sur un port de granit, entouré de marins en vareuse et de villageoises apportant légumes et pain',
      en: '19th-century Breton maritime illustration of young Ti-Jean in a striped marinière stirring a steaming cauldron of three-stone soup on a stone harbor quay surrounded by sailors in blue vareuses and villagers bringing vegetables and bread',
      es: 'Ilustración al estilo de los marineros bretones del siglo XIX con Ti-Jean removiendo un caldero de sopa de tres piedras en un puerto de granito, rodeado de marineros y aldeanas con cestas de verduras y pan',
    },
    plateCaption: {
      fr: 'Planche 35 — La merveilleuse soupe aux trois cailloux en chemin vers la mer.',
      en: 'Plate 35 — Simmering three-stone soup along the road to the sea.',
      es: 'Lámina 35 — La maravillosa sopa de tres piedras camino al mar.',
    },
    storyteller: 'Gaëtane Breton',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel, version orale de Gaëtane Breton',
      en: 'Traditional folktale, oral retelling by Gaëtane Breton',
      es: 'Cuento tradicional, versión oral de Gaëtane Breton',
    },
    searchQuery: 'La soupe aux trois cailloux Gaetane Breton',
  },
  {
    id: '36',
    slug: 'la-boite-magique',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale36,
    title: {
      fr: 'La boîte magique',
      en: 'The Magic Box',
      es: 'La caja mágica',
    },
    origin: {
      fr: 'Conte traditionnel (tradition mi’kmaw · Acadie) · Raconté par Nelson Michaud',
      en: 'Traditional tale (Mi’kmaw heritage · Acadia) · Told by Nelson Michaud',
      es: 'Cuento tradicional (tradición mi’kmaw · Acadia) · Narrado por Nelson Michaud',
    },
    teaser: {
      fr: 'Arc et carquois à l’épaule, Celui-qui-nettoie-les-mocassins traverse la forêt vers le village mi’kmaw, où une rencontre inattendue éclaire sa quête.',
      en: 'With bow and quiver across his shoulder, He-Who-Cleans-the-Moccasins crosses the forest toward a Mi’kmaw village, aided by an unexpected encounter.',
      es: 'Con arco y carcaj al hombro, El-que-limpia-los-mocasines cruza el bosque hacia la aldea mi’kmaw y recibe una ayuda inesperada en su camino.',
    },
    summaryParagraphs: {
      fr: [
        'Avec son arc et son carquois à l’épaule, Celui-qui-nettoie-les-mocassins suit les pas de sa destinée jusqu’au village mi’kmaw de l’autre côté de la forêt, à la recherche d’une femme aux cheveux noirs comme un corbeau. Chemin faisant, une rencontre inattendue s’avère d’une aide précieuse dans sa quête !',
        'Transmis avec ferveur par le conteur acadien Nelson Michaud, ce récit empreint de mystère et d’entraide rappelle l’importance de respecter les promesses et de faire confiance aux mains tendues sur la route.',
      ],
      en: [
        'With his bow and quiver slung across his shoulder, He-Who-Cleans-the-Moccasins follows his destiny across the forest to a Mi’kmaw village in search of a woman with hair as dark as a raven. Along the trail, an unexpected encounter proves vital to his quest!',
        'Shared with heartfelt warmth by Acadian storyteller Nelson Michaud, this atmospheric traditional tale honors humility, trust, and the quiet wonders found along a journey.',
      ],
      es: [
        'Con su arco y su carcaj al hombro, El-que-limpia-los-mocasines atraviesa el bosque hasta la aldea mi’kmaw siguiendo su destino. En el camino, un encuentro inesperado resultará decisivo para su búsqueda.',
        'Narrado con gran calidez por el cuentacuentos acadiense Nelson Michaud, este relato tradicional celebra la humildad, la confianza y la ayuda recibida en el camino.',
      ],
    },
    wisdomTheme: {
      fr: 'Confiance, humilité et entraide',
      en: 'Trust, humility & unexpected help',
      es: 'Confianza, humildad y ayuda mutua',
    },
    wisdomQuestion: {
      fr: 'Pourquoi est-ce parfois une rencontre inattendue qui nous aide à accomplir les plus grands voyages ?',
      en: 'Why is it so often an unexpected friend along the way who helps us complete our biggest journeys?',
      es: '¿Por qué a menudo un encuentro inesperado nos ayuda a lograr los mayores caminos?',
    },
    imageAlt: {
      fr: 'Illustration artisanale autochtone de la Côte-Nord montrant une boîte magique en écorce de bouleau cousue de racines d’épinette et brodée de perles florales, brillant sur la mousse boréale près d’un arc, d’un carquois et de mocassins perlés sous les aurores boréales',
      en: 'Québec Côte-Nord Indigenous craft illustration of a spruce-root-stitched birchbark magic box adorned with floral beadwork glowing softly on boreal moss beside a wooden bow, beaded leather quiver, and embroidered moccasins beneath the northern lights',
      es: 'Ilustración artesanal indígena de la Côte-Nord de Quebec con una caja mágica de corteza de abedul cosida con raíces y bordada con cuentas florales, brillando sobre el musgo boreal junto a un arco, un carcaj y mocasines bordados bajo la aurora boreal',
    },
    plateCaption: {
      fr: 'Planche 36 — La lueur mystérieuse de la boîte magique au cœur de la forêt.',
      en: 'Plate 36 — The mysterious glow of the magic box in the heart of the forest.',
      es: 'Lámina 36 — El resplandor misterioso de la caja mágica en el bosque.',
    },
    storyteller: 'Nelson Michaud',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel d’inspiration mi’kmaw, raconté par Nelson Michaud',
      en: 'Traditional tale of Mi’kmaw inspiration, told by Nelson Michaud',
      es: 'Cuento tradicional de inspiración mi’kmaw, narrado por Nelson Michaud',
    },
    searchQuery: 'La boite magique Nelson Michaud',
  },
  {
    id: '37',
    slug: 'les-trois-fees-et-la-pelote-de-laine',
    category: 'traditional',
    durationMinutes: 12,
    image: STORY_IMAGES.tale37,
    title: {
      fr: 'Les trois fées et la pelote de laine',
      en: 'The Three Fairies and the Ball of Yarn',
      es: 'Las tres hadas y el ovillo de lana',
    },
    origin: {
      fr: 'Conte traditionnel acadien · Raconté par Anne Godin',
      en: 'Traditional Acadian folktale · Told by Anne Godin',
      es: 'Cuento tradicional acadiense · Narrado por Anne Godin',
    },
    teaser: {
      fr: 'Chassée avec une pelote de laine et deux aiguilles, la petite Anna ne sait pas tricoter — mais trois fées bienveillantes vont l’aider à relever le défi.',
      en: 'Sent out with knitting needles and a ball of yarn, young Anna doesn’t know how to knit—yet three kind fairies step in to help her weave a miracle.',
      es: 'Enviada fuera de casa con agujas y un ovillo de lana, la pequeña Anna no sabe tejer, pero tres hadas bondadosas la ayudarán a lograrlo.',
    },
    summaryParagraphs: {
      fr: [
        'Pendant que le père de la petite Anna est parti, sa méchante belle-mère la chasse de la maison. La jeune fille ne peut revenir chez elle avant d’avoir fabriqué une couverture avec une paire d’aiguilles et une pelote de laine. Anna est désespérée, car elle ne sait pas tricoter, mais elle accomplira sa tâche coûte que coûte. Parole de fée !',
        'Porté par la voix chaleureuse de la conteuse et chercheuse acadienne Anne Godin, ce merveilleux conte traditionnel célèbre le courage devant l’impossible et la générosité qui répond au bon cœur.',
      ],
      en: [
        'While little Anna’s father is away, her cruel stepmother sends her from home and forbids her to return until she knits a whole blanket from a pair of needles and a ball of yarn. Anna despairs because she has never learned to knit—yet with three kind fairies at her side, she will succeed against all odds!',
        'Told by Acadian storyteller and folklorist Anne Godin, this enchanting traditional tale celebrates perseverance in the face of impossible tasks and the kindness that answers a good heart.',
      ],
      es: [
        'Mientras el padre de la pequeña Anna está de viaje, su malvada madrastra la echa de casa y le exige tejer una manta con un par de agujas y un ovillo de lana. Anna no sabe tejer, pero cumplirá el reto con la ayuda de tres hadas bondadosas.',
        'Narrado con calidez por la folclorista acadiense Anne Godin, este cuento tradicional celebra la valentía ante lo difícil y la bondad que abre caminos.',
      ],
    },
    wisdomTheme: {
      fr: 'Courage, entraide et espoir',
      en: 'Courage, kindness & hope',
      es: 'Valentía, solidaridad y esperanza',
    },
    wisdomQuestion: {
      fr: 'Quand une tâche te paraît impossible au premier abord, comment l’aide des autres et la persévérance peuvent-elles changer la suite ?',
      en: 'When a task looks impossible at first, how can perseverance and a little help from friends change everything?',
      es: 'Cuando una tarea parece imposible al principio, ¿cómo pueden cambiarlo todo la perseverancia y la ayuda de los demás?',
    },
    imageAlt: {
      fr: 'Illustration dans le style des contes français du XVIIIe siècle montrant la petite Anna assise sur un banc de pierre au clair de lune tandis que trois fées en robes pastel tricotent magiquement une couverture rosée avec une pelote de laine lumineuse',
      en: '18th-century French fairy tale illustration of young Anna seated on a moonlit stone bench beside a cottage as three Rococo fairies in pastel gowns magically knit an ornate rose wool blanket with a glowing ball of yarn',
      es: 'Ilustración al estilo de los cuentos franceses del siglo XVIII con la pequeña Anna sentada en un banco de piedra bajo la luna mientras tres hadas en vestidos pastel tejen mágicamente una manta rosada con un ovillo luminoso',
    },
    plateCaption: {
      fr: 'Planche 37 — Parole de fée autour de la pelote de laine et de la couverture.',
      en: 'Plate 37 — A fairy promise woven around the ball of yarn and blanket.',
      es: 'Lámina 37 — Promesa de hadas en torno al ovillo de lana y la manta.',
    },
    storyteller: 'Anne Godin',
    sourceOrAdaptation: {
      fr: 'Conte traditionnel acadien, raconté par Anne Godin',
      en: 'Traditional Acadian folktale, told by Anne Godin',
      es: 'Cuento tradicional acadiense, narrado por Anne Godin',
    },
    searchQuery: 'Les trois fees et la pelote de laine Anne Godin',
  },
];

export function createAdditionalTales(
  buildLinks: (query: string) => ListenLink[],
): Tale[] {
  return hydrateAdditionalTales(ADDITIONAL_TALE_SEEDS, buildLinks);
}
