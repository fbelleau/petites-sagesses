export interface IllustratedPageDe {
  chapterTitle: string;
  paragraphs: string[];
  highlightQuote?: string;
  imageAlt: string;
  caption: string;
}

export interface IllustratedStoryDe {
  sourceNote: string;
  pages: IllustratedPageDe[];
}

export const ILLUSTRATED_STORIES_DE_PART_1: Record<string, IllustratedStoryDe> = {
  '01': {
    sourceNote:
      'Nach dem Märchen, erzählt von Judith Poirier (Sammlung von Geneviève Massignon) — Petites sagesses.',
    pages: [
      {
        chapterTitle: 'Ein hartnäckiges Kopfweh und ein großer Aufbruch',
        paragraphs: [
          'An diesem klaren Herbstmorgen wacht Oma Hühnchen mit schrecklichen Kopfschmerzen auf, die ihr unter den Federn pochen. Im Hühnerhof sitzen bleiben und jammern kommt für sie nicht infrage: Sie knotet sich ihr kariertes Leinentuch fest um, klemmt ihren kleinen Korb unter den Flügel und macht sich zu Fuß auf den Weg ins Dorf Sainte-Pétronille, um dort ein gutes Heilmittel zu finden.',
          'Die Landstraße ist lang und schlängelt sich zwischen goldenen Ahornbäumen hindurch, doch Oma Hühnchen schreitet entschlossen voran. Sie ahnt noch nicht, dass dieser einsame Spaziergang bald zu einem unvergesslichen gemeinsamen Abenteuer wird.',
        ],
        highlightQuote:
          '„Wenn dieser Schmerz nicht gehen will, dann gehe ich eben selbst nach Sainte-Pétronille und hole mir ein Heilmittel!“',
        imageAlt:
          'Oma Hühnchen spaziert auf einem Herbstweg in Richtung des Dorfes Sainte-Pétronille',
        caption:
          'Seite 1 — Oma Hühnchen verlässt den Hof und macht sich auf den Weg nach Sainte-Pétronille.',
      },
      {
        chapterTitle: 'Kleiner Schwarzer Kater, Lockenschaf und Frau Kuh',
        paragraphs: [
          'Kaum hat sie den ersten Holzzaun hinter sich gelassen, begegnet sie dem Kleinen Schwarzen Kater, der neugierig fragt, wohin sie so früh am Morgen eilt. Als Oma Hühnchen ihm von ihrem Kopfweh und ihrem Weg nach Sainte-Pétronille erzählt, beschließt der Kater sofort, sie zu begleiten und auf sie aufzupassen.',
          'Ein Stück weiter spitzt das Lockenschaf am Wiesenrand die Ohren und schließt sich fröhlich dem Marsch an, dicht gefolgt von der stattlichen und gutmütigen Frau Kuh. Was als einsamer Gang begann, verwandelt sich in eine heitere, fest verbundene kleine Reisegruppe.',
        ],
        imageAlt:
          'Oma Hühnchen spaziert fröhlich mit dem Kleinen Schwarzen Kater, dem Lockenschaf und Frau Kuh über einen Herbstweg',
        caption:
          'Seite 2 — Mit jeder freundlichen Begegnung unterwegs wächst die kleine Reisegruppe.',
      },
      {
        chapterTitle: 'Der dunkle Wald und das Licht am Ende des Weges',
        paragraphs: [
          'Über all dem Plaudern und gemeinsamen Wandern merken die vier Freunde gar nicht, wie die Sonne hinter den Hügeln versinkt. Bald führt der Pfad in einen dunklen Wald, in dem hohe Kiefern im kühlen Abendwind rauschen.',
          'Eng aneinander geschmiegt, um sich Mut zu machen, spähen Oma Hühnchen, Kleiner Schwarzer Kater, Lockenschaf und Frau Kuh in die Dunkelheit – bis in der Ferne ein sanfter goldener Schimmer aufleuchtet, der aus dem Fenster einer einsamen Waldhütte dringt.',
        ],
        imageAlt:
          'Oma Hühnchen und ihre drei Freunde im dunklen Wald, wie sie in der Ferne das warme Licht einer Hütte entdecken',
        caption:
          'Seite 3 — Bei Einbruch der Nacht schimmert zwischen den Bäumen ein tröstliches Licht.',
      },
      {
        chapterTitle: 'Gemeinsam zum großen Konzert in der Nacht',
        paragraphs: [
          'Als sie sich der Hütte nähern, entdecken die Gefährten, dass drinnen lärmende Eindringlinge sitzen, die müde Reisende niemals in Frieden hereinlassen würden. Doch statt in den kalten Wald zurückzukehren, ersinnt Oma Hühnchen einen schlauen Plan, bei dem jeder eine wichtige Rolle übernimmt.',
          'Frau Kuh stellt sich fest vor die Tür, Lockenschaf rückt dicht an ihre Seite, Oma Hühnchen flattert hoch hinauf und Kleiner Schwarzer Kater springt auf das Fensterbrett. Auf das vereinbarte Zeichen hin stimmen alle ein ohrenbetäubendes Konzert an – „Muh! Mäh! Gack-gack! Miau!“ – das die Störenfriede im Handumdrehen in den Wald vertreibt.',
        ],
        imageAlt:
          'Oma Hühnchen, Lockenschaf, Frau Kuh und Kleiner Schwarzer Kater singen gemeinsam vor der erleuchteten Waldhütte unter dem Sternenhimmel',
        caption:
          'Seite 4 — Gemeinsam verwandeln die vier Freunde die Angst in einen fröhlichen Sieg.',
      },
      {
        chapterTitle: 'Ein sanfter Morgen über Sainte-Pétronille',
        paragraphs: [
          'Nach einer warmen, erholsamen Nacht in der Hütte setzen die vier Freunde ihren Weg im ersten Morgenlicht fort. Hinter der nächsten Biegung erhebt sich endlich der weiße Kirchturm von Sainte-Pétronille im goldenen Licht.',
          'Oma Hühnchen bleibt stehen, legt einen Flügel an ihre Stirn und bricht in Lachen aus: Zwischen der frischen Luft, dem vielen Gelächter und der Treue ihrer neuen Freunde sind ihre Kopfschmerzen völlig verschwunden! Das beste Heilmittel war die ganze Zeit an ihrer Seite mitgewandert.',
        ],
        imageAlt:
          'Gouache-Illustration von Oma Hühnchen, die erleichtert neben dem Kleinen Schwarzen Kater, dem Lockenschaf und Frau Kuh im Morgenlicht vor Sainte-Pétronille lacht',
        caption:
          'Seite 5 — Der Kirchturm von Sainte-Pétronille im Morgenlicht, wo Freundschaft jedes Leid heilt.',
      },
      {
        chapterTitle: 'Die kleine Weisheit mit Sylvette der Eule',
        paragraphs: [
          'Als das Märchen zu Ende ist, öffnet Sylvette die Eule ihre großen neugierigen Augen, um mit Mark Kuzmin darüber zu sprechen. Gemeinsam entdecken sie, dass Oma Hühnchen gar nicht die Stärkste sein musste, um ans Ziel zu kommen: Sie nahm die Hilfe jedes Einzelnen an und vertraute auf die besonderen Gaben von Kleinem Schwarzen Kater, Lockenschaf und Frau Kuh.',
          'Darin liegt die ganze kleine Weisheit der Geschichte: Wenn wir Hilfe willkommen heißen und unsere Kräfte in Freundlichkeit vereinen, verlieren selbst die dunkelsten Wälder ihren Schrecken.',
        ],
        highlightQuote:
          '„Und du – wenn dir ein Weg lang oder schwer erscheint, wen möchtest du an deiner Seite haben, um dir Mut zu geben?“',
        imageAlt:
          'Gouache-Illustration von Sylvette der Eule auf einem goldenen Ahornast neben einer Laterne und einem offenen Märchenbuch mit Blick auf Sainte-Pétronille',
        caption:
          'Seite 6 — Das philosophische Gespräch von Sylvette der Eule und Mark Kuzmin.',
      },
    ],
  },

  '02': {
    sourceNote:
      'Nach der Legende aus Guna Yala, erzählt von Saulo Olmedo Evans — Petites sagesses.',
    pages: [
      {
        chapterTitle: 'Die Nacht, in der Igarobandu das Feuer stahl',
        paragraphs: [
          'Aufregung herrscht im Dorf Guna Yala! In der Abenddämmerung hat Igarobandu, ein ebenso gefürchteter wie selbstsüchtiger Jaguar, das Feuer aus jedem einzelnen Haus geraubt und tief in den tropischen Regenwald verschleppt.',
          'Ohne Flammen zum Kochen, zum Erhellen der Dunkelheit oder zum Wärmen der feuchten Nacht bleiben alle Feuerstellen kalt und schwarz. Die Familien rücken unter ihren Palmendächern zusammen und fragen sich, wie sie ohne dieses kostbare Licht weiterleben sollen.',
        ],
        imageAlt:
          'Das Dorf Guna Yala in blauer nächtlicher Kälte, während der Jaguar Igarobandu das Feuer in den Dschungel davonträgt',
        caption:
          'Seite 1 — Die erloschenen Feuerstellen von Guna Yala nach dem Raub des Jaguars Igarobandu.',
      },
      {
        chapterTitle: 'Der kleinste Freiwillige von allen',
        paragraphs: [
          'Unter dem Vollmond versammeln sich das ganze Dorf und die Tiere des Waldes, um einen mutigen Helden zu finden, der es mit Igarobandu aufnehmen kann. Doch selbst die größten Tiere weichen vor den Krallen und der Stärke des Jaguars zurück.',
          'Da tritt Aspan, die allerkleinste Eidechse, auf einen bemoosten Stein in der Mitte des Kreises. Obwohl er selbst zum Essen gar kein Feuer braucht, erklärt er mit ruhiger Stimme, dass er die Flamme zurückholen wird, um sein Dorf zu retten. Manche staunen über seine Winzigkeit, doch Aspan weiß, dass wahrer Mut sich nicht an der Körpergröße misst.',
        ],
        highlightQuote:
          '„Ich bin winzig klein, das stimmt – aber genau deshalb kann ich mich dem Jaguar unbemerkt nähern!“',
        imageAlt:
          'Die Bewohner von Guna Yala und die Tiere des Regenwaldes blicken erstaunt auf die kleine grüne Eidechse Aspan auf einem Stein im Mondlicht',
        caption:
          'Seite 2 — Aspan meldet sich vor dem versammelten Dorf und den Waldtieren freiwillig.',
      },
      {
        chapterTitle: 'Der zurückeroberte Funke vor den Augen des Jaguars',
        paragraphs: [
          'Durch die bläuliche Kühle des Dschungels gleitet Aspan von Liane zu Liane, ohne ein einziges Blatt rascheln zu lassen. Wo ein großes Tier Äste zum Knacken gebracht hätte, bewegt sich die kleine Eidechse lautlos wie ein Schatten.',
          'Am Versteck angekommen, wo Igarobandu neben dem gestohlenen Feuer eingenickt ist, beobachtet Aspan geduldig, atmet ruhig und wählt den perfekten Augenblick. Mit einer flinken, behutsamen Bewegung schnappt er sich einen glühenden Funken, der in der Nacht wie eine winzige Sonne leuchtet.',
        ],
        imageAlt:
          'Die kleine Eidechse Aspan hält auf einem bemoosten Ast nahe dem schlafenden Jaguar einen strahlenden Feuerfunken',
        caption:
          'Seite 3 — Mit Geduld und Geschick holt Aspan mitten in der Nacht einen Funken zurück.',
      },
      {
        chapterTitle: 'Der blitzschnelle Wettlauf durch den Regenwald',
        paragraphs: [
          'Plötzlich öffnet Igarobandu ein goldenes Auge und erblickt das davoneilende Leuchten! Wütend springt der mächtige Jaguar der kleinen Eidechse hinterher, sodass die Farne unter seinen Pfoten erzittern.',
          'Doch Aspan kennt jeden verborgenen Winkel des Waldes: Er huscht zwischen verschlungenen Wurzeln hindurch, springt über taufeuchte Blätter und schlüpft durch winzige Spalten, in denen die große Raubkatze stecken bleibt. Sorgsam behütet Aspan die kleine Flamme und rast geradenwegs auf die Dächer des Dorfes zu.',
        ],
        imageAlt:
          'Aspan springt mit der leuchtenden Flamme flink über bemooste Wurzeln Richtung Dorf, während der Jaguar hinter den Lianen zurückbleibt',
        caption:
          'Seite 4 — Aspans Schnelligkeit und Wendigkeit lassen Igarobandus Verfolgung scheitern.',
      },
      {
        chapterTitle: 'Die Rückkehr des Feuers — Wer zuletzt lacht, lacht am besten',
        paragraphs: [
          'Sobald Aspan den Funken mitten auf dem Dorfplatz ablegt, fangen trockene Zweige Feuer, und im Nu kehrt die Wärme in jedes Haus von Guna Yala zurück. Lachen, Gesang und goldenes Licht strahlen wieder auf den erleichterten Gesichtern.',
          'Die Dorfbewohner bejubeln die kleine Eidechse, die stets bescheiden und selbstlos geblieben ist. Wie das Sprichwort am Ende des Märchens sagt – „Wer zuletzt lacht, lacht am besten“ – haben Klugheit, Entschlossenheit und das große Herz des Kleinsten über rohe Gewalt gesiegt.',
        ],
        imageAlt:
          'Gouache-Illustration der Bewohner von Guna Yala und der Dschungeltiere, die fröhlich um das wieder entfachte Dorffeuer mit Aspan auf einem Stein feiern',
        caption:
          'Seite 5 — Die zurückgekehrte Flamme versammelt das ganze Dorf Guna Yala wieder am warmen Feuer.',
      },
      {
        chapterTitle: 'Die kleine Weisheit mit Sylvette der Eule',
        paragraphs: [
          'Nach der Erzählung von Saulo Olmedo Evans staunen Sylvette die Eule und Gloria Nathan über Aspans Tat. Warum hat eine so winzige Eidechse, die selbst gar kein Feuer benötigt, ein so großes Wagnis auf sich genommen?',
          'Weil wahrer Mut weder darin besteht, der Stärkste zu sein, noch nach Belohnung zu suchen: Mut heißt, seine eigenen Gaben – mögen sie noch so leise wirken – in den Dienst der ganzen Gemeinschaft zu stellen.',
        ],
        highlightQuote:
          '„Welche stille Gabe trägst du in dir, die den Menschen um dich herum eine große Hilfe sein kann?“',
        imageAlt:
          'Gouache-Illustration von Sylvette der Eule auf einem bemoosten Zweig im Regenwald von Guna Yala neben einer Laterne und einem offenen Buch',
        caption:
          'Seite 6 — Das philosophische Gespräch von Sylvette der Eule und Gloria Nathan.',
      },
    ],
  },

  '03': {
    sourceNote:
      'Nach dem traditionellen russischen Märchen, erzählt von Céline Jantet — Petites sagesses.',
    pages: [
      {
        chapterTitle: 'Verirrt im Birkenwald',
        paragraphs: [
          'An einem hellen Sommermorgen geht die kleine Mascha mit ihren Freundinnen in den Wald, um wilde Beeren zu pflücken. Von einem Strauch zum nächsten gelockt von den süßen roten Früchten, entfernt sie sich unbemerkt vom Weg und steht plötzlich ganz allein zwischen hohen weißen Birken.',
          'Als sie zwischen Farnen und Waldblumen den Heimweg sucht, entdeckt Mascha eine kleine Blockhütte, aus deren Schornstein ein feines Rauchwölkchen steigt. Erleichtert geht sie darauf zu, um nach dem Weg zu fragen.',
        ],
        imageAlt:
          'Mascha mit rotem Kopftuch und Beerenkorb entdeckt die Blockhütte im Birkenwald',
        caption:
          'Seite 1 — Mascha entdeckt die einsame Blockhütte tief im Birkenwald.',
      },
      {
        chapterTitle: 'Das Haus eines riesigen Bären',
        paragraphs: [
          'Die Holztür steht einen Spalt breit offen, doch niemand antwortet. Mascha ahnt nicht, dass sie das Haus eines riesigen Waldbären betreten hat. Als er am Abend heimkehrt, freut sich der Bär sehr über die Gesellschaft und verkündet mit tiefer Stimme, sie solle bei ihm bleiben, um zu kochen und seine Hütte in Ordnung zu halten.',
          'Doch statt in Angst oder Verzweiflung zu verfallen, beobachtet das kluge Mädchen seinen Gastgeber Tag für Tag in aller Ruhe. Sie weiß, dass sie ihn nicht mit Kraft besiegen kann – wohl aber mit einer gut durchdachten Idee, die jede Tür öffnet.',
        ],
        imageAlt:
          'Mascha in der Blockhütte gegenüber dem großen Braunbären in der Tür neben einem Tisch mit Samowar und Honigtopf',
        caption:
          'Seite 2 — In der Hütte des Bären bewahrt Mascha die Ruhe und schmiedet einen Plan.',
      },
      {
        chapterTitle: 'Die List mit dem Gebäckkorb',
        paragraphs: [
          'Eines Morgens bittet Mascha den Bären freundlich, ihren Großeltern im Dorf einen großen Korb voller frisch gebackener, warmer Küchlein zu bringen. Der Bär willigt ein, unter der Bedingung, dass sie in der Hütte bleibt.',
          'Kaum tritt der Bär vor die Tür, um nachzusehen, ob es regnet, schlüpft Mascha flink in den großen geflochtenen Rindenkorb, setzt sich das Tablett mit den goldenen Küchlein über den Kopf und hält mucksmäuschenstill. Der Bär kehrt zurück, hebt den schweren Korb auf seinen Rücken und stapft los Richtung Dorf!',
        ],
        imageAlt:
          'Mascha versteckt im großen geflochtenen Korb mit dem Gebäcktablett über dem Kopf, während der Bär vor der Tür zum Himmel schaut',
        caption:
          'Seite 3 — Unter den Küchlein versteckt beginnt Mascha ihre schlaue Heimreise.',
      },
      {
        chapterTitle: '„Setz dich nicht auf den Baumstumpf!“',
        paragraphs: [
          'Unterwegs zwischen den Birken wird der Bär allmählich müde, und der herrliche Duft der warmen Küchlein steigt ihm in die Nase. Er bleibt neben einem alten bemoosten Baumstumpf stehen und brummt, er könne sich ja kurz hinsetzen und ein einziges naschen.',
          'Sofort ertönt eine helle kleine Stimme aus dem Korb: „Ich seh dich, ich seh dich! Setz dich nicht auf den Stumpf, iss nicht mein Küchlein!“ Verblüfft über Maschas scharfe Augen schüttelt der Bär den Kopf, marschiert weiter und trägt seine Last ohne einen einzigen Bissen geradewegs bis ins Dorf.',
        ],
        imageAlt:
          'Der Braunbär mit dem großen Gebäckkorb auf dem Rücken hält verblüfft neben einem bemoosten Baumstumpf im Birkenwald an',
        caption:
          'Seite 4 — Mit ihrem klugen Einfall lenkt Mascha den Bären bis ans Ende des Weges.',
      },
      {
        chapterTitle: 'Das fröhliche Wiedersehen im Dorf',
        paragraphs: [
          'Am Gartentor der Großeltern angekommen, klopft der Bär laut an, um den Korb abzugeben. Doch sofort fangen die Dorfhunde an, aus Leibeskräften zu bellen! Erschrocken setzt der Bär den Korb vor dem Zaun ab und saust ohne zurückzublicken in den Wald davon.',
          'Die Großeltern öffnen das Tor, heben den Deckel – und entdecken ihre kleine Mascha wohlbehalten und strahlend! Überglücklich schließen sie sie in die Arme und feiern ihren Mut und ihren wachen Verstand.',
        ],
        imageAlt:
          'Die Großeltern umarmen Mascha freudig vor dem Dorftor, während die Hunde den erschrockenen Bären in den Wald verjagen',
        caption:
          'Seite 5 — Die lang ersehnte Rückkehr vor dem Gartentor der Großeltern.',
      },
      {
        chapterTitle: 'Die kleine Weisheit von Sylvette der Eule',
        paragraphs: [
          'Als Céline Jantet die Geschichte schließt, zwinkert Sylvette die Eule der klugen Mascha bewundernd zu. Selbst vor einem gewaltigen Bären geriet das kleine Mädchen nicht in Panik: Sie nahm sich Zeit zu beobachten, ruhig nachzudenken und eine sanfte, geistreiche Lösung zu erfinden.',
          'Wie Sylvette und ihr junger Gast besprechen, hilft uns ein kühler Kopf und Vertrauen in die eigene Fantasie oft dabei, unseren Weg zurückzufinden – selbst wenn ein Hindernis viel größer scheint als wir.',
        ],
        imageAlt:
          'Sylvette die Eule auf einem silbernen Birkenast in der Abenddämmerung neben einer warmen Laterne und einem offenen Märchenbuch',
        caption:
          'Seite 6 — Die philosophische Betrachtung von Sylvette der Eule.',
      },
    ],
  },

  '04': {
    sourceNote:
      'Nach dem Originalmärchen, geschrieben und erzählt von Renée Robitaille — Petites sagesses.',
    pages: [
      {
        chapterTitle: '„Igitt! Die Dicke-Bohnen-Suppe!“',
        paragraphs: [
          'In der gemütlichen Küche stellt Arthurs Mutter ihm eine große dampfende Schüssel grüner Dicke-Bohnen-Suppe hin. Stolz nennt sie sie die „Muskelsuppe“, weil man davon groß und stark wird.',
          'Doch Arthur rümpft die Nase und schneidet eine Grimasse: „Igitt!“ Er hat nicht die geringste Lust, diese grünen Bohnen hinunterzuschlucken, und überlegt sofort, wie er sie unbemerkt loswerden kann.',
        ],
        imageAlt:
          'Arthur sitzt am hölzernen Küchentisch und blickt auf seine dampfende Schüssel mit grüner Dicke-Bohnen-Suppe',
        caption:
          'Seite 1 — Die berühmte Schüssel Dicke-Bohnen-Suppe vor Arthur.',
      },
      {
        chapterTitle: 'Der heimliche Plan am Hühnerstall von Rouspète',
        paragraphs: [
          'Kaum dreht seine Mutter ihm den Rücken zu, schmuggelt Arthur die dicken Bohnen heimlich in seine Hosentaschen. Sobald er vom Tisch aufstehen darf, schleicht er auf Zehenspitzen hinaus zum Hühnerstall am Ende des Hofs.',
          'Dort schüttet er alle grünen Bohnen in den Futtertrog von Rouspète, seinem Lieblingshuhn, das sie bis zur allerletzten Bohne vergnügt aufpickt. Zufrieden geht Arthur ins Bett, fest überzeugt, den genialsten Streich aller Zeiten gelandet zu haben.',
        ],
        imageAlt:
          'Arthur hockt vor dem hölzernen Hühnerstall und schüttet heimlich grüne Bohnen aus seinen Taschen in den Trog des Huhns Rouspète',
        caption:
          'Seite 2 — Arthur überlässt seine Bohnen dem Futtertrog von Rouspète.',
      },
      {
        chapterTitle: 'Rouspète wird zu einem Riesenhuhn!',
        paragraphs: [
          'Am nächsten Morgen erwartet Arthur vor dem Hühnerstall eine gigantische Überraschung! Die „Muskelsuppe“ hat ihr Versprechen mehr als gehalten: Rouspète ist gewaltig gewachsen – so groß wie ein Strauß und mit bärenstarken Muskeln!',
          'Ehe Arthur auch nur piep sagen kann, schnappt das Riesenhuhn voller Stolz auf seine neue Kraft seinen kleinen Bruder Gustave am Latz der Latzhose und hebt ihn wie einen lachenden Luftballon in die Lüfte!',
        ],
        imageAlt:
          'Das straußengroße Riesenhuhn Rouspète hebt den kichernden kleinen Gustave vor dem staunenden Arthur in die Luft',
        caption:
          'Seite 3 — Die Muskelsuppe verwandelt Rouspète in die Riesin des Hühnerhofs.',
      },
      {
        chapterTitle: 'Eine Rettung voller Einfallsreichtum',
        paragraphs: [
          'Arthur erkennt augenblicklich, dass sein kleiner Trick vom Vorabend ein turbulentes Abenteuer ausgelöst hat. Jetzt muss er Gustave unbedingt sanft wieder herunterholen, ohne Rouspète zu erschrecken!',
          'Mit all seinem kühlen Kopf und seiner Liebe zu seinem kleinen Bruder erfindet Arthur neben einem weichen goldenen Heuhaufen eine clevere Ablenkung, holt Gustave wohlbehalten zurück auf die Erde und beruhigt das superstarke Huhn.',
        ],
        imageAlt:
          'Arthur fängt den lachenden kleinen Gustave sanft auf einem großen goldenen Heuhaufen auf, während das Riesenhuhn Rouspète ruhig Körner pickt',
        caption:
          'Seite 4 — Mit schnellem Einfall bringt Arthur Gustave behutsam wieder hinunter.',
      },
      {
        chapterTitle: 'Ein mutiger erster Löffel voller Neugier',
        paragraphs: [
          'Nach all der Aufregung wieder zurück in der warmen Küche, betrachtet Arthur seine Suppe mit ganz neuen Augen. Wenn Dicke-Bohnen-Suppe einem kleinen Huhn so viel Schwung verleiht, lohnt es sich vielleicht doch, einmal zu probieren!',
          'Vor dem schmunzelnden Blick seiner Mutter taucht Arthur mutig seinen Löffel in die grüne Brühe – und entdeckt verblüfft, dass das, was er unprobiert als „Igitt!“ abgetan hat, in Wahrheit köstlich schmeckt.',
        ],
        imageAlt:
          'Arthur kostet überrascht und vergnügt seinen ersten Löffel dampfender grüner Bohnensuppe unter dem warmen Lächeln seiner Mutter',
        caption:
          'Seite 5 — Sich ans Probieren zu wagen bringt manchmal die schönste Überraschung.',
      },
      {
        chapterTitle: 'Die kleine Weisheit von Sylvette der Eule',
        paragraphs: [
          'Immer noch kichernd über die Streiche des Riesenhuhns Rouspète lädt Sylvette die Eule ihr junges Publikum zum Nachdenken ein: Warum sagen wir oft „Das mag ich nicht“, noch bevor wir einen neuen Geschmack oder ein neues Abenteuer ausprobiert haben?',
          'Die kleine Weisheit in Arthurs Geschichte erinnert uns daran, dass mutiges Einstehen für kleine Dummheiten und Neugier auf Unbekanntes uns wachsen lassen – ganz ohne Riesenhuhn-Muskeln!',
        ],
        imageAlt:
          'Gouache-Illustration von Sylvette der Eule auf einem Ahornast mit leuchtender Laterne und offenem Buch unter dem Sternenhimmel',
        caption:
          'Seite 6 — Die philosophische Betrachtung von Sylvette der Eule.',
      },
    ],
  },

  '05': {
    sourceNote:
      'Nach dem traditionellen Märchen, erzählt von Marta Saenz de la Calzada — Petites sagesses.',
    pages: [
      {
        chapterTitle: 'Ein Weizenkorn und dreimal „Ich nicht!“',
        paragraphs: [
          'Beim gemütlichen Picken auf dem Bauernhof entdeckt die kleine rote Henne ein schönes goldenes Weizenkorn. Voller Begeisterung fragt sie ihre Nachbarn, wer ihr helfen möchte, es auszusäen, damit es wachsen kann.',
          '„Ich nicht!“, schnurrt die faule Katze auf ihrem Heuballen. „Ich nicht!“, seufzt der schläfrige Hund im Schatten. „Ich nicht!“, schnattert die Ente in ihrer Pfütze. „Na gut, dann mache ich es eben allein“, sagt die kleine rote Henne.',
        ],
        imageAlt:
          'Die kleine rote Henne hält ein goldenes Weizenkorn im Schnabel vor der schlafenden Katze, dem Hund und der Ente auf dem Hof',
        caption:
          'Seite 1 — Der Fund des goldenen Weizenkorns auf dem Bauernhof.',
      },
      {
        chapterTitle: 'Säen, gießen und geduldig pflegen',
        paragraphs: [
          'Sorgfältig bereitet die kleine rote Henne die Erde vor, pflanzt ihr Korn ein und gießt es jeden Tag in der Morgensonne. Geduldig zupft sie das Unkraut aus und hütet die zarten grünen Halme.',
          'Woche für Woche trägt ihre Ausdauer Früchte: Prächtige Weizenhalme strecken sich dem Himmel entgegen und tragen volle, schwer vergoldete Ähren.',
        ],
        imageAlt:
          'Die kleine rote Henne gießt ihre jungen Weizenhalme auf dem Hof, während Katze, Hund und Ente im Schatten schlummern',
        caption:
          'Seite 2 — Dank der geduldigen Pflege der kleinen Henne gedeiht der Weizen.',
      },
      {
        chapterTitle: 'Von der goldenen Ernte bis zum Backofen',
        paragraphs: [
          'Bald ist es Zeit, die Garben zu mähen, die Körner zu feinem Mehl zu mahlen, den Teig zu kneten und den großen Ziegelbackofen anzuheizen. Bei jedem einzelnen Schritt fragt die Henne erneut um Hilfe – und hört immer wieder dasselbe „Ich nicht!“.',
          'Ohne ein Wort der Klage bindet sie ihre Garben, knetet ihren Teig mit Hingabe und schiebt das Brot in der Abenddämmerung in den glühenden Ofen.',
        ],
        imageAlt:
          'Die kleine rote Henne steht stolz neben ihren goldenen Weizengarben und dem glühenden Backofen, während Katze und Ente vom Zaun aus zusehen',
        caption:
          'Seite 3 — Schritt für Schritt bringt die kleine Henne alles bis ins Backrohr.',
      },
      {
        chapterTitle: 'Der unwiderstehliche Duft von frischem Brot',
        paragraphs: [
          'Schon bald strömt ein wunderbarer Duft nach frischem, knusprigem Brot aus dem Ofen und schwebt über die Zäune hinweg – direkt zu den Schnurrhaaren der Katze, zur Nase des Hundes und zum Schnabel der Ente.',
          'Wie durch Zauber sind die drei Faulpelze plötzlich hellwach und voller Schwung! Als die kleine Henne fragt, wer ihr beim Essen des warmen Brotes helfen möchte, stürzen alle drei herbei und rufen: „Ich! Ich! Ich!“',
        ],
        imageAlt:
          'Die kleine rote Henne neben ihrem frisch gebackenen dampfenden Brotlaib, während Katze, Hund und Ente vom Duft angezogen herbeieilen',
        caption:
          'Seite 4 — Der herrliche Brotduft weckt plötzlich den ganzen Bauernhof.',
      },
      {
        chapterTitle: 'Der Wert von Mühe und Zusammenhalt',
        paragraphs: [
          'Vor dem großen goldenen Brotlaib auf dem Holztisch blickt die kleine rote Henne ihre Freunde sanft, aber bestimmt an. Sie erinnert sie daran, dass sie ganz allein gesät, gegossen, geerntet, gemahlen und gebacken hat, während die anderen sich ausruhten.',
          'Ein wenig verlegen begreifen die Tiere schließlich die Botschaft: Ein echtes Festmahl schmeckt noch viel besser, wenn alle vom allerersten Korn an gemeinsam mit anpacken!',
        ],
        imageAlt:
          'Die kleine rote Henne neben dem gedeckten Tisch mit aufgeschnittenem goldenem Brot spricht sanft mit den verlegenen Tieren Katze, Hund und Ente',
        caption:
          'Seite 5 — Das goldene Brot schenkt eine bleibende Lehre über gegenseitige Hilfe.',
      },
      {
        chapterTitle: 'Die kleine Weisheit von Sylvette der Eule',
        paragraphs: [
          'Nach der lebhaften Erzählung von Marta Saenz de la Calzada stellt Sylvette die Eule eine echte Philosophenfrage: An Stelle der kleinen roten Henne – hättest du das ganze Brot für dich behalten oder ein Stück geteilt und deine Freunde eingeladen, beim nächsten Mal mitzuhelfen?',
          'Diese kleine Weisheit regt dazu an, über Gerechtigkeit, Teamarbeit und die Freude nachzudenken, die wir empfinden, wenn wir gemeinsam etwas Wunderbares schaffen.',
        ],
        imageAlt:
          'Aquarell-Illustration von Sylvette der Eule auf einem Eichenast über dem Bauernhof und goldenen Weizenfeldern neben ihrer Laterne und einem offenen Buch',
        caption:
          'Seite 6 — Die philosophische Betrachtung von Sylvette der Eule.',
      },
    ],
  },

  '06': {
    sourceNote:
      'Nach dem Originalmärchen, geschrieben und erzählt von Ariane Labonté — Petites sagesses.',
    pages: [
      {
        chapterTitle: 'Die Begegnung auf der Waldlichtung',
        paragraphs: [
          'Am Waldrand begegnet ein Kind mit seiner kleinen Laterne einem reglosen Reh, das es aus großen sanften Augen anschaut. Als das Kind ganz leise näher tritt, um es nicht zu erschrecken, entdeckt es, dass das Reh verletzt ist: Sein Bein war in eine Falle geraten!',
          'Gerührt von der stillen Not des Tieres flüstert das Kind ihm zu, keine Angst zu haben. Es verspricht, alles zu tun, um ein Heilmittel zu finden, das ihm Gesundheit und Freiheit zurückgibt.',
        ],
        imageAlt:
          'Ein Kind mit goldener Laterne steht in der Abenddämmerung einem Reh auf einer stillen Waldlichtung gegenüber',
        caption:
          'Seite 1 — Das Kind verspricht, dem verletzten Reh zu helfen.',
      },
      {
        chapterTitle: 'Die Suche nach drei Tropfen Sonnenlicht',
        paragraphs: [
          'Für eine so zarte Wunde reicht kein gewöhnliches Heilmittel: Das Kind muss sich auf die Suche nach drei wundersamen Tropfen Sonnenlicht machen, die das Leben erwärmen und jeden Schmerz lindern können.',
          'Bei Tagesanbruch bricht das Kind auf den Waldwegen auf, das Herz voller Hoffnung und die Augen weit offen für die kleinen Wunder, die die Natur jenen schenkt, die aufmerksam lauschen.',
        ],
        imageAlt:
          'Das Kind mit Strickmütze und Wollpullover geht im Morgengrauen auf einem verschneiten Waldpfad und blickt zu drei leuchtenden Tropfen Sonnenlicht empor',
        caption:
          'Seite 2 — Drei Tropfen Sonnenlicht sollen Wärme und Heilung bringen.',
      },
      {
        chapterTitle: 'Die goldenen Schätze der Natur',
        paragraphs: [
          'Auf dem Weg über die sonnige Wiese entdeckt das Kind, dass die gesamte Natur helfen möchte, das Reh zu retten. Ein weites Feld schenkt ihm eine reife goldene Weizenähre, vollgesogen mit Sommersonne.',
          'Ein Stück weiter legt eine großzügige Biene etwas bernsteinfarbenen Honig in den Korb, und eine freundliche Henne vertraut ihm das leuchtende Gelb eines frischen Eis an. Jedes Lebewesen schenkt seinen eigenen Tropfen Licht!',
        ],
        imageAlt:
          'Das Kind auf einer goldenen Wiese mit einem Korb voller Weizenähre, Honig einer Biene und einem frischen Ei einer Henne',
        caption:
          'Seite 3 — Weizen, Bienenhonig und das Ei der Henne bringen den Korb zum Leuchten.',
      },
      {
        chapterTitle: 'Das Rezept für den Sonnenkuchen',
        paragraphs: [
          'Zurück mit seinem kostbaren Korb vereint das Kind behutsam alle Geschenke: das goldene Mehl der Weizenähre, die Süße des Honigs, das leuchtende Eigelb und die drei schimmernden Tropfen Sonnenlicht.',
          'Während es alles liebevoll und geduldig verrührt, entsteht ein kleiner runder goldener Kuchen, der eine sanfte, heilsame Wärme ausstrahlt – wie ein Sonnenstrahl, den man in den Händen halten könnte.',
        ],
        imageAlt:
          'Das Kind rührt bei Laternenlicht in einer gemütlichen Holzhütte den goldenen Kuchenteig, während drei leuchtende Tropfen Sonnenlicht in die Schüssel sinken',
        caption:
          'Seite 4 — Die goldenen Schätze der Natur vereinen sich zu einem Zauberkuchen.',
      },
      {
        chapterTitle: 'Der Zauberkuchen und die Heilung',
        paragraphs: [
          'Auf der sternenklaren Lichtung kniet das Kind leise nieder und hält dem Reh den strahlenden Kuchen hin. Angezogen von diesem beruhigenden Schein tritt das Tier vertrauensvoll näher und kostet davon.',
          'Sofort durchströmt eine goldene Wärme sein verletztes Bein und heilt es wie durch Zauber! Anmutig richtet sich das Reh auf, dankt dem Kind mit einem langen, leuchtenden Blick und springt frei in die friedliche Nacht hinaus.',
        ],
        imageAlt:
          'Das Kind kniet auf der sternenklaren Waldlichtung und reicht dem geheilten Reh einen leuchtenden goldenen Sonnenkuchen',
        caption:
          'Seite 5 — Der Sonnenkuchen heilt das Reh und schenkt ihm die Freiheit zurück.',
      },
      {
        chapterTitle: 'Die kleine Weisheit von Sylvette der Eule',
        paragraphs: [
          'Unter dem Sternenhimmel staunt Sylvette die Eule über die Sanftheit von Ariane Labontés Märchen. Um das Reh zu retten, wandte sich das Kind voller Dankbarkeit an die Felder, die Bienen und die Tiere – und zeigte, wie tief alles in der Natur miteinander verbunden ist.',
          'Die kleine Weisheit dieser Geschichte lehrt uns, dass Mitgefühl, Achtsamkeit für alles Lebendige und das Teilen kleiner Alltagsschätze wahre Wunder vollbringen können.',
        ],
        imageAlt:
          'Aquarell-Illustration von Sylvette der Eule auf einem verschneiten Ast im sternenklaren Winterwald neben ihrer Laterne, einem offenen Buch und drei goldenen Lichtern',
        caption:
          'Seite 6 — Die philosophische Betrachtung von Sylvette der Eule.',
      },
    ],
  },
};
