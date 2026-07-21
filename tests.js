(function () {
  "use strict";
  const out = document.getElementById("test-results");
  const tests = [];
  function test(name, fn) { tests.push({ name, fn }); }
  function ok(value, message) { if (!value) throw new Error(message || "assertion failed"); }
  function fresh() { const s = Game.makeDefaultState(); Game.setState(s); return Game.state; }

  test("新規ゲーム開始", () => {
    const s = fresh();
    ok(s.currentScene === StoryData.startScene);
  });
  test("主人公名保存", () => {
    const s = fresh();
    s.playerName = "Mina";
    ok(Game.validateState(s).playerName === "Mina");
  });
  test("場面遷移", () => {
    fresh();
    const scene = StoryData.scenes[StoryData.startScene];
    Game.choose(scene, scene.choices[0]);
    ok(Game.state.currentScene !== StoryData.startScene);
  });
  test("選択肢による数値変化", () => {
    const s = fresh();
    const before = s.player.direktheit;
    Game.applyEffects({ player: { direktheit: 9 }, characters: {}, flags: {} });
    ok(Game.state.player.direktheit === before + 9);
  });
  test("好感度計算", () => {
    fresh();
    Game.applyEffects({ characters: { elias: { affection: 5, trust: 3 } } });
    ok(Game.state.characters.elias.affection === 25 && Game.state.characters.elias.trust === 28);
  });
  test("エンディング判定", () => {
    const s = fresh();
    s.flags.chapter1_complete = true;
    ok(Game.determineEnding() === "sample_clear");
  });
  test("LocalStorage保存", () => {
    const s = fresh();
    s.playerName = "SaveTest";
    Game.saveState();
    ok(localStorage.getItem("wiener-liebeslabor-autosave-v1").includes("SaveTest"));
  });
  test("セーブ読込", () => {
    Game.loadState();
    ok(Game.state.playerName === "SaveTest");
  });
  test("JSONエクスポート", () => {
    ok(Game.exportState().includes("playerName"));
  });
  test("正常なJSONインポート", () => {
    const s = Game.makeDefaultState();
    s.playerName = "ImportOk";
    ok(Game.importState(JSON.stringify(s)) && Game.state.playerName === "ImportOk");
  });
  test("不正なJSON拒否", () => {
    ok(Game.importState("{bad json") === false);
  });
  test("翻訳切り替え", () => {
    const text = { de: "Hallo", ja: "こんにちは", en: "Hello" };
    ok(Game.translate(text, "ja") === "こんにちは" && Game.translate(text, "en") === "Hello");
  });
  test("翻訳フォールバック", () => {
    ok(Game.translate({ de: "Nur Deutsch" }, "ja") === "Nur Deutsch");
  });
  test("語彙帳への追加", () => {
    const s = fresh();
    Game.addVocabulary(StoryData.scenes[StoryData.startScene]);
    ok(Object.keys(s.vocab).length > 0);
  });
  test("クイズ採点", () => {
    const q = StoryData.quizzes[1][0];
    ok(Game.gradeQuiz(q, q.answer) && !Game.gradeQuiz(q, "x"));
  });
  test("最大値と最小値の制御", () => {
    ok(Game.clamp(120) === 100 && Game.clamp(-9) === 0);
  });
  test("不正な場面IDからの復旧", () => {
    const s = fresh();
    s.currentScene = "missing";
    const fixed = Game.validateState(s);
    ok(fixed.currentScene === StoryData.startScene);
  });
  test("全場面IDの重複チェック", () => {
    ok(!Game.validateStory().duplicateIds);
  });
  test("すべての遷移先IDの存在確認", () => {
    ok(Game.validateStory().missing.length === 0, Game.validateStory().missing.join(", "));
  });
  test("すべてのエンディングへ到達可能かの簡易検証", () => {
    const endings = new Set();
    let s = fresh();
    s.flags.chapter1_complete = true;
    endings.add(Game.determineEnding());
    s = fresh();
    s.flags.chapter1_focus = "elias";
    s.characters.elias.trust = 30;
    endings.add(Game.determineEnding());
    s = fresh();
    s.flags.chapter2_complete = true;
    endings.add(Game.determineEnding());
    s = fresh();
    s.flags.chapter3_complete = true;
    endings.add(Game.determineEnding());
    s = fresh();
    s.flags.chapter4_complete = true;
    endings.add(Game.determineEnding());
    s = fresh();
    s.flags.chapter5_complete = true;
    endings.add(Game.determineEnding());
    [
      "elias_romance",
      "elias_conditional",
      "lukas_marriage",
      "lukas_nonmarriage",
      "lukas_conditional",
      "michael_romance",
      "michael_conditional",
      "all_friends",
      "single_fulfilled",
      "distance_all",
      "marry_vienna",
      "ambiguous",
      "elias_incompatible",
      "lukas_incompatible",
      "michael_incompatible",
      "michael_distance",
      "elias_friendship",
      "lukas_friendship",
      "michael_friendship"
    ].forEach(decision => {
      const next = fresh();
      next.flags.chapter5_decision = decision;
      endings.add(Game.determineEnding());
    });
    ok(StoryData.endings.every(e => endings.has(e.id)), "到達未確認: " + StoryData.endings.filter(e => !endings.has(e.id)).map(e => e.id).join(", "));
  });
  test("コンテンツ量", () => {
    const v = Game.validateStory();
    ok(v.sceneCount >= 79, "scenes " + v.sceneCount);
    ok(v.choiceCount >= 239, "choices " + v.choiceCount);
    ok(StoryData.vocabulary.length >= 226, "vocab " + StoryData.vocabulary.length);
    ok(Object.values(StoryData.quizzes).flat().length >= 3);
    ok(StoryData.endings.length >= 24);
  });
  test("シナリオ検証: 場面ID重複", () => {
    ok(Game.validateStory().duplicateSceneIds.length === 0);
  });
  test("シナリオ検証: 選択肢ID重複", () => {
    ok(Game.validateStory().duplicateChoiceIds.length === 0);
  });
  test("シナリオ検証: キャラクターID", () => {
    ok(Game.validateStory().missingCharacters.length === 0);
  });
  test("シナリオ検証: 語彙ID", () => {
    ok(Game.validateStory().missingVocabularyIds.length === 0);
  });
  test("シナリオ検証: 翻訳欄", () => {
    ok(Game.validateStory().missingTranslations.length === 0);
  });
  test("シナリオ検証: 空の非終端場面", () => {
    ok(Game.validateStory().emptyNonTerminalScenes.length === 0);
  });
  test("シナリオ検証: 到達不能場面", () => {
    ok(Game.validateStory().unreachableScenes.length === 0, Game.validateStory().unreachableScenes.join(", "));
  });
  test("シナリオ検証: 進行不能循環", () => {
    ok(Game.validateStory().blockingCycles.length === 0);
  });

  function run() {
    out.textContent = "";
    let passed = 0;
    tests.forEach(({ name, fn }) => {
      const card = document.createElement("div");
      card.className = "card";
      try {
        fn();
        passed += 1;
        card.textContent = "PASS: " + name;
      } catch (err) {
        card.textContent = "FAIL: " + name + " - " + err.message;
        card.style.borderColor = "var(--red)";
      }
      out.appendChild(card);
    });
    const summary = document.createElement("div");
    summary.className = "card";
    summary.textContent = `${passed}/${tests.length} passed`;
    out.prepend(summary);
  }
  document.getElementById("run-tests").addEventListener("click", run);
  window.addEventListener("load", run);
})();
