(function () {
  "use strict";

  const chapters = window.StoryChapters || {};
  const sceneList = Object.keys(chapters)
    .sort((a, b) => Number(a) - Number(b))
    .flatMap(key => chapters[key] || [])
    .concat(window.StoryEpilogues || []);

  const scenes = {};
  sceneList.forEach(scene => {
    if (!scenes[scene.id]) scenes[scene.id] = scene;
  });

  function hasTranslation(obj) {
    return !!obj && ["de", "ja", "en"].every(lang => typeof obj[lang] === "string");
  }

  function hasNote(value) {
    return typeof value === "string" || hasTranslation(value);
  }

  function validateScenario(storyData) {
    const result = {
      ok: true,
      errors: [],
      warnings: [],
      duplicateSceneIds: [],
      duplicateChoiceIds: [],
      missingTransitions: [],
      missingCharacters: [],
      missingVocabularyIds: [],
      missingTranslations: [],
      emptyNonTerminalScenes: [],
      unreachableScenes: [],
      blockingCycles: [],
      sceneCount: storyData.sceneList.length,
      choiceCount: storyData.sceneList.reduce((sum, scene) => sum + (scene.choices || []).length, 0)
    };
    const sceneCounts = {};
    const choiceCounts = {};
    const sceneIds = new Set(storyData.sceneList.map(scene => scene.id));
    const characterIds = new Set(Object.keys(storyData.characters));
    const vocabularyIds = new Set(storyData.vocabulary.map(v => v.id));
    const terminalTargets = new Set(["title"]);
    const quizTargets = new Set(Object.keys(storyData.chapterQuizNext || {}).map(ch => `chapter${ch}_quiz`));
    const graph = {};

    storyData.sceneList.forEach(scene => {
      sceneCounts[scene.id] = (sceneCounts[scene.id] || 0) + 1;
      graph[scene.id] = [];
      if (!characterIds.has(scene.speaker)) result.missingCharacters.push(`${scene.id}: ${scene.speaker}`);
      if (!hasTranslation(scene.text)) result.missingTranslations.push(`${scene.id}: text`);
      (scene.vocabularyIds || []).forEach(vocabId => {
        if (!vocabularyIds.has(vocabId)) result.missingVocabularyIds.push(`${scene.id}: ${vocabId}`);
      });
      const notes = scene.learningNotes || {};
      ["grammar", "naturalness", "austrianUsage"].forEach(key => {
        if (!hasNote(notes[key])) result.missingTranslations.push(`${scene.id}: learningNotes.${key}`);
      });
      if ((!scene.choices || scene.choices.length === 0) && !scene.end) {
        result.emptyNonTerminalScenes.push(scene.id);
      }
      (scene.choices || []).forEach(choice => {
        choiceCounts[choice.id] = (choiceCounts[choice.id] || 0) + 1;
        if (!hasTranslation(choice.text)) result.missingTranslations.push(`${scene.id}/${choice.id}: choice.text`);
        if (!hasTranslation(choice.feedback)) result.missingTranslations.push(`${scene.id}/${choice.id}: choice.feedback`);
        const target = choice.next;
        if (sceneIds.has(target)) graph[scene.id].push(target);
        if (quizTargets.has(target)) {
          const chapter = target.match(/^chapter(\d+)_quiz$/)?.[1];
          const quizNext = storyData.chapterQuizNext?.[chapter];
          if (sceneIds.has(quizNext)) graph[scene.id].push(quizNext);
        }
        if (!sceneIds.has(target) && !terminalTargets.has(target) && !quizTargets.has(target)) {
          result.missingTransitions.push(`${scene.id}/${choice.id}: ${target}`);
        }
      });
    });

    result.duplicateSceneIds = Object.keys(sceneCounts).filter(id => sceneCounts[id] > 1);
    result.duplicateChoiceIds = Object.keys(choiceCounts).filter(id => choiceCounts[id] > 1);

    const reachable = new Set();
    const stack = [storyData.startScene];
    while (stack.length) {
      const id = stack.pop();
      if (reachable.has(id) || !sceneIds.has(id)) continue;
      reachable.add(id);
      (graph[id] || []).forEach(next => stack.push(next));
    }
    result.unreachableScenes = [...sceneIds].filter(id => !reachable.has(id));

    const memo = {};
    const visiting = new Set();
    function canExit(id, path) {
      if (!sceneIds.has(id)) return true;
      if (memo[id] !== undefined) return memo[id];
      if (visiting.has(id)) {
        const cycle = path.slice(path.indexOf(id)).concat(id);
        const key = cycle.join(" -> ");
        if (!result.blockingCycles.includes(key)) result.blockingCycles.push(key);
        return false;
      }
      const scene = storyData.scenes[id];
      if (scene.end) return (memo[id] = true);
      visiting.add(id);
      const choices = scene.choices || [];
      const exits = choices.some(choice => {
        if (terminalTargets.has(choice.next) || quizTargets.has(choice.next)) return true;
        return canExit(choice.next, path.concat(choice.next));
      });
      visiting.delete(id);
      memo[id] = exits;
      return exits;
    }
    canExit(storyData.startScene, [storyData.startScene]);
    result.blockingCycles = result.blockingCycles.filter(cycle => {
      const ids = cycle.split(" -> ");
      return !ids.some(id => memo[id] === true);
    });

    [
      "duplicateSceneIds",
      "duplicateChoiceIds",
      "missingTransitions",
      "missingCharacters",
      "missingVocabularyIds",
      "missingTranslations",
      "emptyNonTerminalScenes",
      "blockingCycles"
    ].forEach(key => {
      if (result[key].length) {
        result.ok = false;
        result.errors.push(`${key}: ${result[key].join(", ")}`);
      }
    });
    if (result.unreachableScenes.length) {
      result.warnings.push(`unreachableScenes: ${result.unreachableScenes.join(", ")}`);
    }
    return result;
  }

  window.StoryData = {
    startScene: "c1_s001",
    characters: window.GameCharacters,
    baseStats: {
      player: window.BaseStats.player,
      characters: window.BaseStats.characters,
      routes: window.BaseStats.characters
    },
    sceneList,
    scenes,
    vocabulary: window.GameVocabulary || [],
    quizzes: window.GameQuizzes || {},
    chapterQuizNext: window.ChapterQuizNext || {},
    endings: window.GameEndings || [],
    resolveEnding: window.ResolveEnding,
    validateScenario: function () {
      return validateScenario(window.StoryData);
    }
  };
})();
