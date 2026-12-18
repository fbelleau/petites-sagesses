import type { Language } from './tales';

export type DiscussionQuestionSet = Omit<Record<Language, [string, string, string]>, 'iu' | 'ko' | 'uk'>;

export const DISCUSSION_QUESTIONS_PART1: Record<string, DiscussionQuestionSet> = {
  '01': {
    fr: [
      'À ton avis, pourquoi Mamie Poulette accepte-t-elle d’emmener tous les amis qu’elle rencontre sur sa route ?',
      'Si tu marchais vers le village avec Mamie Poulette, quel animal ou quel objet rigolo aimerais-tu rencontrer en chemin ?',
      'Quand quelqu’un autour de nous a un petit bobo ou de la peine, que peut-on faire ensemble pour lui faire du bien ?',
    ],
    en: [
      'Why do you think Granny Hen welcomes every new friend she meets along the road?',
      'If you were walking to the village with Granny Hen, which funny animal or friend would you like to meet on the way?',
      'When someone around us hurts or feels sad, what can we do together to help them feel better?',
    ],
    es: [
      '¿Por qué crees que la Abuela Pollita invita a todos los amigos que encuentra en su camino?',
      'Si caminaras hacia el pueblo con la Abuela Pollita, ¿qué animal divertido te gustaría encontrar en la ruta?',
      'Cuando alguien cerca de nosotros se siente mal o triste, ¿qué podemos hacer juntos para ayudarlo?',
    ],
    de: [
      'Warum nimmt Oma Hühnchen wohl all die Freunde mit, denen sie unterwegs begegnet?',
      'Wenn du mit Oma Hühnchen ins Dorf gehen würdest, welches lustige Tier möchtest du unterwegs treffen?',
      'Wenn es jemandem bei uns nicht gut geht oder jemand traurig ist, was können wir gemeinsam tun, um zu helfen?',
    ],
    pt: [
      'Por que achas que a Avó Galinha aceita levar todos os amigos que encontra pelo caminho?',
      'Se fosses a pé até à aldeia com a Avó Galinha, que animal divertido gostarias de encontrar na estrada?',
      'Quando alguém perto de nós tem uma dor ou está triste, o que podemos fazer juntos para o ajudar?',
    ],
    ar: [
      'في رأيك، لماذا تقبل الجدة الدجاجة اصطحاب كل الأصدقاء الذين تلتقي بهم في الطريق؟',
      'لو كنت تمشي نحو القرية مع الجدة الدجاجة، أي حيوان طريف تتمنى أن تقابله في الطريق؟',
      'عندما يشعر شخص قريب منا بالألم أو الحزن، ماذا يمكننا أن نفعل معًا لنساعده على التحسن؟',
    ],
  },
  '02': {
    fr: [
      'Les grands animaux avaient peur du jaguar : comment le tout petit lézard Aspan a-t-il réussi à être si brave ?',
      'Si tu devais aller chercher une petite flamme en cachette sans réveiller le jaguar, quelle astuce inventerais-tu ?',
      'As-tu déjà fait quelque chose de courageux même en étant petit ou en ayant un peu peur au début ?',
    ],
    en: [
      'The big animals were afraid of the jaguar: how did tiny Aspan the lizard manage to be so brave?',
      'If you had to sneak past the sleeping jaguar to bring back a tiny spark of fire, what clever trick would you invent?',
      'Have you ever done something brave even though you are small or felt a little scared at first?',
    ],
    es: [
      'Los animales grandes temían al jaguar: ¿cómo logró el pequeño lagarto Aspan ser tan valiente?',
      'Si tuvieras que buscar una chispita de fuego sin despertar al jaguar, ¿qué truco ingenioso inventarías?',
      '¿Alguna vez hiciste algo valiente aunque seas pequeño o hayas sentido un poco de miedo al principio?',
    ],
    de: [
      'Die großen Tiere hatten Angst vor dem Jaguar: Wie hat es die winzige Eidechse Aspan geschafft, so mutig zu sein?',
      'Wenn du heimlich einen kleinen Feuerfunken holen müsstest, ohne den Jaguar zu wecken — welchen Trick würdest du erfinden?',
      'Hast du schon einmal etwas Mutiges getan, obwohl du noch klein bist oder am Anfang ein bisschen Angst hattest?',
    ],
    pt: [
      'Os animais grandes tinham medo do jaguar: como é que o pequenino lagarto Aspan conseguiu ser tão corajoso?',
      'Se tivesses de ir buscar uma faísca de fogo sem acordar o jaguar, que truque inventarias?',
      'Já fizeste alguma coisa corajosa mesmo sendo pequeno ou sentindo um bocadinho de medo no início?',
    ],
    ar: [
      'كانت الحيوانات الكبيرة تخاف من اليغور: كيف استطاع السحلية الصغيرة أسبان أن يكون بهذه الشجاعة؟',
      'لو كان عليك إحضار شرارة نار صغيرة دون إيقاظ اليغور، ما الحيلة الذكية التي ستبتكرها؟',
      'هل قمت يومًا بعمل شجاع رغم صغر سنك أو شعورك بقليل من الخوف في البداية؟',
    ],
  },
  '03': {
    fr: [
      'Quand Masha s’est perdue près de la cabane de l’ours, comment a-t-elle gardé son calme pour trouver une bonne idée ?',
      'À la place de Masha, que mettrais-tu dans le panier pour donner envie à l’ours de le porter jusqu’au village ?',
      'Quand tu te retrouves dans une situation compliquée, qu’est-ce qui t’aide à réfléchir tranquillement avant d’agir ?',
    ],
    en: [
      'When Masha got lost at the bear’s cabin, how did she stay calm enough to think of a clever plan?',
      'If you were Masha, what tasty treats would you put in the basket so the bear would carry it back to the village?',
      'When you are stuck in a tricky situation, what helps you take a breath and think calmly?',
    ],
    es: [
      'Cuando Masha se perdió en la cabaña del oso, ¿cómo mantuvo la calma para encontrar una buena idea?',
      'En el lugar de Masha, ¿qué pondrías en la cesta para que el oso quisiera llevarla hasta el pueblo?',
      'Cuando estás en una situación difícil, ¿qué te ayuda a pensar con tranquilidad antes de actuar?',
    ],
    de: [
      'Als Mascha sich bei der Hütte des Bären verirrt hat — wie ist sie so ruhig geblieben, um eine kluge Idee zu finden?',
      'Was würdest du an Maschas Stelle in den Korb legen, damit der Bär ihn gern bis ins Dorf trägt?',
      'Wenn du in einer kniffligen Lage bist, was hilft dir, erst einmal ruhig nachzudenken?',
    ],
    pt: [
      'Quando a Masha se perdeu perto da cabana do urso, como conseguiu manter a calma para ter uma boa ideia?',
      'No lugar da Masha, o que colocarias no cesto para dar vontade ao urso de o levar até à aldeia?',
      'Quando estás numa situação complicada, o que te ajuda a pensar com calma antes de agir?',
    ],
    ar: [
      'عندما تاهت ماشا عند كوخ الدب، كيف حافظت على هدوئها لتجد فكرة ذكية؟',
      'لو كنت مكان ماشا، ماذا ستضع في السلة لتشجع الدب على حملها حتى القرية؟',
      'عندما تقع في موقف صعب، ما الذي يساعدك على التفكير بهدوء قبل التصرف؟',
    ],
  },
  '04': {
    fr: [
      'Pourquoi Arthur fait-il autant de grimaces devant sa soupe verte avant même d’y avoir goûté ?',
      'Si tu pouvais inventer une soupe magique qui donne un super-pouvoir rigolo, quels ingrédients mettrais-tu dedans ?',
      'Y a-t-il un aliment ou une nouvelle activité que tu ne voulais pas essayer au début et que tu as finalement aimé ?',
    ],
    en: [
      'Why does Arthur make so many funny faces at his green soup before he even tastes one spoonful?',
      'If you could invent a magic soup that gives a silly superpower, what ingredients would you put inside?',
      'Is there a food or a new game you did not want to try at first, and then ended up really liking?',
    ],
    es: [
      '¿Por qué hace Arthur tantas muecas frente a su sopa verde antes siquiera de probar una cucharada?',
      'Si pudieras inventar una sopa mágica que dé un superpoder divertido, ¿qué ingredientes le pondrías?',
      '¿Hay alguna comida o actividad nueva que no querías probar al principio y que al final te gustó?',
    ],
    de: [
      'Warum schneidet Arthur vor seiner grünen Suppe so viele Grimassen, noch bevor er einen Löffel probiert hat?',
      'Wenn du eine Zaubersuppe erfinden könntest, die eine lustige Superkraft verleiht — welche Zutaten kämen hinein?',
      'Gibt es ein Essen oder ein neues Spiel, das du zuerst nicht probieren wolltest und am Ende doch mochtest?',
    ],
    pt: [
      'Por que é que o Arthur faz tantas caretas à sopa verde antes mesmo de a provar?',
      'Se pudesses inventar uma sopa mágica que desse um superpoder divertido, que ingredientes punhas lá dentro?',
      'Há algum alimento ou atividade nova que não querias experimentar no início e de que acabaste por gostar?',
    ],
    ar: [
      'لماذا يعبس آرثر أمام حسائه الأخضر قبل أن يتذوق منه ولو ملعقة واحدة؟',
      'لو استطعت اختراع حساء سحري يمنح قوة خارقة مضحكة، ما المكونات التي ستضعها فيه؟',
      'هل هناك طعام أو لعبة جديدة لم ترغب في تجربتها في البداية ثم أعجبتك لاحقًا؟',
    ],
  },
  '05': {
    fr: [
      'Comment s’est sentie la petite poule rouge quand personne n’a voulu l’aider à faire le pain ?',
      'À la fin de l’histoire, aurais-tu partagé le pain chaud avec les autres animaux, ou leur aurais-tu demandé quelque chose avant ?',
      'Quelles tâches est-ce plus amusant de faire en équipe dans notre groupe ou à la maison ?',
    ],
    en: [
      'How do you think the Little Red Hen felt when nobody wanted to help her make the bread?',
      'At the end of the story, would you have shared the warm bread with the other animals, or asked them to help first?',
      'What chores or projects are way more fun when we do them together as a team?',
    ],
    es: [
      '¿Cómo crees que se sintió la gallinita roja cuando nadie quiso ayudarla a hacer el pan?',
      'Al final del cuento, ¿habrías compartido el pan tibio con los demás animales o les habrías pedido ayuda primero?',
      '¿Qué tareas son mucho más divertidas cuando las hacemos en equipo en el grupo o en casa?',
    ],
    de: [
      'Wie hat sich das kleine rote Huhn wohl gefühlt, als niemand ihm beim Brotbacken helfen wollte?',
      'Hättest du am Ende das warme Brot mit den anderen Tieren geteilt oder sie zuerst um Mithilfe gebeten?',
      'Welche Aufgaben machen viel mehr Spaß, wenn wir sie gemeinsam im Team erledigen?',
    ],
    pt: [
      'Como achas que a galinha ruiva se sentiu quando ninguém quis ajudá-la a fazer o pão?',
      'No fim da história, terias partilhado o pão quentinho com os outros animais ou pedirias ajuda primeiro?',
      'Que tarefas ficam muito mais divertidas quando as fazemos em equipa no grupo ou em casa?',
    ],
    ar: [
      'كيف شعرت الدجاجة الحمراء الصغيرة برأيك عندما لم يرغب أحد في مساعدتها على صنع الخبز؟',
      'في نهاية القصة، هل كنت ستشارك الخبز الدافئ مع بقية الحيوانات أم تطلب منهم المساعدة أولًا؟',
      'ما الأعمال التي تصبح أكثر متعة عندما ننجزها معًا كفريق في المجموعة أو في البيت؟',
    ],
  },
  '06': {
    fr: [
      'Pourquoi l’enfant devait-il rester tout calme et silencieux pour ne pas effrayer le chevreuil ?',
      'Si tu pouvais rencontrer un animal de la forêt de tout près pendant quelques secondes, lequel choisirais-tu ?',
      'Comment peut-on montrer à un animal ou à un nouvel ami timide qu’il peut nous faire confiance ?',
    ],
    en: [
      'Why did the child need to stay very still and quiet so the deer would not run away?',
      'If you could meet any forest animal up close for a few quiet moments, which one would you choose?',
      'How can we show a shy animal or a new friend that they are safe with us?',
    ],
    es: [
      '¿Por qué tenía que quedarse muy quieto y en silencio el niño para no asustar al ciervo?',
      'Si pudieras encontrarte de cerca con un animal del bosque por unos segundos, ¿cuál elegirías?',
      '¿Cómo podemos demostrarle a un animal o a un amigo tímido que puede confiar en nosotros?',
    ],
    de: [
      'Warum musste das Kind ganz ruhig und leise bleiben, damit das Reh nicht erschrickt?',
      'Wenn du einem Waldtier ein paar Augenblicke ganz nah begegnen könntest, welches würdest du wählen?',
      'Wie können wir einem scheuen Tier oder einem neuen, schüchternen Freund zeigen, dass er uns vertrauen kann?',
    ],
    pt: [
      'Por que é que a criança precisou de ficar bem calma e silenciosa para não assustar o veado?',
      'Se pudesses encontrar um animal da floresta bem de perto por alguns segundos, qual escolherias?',
      'Como podemos mostrar a um animal ou a um amigo tímido que pode confiar em nós?',
    ],
    ar: [
      'لماذا كان على الطفل أن يبقى هادئًا وصامتًا حتى لا يخيف الغزال؟',
      'لو استطعت لقاء حيوان من الغابة عن قرب لبضع لحظات، أي حيوان ستختار؟',
      'كيف يمكننا أن نظهر لحيوان خجول أو لصديق جديد أنه يستطيع الوثوق بنا؟',
    ],
  },
  '07': {
    fr: [
      'Pourquoi les douze frères et sœurs ne voulaient-ils pas prendre leur bain au début de l’histoire ?',
      'À quoi ressemble la Gougou de la montagne dans ton imagination : est-elle plutôt drôle ou un peu effrayante ?',
      'Quel petit jeu ou quelle chanson peut rendre le moment du bain ou du lavage des mains plus amusant ?',
    ],
    en: [
      'Why did the twelve brothers and sisters refuse to take a bath at the start of the story?',
      'What does the Gougou of the mountain look like in your imagination: more silly or a little spooky?',
      'What little game or song can make bath time or hand-washing much more fun?',
    ],
    es: [
      '¿Por qué no querían bañarse los doce hermanos al principio de la historia?',
      '¿Cómo imaginas a la Gougou de la montaña: más bien graciosa o un poco aterradora?',
      '¿Qué juego o canción puede hacer que la hora del baño o de lavarse las manos sea más divertida?',
    ],
    de: [
      'Warum wollten die zwölf Geschwister am Anfang der Geschichte kein Bad nehmen?',
      'Wie stellst du dir die Gougou vom Berg vor: eher lustig oder ein bisschen gruselig?',
      'Welches kleine Spiel oder Lied macht das Baden oder Händewaschen lustiger?',
    ],
    pt: [
      'Por que é que os doze irmãos não queriam tomar banho no início da história?',
      'Como imaginas a Gougou da montanha: mais engraçada ou um bocadinho assustadora?',
      'Que joguinho ou canção pode tornar a hora do banho ou de lavar as mãos mais divertida?',
    ],
    ar: [
      'لماذا رفض الإخوة الاثنا عشر الاستحمام في بداية القصة؟',
      'كيف تتخيل غوغو الجبل: هل تبدو مضحكة أكثر أم مخيفة قليلًا؟',
      'ما اللعبة أو الأغنية التي تجعل وقت الاستحمام أو غسل اليدين أكثر متعة؟',
    ],
  },
  '08': {
    fr: [
      'Qu’est-ce que Lili a ressenti quand elle a vu les outardes emporter son petit frère dans le ciel ?',
      'Sur le chemin, Lili accepte d’aider ceux qu’elle rencontre : comment ces gestes gentils l’aident-ils à son tour ?',
      'Quand on doit veiller sur quelqu’un de plus petit que soi, que faut-il faire pour bien prendre soin de lui ?',
    ],
    en: [
      'How did Lili feel when she saw the wild geese carry her little brother up into the sky?',
      'Along the way, Lili stops to help others: how do those kind deeds end up helping her too?',
      'When we look after someone younger than us, what helps us take good care of them?',
    ],
    es: [
      '¿Qué sintió Lili cuando vio que los gansos salvajes se llevaban a su hermanito por el cielo?',
      'En el camino, Lili ayuda a quienes encuentra: ¿cómo la ayudan después esos gestos amables?',
      'Cuando cuidamos a alguien más pequeño que nosotros, ¿qué debemos hacer para protegerlo bien?',
    ],
    de: [
      'Was hat Lili wohl gefühlt, als die Wildgänse ihren kleinen Bruder in den Himmel forttrugen?',
      'Unterwegs hilft Lili denen, die sie trifft: Wie helfen ihr diese freundlichen Taten später selbst?',
      'Wenn wir auf jemanden aufpassen, der kleiner ist als wir — worauf sollten wir achten?',
    ],
    pt: [
      'O que sentiu a Lili quando viu os gansos selvagens levarem o seu irmãozinho pelo céu?',
      'Pelo caminho, a Lili ajuda quem encontra: como é que esses gestos gentis a ajudam depois?',
      'Quando tomamos conta de alguém mais pequeno do que nós, o que ajuda a cuidar bem dele?',
    ],
    ar: [
      'بماذا شعرت ليلي عندما رأت الإوز البري يحمل أخاها الصغير في السماء؟',
      'في الطريق، ساعدت ليلي من التقت بهم: كيف ساعدتها هذه الأفعال الطيبة لاحقًا؟',
      'عندما نعتني بشخص أصغر منا، ماذا نفعل لنحافظ عليه جيدًا؟',
    ],
  },
  '09': {
    fr: [
      'Pourquoi la sirène de Gougounequit adore-t-elle collectionner des sandales même si elle a une queue de poisson ?',
      'Si tu trouvais une montagne d’objets rigolos sur la plage, qu’aimerais-tu fabriquer ou partager avec tes amis ?',
      'Est-ce que cela te fait plaisir de prêter ou d’offrir quelque chose que tu as en trop à quelqu’un qui en a besoin ?',
    ],
    en: [
      'Why does the mermaid of Gougounequit love collecting flip-flops even though she has a fish tail?',
      'If you found a mountain of funny treasures on the beach, what would you make or share with your friends?',
      'How does it feel to share or give away something extra you have to someone who really needs it?',
    ],
    es: [
      '¿Por qué a la sirena de Gougounequit le encanta coleccionar sandalias aunque tenga cola de pez?',
      'Si encontraras una montaña de objetos divertidos en la playa, ¿qué construirías o compartirías con tus amigos?',
      '¿Qué se siente al compartir o regalar algo que tienes de sobra a alguien que lo necesita?',
    ],
    de: [
      'Warum sammelt die Meerjungfrau von Gougounequit so gern Sandalen, obwohl sie eine Fischflosse hat?',
      'Wenn du am Strand einen Berg lustiger Fundstücke entdecken würdest — was würdest du basteln oder mit Freunden teilen?',
      'Wie fühlt es sich an, etwas, wovon man ganz viel hat, mit jemandem zu teilen, der es braucht?',
    ],
    pt: [
      'Por que é que a sereia de Gougounequit adora colecionar chinelos mesmo tendo cauda de peixe?',
      'Se encontrasses uma montanha de objetos divertidos na praia, o que gostarias de construir ou partilhar com os teus amigos?',
      'Como te sentes quando partilhas ou ofereces algo que tens a mais a quem precisa?',
    ],
    ar: [
      'لماذا تحب حورية البحر جمع الصنادل رغم أن لها ذيل سمكة؟',
      'لو وجدت جبلًا من الأشياء الطريفة على الشاطئ، ماذا تحب أن تصنع أو تشارك مع أصدقائك؟',
      'كيف تشعر عندما تشارك أو تهدي شيئًا زائدًا لديك لشخص يحتاج إليه؟',
    ],
  },
  '10': {
    fr: [
      'Pourquoi la pauvre Jacqueline finit-elle toujours par perdre ou faire fondre ses cadeaux en revenant du marché ?',
      'Si tu devais rapporter chez toi une motte de beurre par une journée très chaude, comment t’y prendrais-tu ?',
      'T’arrive-t-il aussi d’avoir la tête dans les nuages ? Qu’est-ce qui t’aide à revenir attentif quand c’est important ?',
    ],
    en: [
      'Why does poor Jacqueline keep losing or melting her gifts on her walk home from the market?',
      'If you had to carry a pat of fresh butter home on a hot sunny day, how would you keep it safe?',
      'Do you ever have your head in the clouds too? What helps you pay attention when it really matters?',
    ],
    es: [
      '¿Por qué la pobre Jacqueline termina siempre perdiendo o derritiendo sus regalos al volver del mercado?',
      'Si tuvieras que llevar mantequilla fresca a casa en un día muy caluroso, ¿cómo lo harías?',
      '¿A ti también se te va a veces la cabeza a las nubes? ¿Qué te ayuda a volver a prestar atención?',
    ],
    de: [
      'Warum verliert oder schmilzt Jacqueline auf dem Heimweg vom Markt immer ihre Geschenke?',
      'Wenn du an einem heißen Sommertag ein Stück Butter sicher nach Hause tragen müsstest — wie würdest du das machen?',
      'Hast du manchmal auch den Kopf in den Wolken? Was hilft dir, wieder gut aufzupassen, wenn es wichtig ist?',
    ],
    pt: [
      'Por que é que a Jacqueline acaba sempre por perder ou derreter os seus presentes ao voltar do mercado?',
      'Se tivesses de levar um pedaço de manteiga para casa num dia muito quente, como farias?',
      'Também costumas ficar com a cabeça nas nuvens? O que te ajuda a voltar a prestar atenção quando é importante?',
    ],
    ar: [
      'لماذا تفقد جاكلين هداياها أو تذوب منها في كل مرة تعود فيها من السوق؟',
      'لو كان عليك حمل قطعة زبدة طازجة إلى البيت في يوم حار جدًا، كيف ستفعل ذلك؟',
      'هل تسرح بخيالك أحيانًا مثل جاكلين؟ ما الذي يساعدك على الانتباه عندما يكون الأمر مهمًا؟',
    ],
  },
  '11': {
    fr: [
      'Si une plume magique se posait dans ta main aujourd’hui, vers quel pays ou quel paysage lui demanderais-tu de t’emmener ?',
      'Qu’est-ce que l’enfant découvre de différent entre les terres enneigées et le grand désert chaud ?',
      'Pourquoi est-ce si agréable de découvrir de nouveaux endroits, puis de rentrer chez soi raconter son voyage ?',
    ],
    en: [
      'If a magic feather landed in your hand today, which place or landscape would you ask it to fly you to?',
      'What different things does the child discover between the snowy mountains and the warm golden desert?',
      'Why does it feel so nice to explore brand-new places and then come home to tell your story?',
    ],
    es: [
      'Si una pluma mágica cayera hoy en tu mano, ¿a qué país o paisaje le pedirías que te llevara?',
      '¿Qué diferencias descubre el niño entre las montañas nevadas y el gran desierto cálido?',
      '¿Por qué es tan bonito explorar lugares nuevos y luego regresar a casa a contar el viaje?',
    ],
    de: [
      'Wenn heute eine Zauberfeder in deiner Hand landen würde — in welches Land oder welche Landschaft sollte sie dich tragen?',
      'Welche Unterschiede entdeckt das Kind zwischen den verschneiten Bergen und der warmen Wüste?',
      'Warum ist es so schön, neue Orte zu entdecken und danach nach Hause zurückzukehren, um davon zu erzählen?',
    ],
    pt: [
      'Se uma pena mágica pousasse hoje na tua mão, para que lugar ou paisagem lhe pedirias para te levar?',
      'Que diferenças descobre a criança entre as terras nevadas e o grande deserto quente?',
      'Por que é tão bom explorar lugares novos e depois voltar para casa para contar a viagem?',
    ],
    ar: [
      'لو سقطت ريشة سحرية في يدك اليوم، إلى أي مكان أو منظر طبيعي ستطلب منها أن تأخذك؟',
      'ما الاختلافات التي يكتشفها الطفل بين الجبال الثلجية والصحراء الدافئة؟',
      'لماذا يكون استكشاف أماكن جديدة ثم العودة إلى البيت لنحكي قصتنا أمرًا جميلًا جدًا؟',
    ],
  },
  '12': {
    fr: [
      'Pourquoi le petit Samik était-il si inquiet quand le chant de l’oiseau bleu s’est arrêté à sa fenêtre ?',
      'À ton avis, un oiseau est-il plus heureux dans une cage ou libre de revenir chanter quand il en a envie ?',
      'Comment peut-on aimer très fort un animal ou un ami tout en lui laissant sa liberté ?',
    ],
    en: [
      'Why was little Samik so worried when the blue bird’s morning song stopped outside his window?',
      'Do you think a bird is happier inside a cage, or free to fly and visit whenever it wants?',
      'How can we love an animal or a friend very much while still letting them be free?',
    ],
    es: [
      '¿Por qué se preocupó tanto el pequeño Samik cuando dejó de escuchar el canto del pájaro azul en su ventana?',
      '¿Crees que un pájaro es más feliz en una jaula o libre para volar y volver a cantar cuando quiera?',
      '¿Cómo podemos querer mucho a un animal o a un amigo respetando siempre su libertad?',
    ],
    de: [
      'Warum war der kleine Samik so besorgt, als der Gesang des blauen Vogels vor seinem Fenster verstummte?',
      'Was meinst du: Ist ein Vogel glücklicher in einem Käfig oder frei, sodass er gern von selbst wiederkommt?',
      'Wie können wir ein Tier oder einen Freund sehr liebhaben und ihm trotzdem seine Freiheit lassen?',
    ],
    pt: [
      'Por que ficou o pequeno Samik tão preocupado quando o canto do pássaro azul parou à sua janela?',
      'Achas que um pássaro é mais feliz numa gaiola ou livre para voar e voltar a cantar quando quiser?',
      'Como podemos gostar muito de um animal ou de um amigo deixando-lhe sempre a sua liberdade?',
    ],
    ar: [
      'لماذا شعر الصغير ساميك بالقلق عندما توقف غناء العصفور الأزرق عند نافذته؟',
      'في رأيك، هل يكون العصفور أسعد في قفص أم حرًا يطير ويعود للغناء وقتما يشاء؟',
      'كيف يمكننا أن نحب حيوانًا أو صديقًا كثيرًا مع احترام حريته؟',
    ],
  },
  '13': {
    fr: [
      'Pourquoi les grands arbres ont-ils refusé d’abriter le petit oiseau blessé, alors que le petit sapin a tout de suite dit oui ?',
      'Si tu étais le petit sapin dans la neige, comment accueillerais-tu l’oiseau pour qu’il ait bien chaud ?',
      'Comment peux-tu faire une place à un enfant qui arrive seul ou qui a besoin de réconfort dans le groupe ?',
    ],
    en: [
      'Why did the tall trees refuse to shelter the hurt little bird, while the small fir tree said yes right away?',
      'If you were the little fir tree in the snow, how would you make the bird feel cozy and warm?',
      'How can you make room for someone in our group who feels left out or needs a little comfort?',
    ],
    es: [
      '¿Por qué los árboles grandes no quisieron abrigar al pajarito herido, mientras el pequeño abeto dijo que sí enseguida?',
      'Si fueras el pequeño abeto en la nieve, ¿cómo cuidarías al pajarito para que entrara en calor?',
      '¿Cómo puedes hacer espacio a un compañero que llega solo o que necesita consuelo en el grupo?',
    ],
    de: [
      'Warum wollten die großen Bäume dem verletzten Vögelchen keinen Schutz geben, während die kleine Tanne sofort Ja sagte?',
      'Wenn du die kleine Tanne im Schnee wärst, wie würdest du dafür sorgen, dass es das Vögelchen schön warm hat?',
      'Wie kannst du in unserer Gruppe Platz für jemanden machen, der allein ist oder Trost braucht?',
    ],
    pt: [
      'Por que é que as árvores grandes recusaram abrigar o passarinho ferido, enquanto o pequeno pinheiro disse logo que sim?',
      'Se fosses o pequeno pinheiro na neve, como acolherias o passarinho para ele ficar quentinho?',
      'Como podes dar espaço a um colega que chega sozinho ou que precisa de conforto no grupo?',
    ],
    ar: [
      'لماذا رفضت الأشجار الكبيرة إيواء العصفور الجريح، بينما رحبت به شجرة التنوب الصغيرة فورًا؟',
      'لو كنت شجرة التنوب الصغيرة في الثلج، كيف سترحب بالعصفور ليشعر بالدفء؟',
      'كيف يمكنك أن تفسح مكانًا لصديق يشعر بالوحدة أو يحتاج إلى مواساة في المجموعة؟',
    ],
  },
  '14': {
    fr: [
      'Qu’est-ce qui était si drôle ou difficile quand le ciel pendait tout bas au-dessus de la tête des gens ?',
      'Un seul enfant aurait-il pu pousser le ciel tout seul ? Pourquoi est-ce grâce au groupe qu’ils ont réussi ?',
      'Quelle grande chose aimerais-tu construire ou réaliser avec tous les enfants de notre groupe ?',
    ],
    en: [
      'What would be funny or tricky if the sky hung really low right above our heads?',
      'Could one child have pushed the sky up all alone? Why did working together make it possible?',
      'What big project would you love to build or create together with everyone in our group?',
    ],
    es: [
      '¿Qué sería divertido o difícil si el cielo colgara muy bajito justo encima de nuestras cabezas?',
      '¿Habría podido un solo niño levantar el cielo? ¿Por qué lograron hacerlo trabajando todos juntos?',
      '¿Qué gran proyecto te gustaría construir o hacer junto con todos los niños del grupo?',
    ],
    de: [
      'Was wäre lustig oder schwierig, wenn der Himmel ganz tief über unseren Köpfen hängen würde?',
      'Hätte ein einziges Kind den Himmel allein hochdrücken können? Warum hat es nur gemeinsam geklappt?',
      'Welches große Projekt möchtest du gern mit allen Kindern in unserer Gruppe zusammen verwirklichen?',
    ],
    pt: [
      'O que seria engraçado ou difícil se o céu ficasse mesmo baixinho por cima das nossas cabeças?',
      'Uma criança sozinha teria conseguido levantar o céu? Por que conseguiram fazê-lo todos juntos?',
      'Que grande projeto gostarias de construir ou fazer com todas as crianças do nosso grupo?',
    ],
    ar: [
      'ما الأمر المضحك أو الصعب لو كانت السماء منخفضة جدًا فوق رؤوسنا؟',
      'هل كان طفل واحد يستطيع رفع السماء وحده؟ لماذا نجحوا عندما تعاونوا معًا؟',
      'ما المشروع الكبير الذي تحب أن نصنعه أو نحققه معًا مع كل أطفال المجموعة؟',
    ],
  },
  '15': {
    fr: [
      'Comment Maman Souris fait-elle pour garder un œil sur ses cent vingt-trois petits souriceaux sans en oublier un seul ?',
      'Si tu étais l’un des petits souriceaux, où te cacherais-tu quand le chat passe près de la maison ?',
      'Comment les frères, les sœurs ou les amis peuvent-ils s’entraider pour que tout le monde soit en sécurité ?',
    ],
    en: [
      'How does Mama Mouse keep track of all one hundred twenty-three baby mice without forgetting a single one?',
      'If you were one of the little mice, where would you hide whenever the cat tiptoed past the house?',
      'How can brothers, sisters, and friends look out for each other so everyone stays safe?',
    ],
    es: [
      '¿Cómo logra Mamá Ratona cuidar de sus ciento veintitrés ratoncitos sin olvidar ni a uno solo?',
      'Si fueras uno de los ratoncitos, ¿dónde te esconderías cuando el gato pasa cerca de la casa?',
      '¿Cómo pueden ayudarse los hermanos y amigos para que todos estén seguros?',
    ],
    de: [
      'Wie schafft es Mama Maus, auf alle hundertdreiundzwanzig kleinen Mäuschen aufzupassen, ohne eins zu vergessen?',
      'Wenn du eines der kleinen Mäuschen wärst, wo würdest du dich verstecken, wenn die Katze vorbeischleicht?',
      'Wie können Geschwister und Freunde aufeinander aufpassen, damit alle sicher bleiben?',
    ],
    pt: [
      'Como consegue a Mamã Rata tomar conta de cento e vinte e três ratinhos sem se esquecer de nenhum?',
      'Se fosses um dos ratinhos, onde te esconderias quando o gato passa perto de casa?',
      'Como podem os irmãos e os amigos ajudar-se uns aos outros para todos ficarem em segurança?',
    ],
    ar: [
      'كيف تستطيع الأم الفأرة الاعتناء بمئة وثلاثة وعشرين فأرًا صغيرًا دون أن تنسى واحدًا منهم؟',
      'لو كنت أحد الفئران الصغيرة، أين ستختبئ عندما يمر القط قرب البيت؟',
      'كيف يمكن للإخوة والأصدقاء أن يساعدوا بعضهم ليبقى الجميع بأمان؟',
    ],
  },
  '16': {
    fr: [
      'Pourquoi la grand-maman de Sophia tient-elle tellement à toujours savoir où est sa petite moufette ?',
      'Quelle qualité un peu spéciale rend Sophia unique — et qu’est-ce qui te rend unique, toi ?',
      'Que peut-on faire pour rassurer les personnes qu’on aime tout en s’amusant librement ?',
    ],
    en: [
      'Why does Sophia’s grandmother care so much about always knowing where her little skunk is?',
      'What special trait makes Sophia one of a kind—and what makes you special too?',
      'What can we do to reassure the people who love us while still having fun playing?',
    ],
    es: [
      '¿Por qué la abuela de Sophia quiere saber siempre dónde está su pequeña mofeta?',
      '¿Qué cualidad especial hace única a Sophia, y qué te hace especial a ti también?',
      '¿Qué podemos hacer para tranquilizar a quienes nos quieren sin dejar de jugar felices?',
    ],
    de: [
      'Warum möchte Sophias Großmutter immer so genau wissen, wo ihr kleines Stinktier gerade ist?',
      'Welche besondere Eigenschaft macht Sophia einzigartig — und was macht dich besonders?',
      'Was können wir tun, um die Menschen, die uns lieben, zu beruhigen und trotzdem fröhlich zu spielen?',
    ],
    pt: [
      'Por que é que a avó da Sophia faz tanta questão de saber sempre onde está a sua pequena doninha?',
      'Que característica especial torna a Sophia única — e o que te torna especial a ti?',
      'O que podemos fazer para tranquilizar quem gosta de nós e continuarmos a brincar à vontade?',
    ],
    ar: [
      'لماذا تحرص جدة صوفيا كثيرًا على معرفة مكان الظربان الصغير دائمًا؟',
      'ما الصفة المميزة التي تجعل صوفيا فريدة، وما الذي يجعلك أنت أيضًا مميزًا؟',
      'ماذا يمكننا أن نفعل لنطمئن من يحبوننا بينما نلعب بحرية وسعادة؟',
    ],
  },
  '17': {
    fr: [
      'Comment P’tit Loup et ses amis de la forêt ont-ils réussi à garder leur belle surprise secrète jusqu’au bon moment ?',
      'Si tu pouvais glisser une surprise lumineuse dans un sac magique pour faire sourire notre groupe, qu’y mettrais-tu ?',
      'Quelle est la différence entre un beau secret qui fait plaisir (comme une surprise) et un secret qui rend triste et qu’il faut dire à un adulte ?',
    ],
    en: [
      'How did Little Wolf and his forest friends manage to keep their happy surprise secret until the right moment?',
      'If you could tuck a glowing surprise into a magic bag to make our whole group smile, what would you put inside?',
      'What is the difference between a happy secret (like a birthday surprise) and a sad secret we should tell a grown-up?',
    ],
    es: [
      '¿Cómo lograron Lobito y sus amigos del bosque guardar su hermosa sorpresa hasta el momento indicado?',
      'Si pudieras guardar una sorpresa mágica en una bolsa para hacer sonreír al grupo, ¿qué pondrías dentro?',
      '¿Cuál es la diferencia entre un secreto alegre (como una sorpresa) y un secreto que da pena y debemos contar a un adulto?',
    ],
    de: [
      'Wie haben der kleine Wolf und seine Waldfreunde es geschafft, ihre schöne Überraschung bis zum richtigen Moment geheim zu halten?',
      'Wenn du eine leuchtende Überraschung in einen Zauberbeutel für unsere Gruppe packen dürftest — was wäre darin?',
      'Was ist der Unterschied zwischen einem schönen Geheimnis (wie einer Überraschung) und einem traurigen Geheimnis, das man Erwachsenen erzählen sollte?',
    ],
    pt: [
      'Como conseguiram o Lobinho e os amigos da floresta guardar a sua bela surpresa até ao momento certo?',
      'Se pudesses pôr uma surpresa mágica num saco para fazer sorrir todo o grupo, o que colocarias lá dentro?',
      'Qual é a diferença entre um segredo bom (como uma surpresa) e um segredo triste que devemos contar a um adulto?',
    ],
    ar: [
      'كيف استطاع الذئب الصغير وأصدقاؤه في الغابة حفظ مفاجأتهم الجميلة حتى اللحظة المناسبة؟',
      'لو استطعت وضع مفاجأة سحرية في حقيبة لإسعاد مجموعتنا، ماذا ستضع بداخلها؟',
      'ما الفرق بين السر الجميل المفرح (مثل المفاجآت) والسر المحزن الذي يجب أن نخبر به شخصًا كبيرًا؟',
    ],
  },
  '18': {
    fr: [
      'Pourquoi Monsieur Crapaud a-t-il pris la clef de la rivière sans penser aux autres animaux de la forêt ?',
      'Que se passe-t-il quand quelqu’un garde pour lui tout seul quelque chose dont tout le monde a besoin, comme l’eau ?',
      'Comment peut-on respecter celui qui a besoin de calme tout en laissant les autres jouer et rire ensemble ?',
    ],
    en: [
      'Why did Mr. Toad take the river’s magic key without thinking about the other forest animals?',
      'What happens when one person keeps something everyone needs—like water—all to themselves?',
      'How can we respect someone who wants quiet time while still letting others play and laugh together?',
    ],
    es: [
      '¿Por qué se llevó el Señor Sapo la llave mágica del río sin pensar en los demás animales del bosque?',
      '¿Qué ocurre cuando alguien se queda solo para sí algo que todos necesitan, como el agua?',
      '¿Cómo podemos respetar a quien necesita silencio y a la vez dejar que los demás jueguen juntos?',
    ],
    de: [
      'Warum hat Herr Kröte den Zauberschlüssel des Flusses genommen, ohne an die anderen Waldtiere zu denken?',
      'Was passiert, wenn einer etwas ganz für sich allein behält, das alle brauchen — wie das Wasser?',
      'Wie können wir jemanden respektieren, der Ruhe braucht, und trotzdem zusammen spielen und lachen?',
    ],
    pt: [
      'Por que é que o Senhor Sapo levou a chave mágica do rio sem pensar nos outros animais da floresta?',
      'O que acontece quando alguém guarda só para si algo de que todos precisam, como a água?',
      'Como podemos respeitar quem precisa de silêncio e, ao mesmo tempo, deixar os outros brincar e rir juntos?',
    ],
    ar: [
      'لماذا أخذ السيد علجوم مفتاح النهر السحري دون أن يفكر في بقية حيوانات الغابة؟',
      'ماذا يحدث عندما يحتفظ شخص واحد لنفسه بشيء يحتاجه الجميع مثل الماء؟',
      'كيف نحترم من يحتاج إلى الهدوء مع السماح للآخرين باللعب والضحك معًا؟',
    ],
  },
  '19': {
    fr: [
      'Quand la sirène a montré une hache d’or puis une hache d’argent au bûcheron, pourquoi a-t-il dit la vérité ?',
      'À la place du bûcheron, aurait-il été difficile de résister à une belle hache brillante qui ne t’appartient pas ?',
      'Pourquoi est-ce si important de dire la vérité, même quand personne ne nous regarde ?',
    ],
    en: [
      'When the mermaid held up a golden axe and a silver axe, why did the woodcutter still tell the truth?',
      'In the woodcutter’s shoes, would it be hard to say no to a shiny treasure that does not belong to you?',
      'Why does telling the truth matter so much, even when nobody else is watching?',
    ],
    es: [
      'Cuando la sirena le mostró un hacha de oro y otra de plata al leñador, ¿por qué dijo la verdad?',
      'En el lugar del leñador, ¿habría sido difícil decir que no a un hacha tan brillante que no era tuya?',
      '¿Por qué es tan importante decir la verdad, incluso cuando nadie nos está mirando?',
    ],
    de: [
      'Als die Meerjungfrau dem Holzfäller eine goldene und eine silberne Axt zeigte — warum hat er trotzdem die Wahrheit gesagt?',
      'Wäre es an der Stelle des Holzfällers schwer gewesen, zu einer glänzenden Axt Nein zu sagen, die einem gar nicht gehört?',
      'Warum ist es so wichtig, die Wahrheit zu sagen, auch wenn niemand zuschaut?',
    ],
    pt: [
      'Quando a sereia mostrou um machado de ouro e outro de prata ao lenhador, por que disse ele a verdade?',
      'No lugar do lenhador, teria sido difícil dizer que não a um machado brilhante que não era teu?',
      'Por que é tão importante dizer a verdade, mesmo quando ninguém está a ver?',
    ],
    ar: [
      'عندما عرضت الحورية على الحطاب فأسًا من ذهب ثم فأسًا من فضة، لماذا قال الحقيقة؟',
      'لو كنت مكان الحطاب، هل سيكون صعبًا أن ترفض فأسًا لامعة لا تخصك؟',
      'لماذا يكون قول الحقيقة مهمًا جدًا حتى عندما لا يراقبنا أحد؟',
    ],
  },
};
