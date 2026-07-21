(function () {
  "use strict";

  window.GameEndings = [
    {
      id: "elias_love",
      title: {
        de: "Elias Liebesende",
        ja: "Elias恋愛エンド",
        en: "Elias romance ending"
      },
      hint: "Elias in Kapitel 5 ernsthaft wählen.",
      condition: { flag: "chapter5_decision", equals: "elias_romance" }
    },
    {
      id: "elias_conditional",
      title: {
        de: "Elias: Bedingtes Weitergehen",
        ja: "Elias条件付き継続エンド",
        en: "Elias conditional ending"
      },
      hint: "Mit Elias einen ehrlichen Testzeitraum vereinbaren.",
      condition: { flag: "chapter5_decision", equals: "elias_conditional" }
    },
    {
      id: "lukas_marriage",
      title: {
        de: "Lukas Ehe-Ende",
        ja: "Lukas結婚エンド",
        en: "Lukas marriage ending"
      },
      hint: "Mit Lukas eine selbst gestaltete Ehe wählen.",
      condition: { flag: "chapter5_decision", equals: "lukas_marriage" }
    },
    {
      id: "lukas_partner",
      title: {
        de: "Lukas Partner-Ende ohne Ehe",
        ja: "Lukas非婚パートナーエンド",
        en: "Lukas non-marriage partner ending"
      },
      hint: "Mit Lukas eine verbindliche Partnerschaft ohne Ehe wählen.",
      condition: { flag: "chapter5_decision", equals: "lukas_nonmarriage" }
    },
    {
      id: "lukas_conditional",
      title: {
        de: "Lukas: Praktischer Test",
        ja: "Lukas条件付き継続エンド",
        en: "Lukas practical trial ending"
      },
      hint: "Mit Lukas Wohnen, Zeit und Familie praktisch testen.",
      condition: { flag: "chapter5_decision", equals: "lukas_conditional" }
    },
    {
      id: "michael_love",
      title: {
        de: "Michael Liebesende",
        ja: "Michael恋愛エンド",
        en: "Michael romance ending"
      },
      hint: "Mit Michael eine Beziehung versuchen.",
      condition: { flag: "chapter5_decision", equals: "michael_romance" }
    },
    {
      id: "michael_conditional",
      title: {
        de: "Michael: Drei Monate",
        ja: "Michael条件付き継続エンド",
        en: "Michael three-month trial ending"
      },
      hint: "Mit Michael eine klare Probezeit vereinbaren.",
      condition: { flag: "chapter5_decision", equals: "michael_conditional" }
    },
    {
      id: "best_friends",
      title: {
        de: "Freundschaftsende",
        ja: "親友エンド",
        en: "Friendship ending"
      },
      hint: "Freundschaft statt Partnerschaft wählen.",
      condition: { flag: "chapter5_decision", equals: "all_friends" }
    },
    {
      id: "single_full",
      title: {
        de: "Erfülltes Single-Ende",
        ja: "独身充実エンド",
        en: "Fulfilled single ending"
      },
      hint: "Das eigene Leben als bereits voll anerkennen.",
      condition: { flag: "chapter5_decision", equals: "single_fulfilled" }
    },
    {
      id: "distance_all",
      title: {
        de: "Abstand zu allen",
        ja: "全員と距離を置くエンド",
        en: "Distance from everyone ending"
      },
      hint: "Abstand zu allen wählen.",
      condition: { flag: "chapter5_decision", equals: "distance_all" }
    },
    {
      id: "marry_vienna",
      title: {
        de: "Mit Wien verheiratet",
        ja: "ウィーンと結婚する",
        en: "Married to Vienna"
      },
      hint: "Die Stadt als wichtigste Beziehung wählen.",
      condition: { flag: "chapter5_decision", equals: "marry_vienna" }
    },
    {
      id: "ambiguous",
      title: {
        de: "Uneindeutige Beziehung",
        ja: "曖昧な関係エンド",
        en: "Ambiguous relationship ending"
      },
      hint: "Die Optionen offenlassen.",
      condition: { flag: "chapter5_decision", equals: "ambiguous" }
    },
    {
      id: "values_mismatch_elias",
      title: {
        de: "Werte passen nicht: Elias",
        ja: "価値観不一致エンド: Elias",
        en: "Values mismatch: Elias"
      },
      hint: "Mit Elias feststellen, dass Nähe unterschiedlich verstanden wird.",
      condition: { flag: "chapter5_decision", equals: "elias_incompatible" }
    },
    {
      id: "values_mismatch_lukas",
      title: {
        de: "Werte passen nicht: Lukas",
        ja: "価値観不一致エンド: Lukas",
        en: "Values mismatch: Lukas"
      },
      hint: "Mit Lukas feststellen, dass die Beziehungsform nicht passt.",
      condition: { flag: "chapter5_decision", equals: "lukas_incompatible" }
    },
    {
      id: "values_mismatch_michael",
      title: {
        de: "Werte passen nicht: Michael",
        ja: "価値観不一致エンド: Michael",
        en: "Values mismatch: Michael"
      },
      hint: "Mit Michael feststellen, dass der Lebensstil nicht passt.",
      condition: { flag: "chapter5_decision", equals: "michael_incompatible" }
    },
    {
      id: "michael_distance",
      title: {
        de: "Kein Veränderungsprojekt",
        ja: "変化プロジェクト拒否エンド",
        en: "No change project ending"
      },
      hint: "Michaels Veränderung nicht begleiten wollen.",
      condition: { flag: "chapter5_decision", equals: "michael_distance" }
    },
    {
      id: "elias_friendship",
      title: {
        de: "Freundschaft mit Elias",
        ja: "Elias友情エンド",
        en: "Friendship with Elias"
      },
      hint: "Elias als Freund wählen.",
      condition: { flag: "chapter5_decision", equals: "elias_friendship" }
    },
    {
      id: "lukas_friendship",
      title: {
        de: "Freundschaft mit Lukas",
        ja: "Lukas友情エンド",
        en: "Friendship with Lukas"
      },
      hint: "Lukas als Freund wählen.",
      condition: { flag: "chapter5_decision", equals: "lukas_friendship" }
    },
    {
      id: "michael_friendship",
      title: {
        de: "Freundschaft mit Michael",
        ja: "Michael友情エンド",
        en: "Friendship with Michael"
      },
      hint: "Michael als Freund wählen.",
      condition: { flag: "chapter5_decision", equals: "michael_friendship" }
    },
    {
      id: "chapter5_clear",
      title: {
        de: "Kapitel 5 abgeschlossen",
        ja: "第5章完了",
        en: "Chapter 5 complete"
      },
      hint: "Kapitel 5 abschließen.",
      condition: { flag: "chapter5_complete", equals: true }
    },
    {
      id: "chapter4_clear",
      title: {
        de: "Kapitel 4 abgeschlossen",
        ja: "第4章完了",
        en: "Chapter 4 complete"
      },
      hint: "Kapitel 4 abschließen.",
      condition: { flag: "chapter4_complete", equals: true }
    },
    {
      id: "chapter3_clear",
      title: {
        de: "Kapitel 3 abgeschlossen",
        ja: "第3章完了",
        en: "Chapter 3 complete"
      },
      hint: "Kapitel 3 abschließen.",
      condition: { flag: "chapter3_complete", equals: true }
    },
    {
      id: "chapter2_clear",
      title: {
        de: "Kapitel 2 abgeschlossen",
        ja: "第2章完了",
        en: "Chapter 2 complete"
      },
      hint: "Kapitel 2 abschließen.",
      condition: { flag: "chapter2_complete", equals: true }
    },
    {
      id: "sample_elias",
      title: {
        de: "Klares Gespräch mit Elias",
        ja: "エリアスとの明確な会話",
        en: "Clear conversation with Elias"
      },
      hint: "Elias klar antworten und das Kapitel abschließen.",
      condition: { flag: "chapter1_focus", equals: "elias", character: "elias", stat: "trust", min: 26 }
    },
    {
      id: "sample_clear",
      title: {
        de: "Sample-Ende",
        ja: "サンプル終了",
        en: "Sample ending"
      },
      hint: "Kapitel 1 abschließen.",
      condition: { flag: "chapter1_complete", equals: true }
    }
  ];

  function conditionMatches(state, condition) {
    if (!condition) return false;
    if (condition.flag && state.flags?.[condition.flag] !== condition.equals) return false;
    if (condition.character && condition.stat) {
      const value = state.characters?.[condition.character]?.[condition.stat] ?? state.routes?.[condition.character]?.[condition.stat] ?? 0;
      if (typeof condition.min === "number" && value < condition.min) return false;
      if (typeof condition.max === "number" && value > condition.max) return false;
    }
    return true;
  }

  window.ResolveEnding = function resolveEnding(state) {
    const matched = window.GameEndings.find(ending => conditionMatches(state, ending.condition));
    return matched ? matched.id : "sample_clear";
  };
})();
