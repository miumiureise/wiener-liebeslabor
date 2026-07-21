(function () {
  "use strict";

  window.GameCharacters = {
    narrator: {
      id: "narrator",
      name: "Erzählung",
      color: "blue",
      symbol: "◆",
      style: "ruhige, klare Erzählinstanz"
    },
    player: {
      id: "player",
      name: "Du",
      color: "blue",
      symbol: "◇",
      style: "klar, neugierig, leicht ironisch"
    },
    teacher: {
      id: "teacher",
      name: "Kursleiterin",
      color: "blue",
      symbol: "B1",
      style: "freundlich, klar, didaktisch"
    },
    system: {
      id: "system",
      name: "System",
      color: "blue",
      symbol: "✓",
      style: "technische Hinweise"
    },
    elias: {
      id: "elias",
      name: "Elias",
      age: 38,
      district: "8. Bezirk",
      color: "gold",
      symbol: "▣",
      style: "präzise, trocken, vorsichtig"
    },
    lukas: {
      id: "lukas",
      name: "Lukas",
      age: 43,
      district: "Floridsdorf",
      color: "green",
      symbol: "♨",
      style: "warm, philosophisch, manchmal lang"
    },
    michael: {
      id: "michael",
      name: "Michael",
      age: 40,
      district: "15. Bezirk",
      color: "red",
      symbol: "♪",
      style: "direkt, lebendig, international"
    }
  };

  window.BaseStats = {
    player: {
      direktheit: 50,
      empathie: 50,
      neugier: 50,
      unabhängigkeit: 55,
      romantik: 35
    },
    characters: {
      elias: { affection: 20, trust: 25, compatibility: 25, tension: 10 },
      lukas: { affection: 20, trust: 25, compatibility: 20, tension: 10 },
      michael: { affection: 20, trust: 20, compatibility: 25, tension: 10 }
    }
  };
})();
