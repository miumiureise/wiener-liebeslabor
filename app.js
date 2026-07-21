(function () {
  "use strict";

  const STORAGE_KEY = "wiener-liebeslabor-autosave-v1";
  const SLOT_KEY = "wiener-liebeslabor-slots-v1";
  const clamp = n => Math.max(0, Math.min(100, Number(n) || 0));
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const data = window.StoryData;
  let autoTimer = null;
  let lastFocus = null;

  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function t(obj, mode) {
    if (!obj) return "";
    const raw = typeof obj === "string" ? obj : obj[mode] || obj.de || obj.ja || obj.en || "";
    return String(raw).replaceAll("{{playerName}}", state?.playerName || "Hana");
  }
  function ui(key) {
    const lang = state?.settings?.langMode === "en" ? "en" : state?.settings?.langMode === "ja" || state?.settings?.langMode === "study" ? "ja" : "de";
    return window.I18N?.ui?.[lang]?.[key] || window.I18N?.ui?.de?.[key] || key;
  }
  function makeDefaultState() {
    return {
      version: 1,
      playerName: "Hana",
      currentScene: data.startScene,
      currentChapter: 1,
      player: deepClone(data.baseStats.player),
      characters: deepClone(data.baseStats.characters || data.baseStats.routes),
      routes: deepClone(data.baseStats.characters || data.baseStats.routes),
      flags: {},
      vocab: {},
      quizResults: {},
      seenScenes: [],
      history: [],
      unlockedEndings: {},
      settings: { langMode: "ja", fontSize: 18, theme: "dark", reduceMotion: false, developerMode: false },
      lastChoiceId: "",
      lastEndingId: "",
      autoMode: false,
      skipMode: false
    };
  }
  let state = makeDefaultState();

  function safeParse(raw) {
    try { return JSON.parse(raw); } catch (_) { return null; }
  }
  function validateState(candidate) {
    if (!candidate || typeof candidate !== "object") return null;
    const fresh = makeDefaultState();
    const merged = Object.assign({}, fresh, candidate);
    merged.player = Object.assign({}, fresh.player, candidate.player || {});
    merged.characters = deepClone(fresh.characters);
    Object.keys(fresh.characters).forEach(k => {
      merged.characters[k] = Object.assign({}, fresh.characters[k], candidate.characters?.[k] || candidate.routes?.[k] || {});
    });
    merged.routes = deepClone(fresh.routes);
    Object.keys(fresh.routes).forEach(k => {
      merged.routes[k] = Object.assign({}, fresh.routes[k], candidate.routes?.[k] || candidate.characters?.[k] || {});
    });
    merged.flags = candidate.flags && typeof candidate.flags === "object" ? Object.assign({}, candidate.flags) : {};
    merged.settings = Object.assign({}, fresh.settings, candidate.settings || {});
    merged.vocab = candidate.vocab && typeof candidate.vocab === "object" ? candidate.vocab : {};
    merged.quizResults = candidate.quizResults && typeof candidate.quizResults === "object" ? candidate.quizResults : {};
    merged.seenScenes = Array.isArray(candidate.seenScenes) ? candidate.seenScenes : [];
    merged.history = Array.isArray(candidate.history) ? candidate.history.slice(-80) : [];
    merged.unlockedEndings = candidate.unlockedEndings && typeof candidate.unlockedEndings === "object" ? candidate.unlockedEndings : {};
    if (!data.scenes[merged.currentScene]) merged.currentScene = data.startScene;
    Object.keys(merged.player).forEach(k => merged.player[k] = clamp(merged.player[k]));
    Object.values(merged.characters).forEach(r => Object.keys(r).forEach(k => r[k] = clamp(r[k])));
    Object.values(merged.routes).forEach(r => Object.keys(r).forEach(k => r[k] = clamp(r[k])));
    return merged;
  }
  function loadState() {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEY));
    state = validateState(parsed) || makeDefaultState();
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function showScreen(name) {
    $$(".screen").forEach(s => s.classList.remove("active"));
    const screen = $("#" + name + "-screen");
    if (screen) screen.classList.add("active");
    $("#screen-title").textContent = name === "game" ? "Wiener Liebeslabor" : screen?.querySelector("h2")?.textContent || "Vienna Love Lab";
    if (name === "vocab") renderVocab();
    if (name === "endings") renderEndings();
    if (name === "saves") renderSaves();
    if (name === "settings") renderSettings();
    if (name === "history") renderHistory();
    if (name === "game") renderScene();
    $("#main").focus();
  }

  function applySettings() {
    document.documentElement.style.setProperty("--font-size", `${state.settings.fontSize || 18}px`);
    document.body.dataset.theme = state.settings.theme || "dark";
    document.body.classList.toggle("reduce-motion", !!state.settings.reduceMotion);
  }

  function newGame(name) {
    state = makeDefaultState();
    state.playerName = (name || "Hana").trim().slice(0, 32) || "Hana";
    saveState();
    applySettings();
    showScreen("game");
  }

  function addHistory(scene, choiceText) {
    state.history.push({
      time: new Date().toISOString(),
      scene: scene.id,
      speaker: data.characters[scene.speaker]?.name || scene.speaker,
      text: scene.text,
      choice: choiceText || null
    });
    state.history = state.history.slice(-80);
  }
  function addVocabulary(scene) {
    (scene.vocabularyIds || scene.vocabulary || []).forEach(term => {
      const found = data.vocabulary.find(v => v.id === term || v.de === term);
      if (found && !state.vocab[found.id]) state.vocab[found.id] = Object.assign({}, found);
    });
  }

  function renderScene() {
    let scene = data.scenes[state.currentScene];
    if (!scene) {
      state.currentScene = data.startScene;
      scene = data.scenes[state.currentScene];
      $("#feedback-box").textContent = ui("recovered");
    }
    state.currentChapter = scene.chapter;
    if (!state.seenScenes.includes(scene.id)) state.seenScenes.push(scene.id);
    if (scene.end) unlockCurrentEnding();
    addVocabulary(scene);
    applySettings();
    $("#chapter-badge").textContent = `Kapitel ${scene.chapter} · ${scene.location}`;
    $("#scene-location").textContent = scene.location;
    const char = data.characters[scene.speaker] || data.characters.narrator;
    $("#speaker-card").className = "speaker-card speaker-" + scene.speaker;
    $("#speaker-symbol").textContent = char.symbol;
    $("#speaker-name").textContent = scene.speaker === "player" ? state.playerName : char.name;
    $("#scene-text").textContent = t(scene.text, "de");
    const mode = state.settings.langMode;
    $("#translation-text").hidden = mode === "de" || mode === "study";
    $("#translation-text").textContent = mode === "en" ? t(scene.text, "en") : t(scene.text, "ja");
    renderLearning(scene);
    renderChoices(scene);
    renderStats();
    renderDeveloperInfo(scene);
    saveState();
  }

  function renderLearning(scene) {
    const box = $("#learning-box");
    box.textContent = "";
    if (state.settings.langMode !== "study") { box.hidden = true; return; }
    box.hidden = false;
    [
      ["Deutsch", t(scene.text, "de")],
      ["日本語", t(scene.text, "ja")],
      ["Wortschatz", (scene.vocabularyIds || scene.vocabulary || []).join(", ")],
      ["Grammatik", t(scene.learningNotes?.grammar || scene.grammarNote, state.settings.langMode === "en" ? "en" : state.settings.langMode === "de" ? "de" : "ja")],
      ["Natürlichkeit", t(scene.learningNotes?.naturalness || scene.naturalNote, state.settings.langMode === "en" ? "en" : state.settings.langMode === "de" ? "de" : "ja")],
      ["Höflichkeit", (scene.choices || []).flatMap(c => c.tags || c.label || []).join(", ") || scene.politeness],
      ["Österreich", t(scene.learningNotes?.austrianUsage || scene.austriaNote, state.settings.langMode === "en" ? "en" : state.settings.langMode === "de" ? "de" : "ja")]
    ].forEach(([label, value]) => {
      const p = document.createElement("p");
      const b = document.createElement("strong");
      b.textContent = label + ": ";
      p.append(b, document.createTextNode(value || ""));
      box.appendChild(p);
    });
  }

  function renderChoices(scene) {
    const list = $("#choice-list");
    list.textContent = "";
    scene.choices.forEach((c, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-button";
      b.setAttribute("aria-label", `Antwort ${idx + 1}: ${t(c.text, "de")}`);
      b.textContent = t(c.text, "de");
      if (state.settings.langMode === "ja" || state.settings.langMode === "study") {
        const small = document.createElement("span");
        small.className = "choice-meta";
        small.textContent = t(c.text, "ja");
        b.appendChild(small);
      } else if (state.settings.langMode === "en") {
        const small = document.createElement("span");
        small.className = "choice-meta";
        small.textContent = t(c.text, "en");
        b.appendChild(small);
      }
      if (state.settings.developerMode) {
        const dev = document.createElement("span");
        dev.className = "choice-meta";
        dev.textContent = `ID: ${c.id} · next: ${c.next}`;
        b.appendChild(dev);
      }
      b.addEventListener("click", () => choose(scene, c));
      list.appendChild(b);
    });
  }

  function renderDeveloperInfo(scene) {
    const box = $("#developer-box");
    const pre = $("#developer-info");
    if (!box || !pre) return;
    if (!state.settings.developerMode) {
      box.hidden = true;
      pre.textContent = "";
      return;
    }
    box.hidden = false;
    const info = {
      sceneId: scene.id,
      choiceIds: (scene.choices || []).map(choice => ({ id: choice.id, next: choice.next })),
      flags: state.flags,
      affection: state.characters,
      vocabularyIds: scene.vocabularyIds || scene.vocabulary || []
    };
    pre.textContent = JSON.stringify(info, null, 2);
  }

  function applyEffects(effects) {
    if (!effects) return;
    Object.entries(effects.player || {}).forEach(([k, v]) => {
      const key = k === "unabhaengigkeit" ? "unabhängigkeit" : k;
      state.player[key] = clamp((state.player[key] || 0) + v);
    });
    Object.entries(effects.characters || {}).forEach(([characterId, vals]) => {
      if (!state.characters[characterId]) return;
      Object.entries(vals).forEach(([k, v]) => {
        state.characters[characterId][k] = clamp(state.characters[characterId][k] + v);
        if (state.routes[characterId]) state.routes[characterId][k] = state.characters[characterId][k];
      });
    });
    Object.entries(effects.routes || {}).forEach(([route, vals]) => {
      if (!state.routes[route]) return;
      Object.entries(vals).forEach(([k, v]) => {
        state.routes[route][k] = clamp(state.routes[route][k] + v);
        if (state.characters[route]) state.characters[route][k] = state.routes[route][k];
      });
    });
    Object.entries(effects.flags || {}).forEach(([k, v]) => { state.flags[k] = v; });
  }
  function choose(scene, choiceObj) {
    applyEffects(choiceObj.effects);
    state.lastChoiceId = choiceObj.id;
    addHistory(scene, choiceObj.text);
    const tagText = (choiceObj.tags || (choiceObj.label ? [choiceObj.label] : [])).join(", ");
    const feedback = choiceObj.feedback || choiceObj.after || { de: "", ja: "", en: "" };
    $("#feedback-box").textContent = `${tagText}: ${t(feedback, state.settings.langMode === "en" ? "en" : state.settings.langMode === "de" ? "de" : "ja")}`;
    if (choiceObj.next === "title") {
      saveState();
      return showScreen("title");
    }
    if (choiceObj.next === "epilogue") return finishGame();
    if (/^chapter\d_quiz$/.test(choiceObj.next)) return startQuiz(Number(choiceObj.next.match(/\d/)[0]));
    state.currentScene = data.scenes[choiceObj.next] ? choiceObj.next : data.startScene;
    renderScene();
  }

  function renderStats() {
    const p = $("#player-stats");
    p.textContent = "";
    Object.entries(state.player).forEach(([k, v]) => p.appendChild(stat(k, v)));
    const c = $("#character-stats");
    c.textContent = "";
    Object.entries(state.characters).forEach(([name, vals]) => {
      const wrap = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = data.characters[name].name;
      wrap.appendChild(title);
      ["affection","trust","compatibility","tension"].forEach(k => wrap.appendChild(stat(k, vals[k])));
      c.appendChild(wrap);
    });
  }
  function stat(label, value) {
    const el = document.createElement("div");
    el.className = "stat";
    const text = document.createElement("span");
    text.textContent = `${label}: ${value}`;
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("span");
    fill.style.width = clamp(value) + "%";
    bar.appendChild(fill);
    el.append(text, bar);
    return el;
  }

  function startQuiz(chapter) {
    const list = $("#quiz-list");
    list.textContent = "";
    (data.quizzes[chapter] || []).forEach(q => {
      const card = document.createElement("div");
      card.className = "quiz-card";
      const h = document.createElement("h3");
      h.textContent = q.prompt;
      card.appendChild(h);
      const options = document.createElement("div");
      options.className = "quiz-options";
      q.options.forEach(opt => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = opt;
        b.addEventListener("click", () => {
          const ok = opt === q.answer;
          state.quizResults[q.id] = { ok, selected: opt, time: new Date().toISOString() };
          card.dataset.answered = "true";
          card.querySelectorAll("button").forEach(btn => btn.disabled = true);
          const p = document.createElement("p");
          p.textContent = (ok ? ui("quizCorrect") : ui("quizWrong")) + " " + q.explanation;
          card.appendChild(p);
          saveState();
        });
        options.appendChild(b);
      });
      card.appendChild(options);
      list.appendChild(card);
    });
    $("#finish-quiz").onclick = () => {
      const next = data.chapterQuizNext?.[chapter] || data.startScene;
      state.currentScene = next;
      showScreen("game");
    };
    showScreen("quiz");
  }

  function determineEnding() {
    return typeof data.resolveEnding === "function" ? data.resolveEnding(state) : data.endings[0]?.id;
  }
  function unlockCurrentEnding() {
    const id = determineEnding();
    if (!id || state.unlockedEndings[id]) return;
    state.lastEndingId = id;
    state.unlockedEndings[id] = { time: new Date().toISOString() };
  }
  function finishGame() {
    const id = determineEnding();
    state.lastEndingId = id;
    state.unlockedEndings[id] = { time: new Date().toISOString() };
    const ending = data.endings.find(e => e.id === id);
    const scene = {
      id: "epilogue_" + id,
      chapter: 6,
      speaker: "narrator",
      location: "Epilog",
      text: {
        de: ending.title.de + ". Du gehst weiter durch Wien. Die Entscheidung fühlt sich nicht wie ein Ende an, sondern wie ein sauber formulierter Satz.",
        ja: ending.title.ja + "。あなたはウィーンを歩き続ける。その決断は終わりではなく、よく整えられた一文のように感じられる。",
        en: ending.title.en + ". You keep walking through Vienna. The decision feels less like an ending than a well-formed sentence."
      },
      vocabularyIds: [],
      learningNotes: {
        grammar: "Automatisch erzeugter Epilog.",
        naturalness: "Technischer Fallback.",
        austrianUsage: "Keine regionale Besonderheit."
      },
      choices: [
        { id: "back_title", text: { de: "Zum Titel", ja: "タイトルへ", en: "To title" }, tags: ["neutral"], next: "title", effects: { player: {}, characters: {}, flags: {} }, feedback: { de: "", ja: "", en: "" } }
      ]
    };
    data.scenes[scene.id] = scene;
    state.currentScene = scene.id;
    saveState();
    showScreen("game");
  }

  function renderVocab() {
    const cat = $("#vocab-category");
    const existing = cat.value;
    const cats = ["all", ...new Set(data.vocabulary.map(v => v.category))];
    cat.textContent = "";
    cats.forEach(c => {
      const o = document.createElement("option");
      o.value = c; o.textContent = c === "all" ? "Alle Kategorien" : c;
      cat.appendChild(o);
    });
    cat.value = cats.includes(existing) ? existing : "all";
    const q = $("#vocab-search").value.trim().toLowerCase();
    const filter = $("#vocab-filter").value;
    const list = $("#vocab-list");
    list.textContent = "";
    Object.values(state.vocab).filter(v => {
      const text = [v.de, v.ja, v.en, v.example, v.category].join(" ").toLowerCase();
      if (q && !text.includes(q)) return false;
      if (cat.value !== "all" && v.category !== cat.value) return false;
      if (filter !== "all" && !v[filter]) return false;
      return true;
    }).forEach(v => list.appendChild(vocabCard(v)));
  }
  function vocabCard(v) {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = `${v.article ? v.article + " " : ""}${v.de}`;
    const meta = document.createElement("p");
    meta.textContent = `${v.pos} · Plural: ${v.plural || "-"} · Kapitel ${v.chapter} · ${v.category}`;
    const trans = document.createElement("p");
    trans.textContent = `${v.ja} / ${v.en}`;
    const ex = document.createElement("p");
    ex.textContent = v.example;
    const actions = document.createElement("div");
    actions.className = "card-actions";
    [["favorite",ui("favorite")],["learned",ui("learned")],["hard",ui("hard")]].forEach(([key,label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = (v[key] ? "✓ " : "") + label;
      b.addEventListener("click", () => {
        state.vocab[v.id][key] = !state.vocab[v.id][key];
        saveState();
        renderVocab();
      });
      actions.appendChild(b);
    });
    card.append(title, meta, trans, ex, actions);
    return card;
  }

  function renderEndings() {
    const list = $("#ending-list");
    list.textContent = "";
    data.endings.forEach(e => {
      const card = document.createElement("div");
      card.className = "card";
      const unlocked = state.unlockedEndings[e.id];
      const h = document.createElement("h3");
      h.textContent = unlocked ? t(e.title, state.settings.langMode === "en" ? "en" : state.settings.langMode === "de" ? "de" : "ja") : ui("locked");
      const p = document.createElement("p");
      p.textContent = unlocked ? `${ui("unlocked")}: ${new Date(unlocked.time).toLocaleString()}` : `${ui("endingHint")}: ${e.hint}`;
      card.append(h, p);
      list.appendChild(card);
    });
  }

  function getSlots() {
    return validateSlots(safeParse(localStorage.getItem(SLOT_KEY)));
  }
  function validateSlots(obj) {
    const slots = obj && typeof obj === "object" ? obj : {};
    ["1","2","3"].forEach(k => { if (!validateState(slots[k])) slots[k] = null; });
    return slots;
  }
  function renderSaves() {
    const slots = getSlots();
    const box = $("#save-slots");
    box.textContent = "";
    ["1","2","3"].forEach(n => {
      const card = document.createElement("div");
      card.className = "card";
      const h = document.createElement("h3");
      h.textContent = `Slot ${n}`;
      const p = document.createElement("p");
      p.textContent = slots[n] ? `${slots[n].playerName} · Szene ${slots[n].currentScene}` : ui("empty");
      const actions = document.createElement("div");
      actions.className = "card-actions";
      const save = document.createElement("button");
      save.textContent = ui("save");
      save.onclick = () => { slots[n] = deepClone(state); localStorage.setItem(SLOT_KEY, JSON.stringify(slots)); renderSaves(); };
      const load = document.createElement("button");
      load.textContent = ui("continue");
      load.disabled = !slots[n];
      load.onclick = () => { state = validateState(slots[n]) || makeDefaultState(); saveState(); showScreen("game"); };
      const del = document.createElement("button");
      del.textContent = ui("delete");
      del.className = "danger";
      del.disabled = !slots[n];
      del.onclick = () => confirmAction("Diesen Slot löschen?", () => { slots[n] = null; localStorage.setItem(SLOT_KEY, JSON.stringify(slots)); renderSaves(); });
      actions.append(save, load, del);
      card.append(h, p, actions);
      box.appendChild(card);
    });
  }

  function renderSettings() {
    $("#lang-mode").value = state.settings.langMode;
    $("#font-size").value = state.settings.fontSize;
    $("#theme-mode").value = state.settings.theme;
    $("#reduce-motion").checked = !!state.settings.reduceMotion;
    $("#developer-mode").checked = !!state.settings.developerMode;
  }
  function renderHistory() {
    const list = $("#history-list");
    list.textContent = "";
    state.history.slice().reverse().forEach(h => {
      const card = document.createElement("div");
      card.className = "card";
      const title = document.createElement("h3");
      title.textContent = h.speaker;
      const p = document.createElement("p");
      p.textContent = t(h.text, "de");
      card.append(title, p);
      if (h.choice) {
        const c = document.createElement("p");
        c.textContent = "→ " + t(h.choice, "de");
        card.appendChild(c);
      }
      list.appendChild(card);
    });
  }

  function confirmAction(message, onOk) {
    const dialog = $("#confirm-dialog");
    if (!dialog || typeof dialog.showModal !== "function") {
      if (window.confirm(message)) onOk();
      return;
    }
    lastFocus = document.activeElement;
    $("#confirm-text").textContent = message;
    dialog.onclose = () => {
      if (dialog.returnValue === "ok") onOk();
      if (lastFocus) lastFocus.focus();
    };
    dialog.showModal();
    dialog.querySelector("button[value='cancel']").focus();
  }

  function exportJson() {
    $("#export-box").value = JSON.stringify(state, null, 2);
  }
  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const imported = validateState(safeParse(String(reader.result)));
      $("#feedback-box").textContent = imported ? ui("importOk") : ui("importBad");
      if (imported) {
        state = imported;
        saveState();
        applySettings();
        showScreen("game");
      }
    };
    reader.onerror = () => { $("#export-box").value = ui("importBad"); };
    reader.readAsText(file);
  }

  function wireEvents() {
    document.addEventListener("click", e => {
      const view = e.target.closest("[data-view]")?.dataset.view;
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (view) showScreen(view);
      if (action === "new") showScreen("name");
      if (action === "continue") showScreen("game");
      if (action === "quick-save") { saveState(); $("#feedback-box").textContent = "Gespeichert."; }
      if (action === "export") exportJson();
      if (action === "reset") confirmAction("Alle Autosave-Daten löschen und neu beginnen?", () => { state = makeDefaultState(); saveState(); showScreen("title"); });
      if (action === "auto") toggleAuto();
      if (action === "skip") toggleSkip();
    });
    $("#start-game").addEventListener("click", () => newGame($("#player-name").value));
    $("#vocab-search").addEventListener("input", renderVocab);
    $("#vocab-category").addEventListener("change", renderVocab);
    $("#vocab-filter").addEventListener("change", renderVocab);
    $("#lang-mode").addEventListener("change", e => { state.settings.langMode = e.target.value; saveState(); renderSettings(); });
    $("#font-size").addEventListener("input", e => { state.settings.fontSize = Number(e.target.value); applySettings(); saveState(); });
    $("#theme-mode").addEventListener("change", e => { state.settings.theme = e.target.value; applySettings(); saveState(); });
    $("#reduce-motion").addEventListener("change", e => { state.settings.reduceMotion = e.target.checked; applySettings(); saveState(); });
    $("#developer-mode").addEventListener("change", e => { state.settings.developerMode = e.target.checked; saveState(); renderScene(); });
    $("#import-file").addEventListener("change", e => importJson(e.target.files[0]));
    document.addEventListener("keydown", e => {
      if (e.key >= "1" && e.key <= "9" && $("#game-screen").classList.contains("active")) {
        const btn = $("#choice-list").children[Number(e.key) - 1];
        if (btn) btn.click();
      }
    });
  }
  function toggleAuto() {
    state.autoMode = !state.autoMode;
    clearInterval(autoTimer);
    if (state.autoMode) autoTimer = setInterval(() => {
      const first = $("#choice-list button");
      if (first && $("#game-screen").classList.contains("active")) first.click();
    }, 3200);
  }
  function toggleSkip() {
    state.skipMode = !state.skipMode;
    if (state.skipMode) {
      const first = $("#choice-list button");
      if (first) first.click();
    }
  }

  function validateStory() {
    const result = typeof data.validateScenario === "function" ? data.validateScenario() : { ok: false, errors: ["No scenario validator"], warnings: [] };
    result.missing = result.missingTransitions || [];
    result.duplicateIds = (result.duplicateSceneIds || []).length > 0;
    return result;
  }

  window.Game = {
    get state() { return state; },
    setState(s) { state = validateState(s) || makeDefaultState(); },
    makeDefaultState, validateState, validateStory, applyEffects, determineEnding,
    addVocabulary, startQuiz, choose, renderScene, saveState, loadState,
    exportState: () => JSON.stringify(state),
    importState: json => {
      const imported = validateState(safeParse(json));
      if (!imported) return false;
      state = imported; saveState(); return true;
    },
    gradeQuiz: (q, answer) => q.answer === answer,
    translate: t,
    clamp
  };

  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    applySettings();
    wireEvents();
    showScreen("title");
  });
})();
