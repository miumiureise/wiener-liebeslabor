(function () {
  "use strict";

  window.GameQuizzes = {
    1: [
      {
        id: "q1_meaning_deutschkurs",
        chapter: 1,
        type: "meaning",
        prompt: "Was bedeutet 'der Deutschkurs'?",
        answer: "ドイツ語講座",
        options: ["ドイツ語講座", "美術館", "境界線"],
        explanation: "Ein Deutschkurs ist ein Kurs, in dem man Deutsch lernt."
      },
      {
        id: "q1_blank_aus",
        chapter: 1,
        type: "blank",
        prompt: "Ich komme ___ Japan.",
        answer: "aus",
        options: ["aus", "mit", "bei"],
        explanation: "Bei Herkunft benutzt man oft 'aus'."
      },
      {
        id: "q1_reply_polite",
        chapter: 1,
        type: "reply",
        prompt: "Welche Antwort ist klar und höflich?",
        answer: "Heute passt es leider nicht, aber danke.",
        options: [
          "Heute passt es leider nicht, aber danke.",
          "Nein. Frag nicht.",
          "Vielleicht, vielleicht auch nicht."
        ],
        explanation: "Die Antwort ist klar, aber nicht hart."
      }
    ],
    2: [],
    3: [],
    4: [],
    5: []
  };

  window.ChapterQuizNext = {
    1: "sample_epilogue"
  };
})();
