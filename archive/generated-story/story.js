(function () {
  "use strict";

  const characters = {
    narrator: { name: "Erzählung", color: "blue", symbol: "◆", style: "ruhig" },
    player: { name: "Du", color: "blue", symbol: "◇", style: "klar, leicht ironisch" },
    elias: { name: "Elias", age: 38, district: "8. Bezirk", color: "gold", symbol: "▣", style: "präzise, trocken, vorsichtig" },
    lukas: { name: "Lukas", age: 43, district: "Floridsdorf", color: "green", symbol: "♨", style: "warm, lang, ein wenig wienerisch" },
    michael: { name: "Michael", age: 40, district: "15. Bezirk", color: "red", symbol: "♪", style: "direkt, lebendig, international" }
  };

  const baseStats = {
    player: { direktheit: 50, empathie: 50, neugier: 50, unabhängigkeit: 55, romantik: 35 },
    routes: {
      elias: { affection: 20, trust: 25, compatibility: 25, tension: 10 },
      lukas: { affection: 20, trust: 25, compatibility: 20, tension: 10 },
      michael: { affection: 20, trust: 20, compatibility: 25, tension: 10 }
    }
  };

  const vocabulary = [
    ["oft","Adverb","","","よく","often","Kommst du oft hierher?",1,"日常生活"],
    ["der Deutschkurs","Nomen","der","Deutschkurse","ドイツ語講座","German course","Der Deutschkurs findet im Park statt.",1,"大学"],
    ["die Herkunft","Nomen","die","","出身","origin","Meine Herkunft erklärt nicht alles.",1,"自己紹介"],
    ["höflich","Adjektiv","","","丁寧な","polite","Eine höfliche Frage hilft.",1,"意見"],
    ["das Viertel","Nomen","das","Viertel","地区","quarter","Ich mag dieses Viertel.",1,"住居"],
    ["umziehen","Verb","","","引っ越す","to move","Ich möchte nicht ständig umziehen.",1,"住居"],
    ["die Bibliothek","Nomen","die","Bibliotheken","図書館","library","In der Bibliothek kann ich ruhig lernen.",2,"大学"],
    ["das Museum","Nomen","das","Museen","美術館","museum","Das Museum ist abends fast leer.",2,"美術"],
    ["die Ausstellung","Nomen","die","Ausstellungen","展示","exhibition","Die Ausstellung wirkt sehr klar.",2,"美術"],
    ["vergleichen","Verb","","","比較する","to compare","Man kann die Bezirke gut vergleichen.",2,"意見"],
    ["der Grund","Nomen","der","Gründe","理由","reason","Der Grund ist ziemlich praktisch.",2,"意見"],
    ["ausmachen","Verb","","","約束する","to arrange","Wir machen eine Zeit aus.",2,"日常生活"],
    ["der Filmabend","Nomen","der","Filmabende","映画の夜","film evening","Der Filmabend am Rathausplatz ist voll.",3,"音楽"],
    ["zustimmen","Verb","","","同意する","to agree","Ich stimme dir teilweise zu.",3,"意見"],
    ["widersprechen","Verb","","","反対する","to disagree","Darf ich kurz widersprechen?",3,"意見"],
    ["die Erfahrung","Nomen","die","Erfahrungen","経験","experience","Diese Erfahrung kenne ich aus Tokio.",3,"感情"],
    ["loben","Verb","","","褒める","to praise","Ich möchte dich nicht nur höflich loben.",3,"恋愛"],
    ["ehrlich","Adjektiv","","","正直な","honest","Ehrlich gesagt bin ich unsicher.",3,"意見"],
    ["die Grenze","Nomen","die","Grenzen","境界線","boundary","Diese Grenze ist mir wichtig.",4,"恋愛"],
    ["der Kompromiss","Nomen","der","Kompromisse","妥協","compromise","Ein Kompromiss muss für beide passen.",4,"意見"],
    ["die Ehe","Nomen","die","Ehen","結婚","marriage","Die Ehe ist für mich kein Pflichtziel.",4,"家族"],
    ["das Kind","Nomen","das","Kinder","子ども","child","Kinder sind keine kleine Nebenfrage.",4,"家族"],
    ["die Freiheit","Nomen","die","","自由","freedom","Freiheit ohne Verantwortung ist bequem.",4,"恋愛"],
    ["die Priorität","Nomen","die","Prioritäten","優先順位","priority","Meine Prioritäten sind Studium und Wohnung.",4,"日常生活"],
    ["sich entscheiden","Verb","","","決める","to decide","Ich entscheide mich nicht aus Angst.",5,"意見"],
    ["die Freundschaft","Nomen","die","Freundschaften","友情","friendship","Freundschaft ist kein Trostpreis.",5,"恋愛"],
    ["bedingt","Adjektiv","","","条件付きの","conditional","Eine Beziehung passt nur bedingt.",5,"恋愛"],
    ["allein","Adjektiv","","","一人で","alone","Allein heißt nicht leer.",5,"感情"],
    ["die Stadt","Nomen","die","Städte","都市","city","Diese Stadt fordert mich heraus.",5,"日常生活"],
    ["heiraten","Verb","","","結婚する","to marry","Ich heirate keine Idee.",5,"家族"],
    ["die Miete","Nomen","die","Mieten","家賃","rent","Die Miete entscheidet viel.",2,"住居"],
    ["der Bezirk","Nomen","der","Bezirke","区","district","Der achte Bezirk ist ruhig und teuer.",1,"住居"],
    ["die Donau","Nomen","die","","ドナウ川","Danube","An der Donau denke ich leichter.",2,"オーストリア語彙"],
    ["der Rathausplatz","Nomen","der","","市庁舎広場","Rathausplatz","Am Rathausplatz sitzen viele Menschen.",3,"オーストリア語彙"],
    ["die Donauinsel","Nomen","die","","ドナウインゼル","Danube Island","Die Donauinsel ist im Sommer lebendig.",3,"オーストリア語彙"],
    ["das Kaffeehaus","Nomen","das","Kaffeehäuser","カフェ","coffeehouse","Im Kaffeehaus bleibt man lange sitzen.",2,"オーストリア語彙"],
    ["die Melange","Nomen","die","Melangen","メランジェ","melange coffee","Eine Melange ist kein schneller Kaffee.",2,"オーストリア語彙"],
    ["der Schmäh","Nomen","der","","ウィーン風の冗談","Viennese wit","Schmäh heißt hier oft Humor mit Abstand.",3,"オーストリア語彙"],
    ["eh","Partikel","","","どうせ・まあ","anyway","Passt eh bedeutet: Es ist in Ordnung.",3,"オーストリア語彙"],
    ["leiwand","Adjektiv","","","いい感じの","great","Leiwand ist wienerisch für sehr gut.",3,"オーストリア語彙"],
    ["die Sauna","Nomen","die","Saunen","サウナ","sauna","Lukas redet gern über die Sauna.",2,"日常生活"],
    ["das Ufer","Nomen","das","Ufer","岸辺","riverbank","Am Ufer ist es abends kühler.",2,"自然"],
    ["das Grillen","Nomen","das","","BBQ","barbecue","Grillen ist für ihn fast Philosophie.",2,"日常生活"],
    ["die Tierethik","Nomen","die","","動物倫理","animal ethics","Tierethik ist kein kleines Thema.",2,"哲学"],
    ["die Vorlesung","Nomen","die","Vorlesungen","講義","lecture","Seine Vorlesung dauert immer länger.",2,"大学"],
    ["die Familie","Nomen","die","Familien","家族","family","Familie bedeutet nicht für alle dasselbe.",4,"家族"],
    ["das Vertrauen","Nomen","das","","信頼","trust","Vertrauen entsteht nicht durch Druck.",4,"恋愛"],
    ["die Nähe","Nomen","die","","近さ","closeness","Nähe braucht auch Abstand.",4,"恋愛"],
    ["der Abstand","Nomen","der","Abstände","距離","distance","Abstand kann freundlich sein.",4,"恋愛"],
    ["abhängig","Adjektiv","","","依存した","dependent","Ich möchte nicht abhängig wirken.",4,"恋愛"],
    ["selbstständig","Adjektiv","","","自立した","independent","Selbstständig heißt nicht kalt.",1,"意見"],
    ["die Wohnung","Nomen","die","Wohnungen","住居","apartment","Meine Wohnung muss praktisch sein.",2,"住居"],
    ["die Lage","Nomen","die","Lagen","立地","location","Die Lage ist wichtiger als Romantik.",2,"住居"],
    ["der Altbau","Nomen","der","Altbauten","古い建物","old building","Ein Altbau ist schön, aber nicht immer bequem.",2,"住居"],
    ["die Heizung","Nomen","die","Heizungen","暖房","heating","Im Winter zählt die Heizung.",2,"住居"],
    ["der Aufzug","Nomen","der","Aufzüge","エレベーター","elevator","Ohne Aufzug wird der Alltag schwer.",2,"住居"],
    ["die Galerie","Nomen","die","Galerien","ギャラリー","gallery","Die Galerie ist klein, aber mutig.",3,"美術"],
    ["das Licht","Nomen","das","Lichter","光","light","Das Licht verändert den Raum.",3,"美術"],
    ["der Rahmen","Nomen","der","Rahmen","額縁・枠","frame","Elias achtet auf jeden Rahmen.",2,"美術"],
    ["der Raum","Nomen","der","Räume","空間","space","Der Raum erzählt mit.",2,"美術"],
    ["die Balance","Nomen","die","","バランス","balance","Balance klingt schön, ist aber Arbeit.",4,"仕事"],
    ["die Karriere","Nomen","die","Karrieren","キャリア","career","Karriere ist nicht nur Status.",5,"仕事"],
    ["der Auftrag","Nomen","der","Aufträge","仕事の依頼","commission","Michael bekommt oft spontane Aufträge.",3,"仕事"],
    ["das Konzert","Nomen","das","Konzerte","コンサート","concert","Das Konzert beginnt spät.",3,"音楽"],
    ["die Probe","Nomen","die","Proben","リハーサル","rehearsal","Nach der Probe ist Michael hellwach.",3,"音楽"],
    ["die Bühne","Nomen","die","Bühnen","舞台","stage","Auf der Bühne wirkt alles leichter.",3,"音楽"],
    ["das Publikum","Nomen","das","","観客","audience","Das Publikum hört genauer als man denkt.",3,"音楽"],
    ["international","Adjektiv","","","国際的な","international","Sein Alltag ist sehr international.",3,"仕事"],
    ["die Beziehung","Nomen","die","Beziehungen","関係","relationship","Eine Beziehung braucht klare Worte.",5,"恋愛"],
    ["verbindlich","Adjektiv","","","責任ある・約束された","committed","Verbindlich muss nicht eng heißen.",5,"恋愛"],
    ["locker","Adjektiv","","","ゆるい","casual","Locker ist nicht automatisch frei.",5,"恋愛"],
    ["die Bedingung","Nomen","die","Bedingungen","条件","condition","Eine Bedingung kann fair sein.",5,"意見"],
    ["die Entscheidung","Nomen","die","Entscheidungen","決断","decision","Die Entscheidung gehört mir.",5,"意見"],
    ["passen","Verb","","","合う","to fit","Das passt zu meinem Leben.",5,"日常生活"],
    ["überfordern","Verb","","","負担をかける","to overwhelm","Das überfordert mich im Moment.",4,"感情"],
    ["vermissen","Verb","","","寂しく思う","to miss","Ich vermisse Ruhe, nicht Drama.",4,"感情"],
    ["respektieren","Verb","","","尊重する","to respect","Ich respektiere deine Meinung.",4,"意見"],
    ["erwarten","Verb","","","期待する","to expect","Was erwartest du von mir?",4,"恋愛"],
    ["klären","Verb","","","明確にする","to clarify","Wir sollten das klären.",4,"意見"],
    ["vorschlagen","Verb","","","提案する","to suggest","Ich schlage einen ruhigen Abend vor.",2,"意見"],
    ["einladen","Verb","","","誘う","to invite","Darf ich dich einladen?",2,"恋愛"],
    ["absagen","Verb","","","断る","to cancel/refuse","Ich sage heute lieber ab.",2,"日常生活"],
    ["bevorzugen","Verb","","","好む","to prefer","Ich bevorzuge klare Pläne.",2,"意見"],
    ["obwohl","Konjunktion","","","〜だけれど","although","Obwohl ich müde bin, komme ich mit.",3,"文法"],
    ["trotzdem","Adverb","","","それでも","nevertheless","Trotzdem möchte ich ehrlich bleiben.",3,"文法"],
    ["deshalb","Adverb","","","だから","therefore","Deshalb brauche ich Zeit.",3,"文法"],
    ["wenn","Konjunktion","","","もし・〜なら","if/when","Wenn du willst, reden wir später.",4,"文法"],
    ["als","Konjunktion","","","〜した時","when in past","Als ich ankam, war Wien fremd.",3,"文法"],
    ["dass","Konjunktion","","","〜ということ","that","Ich glaube, dass wir reden müssen.",4,"文法"],
    ["würde","Verbform","","","〜だろう・したい","would","Ich würde gern früher gehen.",2,"文法"],
    ["könnte","Verbform","","","できるかもしれない","could","Das könnte funktionieren.",4,"文法"],
    ["sollte","Verbform","","","すべきだろう","should","Wir sollten nichts erzwingen.",4,"文法"],
    ["meiner Meinung nach","Redemittel","","","私の意見では","in my opinion","Meiner Meinung nach ist das fair.",4,"意見"],
    ["es kommt darauf an","Redemittel","","","場合による","it depends","Es kommt darauf an, wie wir leben.",4,"意見"],
    ["für mich","Redemittel","","","私にとって","for me","Für mich ist Ruhe wichtig.",4,"意見"],
    ["ich brauche","Redemittel","","","私は必要としている","I need","Ich brauche einen klaren Plan.",4,"意見"],
    ["ich möchte","Redemittel","","","私は〜したい","I would like","Ich möchte heute ehrlich sein.",2,"意見"],
    ["ich bin nicht sicher","Redemittel","","","確信がない","I am not sure","Ich bin nicht sicher, ob das passt.",4,"意見"],
    ["das passt zu mir","Redemittel","","","それは私に合う","that suits me","Das passt zu mir.",5,"意見"],
    ["das ist mir zu viel","Redemittel","","","それは私には重すぎる","that is too much for me","Das ist mir zu viel.",4,"境界線"],
    ["der Alltag","Nomen","der","","日常","everyday life","Alltag ist romantischer als man denkt.",5,"日常生活"],
    ["die Ruhe","Nomen","die","","静けさ","calm","Ruhe ist für mich kein Luxus.",4,"感情"],
    ["die Klarheit","Nomen","die","","明確さ","clarity","Klarheit ist eine Form von Respekt.",4,"意見"],
    ["die Universität","Nomen","die","Universitäten","大学","university","Die Universität bleibt wichtig.",5,"大学"],
    ["die Sprache","Nomen","die","Sprachen","言語","language","Die Sprache verändert mein Leben.",5,"大学"]
  ].map((v, i) => ({
    id: "v" + (i + 1), de: v[0], pos: v[1], article: v[2], plural: v[3], ja: v[4], en: v[5],
    example: v[6], chapter: v[7], category: v[8], favorite: false, learned: false, hard: false
  }));

  const sceneSpecs = [
    [1,"c1_s1","narrator","Wasserpark, spätnachmittags","Der Deutschkurs sitzt im Gras. Du hast ein Heft, eine Wasserflasche und den festen Plan, heute nicht unnötig charmant zu wirken.","ウォーターパークの芝生でドイツ語講座が始まる。今日は無駄に愛想よくしないつもりだ。","The German class sits on the grass. You plan not to be unnecessarily charming today.",["der Deutschkurs","höflich","selbstständig"],"Selbstvorstellung mit Präsens und klaren kurzen Sätzen.","B1: ruhig, alltagstauglich, nicht zu privat.",["sagst deinen Namen","beobachtest erst"],"elias"],
    [1,"c1_s2","elias","Wasserpark","Kommst du oft zu diesem Deutschkurs? Ich habe dich hier noch nicht gesehen.","この講座にはよく来る？ここではまだ見たことがない。","Do you often come to this German class? I have not seen you here before.",["oft","der Deutschkurs"],"Frage mit Verb auf Position 1.","Höflich und direkt.",["ehrlich antworten","ironisch antworten"],"lukas"],
    [1,"c1_s3","player","Wasserpark","Nein, heute bin ich zum ersten Mal hier. Ich lerne lieber draußen, wenn das Wetter nicht dramatisch ist.","いいえ、今日は初めて。天気が大げさでなければ外で学ぶ方が好き。","No, this is my first time. I prefer studying outside when the weather is not dramatic.",["wenn","lernen"],"Nebensatz mit wenn am Ende.","Leicht ironisch, aber natürlich.",["Elias fragen","Lukas zuhören"],"elias"],
    [1,"c1_s4","lukas","Wasserpark","Servus. Ich bin Lukas. Keine Sorge, ich rede manchmal lang, aber meistens mit gutem Grund.","やあ、ルーカスだ。時々長く話すけど、たいてい理由はある。","Hi, I am Lukas. I sometimes talk for a long time, but usually with a good reason.",["der Grund","Servus"],"Servus ist in Österreich sehr üblich.","Dialektgruß: Standarddeutsch wäre Hallo.",["nach Floridsdorf fragen","über Länge scherzen"],"lukas"],
    [1,"c1_s5","michael","Wasserpark","Ich bin Michael. Nach dem Kurs gehe ich vielleicht zu einer Probe. Wien schläft im Sommer nicht früh.","ミヒャエルだ。授業のあとリハに行くかも。夏のウィーンは早く眠らない。","I am Michael. After class I may go to a rehearsal. Vienna does not sleep early in summer.",["die Probe","der Sommer"],"Vielleicht zeigt Unsicherheit oder offene Planung.","Natürlich, lebendig.",["nach Musik fragen","bei Deutsch bleiben"],"michael"],
    [1,"c1_s6","narrator","Wasserpark","Die Lehrerin bittet euch, höfliche Fragen zu üben: Herkunft, Alltag, Hobbys, aber ohne Verhör.","先生は丁寧な質問を練習させる。出身、日常、趣味。ただし尋問ではなく。","The teacher asks you to practice polite questions: origin, daily life, hobbies, not interrogation.",["die Herkunft","höflich"],"Ohne + Akkusativ: ohne Verhör.","Lernkontext.",["präzise fragen","weich fragen"],"elias"],
    [1,"c1_s7","elias","Wasserpark","Was gefällt dir an Wien, außer dass die Stadt sehr gut darin ist, Formulare zu verstecken?","ウィーンのどこが好き？書類を隠すのが上手な点以外で。","What do you like about Vienna, apart from its talent for hiding forms?",["die Stadt","gefallen"],"Was gefällt dir an ...? mit Dativ.","Trockener Humor.",["Museen nennen","Wohnung nennen"],"elias"],
    [1,"c1_s8","lukas","Wasserpark","Für mich ist Wien gut, weil man schnell am Wasser ist. Die Donau räumt den Kopf auf.","僕にとってウィーンは水辺が近いからいい。ドナウは頭を整理してくれる。","For me Vienna is good because water is close. The Danube clears the head.",["für mich","die Donau"],"Weil-Satz mit Verb am Ende.","Bildlich, aber B1-nah.",["Natur zustimmen","Stadt bevorzugen"],"lukas"],
    [1,"c1_s9","michael","Wasserpark","Ich mag, dass hier am Dienstag plötzlich ein Konzert wichtiger wird als ein Plan.","火曜日に急に予定よりコンサートが大事になるところが好きだ。","I like that here on a Tuesday a concert can suddenly become more important than a plan.",["das Konzert","dass"],"Dass-Satz als Objekt.","Locker und direkt.",["spontan mitgehen","Plan verteidigen"],"michael"],
    [1,"c1_s10","narrator","Wasserpark","Am Ende des Kurses soll jede Person eine Einladung formulieren. Du spürst drei sehr verschiedene Energien.","最後に誘いの文を作ることになる。三人の雰囲気はかなり違う。","At the end everyone formulates an invitation. You sense three very different energies.",["einladen","formulieren"],"Modalverb sollen: Aufgabe im Kurs.","Neutral.",["Elias wählen","Lukas wählen","Michael wählen"],"chapter1_quiz"],

    [2,"c2_s1","narrator","Wien","Du entscheidest, wohin du nach dem Kurs gehst. Bibliothek, Museum, Kaffeehaus oder Donauufer: Jede Wahl sagt etwas über dein Leben.","授業後の行き先を選ぶ。図書館、美術館、カフェ、ドナウ川沿い。どれも生活観を映す。","You choose where to go after class. Library, museum, coffeehouse or the Danube bank: each says something about your life.",["die Bibliothek","das Museum","das Kaffeehaus","das Ufer"],"Wohin? mit Akkusativrichtung.","Entscheidungsszene.",["Bibliothek","Museum","Kaffeehaus","Donauufer"],"route"],
    [2,"c2_library1","narrator","Bibliothek","In der Bibliothek riecht es nach Papier, Staub und vernünftigen Entscheidungen. Elias steht zwischen zwei Regalen.","図書館は紙と埃と合理的判断の匂いがする。エリアスが棚の間にいる。","The library smells of paper, dust and sensible decisions. Elias stands between two shelves.",["die Bibliothek","vernünftig"],"Es riecht nach + Dativ.","Ruhige Beschreibung.",["Elias begrüßen","leise bleiben"],"elias"],
    [2,"c2_library2","elias","Bibliothek","Ich suche ein Buch über Ausstellungsräume. Und du? Fliehst du vor Menschen oder vor Hitze?","展示空間の本を探している。君は人から逃げてる？暑さから？","I am looking for a book about exhibition spaces. And you? Escaping people or heat?",["die Ausstellung","der Raum"],"Oder-Frage mit Humor.","Ironisch, aber freundlich.",["vor Hitze","vor Lärm"],"elias"],
    [2,"c2_library3","elias","Bibliothek","Das verstehe ich. Ruhe ist manchmal kein Luxus, sondern eine Arbeitsbedingung.","わかる。静けさは時々贅沢ではなく作業条件だ。","I understand. Calm is sometimes not a luxury but a working condition.",["die Ruhe","die Bedingung"],"Sondern korrigiert eine Aussage.","Natürlich und reflektiert.",["zustimmen","nach Arbeit fragen"],"elias"],
    [2,"c2_museum1","narrator","Museum","Im Museum ist es kühl. Eine kleine Ausstellung zeigt Entwürfe für moderne Wohnungen in alten Häusern.","美術館は涼しい。古い建物の現代的な住居設計の小展示がある。","The museum is cool. A small exhibition shows designs for modern apartments in old houses.",["das Museum","der Altbau","die Wohnung"],"Adjektivdeklination in moderne Wohnungen.","B1/B2 mit Kontext.",["Elias suchen","allein schauen"],"elias"],
    [2,"c2_museum2","elias","Museum","Ein schöner Altbau ohne Aufzug ist wie eine kluge Person ohne Kalender: interessant, aber schwierig im Alltag.","エレベーターのない美しい古い建物は、カレンダーのない賢い人のようだ。面白いけど日常では難しい。","A beautiful old building without an elevator is like a clever person without a calendar: interesting but hard in daily life.",["der Altbau","der Aufzug","der Alltag"],"Vergleich mit wie.","Trocken, erwachsen.",["praktisch zustimmen","Romantik verteidigen"],"elias"],
    [2,"c2_museum3","elias","Museum","Du denkst ziemlich praktisch. Das ist selten romantisch, aber oft gesund.","君はかなり実用的に考えるね。ロマンチックでは少ないが、健康的なことが多い。","You think quite practically. That is rarely romantic but often healthy.",["praktisch","gesund"],"Aber verbindet Kontrast.","Kompliment ohne Kitsch.",["Kompliment annehmen","Konter geben"],"elias"],
    [2,"c2_cafe1","narrator","Kaffeehaus","Im alten Kaffeehaus klirren Tassen. Lukas sitzt mit einem Notizbuch und sieht aus, als würde er gleich eine Weltordnung erklären.","古いカフェでカップが鳴る。ルーカスはノートを持ち、今にも世界秩序を説明しそうだ。","In the old coffeehouse cups clink. Lukas sits with a notebook and looks ready to explain a world order.",["das Kaffeehaus","die Melange"],"Als würde + Konjunktiv II.","B2-Form, mit Humor.",["zu Lukas gehen","Melange bestellen"],"lukas"],
    [2,"c2_cafe2","lukas","Kaffeehaus","Ich denke über Tierethik nach. Also eigentlich über Vertrauen. Es hängt alles zusammen, leider.","動物倫理について考えている。つまり本当は信頼について。残念ながら全部つながっている。","I am thinking about animal ethics. Actually about trust. Everything is connected, unfortunately.",["die Tierethik","das Vertrauen"],"Eigentlich korrigiert oder präzisiert.","Lukas typisch: warm und lang.",["nachfragen","Grenze setzen"],"lukas"],
    [2,"c2_cafe3","lukas","Kaffeehaus","Keine Sorge, ich kann auch kurz sein. Manchmal. Wenn die Welt mitmacht.","心配しないで、短くも話せる。時々ね。世界が協力すれば。","Do not worry, I can also be brief. Sometimes. If the world cooperates.",["wenn","kurz"],"Wenn-Satz elliptisch, aber verständlich.","Humorvoll.",["lachen","Thema wechseln"],"lukas"],
    [2,"c2_donau1","narrator","Donauufer","Am Ufer ist die Luft leichter. Michael telefoniert auf Deutsch, dann Englisch, dann Kroatisch, und winkt dir zu.","岸辺は空気が軽い。ミヒャエルはドイツ語、英語、クロアチア語で電話し、手を振る。","At the bank the air feels lighter. Michael calls in German, then English, then Croatian, and waves.",["das Ufer","international"],"Auf + Sprache: auf Deutsch.","Alltag international.",["winken","weitergehen"],"michael"],
    [2,"c2_donau2","michael","Donauufer","Ich organisiere ein kleines Konzert. Es ist fast fertig, also natürlich gar nicht fertig.","小さなコンサートを企画している。ほぼ完成、つまり当然まだ全然完成していない。","I am organizing a small concert. It is almost ready, so of course not ready at all.",["organisieren","das Konzert"],"Also zeigt Folge, hier ironisch.","Kreativer Arbeitsalltag.",["helfen anbieten","Abstand halten"],"michael"],
    [2,"c2_donau3","michael","Donauufer","Ich mag Menschen, die klar sagen, ob sie Zeit haben. Halb ja ist oft ein ganzes Problem.","時間があるかはっきり言う人が好きだ。半分のYESはしばしば完全な問題だ。","I like people who clearly say whether they have time. Half yes is often a whole problem.",["klar","das Problem"],"Ob-Satz als indirekte Frage.","Direkt, nicht kalt.",["klar zusagen","klar absagen"],"michael"],
    [2,"c2_s_end","narrator","Abend","Du hast eine Einladung ausgesprochen oder abgelehnt. Beides ist Grammatik des Lebens.","あなたは誘うか断るかした。どちらも人生の文法だ。","You have made or refused an invitation. Both are grammar of life.",["einladen","absagen"],"Perfekt mit haben.","Zusammenfassung.",["weiter zur Nacht","erst reflektieren"],"chapter2_quiz"],

    [3,"c3_s1","narrator","Sommernacht","Die Stadt wird dunkel und golden. Heute entscheidet der Zufall: Filmfestival, Konzert, Donauinsel oder Galerie.","街は暗く金色になる。今夜は偶然が決める。映画祭、コンサート、ドナウインゼル、ギャラリー。","The city turns dark and golden. Chance decides tonight: film festival, concert, Danube Island or gallery.",["der Rathausplatz","die Galerie","die Donauinsel"],"Aufzählung mit oder.","Atmosphäre.",["Rathausplatz","Konzert","Donauinsel","Galerie"],"event"],
    [3,"c3_film1","elias","Rathausplatz","Der Film war nicht perfekt, aber er hatte Haltung. Das ist mir lieber als glatte Schönheit.","映画は完璧ではないけれど姿勢があった。滑らかな美しさより好ましい。","The film was not perfect, but it had attitude. I prefer that to smooth beauty.",["obwohl","die Haltung"],"Präteritum war/hatte in Bewertung.","B1/B2 Kunstgespräch.",["zustimmen","widersprechen"],"elias"],
    [3,"c3_film2","elias","Rathausplatz","Du widersprichst angenehm präzise. Das passiert nicht jeden Abend.","君の反論は気持ちよく正確だ。毎晩起こることじゃない。","You disagree pleasantly precisely. That does not happen every evening.",["widersprechen","präzise"],"Adverbiale Beschreibung.","Kompliment für Direktheit.",["Kompliment erwidern","sachlich bleiben"],"elias"],
    [3,"c3_concert1","michael","Konzert","Das Publikum war wach. Ich liebe diese Minute, wenn alle noch reden wollen und niemand nach Hause geht.","観客は冴えていた。みんなまだ話したくて誰も帰らない瞬間が好きだ。","The audience was awake. I love that minute when everyone still wants to talk and no one goes home.",["das Publikum","die Bühne"],"Wenn als temporaler Nebensatz.","Natürlich enthusiastisch.",["ihn loben","Ruhe suchen"],"michael"],
    [3,"c3_concert2","michael","Konzert","Danke. Aber sag mir lieber ehrlich, was nicht funktioniert hat. Davon lerne ich mehr.","ありがとう。でもうまくいかなかった点を正直に言って。その方が学べる。","Thanks. But tell me honestly what did not work. I learn more from that.",["ehrlich","funktionieren"],"Indirekte Frage mit was.","Direkte Feedbackkultur.",["ehrliches Feedback","nur loben"],"michael"],
    [3,"c3_island1","lukas","Donauinsel","Leiwand, oder? Standarddeutsch: wirklich schön. Hier klingt es nur weniger brav.","レイワンド、だろ？標準語では本当に素敵。ここでは少し優等生っぽくない。","Leiwand, right? Standard German: really nice. Here it just sounds less well-behaved.",["leiwand","Standarddeutsch"],"Dialektwort mit Erklärung.","Österreich-Hinweis: informell, freundlich.",["Wort wiederholen","Standard bleiben"],"lukas"],
    [3,"c3_island2","lukas","Donauinsel","Als ich jünger war, dachte ich, Nähe muss immer groß sein. Jetzt glaube ich: Sie muss ehrlich sein.","若い頃、近さはいつも大きいべきだと思っていた。今は正直であるべきだと思う。","When I was younger, I thought closeness had to be big. Now I think it has to be honest.",["als","die Nähe","ehrlich"],"Als für einmalige Vergangenheit.","Reflektiert.",["Gefühl teilen","vorsichtig bleiben"],"lukas"],
    [3,"c3_gallery1","elias","Galerie","Diese kleine Galerie kann mehr als manche große Institution. Weniger Geld, mehr Mut.","この小さなギャラリーは大きな機関よりできることがある。お金は少ないが勇気は多い。","This small gallery can do more than some big institutions. Less money, more courage.",["die Galerie","die Institution"],"Komparativ mehr/weniger.","Kunst und Arbeit.",["Mut bewundern","Geld erwähnen"],"elias"],
    [3,"c3_gallery2","michael","Galerie","Ich kenne die Kuratorin. Vielleicht machen wir hier einmal Musik. Nicht als Dekoration, sondern als Gespräch.","キュレーターを知ってる。いつかここで音楽をやるかも。飾りではなく会話として。","I know the curator. Maybe we will make music here one day. Not as decoration but as conversation.",["die Musik","das Gespräch"],"Nicht ..., sondern ...","Künstlerisch, aber verständlich.",["Idee mögen","Grenzen fragen"],"michael"],
    [3,"c3_s_end","narrator","Sommernacht","Du gehst spät nach Hause. In deinem Kopf bleiben Sätze, die besser sind als jedes Vokabelkärtchen.","遅く帰宅する。頭には単語カードよりよい文が残っている。","You go home late. Sentences remain in your head, better than any flashcard.",["der Satz","das Vokabelkärtchen"],"Relativsatz mit die.","Lernreflexion.",["weiter","notieren"],"chapter3_quiz"],

    [4,"c4_s1","narrator","Wien","Eine Beziehung besteht nicht nur aus schönen Abenden. Jetzt kommen Miete, Zeit, Familie und Erwartungen an den Tisch.","関係は美しい夜だけではない。家賃、時間、家族、期待がテーブルに来る。","A relationship is not only beautiful evenings. Now rent, time, family and expectations come to the table.",["die Beziehung","die Miete","erwarten"],"Nicht nur ..., sondern auch implizit.","Konflikt ohne richtige Lösung.",["Elias treffen","Lukas treffen","Michael treffen"],"conflict"],
    [4,"c4_elias1","elias","Josefstadt","Ich mag dich. Aber ich brauche klare Strukturen. Spontane Gefühle sind nicht mein bestes Fach.","君が好きだ。でも明確な構造が必要だ。突発的な感情は得意科目ではない。","I like you. But I need clear structures. Spontaneous feelings are not my best subject.",["ich brauche","die Klarheit"],"Aber markiert Grenze.","Elias benennt Schwäche.",["klar antworten","weich ausweichen"],"elias"],
    [4,"c4_elias2","elias","Josefstadt","Wenn wir uns sehen, möchte ich wissen, ob es wirklich zu deinem Leben passt.","会うなら、それが本当に君の生活に合うか知りたい。","If we see each other, I want to know whether it really fits your life.",["wenn","das passt zu mir"],"Ob als indirekte Frage.","Er sucht Verlässlichkeit.",["Bedingung nennen","romantisch beruhigen"],"elias"],
    [4,"c4_elias3","player","Josefstadt","Für mich ist eine Beziehung nur sinnvoll, wenn sie meinen Alltag nicht auffrisst.","私にとって、関係は日常を食い尽くさない時だけ意味がある。","For me a relationship only makes sense if it does not eat up my everyday life.",["für mich","der Alltag","wenn"],"Wenn-Bedingung.","Klare Grenze.",["Kompromiss suchen","Distanz wählen"],"chapter4_quiz"],
    [4,"c4_lukas1","lukas","Floridsdorf","Ich glaube nicht sehr an die Ehe als System. Aber ich glaube sehr an ein Zuhause mit jemandem.","制度としての結婚はあまり信じない。でも誰かとの家は強く信じている。","I do not believe much in marriage as a system. But I strongly believe in a home with someone.",["die Ehe","das Zuhause"],"An etwas glauben + Akkusativ.","Differenziert.",["System diskutieren","Gefühl würdigen"],"lukas"],
    [4,"c4_lukas2","lukas","Floridsdorf","Und ja, Familie ist mir wichtig. Nicht als Pflicht, eher als Netz. Verstehst du?","それに家族は大事だ。義務としてではなく、むしろ網として。わかる？","And yes, family matters to me. Not as a duty, more as a network. Do you understand?",["die Familie","die Pflicht"],"Nicht als ..., eher als ...","Warm, etwas intensiv.",["Grenze setzen","Verständnis zeigen"],"lukas"],
    [4,"c4_lukas3","player","Floridsdorf","Ich verstehe es. Trotzdem möchte ich nicht in ein Lebensmodell rutschen, das ich nicht gewählt habe.","わかる。それでも、自分で選んでいない生活モデルに滑り込みたくない。","I understand. Nevertheless I do not want to slide into a life model I did not choose.",["trotzdem","wählen"],"Relativsatz: das ich gewählt habe.","B2 leicht, wichtige Grenze.",["Alternative anbieten","Pause wünschen"],"chapter4_quiz"],
    [4,"c4_michael1","michael","15. Bezirk","Bei mir mischen sich Liebe und Arbeit oft. Das ist ehrlich, aber nicht immer bequem.","僕の場合、愛と仕事はよく混ざる。正直だけどいつも快適ではない。","For me love and work often mix. That is honest, but not always comfortable.",["die Liebe","die Arbeit"],"Sich mischen reflexiv.","Michael benennt Risiko.",["Freiheit mögen","Trennung brauchen"],"michael"],
    [4,"c4_michael2","michael","15. Bezirk","Ich will keine Person, die auf mich wartet wie auf einen Zug mit Verspätung.","遅延列車みたいに僕を待つ人は望んでいない。","I do not want a person who waits for me like for a delayed train.",["warten","die Verspätung"],"Relativsatz mit die.","Direkt und respektvoll.",["Unabhängigkeit zeigen","mehr Sicherheit fordern"],"michael"],
    [4,"c4_michael3","player","15. Bezirk","Freiheit passt zu mir. Aber ich brauche Verbindlichkeit, sonst ist es nur ein schöner Kalenderfehler.","自由は私に合う。でも責任ある約束が必要。でなければ美しい予定ミスにすぎない。","Freedom suits me. But I need commitment, otherwise it is only a beautiful calendar mistake.",["die Freiheit","verbindlich","sonst"],"Sonst zeigt Konsequenz.","Klar und humorvoll.",["Bedingung stellen","Freundschaft wählen"],"chapter4_quiz"],

    [5,"c5_s1","narrator","Universität","Am nächsten Morgen sitzt du in der Universität. Dein Heft ist voll mit Sätzen, aber die Entscheidung schreibt sich nicht von allein.","翌朝、大学にいる。ノートは文でいっぱいだが、決断は自動では書かれない。","The next morning you sit at the university. Your notebook is full of sentences, but the decision does not write itself.",["die Universität","die Entscheidung"],"Sich schreiben reflexiv/passivnah.","Entscheidungsszene.",["Elias anrufen","Lukas anrufen","Michael anrufen","alle treffen","allein bleiben"],"decision"],
    [5,"c5_elias","elias","Museum","Ich verspreche keine großen Gesten. Ich kann dir aber Zeit, Respekt und ehrliche Gespräche anbieten.","大きな身振りは約束しない。でも時間、尊重、正直な会話は提案できる。","I do not promise grand gestures. But I can offer time, respect and honest conversations.",["respektieren","das Gespräch"],"Anbieten mit Dativ/Akkusativ.","Elias' Stärke und Grenze.",["Beziehung versuchen","Freundschaft wählen","Bedingung stellen"],"ending"],
    [5,"c5_lukas","lukas","Donau","Ich möchte ein Leben, das warm ist. Ob mit Ehe oder ohne, darüber können wir ehrlich reden.","温かい人生がほしい。結婚ありでもなしでも、それは正直に話し合える。","I want a life that is warm. With or without marriage, we can talk honestly about it.",["ob","die Ehe","ehrlich"],"Ob ... oder ...","Lukas wird flexibler.",["Ehe wählen","ohne Ehe wählen","Abstand wählen"],"ending"],
    [5,"c5_michael","michael","Bühne","Ich will dich nicht in mein Chaos ziehen. Aber wenn du mitgehst, dann als eigene Person.","君を僕の混沌に引き込みたくない。でも一緒に来るなら、自分自身として来てほしい。","I do not want to pull you into my chaos. But if you come along, then as your own person.",["wenn","die Person"],"Wenn-Bedingung.","Direkt und freiheitsliebend.",["Liebe wählen","klare Regeln","Freundschaft"],"ending"],
    [5,"c5_all","narrator","Kaffeehaus","Ihr vier sitzt an einem kleinen Tisch. Es ist absurd friedlich. Niemand gewinnt dich wie einen Preis.","四人で小さなテーブルに座る。妙に平和だ。誰もあなたを賞品のように勝ち取らない。","The four of you sit at a small table. It is absurdly peaceful. Nobody wins you like a prize.",["die Freundschaft","gewinnen"],"Niemand + Verb Singular.","Nicht-romantische Lösung.",["Freundschaft","unklar lassen","Distanz"],"ending"],
    [5,"c5_solo","player","Wien","Ich wähle heute keinen Mann. Ich wähle meine Sprache, meine Arbeit, meine Wege durch diese Stadt.","今日は誰も選ばない。自分の言語、仕事、この街を歩く道を選ぶ。","Today I choose no man. I choose my language, my work, my paths through this city.",["die Sprache","die Stadt","wählen"],"Aufzählung mit Possessivartikel.","Selbstbestimmt.",["Wien wählen","Single wählen","Abstand zu allen"],"ending"]
  ];

  const scenes = {};
  function tr(de, ja, en) { return { de, ja, en }; }
  function effectsFor(route, flavor) {
    const base = { player: {}, routes: {} };
    const p = base.player;
    if (flavor === 0) { p.direktheit = 4; p.unabhängigkeit = 2; }
    if (flavor === 1) { p.empathie = 4; p.romantik = 2; }
    if (flavor === 2) { p.neugier = 4; p.direktheit = 1; }
    if (flavor === 3) { p.unabhängigkeit = 4; p.empathie = -1; }
    if (route && characters[route]) {
      base.routes[route] = {
        affection: flavor === 1 ? 4 : 2,
        trust: flavor === 0 || flavor === 3 ? 3 : 1,
        compatibility: flavor === 2 || flavor === 0 ? 3 : flavor === 1 ? 1 : 2,
        tension: flavor === 3 ? 2 : flavor === 1 ? -1 : 0
      };
      if (route === "elias" && flavor === 1) base.routes[route].compatibility = -1;
      if (route === "lukas" && flavor === 0) base.routes[route].tension = 2;
      if (route === "michael" && flavor === 1) base.routes[route].compatibility = -2;
    }
    return base;
  }
  function choice(id, textDe, textJa, textEn, label, next, route, flavor) {
    return { id, text: tr(textDe, textJa, textEn), label, next, effects: effectsFor(route, flavor),
      after: {
        de: "Diese Antwort wirkt " + label + ". Sie verändert nicht nur Sympathie, sondern auch Vertrauen und Passung.",
        ja: "この返答は「" + label + "」に近い印象です。好感度だけでなく信頼と相性も動きます。",
        en: "This answer feels " + label + ". It changes not only affection but also trust and compatibility."
      }
    };
  }

  sceneSpecs.forEach((s, index) => {
    const [chapter,id,speaker,location,de,ja,en,vocab,grammar,natural,choiceTexts,route] = s;
    let nextDefault = sceneSpecs[index + 1] ? sceneSpecs[index + 1][1] : "c5_s1";
    const choices = [];
    if (route === "route") {
      choices.push(choice(id+"_lib","Ich gehe in die Bibliothek.","図書館へ行く。","I go to the library.","neutral","c2_library1","elias",2));
      choices.push(choice(id+"_mus","Das Museum passt heute besser.","今日は美術館の方が合う。","The museum fits better today.","höflich","c2_museum1","elias",0));
      choices.push(choice(id+"_caf","Ein Kaffeehaus ist vernünftig.","カフェが合理的だ。","A coffeehouse is sensible.","humorvoll","c2_cafe1","lukas",1));
      choices.push(choice(id+"_don","Ich brauche Luft an der Donau.","ドナウ川の空気が必要。","I need air by the Danube.","direkt","c2_donau1","michael",3));
    } else if (route === "event") {
      choices.push(choice(id+"_film","Ich gehe zum Rathausplatz.","市庁舎広場へ行く。","I go to Rathausplatz.","neutral","c3_film1","elias",2));
      choices.push(choice(id+"_concert","Ich gehe zum Konzert.","コンサートへ行く。","I go to the concert.","romantisch","c3_concert1","michael",1));
      choices.push(choice(id+"_island","Ich fahre zur Donauinsel.","ドナウインゼルへ行く。","I go to Danube Island.","höflich","c3_island1","lukas",1));
      choices.push(choice(id+"_gallery","Ich suche die kleine Galerie.","小さなギャラリーを探す。","I look for the small gallery.","direkt","c3_gallery1","elias",0));
    } else if (route === "conflict") {
      choices.push(choice(id+"_e","Ich treffe Elias und kläre die Struktur.","エリアスと会い、構造を明確にする。","I meet Elias and clarify the structure.","direkt","c4_elias1","elias",0));
      choices.push(choice(id+"_l","Ich fahre nach Floridsdorf zu Lukas.","フロリズドルフのルーカスに会う。","I go to Floridsdorf to see Lukas.","empathisch","c4_lukas1","lukas",1));
      choices.push(choice(id+"_m","Ich treffe Michael im 15. Bezirk.","15区でミヒャエルに会う。","I meet Michael in the 15th district.","neutral","c4_michael1","michael",2));
    } else if (route === "decision") {
      choices.push(choice(id+"_e","Elias. Langsam, aber klar.","エリアス。ゆっくり、でも明確に。","Elias. Slowly, but clearly.","vorsichtig","c5_elias","elias",0));
      choices.push(choice(id+"_l","Lukas. Warm, aber mit Grenzen.","ルーカス。温かく、でも境界線ありで。","Lukas. Warm, but with boundaries.","höflich","c5_lukas","lukas",1));
      choices.push(choice(id+"_m","Michael. Frei, aber verbindlich.","ミヒャエル。自由に、でも責任を持って。","Michael. Free, but committed.","direkt","c5_michael","michael",3));
      choices.push(choice(id+"_all","Ich will Freundschaft prüfen.","友情を試したい。","I want to try friendship.","neutral","c5_all",null,2));
      choices.push(choice(id+"_solo","Ich wähle mein eigenes Leben.","自分の生活を選ぶ。","I choose my own life.","direkt","c5_solo",null,3));
    } else if (route === "ending") {
      const options = choiceTexts;
      options.forEach((txt, i) => choices.push(choice(id+"_"+i, txt, txt, txt, ["direkt","romantisch","vorsichtig"][i] || "neutral", "epilogue", speaker === "narrator" ? null : speaker, i)));
    } else if (String(route).includes("quiz")) {
      choices.push(choice(id+"_q","Zur Wiederholung.","復習へ。","To review.","neutral",route,null,2));
      choices.push(choice(id+"_q2","Erst kurz atmen, dann weiter.","少し息をしてから進む。","Breathe briefly, then continue.","vorsichtig",route,null,1));
    } else {
      const target = route && scenes[route] ? route : nextDefault;
      choiceTexts.forEach((txt, i) => choices.push(choice(id+"_"+i, txt, txt, txt, ["direkt","höflich","humorvoll","vorsichtig"][i] || "neutral", target, route, i)));
    }
    scenes[id] = {
      id, chapter, speaker, location, text: tr(de, ja, en), vocabulary: vocab,
      grammarNote: grammar, naturalNote: natural, politeness: speaker === "player" ? "direkt" : "neutral",
      austriaNote: vocab.some(v => ["Servus","leiwand","eh","der Schmäh","die Melange"].includes(v)) ? "Österreichischer Ausdruck: im Zweifel standarddeutsch erklären." : "In Österreich gut verwendbar.",
      choices
    };
  });

  for (let i = 1; i <= 16; i++) {
    const route = i % 3 === 0 ? "michael" : i % 3 === 1 ? "elias" : "lukas";
    const chapter = i <= 4 ? 1 : i <= 8 ? 2 : i <= 12 ? 3 : 4;
    const id = "extra_" + i;
    scenes[id] = {
      id, chapter, speaker: route, location: "Optionale Szene",
      text: tr(
        "Wir üben noch einen Satz: Ich bin nicht sicher, aber ich möchte ehrlich bleiben.",
        "もう一文練習する。「確信はないけれど、正直でいたい。」",
        "We practice one more sentence: I am not sure, but I want to remain honest."
      ),
      vocabulary: ["ich bin nicht sicher","ich möchte","ehrlich"],
      grammarNote: "Aber verbindet zwei Hauptsätze.",
      naturalNote: "Nützlich für schwierige Gespräche.",
      politeness: "vorsichtig",
      austriaNote: "Neutral in Österreich.",
      choices: [
        choice(id+"_a","Ich sage es klar.","はっきり言う。","I say it clearly.","direkt","c5_s1",route,0),
        choice(id+"_b","Ich frage nach.","質問する。","I ask.","höflich","c5_s1",route,2)
      ]
    };
  }

  const endings = [
    ["elias_love","Elias Liebesende","Elias恋愛エンド","Elias romance ending","Hohe Werte bei Elias, klare Antworten, wenig Ausweichen."],
    ["lukas_marriage","Lukas Ehe-Ende","Lukas結婚エンド","Lukas marriage ending","Lukas vertraut dir, Romantik ist hoch, Ehe wurde gewählt."],
    ["lukas_partner","Lukas Partner-Ende ohne Ehe","Lukas非婚パートナーエンド","Lukas non-marriage partner ending","Nähe mit Grenzen und Skepsis gegenüber Ehe."],
    ["michael_love","Michael Liebesende","Michael恋愛エンド","Michael romance ending","Freiheit und Verbindlichkeit balancieren."],
    ["best_friends","Beste-Freunde-Ende","親友エンド","Best friends ending","Freundschaft bewusst wählen."],
    ["single_full","Erfülltes Single-Ende","独身充実エンド","Fulfilled single ending","Unabhängigkeit und Studium priorisieren."],
    ["values_mismatch","Werte passen nicht","価値観不一致エンド","Values mismatch ending","Zu hohe Spannung oder zu geringe Passung."],
    ["ambiguous","Uneindeutige Beziehung","曖昧な関係エンド","Ambiguous relationship ending","Viele romantische Signale, wenig Klarheit."],
    ["distance_all","Abstand zu allen","全員と距離を置くエンド","Distance from everyone ending","Mehrere Beziehungen bewusst pausieren."],
    ["marry_vienna","Mit Wien verheiratet","ウィーンと結婚する","Married to Vienna","Keinen Partner wählen, hohe Neugier und Unabhängigkeit."]
  ].map(e => ({ id: e[0], title: { de: e[1], ja: e[2], en: e[3] }, hint: e[4] }));

  const quizzes = {};
  function q(ch, type, prompt, answer, options, explanation) {
    return { id: "q" + ch + "_" + (quizzes[ch]?.length || 0), chapter: ch, type, prompt, answer, options, explanation };
  }
  for (let ch = 1; ch <= 5; ch++) quizzes[ch] = [];
  quizzes[1].push(q(1,"meaning","Was bedeutet 'Herkunft'?","出身",["出身","予約","展示"],"Herkunft beschreibt, woher jemand kommt."));
  quizzes[1].push(q(1,"blank","Ich komme ___ Japan.","aus",["aus","bei","mit"],"Aus steht bei Herkunft."));
  quizzes[1].push(q(1,"reply","Welche Frage ist höflich?","Woher kommst du, wenn ich fragen darf?",["Warum bist du hier?","Woher kommst du, wenn ich fragen darf?","Sag deine Herkunft."],"Wenn ich fragen darf macht die Frage weicher."));
  quizzes[1].push(q(1,"order","Ordne: ich / in Wien / studiere","Ich studiere in Wien.",["Ich studiere in Wien.","In studiere ich Wien.","Wien ich studiere in."],"Verb auf Position 2."));
  quizzes[2].push(q(2,"meaning","Was bedeutet 'ausmachen'?","約束する",["約束する","怒る","展示する"],"Eine Zeit ausmachen = einen Termin vereinbaren."));
  quizzes[2].push(q(2,"blank","Ich würde gern ins Museum ___.","gehen",["gehen","gehe","ging"],"Würde + Infinitiv."));
  quizzes[2].push(q(2,"reply","Natürliche Einladung?","Hättest du morgen Zeit?",["Du kommst morgen.","Hättest du morgen Zeit?","Warum hast du nie Zeit?"],"Konjunktiv II ist höflich."));
  quizzes[2].push(q(2,"polite","Welche Antwort ist klar und höflich?","Heute passt es leider nicht.",["Nein, niemals.","Heute passt es leider nicht.","Vielleicht, vielleicht nicht."],"Klare Absage ohne Angriff."));
  quizzes[3].push(q(3,"meaning","'Leiwand' heißt standarddeutsch etwa ...","wirklich schön",["wirklich schön","sehr teuer","zu spät"],"Wienerisch, informell."));
  quizzes[3].push(q(3,"blank","___ ich jünger war, dachte ich anders.","Als",["Wenn","Als","Weil"],"Als für einmalige Vergangenheit."));
  quizzes[3].push(q(3,"reply","Wie widerspricht man höflich?","Darf ich kurz widersprechen?",["Das ist Unsinn.","Darf ich kurz widersprechen?","Du verstehst nichts."],"Direkt, aber respektvoll."));
  quizzes[3].push(q(3,"natural","Natürlicher Satz?","Ich stimme dir teilweise zu.",["Ich stimme dich zu.","Ich zu stimme dir.","Ich stimme dir teilweise zu."],"Zustimmen mit Dativ."));
  quizzes[4].push(q(4,"meaning","Was ist eine Grenze in Beziehungen?","境界線",["境界線","招待","音楽"],"Grenze bedeutet hier persönliche Grenze."));
  quizzes[4].push(q(4,"blank","Für mich ist Ruhe wichtig, ___ ich viel arbeite.","weil",["weil","ob","als"],"Weil nennt den Grund."));
  quizzes[4].push(q(4,"reply","Grenze klar sagen:","Das ist mir zu viel.",["Mach, was du willst.","Das ist mir zu viel.","Ich sage nichts."],"Klar und nicht verletzend."));
  quizzes[4].push(q(4,"condition","Bedingung ausdrücken:","Wenn wir uns sehen, brauche ich Planung.",["Als wir uns sehen, brauche ich Planung.","Wenn wir uns sehen, brauche ich Planung.","Obwohl wir sehen, brauche ich Planung."],"Wenn für Bedingungen."));
  quizzes[5].push(q(5,"meaning","Verbindlich bedeutet hier ...","責任ある・約束された",["責任ある・約束された","退屈な","曖昧な"],"Verbindlichkeit gibt Sicherheit."));
  quizzes[5].push(q(5,"blank","Ich entscheide mich ___ mein eigenes Leben.","für",["für","an","bei"],"Sich entscheiden für."));
  quizzes[5].push(q(5,"reply","Welche Entscheidung ist kein Scheitern?","Ich wähle Freundschaft.",["Ich verliere, weil ich single bin.","Ich wähle Freundschaft.","Ich muss jemanden nehmen."],"Freundschaft oder Single-Leben sind gültige Enden."));
  quizzes[5].push(q(5,"natural","Natürlicher Satz?","Das passt zu mir.",["Das passt mir zu.","Mir passt zu das.","Das passt zu mir."],"Passen zu + Dativ."));

  window.StoryData = {
    startScene: "c1_s1",
    characters,
    baseStats,
    scenes,
    vocabulary,
    quizzes,
    endings
  };
})();
