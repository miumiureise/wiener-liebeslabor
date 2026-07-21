# Scenario Guide

このプロジェクトは、ゲームシステムとシナリオ本文を分離しています。UI、セーブ、語彙帳、クイズ、翻訳、エンディング判定は `app.js` 側にあり、本文は `story/` と `data/` に置きます。

## ファイルの役割

- `data/characters.js`: キャラクター情報と初期ステータス
- `data/vocabulary.js`: 語彙帳データ
- `data/quizzes.js`: 章末クイズとクイズ後の遷移先
- `data/endings.js`: エンディング一覧と判定条件
- `story/chapter1.js` から `story/chapter5.js`: 章ごとの場面
- `story/epilogues.js`: エピローグ場面
- `story/index.js`: すべてを結合し、検証する

## 新しい場面の追加方法

章ファイルの配列に次の形で追加します。

```js
{
  id: "c1_s006",
  chapter: 1,
  location: "wasserpark",
  speaker: "elias",
  text: {
    de: "Möchtest du nach dem Kurs noch kurz reden?",
    ja: "講座の後で少し話したい？",
    en: "Would you like to talk briefly after the course?"
  },
  vocabularyIds: ["v_verabreden"],
  learningNotes: {
    grammar: "Möchtest du ...? ist eine höfliche Frage.",
    naturalness: "Kurz und passend für ein erstes Gespräch.",
    austrianUsage: "In Österreich normal verwendbar."
  },
  choices: []
}
```

`id` は必ず一意にしてください。推奨形式は `c1_s006` のように章番号と連番を含める形です。

## 選択肢の追加方法

`choices` に次の形で入れます。

```js
{
  id: "c1_s006_a",
  text: {
    de: "Ja, aber nur kurz.",
    ja: "はい、でも少しだけ。",
    en: "Yes, but only briefly."
  },
  tags: ["direkt", "höflich"],
  effects: {
    player: { direktheit: 1 },
    characters: { elias: { trust: 1 } },
    flags: { agreedToTalk: true }
  },
  feedback: {
    de: "Klar und freundlich. 'Nur kurz' setzt eine kleine Grenze.",
    ja: "明確で友好的です。'nur kurz' は小さな境界線を示します。",
    en: "Clear and friendly. 'Nur kurz' sets a small boundary."
  },
  next: "c1_s007"
}
```

`next` は既存の場面ID、`chapter1_quiz` のような章末クイズ、または `title` を指定できます。

## フラグの使い方

フラグは `effects.flags` に入れます。

```js
flags: {
  metElias: true,
  refusedPolitely: true
}
```

フラグは `state.flags` に保存され、エンディング判定や将来の条件分岐に使えます。名前は `camelCase` を推奨します。

## 好感度の変更方法

攻略対象の値は `effects.characters` で変更します。

```js
characters: {
  elias: {
    affection: 1,
    trust: 2,
    compatibility: 1,
    tension: -1
  }
}
```

値は0から100に自動で制限されます。迎合だけで上がる構造にせず、率直さや境界線が信頼を上げる選択肢も作ってください。

## 語彙との関連付け

場面の `vocabularyIds` に `data/vocabulary.js` の `id` を入れると、ゲーム中に語彙帳へ自動追加されます。

```js
vocabularyIds: ["v_deutschkurs", "v_ehrlich"]
```

存在しない語彙IDはテストで検出されます。

## 学習解説の追加方法

各場面の `learningNotes` に入れます。

- `grammar`: 文法ポイント
- `naturalness`: 自然さの説明
- `austrianUsage`: オーストリアでの使用上の注意

難しい表現やB2寄りの表現を使う場合は、ここで必ず説明してください。

## 新しい章の追加方法

既存の `story/chapter2.js` などに場面を追加します。新しく第6章以降を作る場合は、HTMLに読み込み行を追加し、`story/index.js` が `window.StoryChapters` から読めるようにしてください。

## エンディングへの接続方法

章末で仮エピローグへ進める場合は、選択肢の `next` をエピローグ場面IDにします。クイズを挟む場合は `data/quizzes.js` の `ChapterQuizNext` を設定します。

```js
window.ChapterQuizNext = {
  1: "sample_epilogue"
};
```

エンディング条件は `data/endings.js` に追加します。条件はフラグやキャラクターステータスを使います。

## シナリオ検証の実行方法

`tests.html` をブラウザで開くと、自動で検証が走ります。開発中は設定画面で「Entwicklungsmodus」を有効にすると、現在の場面ID、選択肢ID、フラグ、好感度、遷移先、語彙IDがゲーム画面に表示されます。

## よくあるエラー

- `missingTransitions`: `next` に存在しない場面IDを書いています。
- `missingCharacters`: `speaker` が `data/characters.js` に存在しません。
- `missingVocabularyIds`: `vocabularyIds` に存在しない語彙IDがあります。
- `missingTranslations`: `de`, `ja`, `en` のどれかが不足しています。
- `emptyNonTerminalScenes`: 選択肢がなく、`end: true` でもないため進行不能です。
- `unreachableScenes`: 開始場面から到達できません。前の場面の `next` を確認してください。
- `blockingCycles`: 終了やクイズへ抜けられない循環があります。
