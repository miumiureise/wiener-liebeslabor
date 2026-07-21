(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[1] = [
    {
      id: "c1_s001",
      chapter: 1,
      location: "wasserpark",
      speaker: "narrator",
      text: {
        de: "Der Deutschkurs beginnt im Wasserpark. Du setzt dich ins Gras und öffnest dein Heft.",
        ja: "ヴァッサーパークでドイツ語講座が始まる。あなたは芝生に座り、ノートを開く。",
        en: "The German course begins in Wasserpark. You sit on the grass and open your notebook."
      },
      vocabularyIds: ["v_deutschkurs", "v_wasserpark"],
      learningNotes: {
        grammar: "Der Satz nutzt Präsens und eine einfache Reihenfolge: Subjekt, Verb, Ort.",
        naturalness: "Kurz und natürlich für eine B1-Erzählung.",
        austrianUsage: "Wasserpark ist ein realer Ortsname in Wien; der Artikel bleibt im Satz normal."
      },
      choices: [
        {
          id: "c1_s001_a",
          text: {
            de: "Ich beobachte erst einmal.",
            ja: "まずは様子を見る。",
            en: "I observe for a moment first."
          },
          tags: ["vorsichtig"],
          effects: {
            player: { neugier: 1 },
            characters: {},
            flags: { observedClass: true }
          },
          feedback: {
            de: "Vorsichtig und natürlich. 'Erst einmal' macht die Aussage weicher.",
            ja: "慎重で自然です。'erst einmal' は発言をやわらげます。",
            en: "Careful and natural. 'Erst einmal' softens the statement."
          },
          next: "c1_s002"
        }
      ]
    },
    {
      id: "c1_s002",
      chapter: 1,
      location: "wasserpark",
      speaker: "elias",
      text: {
        de: "Kommst du oft zu diesem Kurs?",
        ja: "この講座にはよく来るの？",
        en: "Do you often come to this course?"
      },
      vocabularyIds: ["v_deutschkurs"],
      learningNotes: {
        grammar: "Ja/Nein-Frage: Das Verb steht am Anfang.",
        naturalness: "Eine einfache, höfliche Frage beim ersten Gespräch.",
        austrianUsage: "In Wien ist diese Standardform unauffällig und gut verständlich."
      },
      choices: [
        {
          id: "c1_s002_a",
          text: {
            de: "Nein, heute bin ich zum ersten Mal hier.",
            ja: "いいえ、今日は初めて来ました。",
            en: "No, this is my first time here."
          },
          tags: ["direkt", "höflich"],
          effects: {
            player: { direktheit: 1 },
            characters: { elias: { affection: 1, trust: 2, compatibility: 1 } },
            flags: { metElias: true, answeredClearly: true }
          },
          feedback: {
            de: "Klar und höflich. Elias reagiert gut auf genaue Antworten.",
            ja: "明確で丁寧です。エリアスは具体的な返答に好印象を持ちます。",
            en: "Clear and polite. Elias responds well to precise answers."
          },
          next: "c1_s003"
        },
        {
          id: "c1_s002_b",
          text: {
            de: "Vielleicht. Ich prüfe noch, ob der Kurs zu meinem Leben passt.",
            ja: "たぶん。まだこの講座が自分の生活に合うか確認中です。",
            en: "Maybe. I am still checking whether the course fits my life."
          },
          tags: ["humorvoll", "vorsichtig"],
          effects: {
            player: { unabhängigkeit: 1, neugier: 1 },
            characters: { elias: { affection: 1, trust: 1, tension: 1 } },
            flags: { metElias: true, cautiousAnswer: true }
          },
          feedback: {
            de: "Natürlich, aber etwas ausweichend. 'Ob' leitet eine indirekte Frage ein.",
            ja: "自然ですが少し回り道です。'ob' は間接疑問を導きます。",
            en: "Natural, but a little indirect. 'Ob' introduces an indirect question."
          },
          next: "c1_s003"
        },
        {
          id: "c1_s002_c",
          text: {
            de: "Ich antworte nach dem Kaffee genauer.",
            ja: "コーヒーの後で、もっと正確に答えます。",
            en: "I will answer more precisely after coffee."
          },
          tags: ["humorvoll"],
          effects: {
            player: { romantik: 1 },
            characters: { elias: { affection: 1, tension: 1 } },
            flags: { metElias: true, jokedWithElias: true }
          },
          feedback: {
            de: "Leicht ironisch. Für B1 ist der Satz kurz genug und gut brauchbar.",
            ja: "軽い皮肉です。B1でも短く使いやすい文です。",
            en: "Lightly ironic. The sentence is short enough and useful for B1."
          },
          next: "c1_s003"
        }
      ]
    },
    {
      id: "c1_s003",
      chapter: 1,
      location: "wasserpark",
      speaker: "player",
      text: {
        de: "Ich komme aus Japan und studiere in Wien. Ich finde klare Fragen hilfreich.",
        ja: "私は日本出身で、ウィーンで勉強しています。明確な質問は助かると思います。",
        en: "I come from Japan and study in Vienna. I find clear questions helpful."
      },
      vocabularyIds: ["v_aus_japan", "v_ich_find"],
      learningNotes: {
        grammar: "'Ich finde' ist ein nützliches B1-Mittel, um eine Meinung zu sagen.",
        naturalness: "Die Aussage ist sachlich und nicht zu privat.",
        austrianUsage: "Diese Form ist in Österreich genauso üblich wie in Deutschland."
      },
      choices: [
        {
          id: "c1_s003_a",
          text: {
            de: "Ich frage Elias nach seinem Lieblingsort.",
            ja: "エリアスに好きな場所を聞く。",
            en: "I ask Elias about his favorite place."
          },
          tags: ["höflich", "neugierig"],
          effects: {
            player: { neugier: 2, empathie: 1 },
            characters: { elias: { affection: 1, trust: 1 } },
            flags: { askedPersonalQuestion: true }
          },
          feedback: {
            de: "Eine höfliche Anschlussfrage hält das Gespräch offen.",
            ja: "丁寧な続きの質問で会話が開いたままになります。",
            en: "A polite follow-up question keeps the conversation open."
          },
          next: "c1_s004"
        }
      ]
    },
    {
      id: "c1_s004",
      chapter: 1,
      location: "wasserpark",
      speaker: "elias",
      text: {
        de: "Ein Lieblingsort? Vielleicht das Museum, wenn es ruhig ist.",
        ja: "好きな場所？静かな時の美術館かもしれない。",
        en: "A favorite place? Maybe the museum when it is quiet."
      },
      vocabularyIds: ["v_vielleicht"],
      learningNotes: {
        grammar: "'Wenn' beschreibt hier eine Bedingung oder Situation.",
        naturalness: "Die kurze Antwort klingt ruhig und erwachsen.",
        austrianUsage: "Keine besondere regionale Markierung."
      },
      choices: [
        {
          id: "c1_s004_a",
          text: {
            de: "Das passt. Ich mag ruhige Orte auch.",
            ja: "それは合います。私も静かな場所が好きです。",
            en: "That fits. I also like quiet places."
          },
          tags: ["neutral", "höflich"],
          effects: {
            player: { empathie: 1 },
            characters: { elias: { affection: 1, compatibility: 2 } },
            flags: { likesQuietPlaces: true }
          },
          feedback: {
            de: "Natürlich und verbindend. 'Auch' zeigt Gemeinsamkeit.",
            ja: "自然で、共通点を作ります。'auch' は共通性を示します。",
            en: "Natural and connecting. 'Auch' shows common ground."
          },
          next: "c1_s005"
        }
      ]
    },
    {
      id: "c1_s005",
      chapter: 1,
      location: "wasserpark",
      speaker: "narrator",
      text: {
        de: "Der Kurs endet. Du hast einen Namen, ein paar neue Wörter und eine klare Grenze: Lernen darf nützlich sein.",
        ja: "講座が終わる。名前といくつかの新しい単語、そして明確な境界線が残る。学習は役に立っていい。",
        en: "The course ends. You have a name, a few new words and a clear boundary: learning may be useful."
      },
      vocabularyIds: ["v_grenze", "v_ehrlich", "v_verabreden"],
      learningNotes: {
        grammar: "Der Doppelpunkt erklärt den vorherigen Gedanken.",
        naturalness: "Die Formulierung ist kurz, reflektiert und nicht melodramatisch.",
        austrianUsage: "Keine besondere regionale Markierung."
      },
      choices: [
        {
          id: "c1_s005_a",
          text: {
            de: "Kapitel abschließen.",
            ja: "章を終える。",
            en: "Finish the chapter."
          },
          tags: ["neutral"],
          effects: {
            player: {},
            characters: {},
            flags: { chapter1Complete: true }
          },
          feedback: {
            de: "Das Sample führt jetzt zur Wiederholung und danach zum vorläufigen Ende.",
            ja: "このサンプルは復習後、仮エンディングへ進みます。",
            en: "This sample now goes to review and then to the placeholder ending."
          },
          next: "chapter1_quiz"
        }
      ]
    }
  ];
})();
