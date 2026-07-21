(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[4] = [
  {
    "id": "c4_s001",
    "chapter": 4,
    "location": "university_cafe",
    "speaker": "narrator",
    "text": {
      "de": "Einige Tage später sitzt du nach einem langen Vormittag im Café der Universität. Vor dir liegen Notizen, ein halb gegessener Kuchen und mehrere Nachrichten. In letzter Zeit geht es in den Gesprächen nicht mehr nur um schöne Abende.",
      "ja": "数日後。長い午前の授業を終えた君は、大学のカフェに座っている。目の前にはノート、食べかけのケーキ、いくつかのメッセージがある。最近の会話は、もう楽しい夜の話だけではなくなっている。",
      "en": "A few days later, you are sitting in the university café after a long morning. Notes, a half-eaten cake, and several messages lie in front of you. Lately, the conversations have no longer been only about pleasant evenings."
    },
    "vocabularyIds": [
      "in_letzter_zeit",
      "halb_gegessen",
      "es_geht_um"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nicht mehr nur“ zeigt, dass sich ein Thema erweitert oder verändert hat.",
        "ja": "「nicht mehr nur」は、話題が以前より広がったことを示す。",
        "en": "“No longer only” shows that a topic has expanded or changed."
      },
      "naturalness": {
        "de": "„In letzter Zeit“ ist eine häufige Formulierung für die jüngere Vergangenheit.",
        "ja": "「in letzter Zeit」は、最近のことを話すときによく使う。",
        "en": "“Lately” is a common phrase for the recent past."
      },
      "austrianUsage": {
        "de": "Keine besondere österreichische Form.",
        "ja": "特別なオーストリア表現ではない。",
        "en": "There is no special Austrian form."
      }
    },
    "choices": [
      {
        "id": "c4_s001_a",
        "text": {
          "de": "Ich treffe Elias und spreche mit ihm über Alltag und Zukunft.",
          "ja": "Eliasと会い、日常生活と将来について話す。",
          "en": "I meet Elias and talk with him about everyday life and the future."
        },
        "tags": [
          "elias_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter3_route",
              "equals": "elias"
            },
            {
              "character": "elias",
              "stat": "affection",
              "min": 8
            }
          ]
        },
        "effects": {
          "player": {},
          "characters": {
            "elias": {
              "trust": 1
            }
          },
          "flags": {
            "chapter4_route": "elias"
          }
        },
        "feedback": {
          "de": "Du willst prüfen, ob eure Vorstellungen auch praktisch zusammenpassen.",
          "ja": "二人の考え方が、現実的にも合うのか確かめることにした。",
          "en": "You want to see whether your ideas also fit together in practical terms."
        },
        "next": "c4_e001"
      },
      {
        "id": "c4_s001_b",
        "text": {
          "de": "Ich treffe Lukas und spreche mit ihm über Ehe, Familie und Wohnen.",
          "ja": "Lukasと会い、結婚、家族、住居について話す。",
          "en": "I meet Lukas and talk with him about marriage, family, and housing."
        },
        "tags": [
          "lukas_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter3_route",
              "equals": "lukas"
            },
            {
              "character": "lukas",
              "stat": "affection",
              "min": 8
            }
          ]
        },
        "effects": {
          "player": {},
          "characters": {
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "chapter4_route": "lukas"
          }
        },
        "feedback": {
          "de": "Du möchtest keine Beziehung führen, ohne über ihre Form zu sprechen.",
          "ja": "関係の形を話さないまま進めたくないと考えた。",
          "en": "You do not want to continue a relationship without discussing its form."
        },
        "next": "c4_l001"
      },
      {
        "id": "c4_s001_c",
        "text": {
          "de": "Ich treffe Michael und spreche mit ihm über Arbeit, Zeit und Verlässlichkeit.",
          "ja": "Michaelと会い、仕事、時間、信頼できる行動について話す。",
          "en": "I meet Michael and talk with him about work, time, and reliability."
        },
        "tags": [
          "michael_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter3_route",
              "equals": "michael"
            },
            {
              "character": "michael",
              "stat": "affection",
              "min": 8
            }
          ]
        },
        "effects": {
          "player": {},
          "characters": {
            "michael": {
              "trust": 1
            }
          },
          "flags": {
            "chapter4_route": "michael"
          }
        },
        "feedback": {
          "de": "Du willst sehen, ob seine neuen Absichten auch im Kalender existieren.",
          "ja": "彼の新しい決意が、予定表の中にも存在するのか確かめる。",
          "en": "You want to see whether his new intentions also exist in his calendar."
        },
        "next": "c4_m001"
      },
      {
        "id": "c4_s001_d",
        "text": {
          "de": "Ich nehme mir Zeit und schreibe zuerst auf, was ich selbst brauche.",
          "ja": "まず時間を取り、自分に必要なものを書き出す。",
          "en": "I take some time and first write down what I need."
        },
        "tags": [
          "solo_route",
          "unabhaengig"
        ],
        "requires": {
          "always": true
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 3,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "chapter4_route": "solo"
          }
        },
        "feedback": {
          "de": "Du beginnst nicht mit der Frage, wen du willst, sondern welches Leben du willst.",
          "ja": "誰が欲しいかではなく、どんな人生が欲しいかから考え始めた。",
          "en": "You begin not with whom you want, but with what kind of life you want."
        },
        "next": "c4_solo001"
      }
    ]
  },
  {
    "id": "c4_e001",
    "chapter": 4,
    "location": "elias_apartment",
    "speaker": "narrator",
    "text": {
      "de": "Elias lädt dich zum Abendessen in seine Wohnung ein. Die Räume sind ruhig, ordentlich und genau so gestaltet, wie du es erwartet hast. Auf dem Küchentisch steht allerdings ein ungeöffneter Brief seiner Hausverwaltung.",
      "ja": "Eliasは君を自宅での夕食に招く。部屋は静かで整っていて、予想どおりの雰囲気だ。ただし、キッチンのテーブルには管理会社からの未開封の手紙が置かれている。",
      "en": "Elias invites you to dinner at his apartment. The rooms are quiet, tidy, and designed exactly as you expected. However, an unopened letter from his property management company lies on the kitchen table."
    },
    "vocabularyIds": [
      "die_hausverwaltung",
      "ungeoeffnet",
      "genau_so_wie"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Genau so, wie ...“ beschreibt eine starke Übereinstimmung mit einer Erwartung.",
        "ja": "「genau so, wie ...」は、予想と強く一致することを表す。",
        "en": "“Exactly as ...” describes a strong match with an expectation."
      },
      "naturalness": {
        "de": "„Allerdings“ führt einen Gegensatz oder eine Einschränkung ein.",
        "ja": "「allerdings」は、対照や但し書きを導く。",
        "en": "“However” introduces a contrast or limitation."
      },
      "austrianUsage": {
        "de": "In Österreich ist „Hausverwaltung“ eine sehr übliche Bezeichnung.",
        "ja": "オーストリアでも「Hausverwaltung」は一般的な表現。",
        "en": "“Hausverwaltung” is a common term in Austria."
      }
    },
    "choices": [
      {
        "id": "c4_e001_a",
        "text": {
          "de": "Deine Wohnung passt wirklich zu dir.",
          "ja": "この部屋、本当にあなたらしいね。",
          "en": "Your apartment really suits you."
        },
        "tags": [
          "freundlich",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "elias": {
              "affection": 2
            }
          },
          "flags": {
            "complimented_elias_home": true
          }
        },
        "feedback": {
          "de": "Du verbindest den Raum mit seiner Persönlichkeit.",
          "ja": "部屋と彼の性格を結びつけた。",
          "en": "You connect the space with his personality."
        },
        "next": "c4_e002"
      },
      {
        "id": "c4_e001_b",
        "text": {
          "de": "Du hast einen Brief von der Hausverwaltung noch nicht geöffnet.",
          "ja": "管理会社からの手紙、まだ開けてないね。",
          "en": "You have not opened a letter from the property management company."
        },
        "tags": [
          "direkt",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "trust": 2,
              "tension": 1
            }
          },
          "flags": {
            "noticed_elias_letter": true
          }
        },
        "feedback": {
          "de": "Du bemerkst sofort das unordentliche Detail in einer sonst perfekten Wohnung.",
          "ja": "完璧に見える部屋の中で、不穏な細部にすぐ気づいた。",
          "en": "You immediately notice the untidy detail in an otherwise perfect apartment."
        },
        "next": "c4_e002"
      },
      {
        "id": "c4_e001_c",
        "text": {
          "de": "Hier könnte ich gut leben, aber wahrscheinlich nichts verändern.",
          "ja": "ここなら快適に暮らせそう。でも、たぶん何も変えさせてもらえなさそう。",
          "en": "I could live well here, but probably change nothing."
        },
        "tags": [
          "humorvoll",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "affection": 2,
              "tension": 1
            }
          },
          "flags": {
            "joked_about_elias_control": true
          }
        },
        "feedback": {
          "de": "Du sprichst seine mögliche Kontrollneigung spielerisch an.",
          "ja": "彼の管理好きな面を、冗談として指摘した。",
          "en": "You playfully address his possible need for control."
        },
        "next": "c4_e002"
      }
    ]
  },
  {
    "id": "c4_e002",
    "chapter": 4,
    "location": "elias_kitchen",
    "speaker": "elias",
    "text": {
      "de": "Die Miete wird wahrscheinlich erhöht. Ich könnte es bezahlen, aber ich frage mich, ob ich langfristig hierbleiben möchte. Eine größere Wohnung wäre sinnvoll, wenn ich nicht immer allein wohnen will.",
      "ja": "家賃が上がるらしい。払うことはできるけど、長期的にここに住み続けたいのか考えている。ずっと一人で暮らすつもりがないなら、もっと広い部屋のほうが合理的だ。",
      "en": "The rent will probably be increased. I could afford it, but I am wondering whether I want to stay here in the long term. A larger apartment would make sense if I do not always want to live alone."
    },
    "vocabularyIds": [
      "die_miete_erhoehen",
      "langfristig",
      "sinnvoll"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wenn ich nicht immer allein wohnen will“ nennt eine Bedingung.",
        "ja": "「wenn ich nicht immer allein wohnen will」は条件を示す。",
        "en": "“If I do not always want to live alone” states a condition."
      },
      "naturalness": {
        "de": "„Sinnvoll“ bedeutet praktisch oder logisch passend.",
        "ja": "「sinnvoll」は、実用的または合理的という意味。",
        "en": "“Sinnvoll” means practical or logically appropriate."
      },
      "austrianUsage": {
        "de": "Auch in Österreich spricht man von einer Mieterhöhung.",
        "ja": "オーストリアでも家賃値上げを「Mieterhöhung」と言う。",
        "en": "In Austria, a rent increase is also called a “Mieterhöhung.”"
      }
    },
    "choices": [
      {
        "id": "c4_e002_a",
        "text": {
          "de": "Denkst du dabei konkret an eine gemeinsame Wohnung?",
          "ja": "それって、具体的に一緒に住むことを考えてるの？",
          "en": "Are you specifically thinking about a shared apartment?"
        },
        "tags": [
          "sehr_direkt",
          "klar"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "elias": {
              "trust": 4,
              "tension": 2
            }
          },
          "flags": {
            "asked_elias_about_cohabitation": true
          }
        },
        "feedback": {
          "de": "Du lässt keine theoretische Andeutung im Raum stehen.",
          "ja": "曖昧なほのめかしを、そのまま放置しなかった。",
          "en": "You do not leave a theoretical hint unexplained."
        },
        "next": "c4_e003"
      },
      {
        "id": "c4_e002_b",
        "text": {
          "de": "Eine größere Wohnung ist nicht automatisch ein gemeinsames Zuhause.",
          "ja": "広い部屋が、自動的に二人の家になるわけじゃない。",
          "en": "A larger apartment is not automatically a shared home."
        },
        "tags": [
          "ernst",
          "nachdenklich"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 3,
              "compatibility": 2
            }
          },
          "flags": {
            "distinguished_home_and_apartment": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest Wohnfläche von gemeinsamem Leben.",
          "ja": "広さと共同生活を区別した。",
          "en": "You distinguish living space from shared life."
        },
        "next": "c4_e003"
      },
      {
        "id": "c4_e002_c",
        "text": {
          "de": "Ich würde nicht in eine Wohnung ziehen, die nur nach einer Person aussieht.",
          "ja": "一人の人間の趣味だけでできた部屋には引っ越したくない。",
          "en": "I would not move into an apartment that looks like only one person lives there."
        },
        "tags": [
          "direkt",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 3,
              "tension": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "requires_shared_home_design": true
          }
        },
        "feedback": {
          "de": "Du erklärst, dass Zusammenleben auch sichtbaren Raum für beide braucht.",
          "ja": "共同生活には、目に見える形で二人分の場所が必要だと説明した。",
          "en": "You explain that living together also requires visible space for both people."
        },
        "next": "c4_e003"
      }
    ]
  },
  {
    "id": "c4_e003",
    "chapter": 4,
    "location": "elias_dining_table",
    "speaker": "elias",
    "text": {
      "de": "Ich denke nicht, dass wir sofort zusammenziehen sollten. Aber ich denke darüber nach, ob mein Leben überhaupt Platz für eine andere Person macht. Ich arbeite viel, plane gern allein und brauche Ruhe.",
      "ja": "すぐ同居するべきだとは思っていない。ただ、自分の人生が本当に他人のための場所を作れているのか考えている。僕は仕事が多いし、一人で予定を立てるのが好きで、静けさも必要だ。",
      "en": "I do not think we should move in together immediately. But I am thinking about whether my life makes room for another person at all. I work a lot, like planning alone, and need quiet."
    },
    "vocabularyIds": [
      "platz_fuer_jemanden_machen",
      "ueberhaupt",
      "zusammenziehen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Ob mein Leben ... Platz macht“ ist eine indirekte Ja-Nein-Frage.",
        "ja": "「ob mein Leben ... Platz macht」は間接的なYes/No疑問文。",
        "en": "“Whether my life makes room ...” is an indirect yes-or-no question."
      },
      "naturalness": {
        "de": "„Platz für jemanden machen“ kann wörtlich oder emotional gemeint sein.",
        "ja": "「Platz für jemanden machen」は、物理的にも感情的にも使える。",
        "en": "“Making room for someone” can be literal or emotional."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_e003_a",
        "text": {
          "de": "Ich brauche auch Ruhe. Aber gemeinsame Zeit darf nicht immer nur übrig bleiben.",
          "ja": "あたしも静けさは必要。でも一緒の時間が、いつも余り時間だけでは困る。",
          "en": "I also need quiet. But shared time cannot always be only what is left over."
        },
        "tags": [
          "ernst",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "empathie": 1
          },
          "characters": {
            "elias": {
              "trust": 4,
              "compatibility": 3,
              "tension": 2
            }
          },
          "flags": {
            "requires_planned_shared_time": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst sein Bedürfnis nach Ruhe, aber nicht dauerhafte Nachrangigkeit.",
          "ja": "彼の静けさの必要は認めたが、自分が常に後回しになることは拒んだ。",
          "en": "You accept his need for quiet, but not permanent second priority."
        },
        "next": "c4_e004"
      },
      {
        "id": "c4_e003_b",
        "text": {
          "de": "Für mich wäre getrenntes Wohnen auch langfristig möglich.",
          "ja": "あたしは、長期的に別々に住む形でも構わない。",
          "en": "For me, living separately would also be possible in the long term."
        },
        "tags": [
          "unabhaengig",
          "alternativ"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {
            "elias": {
              "trust": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "open_to_living_apart": true
          }
        },
        "feedback": {
          "de": "Du behandelst Zusammenwohnen nicht als einzige Form einer ernsthaften Beziehung.",
          "ja": "同居を、真剣な関係の唯一の形とは考えなかった。",
          "en": "You do not treat cohabitation as the only form of a serious relationship."
        },
        "next": "c4_e004"
      },
      {
        "id": "c4_e003_c",
        "text": {
          "de": "Wenn du dein Leben nicht verändern willst, suchst du vielleicht nur Besuch und keine Partnerin.",
          "ja": "人生を何も変えたくないなら、必要なのはパートナーじゃなくて訪問客かもね。",
          "en": "If you do not want to change your life, perhaps you are only looking for a visitor, not a partner."
        },
        "tags": [
          "sehr_direkt",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 5
          },
          "characters": {
            "elias": {
              "trust": 3,
              "tension": 4,
              "compatibility": 1
            }
          },
          "flags": {
            "accused_elias_of_wanting_guest": true
          }
        },
        "feedback": {
          "de": "Du formulierst die Konsequenz seiner Haltung sehr hart.",
          "ja": "彼の姿勢から生じる結果を、かなり厳しく言葉にした。",
          "en": "You state the consequence of his attitude very harshly."
        },
        "next": "c4_e004"
      }
    ]
  },
  {
    "id": "c4_e004",
    "chapter": 4,
    "location": "elias_balcony",
    "speaker": "elias",
    "text": {
      "de": "Ich möchte mein Leben verändern, aber nicht verlieren. Vielleicht ist genau das meine Angst: dass Nähe bedeutet, dass am Ende nur noch ein gemeinsamer Plan übrig bleibt.",
      "ja": "人生を変えたい。でも失いたくはない。たぶん、それが僕の恐れなんだ。親密さの結果、最後には二人の共同計画しか残らなくなることが。",
      "en": "I want to change my life, but not lose it. Perhaps that is exactly my fear: that closeness means that in the end only a shared plan remains."
    },
    "vocabularyIds": [
      "uebrig_bleiben",
      "die_angst",
      "sein_leben_verlieren"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Dass ... übrig bleibt“ erklärt den Inhalt seiner Angst.",
        "ja": "「dass ... übrig bleibt」は、彼が何を恐れているのかを説明する。",
        "en": "“That ... remains” explains the content of his fear."
      },
      "naturalness": {
        "de": "„Mein Leben verlieren“ ist hier bildlich gemeint.",
        "ja": "ここでの「自分の人生を失う」は比喩的な表現。",
        "en": "“Losing my life” is figurative here."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_e004_a",
        "text": {
          "de": "Ich will auch keinen einzigen gemeinsamen Plan. Ich will zwei Leben, die sich bewusst verbinden.",
          "ja": "あたしも共同計画だけの人生は望んでない。意識的につながる二つの人生がほしい。",
          "en": "I also do not want one single shared plan. I want two lives that consciously connect."
        },
        "tags": [
          "ausgewogen",
          "ernst"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 2
          },
          "characters": {
            "elias": {
              "affection": 3,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "defined_two_connected_lives": true
          }
        },
        "feedback": {
          "de": "Du bietest ein Modell an, das Nähe und Eigenständigkeit verbindet.",
          "ja": "親密さと自立を両立する関係の形を提案した。",
          "en": "You offer a model that combines closeness and independence."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_e004_b",
        "text": {
          "de": "Dann sollten wir nichts beschleunigen. Angst ist kein guter Grund für einen großen Schritt.",
          "ja": "それなら急がないほうがいい。恐れは、大きな決断をする理由にはならない。",
          "en": "Then we should not rush anything. Fear is not a good reason for a major step."
        },
        "tags": [
          "vorsichtig",
          "vernunftig"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 5,
              "affection": 2
            }
          },
          "flags": {
            "slowed_elias_relationship": true
          }
        },
        "feedback": {
          "de": "Du reagierst nicht mit Druck, sondern mit Vorsicht.",
          "ja": "圧力ではなく、慎重さで応じた。",
          "en": "You respond with caution rather than pressure."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_e004_c",
        "text": {
          "de": "Wenn Nähe für dich hauptsächlich Verlust bedeutet, passen wir vielleicht nicht zusammen.",
          "ja": "親密さが主に喪失に見えるなら、あたしたちは合わないのかもしれない。",
          "en": "If closeness mainly means loss to you, perhaps we do not fit together."
        },
        "tags": [
          "direkt",
          "moegliche_trennung"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 3
          },
          "characters": {
            "elias": {
              "trust": 4,
              "tension": 4,
              "compatibility": -2
            }
          },
          "flags": {
            "questioned_elias_compatibility": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst, dass Verständnis nicht automatisch Vereinbarkeit bedeutet.",
          "ja": "理解できることと、相性がいいことは別だと認めた。",
          "en": "You accept that understanding does not automatically mean compatibility."
        },
        "next": "c4_s900"
      }
    ]
  },
  {
    "id": "c4_l001",
    "chapter": 4,
    "location": "lukas_garden",
    "speaker": "narrator",
    "text": {
      "de": "Lukas lädt dich zu einem späten Mittagessen in seinen Garten ein. Auf dem Tisch stehen Brot, Gemüse und eine Schüssel Salat. Hinter dem Haus hört man Kinder aus der Nachbarschaft und einen Rasenmäher.",
      "ja": "Lukasは君を庭での遅い昼食に招く。テーブルにはパン、野菜、サラダのボウルが並んでいる。家の裏からは近所の子どもたちの声と芝刈り機の音が聞こえる。",
      "en": "Lukas invites you to a late lunch in his garden. Bread, vegetables, and a bowl of salad are on the table. Behind the house, you can hear children from the neighborhood and a lawn mower."
    },
    "vocabularyIds": [
      "der_rasenmaeher",
      "die_nachbarschaft",
      "hinter_dem_haus"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Hinter dem Haus“ steht im Dativ, weil es einen Ort beschreibt.",
        "ja": "「hinter dem Haus」は場所を表すので3格。",
        "en": "“Behind the house” uses the dative because it describes a location."
      },
      "naturalness": {
        "de": "„Zu einem Essen einladen“ ist eine häufige Formulierung.",
        "ja": "「zu einem Essen einladen」は、食事へ招く自然な表現。",
        "en": "“Inviting someone to a meal” is a common phrase."
      },
      "austrianUsage": {
        "de": "Ein Garten in Floridsdorf kann ein wichtiger Teil der Wohnqualität sein.",
        "ja": "フロリズドルフでは、庭が住環境の魅力として重視されることもある。",
        "en": "In Floridsdorf, a garden can be an important part of housing quality."
      }
    },
    "choices": [
      {
        "id": "c4_l001_a",
        "text": {
          "de": "Der Garten ist schön. Die Lage überzeugt mich trotzdem nicht.",
          "ja": "庭はきれい。でも立地にはやっぱり納得できない。",
          "en": "The garden is beautiful. The location still does not convince me."
        },
        "tags": [
          "direkt",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "trust": 3,
              "tension": 2
            }
          },
          "flags": {
            "criticized_lukas_location": true
          }
        },
        "feedback": {
          "de": "Du trennst die Qualität des Hauses von der Qualität der Lage.",
          "ja": "家そのものの良さと、立地の良さを分けて評価した。",
          "en": "You separate the quality of the house from the quality of the location."
        },
        "next": "c4_l002"
      },
      {
        "id": "c4_l001_b",
        "text": {
          "de": "Hier versteht man, warum du nicht wegziehen möchtest.",
          "ja": "ここを見ると、引っ越したくない理由は分かる。",
          "en": "Here, one understands why you do not want to move away."
        },
        "tags": [
          "empathisch",
          "ruhig"
        ],
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "trust": 2
            }
          },
          "flags": {
            "understood_lukas_attachment_to_house": true
          }
        },
        "feedback": {
          "de": "Du erkennst seine Bindung an den Ort an.",
          "ja": "彼がその場所に愛着を持つ理由を認めた。",
          "en": "You acknowledge his attachment to the place."
        },
        "next": "c4_l002"
      },
      {
        "id": "c4_l001_c",
        "text": {
          "de": "Ein Garten ist angenehm, aber ich möchte mein Leben nicht um einen Garten herum organisieren.",
          "ja": "庭は快適だけど、庭を中心に人生を組み立てたくはない。",
          "en": "A garden is pleasant, but I do not want to organize my life around a garden."
        },
        "tags": [
          "unabhaengig",
          "direkt"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3,
            "direktheit": 2
          },
          "characters": {
            "lukas": {
              "trust": 3,
              "compatibility": -1,
              "tension": 2
            }
          },
          "flags": {
            "rejected_garden_centered_life": true
          }
        },
        "feedback": {
          "de": "Du erklärst, dass ein Vorteil nicht dein ganzes Lebensmodell bestimmen soll.",
          "ja": "一つの利点だけで、人生全体を決めたくないと説明した。",
          "en": "You explain that one advantage should not determine your whole life model."
        },
        "next": "c4_l002"
      }
    ]
  },
  {
    "id": "c4_l002",
    "chapter": 4,
    "location": "lukas_garden_table",
    "speaker": "lukas",
    "text": {
      "de": "Ich möchte nicht so tun, als wäre mir die Ehe wichtig. Für mich entsteht Verbindlichkeit durch Verhalten und nicht durch ein Dokument.",
      "ja": "結婚が自分にとって大事なふりはしたくない。僕にとって責任ある関係は、書類ではなく行動から生まれる。",
      "en": "I do not want to pretend that marriage is important to me. For me, commitment is created through behavior and not through a document."
    },
    "vocabularyIds": [
      "die_verbindlichkeit",
      "das_dokument",
      "durch_verhalten"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Als wäre mir ... wichtig“ verwendet den Konjunktiv II.",
        "ja": "「als wäre mir ... wichtig」は接続法2式。",
        "en": "“As if ... were important to me” uses the subjunctive."
      },
      "naturalness": {
        "de": "„Verbindlichkeit“ bedeutet, Verantwortung zu übernehmen und Absprachen ernst zu nehmen.",
        "ja": "「Verbindlichkeit」は、責任を持ち、約束を重く受け止めること。",
        "en": "“Verbindlichkeit” means taking responsibility and agreements seriously."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_l002_a",
        "text": {
          "de": "Für mich ist Ehe nicht nur ein Symbol. Sie hat rechtliche und praktische Folgen.",
          "ja": "あたしにとって結婚は象徴だけじゃない。法的、実務的な意味がある。",
          "en": "For me, marriage is not only a symbol. It has legal and practical consequences."
        },
        "tags": [
          "direkt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 3,
              "compatibility": 1
            }
          },
          "flags": {
            "defended_legal_marriage": true
          }
        },
        "feedback": {
          "de": "Du erklärst Ehe als praktische Institution und nicht nur als romantisches Zeichen.",
          "ja": "結婚をロマンチックな印だけでなく、実務的な制度として説明した。",
          "en": "You explain marriage as a practical institution, not only a romantic symbol."
        },
        "next": "c4_l003"
      },
      {
        "id": "c4_l002_b",
        "text": {
          "de": "Verhalten ist wichtig, aber ein Dokument kann Verhalten absichern.",
          "ja": "行動は大事。でも書類は、その行動を制度的に守ることができる。",
          "en": "Behavior is important, but a document can protect that behavior."
        },
        "tags": [
          "ausgewogen",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "compatibility": 2,
              "tension": 2
            }
          },
          "flags": {
            "combined_behavior_and_marriage": true
          }
        },
        "feedback": {
          "de": "Du widersprichst ihm nicht vollständig, ergänzt aber eine institutionelle Perspektive.",
          "ja": "彼を全面否定せず、制度的な視点を加えた。",
          "en": "You do not completely disagree, but add an institutional perspective."
        },
        "next": "c4_l003"
      },
      {
        "id": "c4_l002_c",
        "text": {
          "de": "Wenn du Ehe grundsätzlich ablehnst, sollten wir das jetzt ernst nehmen.",
          "ja": "結婚そのものを拒むなら、今の段階で重要な問題として扱うべき。",
          "en": "If you reject marriage in principle, we should take that seriously now."
        },
        "tags": [
          "sehr_direkt",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 4
            }
          },
          "flags": {
            "made_marriage_nonnegotiable": true
          }
        },
        "feedback": {
          "de": "Du behandelst einen grundlegenden Unterschied nicht als kleines Detail.",
          "ja": "根本的な違いを、些細な問題として流さなかった。",
          "en": "You do not treat a fundamental difference as a small detail."
        },
        "next": "c4_l003"
      }
    ]
  },
  {
    "id": "c4_l003",
    "chapter": 4,
    "location": "lukas_garden",
    "speaker": "lukas",
    "text": {
      "de": "Ich lehne die Ehe nicht völlig ab. Ich lehne die Vorstellung ab, dass eine Beziehung erst durch eine Hochzeit ernst wird. Aber wenn sie für meine Partnerin einen konkreten Wert hat, müsste ich darüber nachdenken.",
      "ja": "結婚を完全に拒否しているわけじゃない。結婚式をして初めて関係が真剣になる、という考えを拒んでいる。でも相手にとって具体的な価値があるなら、考える必要はある。",
      "en": "I do not reject marriage completely. I reject the idea that a relationship only becomes serious through a wedding. But if it has concrete value for my partner, I would have to think about it."
    },
    "vocabularyIds": [
      "die_hochzeit",
      "einen_wert_haben",
      "darueber_nachdenken"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wenn sie ... einen Wert hat“ nennt eine Bedingung.",
        "ja": "「wenn sie ... einen Wert hat」は条件を表す。",
        "en": "“If it has value ...” states a condition."
      },
      "naturalness": {
        "de": "„Darüber nachdenken müssen“ bedeutet, eine Position noch einmal ernsthaft zu prüfen.",
        "ja": "「darüber nachdenken müssen」は、立場を真剣に考え直すこと。",
        "en": "“Having to think about it” means seriously reconsidering a position."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_l003_a",
        "text": {
          "de": "Ich brauche keine große Hochzeit. Ich brauche die klare Entscheidung.",
          "ja": "大きな結婚式はいらない。必要なのは、明確な決断。",
          "en": "I do not need a large wedding. I need the clear decision."
        },
        "tags": [
          "ernst",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "wants_decision_not_wedding": true
          }
        },
        "feedback": {
          "de": "Du trennst die Institution von der Feier.",
          "ja": "制度と祝宴を分けて考えた。",
          "en": "You separate the institution from the celebration."
        },
        "next": "c4_l004"
      },
      {
        "id": "c4_l003_b",
        "text": {
          "de": "Ich könnte mir auch eine verbindliche Partnerschaft ohne Ehe vorstellen, wenn alles rechtlich geregelt ist.",
          "ja": "法的なことがきちんと整っているなら、結婚なしの責任あるパートナー関係も考えられる。",
          "en": "I could also imagine a committed partnership without marriage if everything were legally arranged."
        },
        "tags": [
          "alternativ",
          "praktisch"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "compatibility": 4,
              "affection": 2
            }
          },
          "flags": {
            "open_to_legal_nonmarriage": true
          }
        },
        "feedback": {
          "de": "Du bietest einen konkreten Kompromiss zwischen Institution und Freiheit an.",
          "ja": "制度と自由の間に、具体的な妥協案を出した。",
          "en": "You offer a concrete compromise between institution and freedom."
        },
        "next": "c4_l004"
      },
      {
        "id": "c4_l003_c",
        "text": {
          "de": "Ich möchte nicht jahrelang darauf warten, dass du vielleicht deine Meinung änderst.",
          "ja": "いつか考えが変わるかもしれないと、何年も待つつもりはない。",
          "en": "I do not want to wait for years in case you might change your mind."
        },
        "tags": [
          "grenze",
          "sehr_direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 3
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 4,
              "compatibility": 1
            }
          },
          "flags": {
            "refused_waiting_for_marriage_change": true
          }
        },
        "feedback": {
          "de": "Du setzt eine zeitliche Grenze für einen grundlegenden Konflikt.",
          "ja": "根本的な問題について、時間的な限界を示した。",
          "en": "You set a time limit for a fundamental conflict."
        },
        "next": "c4_l004"
      }
    ]
  },
  {
    "id": "c4_l004",
    "chapter": 4,
    "location": "lukas_garden_evening",
    "speaker": "lukas",
    "text": {
      "de": "Ich könnte mir vorstellen, eine klare Entscheidung zu treffen. Aber ich möchte nicht, dass damit automatisch feststeht, wo wir wohnen, wie wir leben und was Familie für uns bedeutet.",
      "ja": "明確な決断をすることは考えられる。でもそれによって、どこに住むか、どう暮らすか、家族が何を意味するかまで自動的に決まるのは嫌だ。",
      "en": "I could imagine making a clear decision. But I do not want that to automatically determine where we live, how we live, and what family means to us."
    },
    "vocabularyIds": [
      "feststehen",
      "automatisch",
      "familie_bedeuten"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wo wir wohnen, wie wir leben ...“ sind indirekte Fragen.",
        "ja": "「wo wir wohnen, wie wir leben ...」は間接疑問文。",
        "en": "“Where we live, how we live ...” are indirect questions."
      },
      "naturalness": {
        "de": "„Damit steht nicht automatisch fest ...“ bedeutet, dass eine Entscheidung nicht alle anderen Entscheidungen bestimmt.",
        "ja": "「damit steht nicht automatisch fest」は、一つの決断が他の全決断まで決めるわけではないという意味。",
        "en": "“That does not automatically determine ...” means one decision does not decide all others."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_l004_a",
        "text": {
          "de": "Das sehe ich genauso. Ehe ist für mich eine Grundlage, kein vollständiger Lebensplan.",
          "ja": "あたしも同じ。結婚は土台であって、人生計画の完成版じゃない。",
          "en": "I see it the same way. For me, marriage is a foundation, not a complete life plan."
        },
        "tags": [
          "ausgewogen",
          "ernst"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "direktheit": 1
          },
          "characters": {
            "lukas": {
              "affection": 4,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "defined_marriage_as_foundation": true
          }
        },
        "feedback": {
          "de": "Du verbindest eine klare Entscheidung mit weiterer Verhandlung.",
          "ja": "明確な決断と、その後の話し合いを両立させた。",
          "en": "You combine a clear decision with continued negotiation."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_l004_b",
        "text": {
          "de": "Dann sollten wir Wohnen, Geld und Familie Punkt für Punkt besprechen.",
          "ja": "それなら住居、お金、家族について一つずつ話すべきだね。",
          "en": "Then we should discuss housing, money, and family point by point."
        },
        "tags": [
          "praktisch",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "compatibility": 3
            }
          },
          "flags": {
            "requested_practical_negotiation": true
          }
        },
        "feedback": {
          "de": "Du verwandelst eine große emotionale Frage in konkrete Themen.",
          "ja": "大きな感情的問題を、具体的な論点へ分解した。",
          "en": "You turn a large emotional question into concrete topics."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_l004_c",
        "text": {
          "de": "Ich möchte nicht in dein bestehendes Leben eingefügt werden. Wir müssten gemeinsam etwas Neues bauen.",
          "ja": "あなたの既存の生活へ追加されるだけは嫌。二人で新しい形を作る必要がある。",
          "en": "I do not want to be inserted into your existing life. We would have to build something new together."
        },
        "tags": [
          "ernst",
          "grenze"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3,
            "direktheit": 2
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "affection": 3,
              "compatibility": 4
            }
          },
          "flags": {
            "requires_new_shared_life": true
          }
        },
        "feedback": {
          "de": "Du verlangst echte gemeinsame Gestaltung statt bloßer Anpassung.",
          "ja": "単なる適応ではなく、本当の共同設計を求めた。",
          "en": "You demand genuine shared design rather than mere adjustment."
        },
        "next": "c4_s900"
      }
    ]
  },
  {
    "id": "c4_m001",
    "chapter": 4,
    "location": "michael_cafe",
    "speaker": "narrator",
    "text": {
      "de": "Michael schlägt ein Treffen am Nachmittag vor. Er kommt zwölf Minuten zu spät und entschuldigt sich sofort. Auf seinem Handy erscheinen während des Gesprächs mehrere Nachrichten von Kolleginnen und Musikern.",
      "ja": "Michaelは午後の待ち合わせを提案する。彼は12分遅れて来て、すぐに謝る。会話中も、スマートフォンには同僚や音楽家からのメッセージが何件も表示される。",
      "en": "Michael suggests meeting in the afternoon. He arrives twelve minutes late and apologizes immediately. During the conversation, several messages from colleagues and musicians appear on his phone."
    },
    "vocabularyIds": [
      "zu_spaet_kommen",
      "sich_entschuldigen",
      "erscheinen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Zwölf Minuten zu spät“ beschreibt die Dauer der Verspätung.",
        "ja": "「zwölf Minuten zu spät」は、何分遅れたかを表す。",
        "en": "“Twelve minutes late” describes the length of the delay."
      },
      "naturalness": {
        "de": "„Sich sofort entschuldigen“ zeigt, dass jemand einen Fehler direkt anerkennt.",
        "ja": "「sich sofort entschuldigen」は、すぐに非を認めることを示す。",
        "en": "“Apologizing immediately” shows that someone acknowledges a mistake directly."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_m001_a",
        "text": {
          "de": "Zwölf Minuten sind kein Drama. Aber ich möchte nicht regelmäßig warten.",
          "ja": "12分なら大問題じゃない。でも毎回待つのは嫌。",
          "en": "Twelve minutes are not a disaster. But I do not want to wait regularly."
        },
        "tags": [
          "ausgewogen",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 4,
              "tension": 1
            }
          },
          "flags": {
            "set_lateness_boundary": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest einen einzelnen Fehler von einem Muster.",
          "ja": "一度の失敗と、繰り返される習慣を区別した。",
          "en": "You distinguish a single mistake from a pattern."
        },
        "next": "c4_m002"
      },
      {
        "id": "c4_m001_b",
        "text": {
          "de": "Du hast gesagt, dass du verlässlicher sein möchtest.",
          "ja": "もっと信頼できる行動をしたいって言ってたよね。",
          "en": "You said that you wanted to be more reliable."
        },
        "tags": [
          "direkt",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "trust": 3,
              "tension": 3
            }
          },
          "flags": {
            "reminded_michael_of_promise": true
          }
        },
        "feedback": {
          "de": "Du vergleichst sein Verhalten direkt mit seiner früheren Aussage.",
          "ja": "彼の行動を、以前の発言と直接比較した。",
          "en": "You directly compare his behavior with his earlier statement."
        },
        "next": "c4_m002"
      },
      {
        "id": "c4_m001_c",
        "text": {
          "de": "Willst du zuerst deine Nachrichten beantworten?",
          "ja": "先にメッセージへ返事したい？",
          "en": "Do you want to answer your messages first?"
        },
        "tags": [
          "ruhig",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "direktheit": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "tension": 1
            }
          },
          "flags": {
            "offered_michael_message_time": true
          }
        },
        "feedback": {
          "de": "Du sprichst die Ablenkung an, ohne sofort einen Vorwurf daraus zu machen.",
          "ja": "すぐ非難せず、気が散っていることを指摘した。",
          "en": "You address the distraction without immediately turning it into an accusation."
        },
        "next": "c4_m002"
      }
    ]
  },
  {
    "id": "c4_m002",
    "chapter": 4,
    "location": "michael_cafe",
    "speaker": "michael",
    "text": {
      "de": "Ich habe versucht, diesen Nachmittag freizuhalten. Dann ist eine Musikerin krank geworden, und plötzlich musste ich wieder organisieren. Ich weiß, dass das genau das Problem ist.",
      "ja": "この午後は空けようとしたんだ。でも音楽家が一人病気になって、急にまた僕が手配しなきゃならなくなった。これがまさに問題だって分かってる。",
      "en": "I tried to keep this afternoon free. Then a musician became ill, and suddenly I had to organize things again. I know that this is exactly the problem."
    },
    "vocabularyIds": [
      "sich_etwas_freihalten",
      "ploetzlich",
      "genau_das_problem"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Ich habe versucht, ... freizuhalten“ verwendet einen Infinitiv mit „zu“.",
        "ja": "「Ich habe versucht, ... freizuhalten」は「zu」不定詞を使う。",
        "en": "“I tried to keep ... free” uses an infinitive with “zu.”"
      },
      "naturalness": {
        "de": "„Sich Zeit freihalten“ bedeutet, keine anderen Termine einzuplanen.",
        "ja": "「sich Zeit freihalten」は、他の予定を入れず時間を空けること。",
        "en": "“Keeping time free” means not scheduling other appointments."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_m002_a",
        "text": {
          "de": "Das Problem ist nicht, dass etwas passiert. Das Problem ist, dass immer du alles retten musst.",
          "ja": "問題は何かが起きることじゃない。いつもあなたが全部救わなきゃならないこと。",
          "en": "The problem is not that something happens. The problem is that you always have to save everything."
        },
        "tags": [
          "kritisch",
          "nachdenklich"
        ],
        "effects": {
          "player": {
            "neugier": 1,
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "trust": 4,
              "compatibility": 2
            }
          },
          "flags": {
            "identified_michael_rescuer_pattern": true
          }
        },
        "feedback": {
          "de": "Du beschreibst ein wiederkehrendes Muster statt nur die Verspätung.",
          "ja": "遅刻だけでなく、繰り返される行動パターンを指摘した。",
          "en": "You describe a recurring pattern rather than only the delay."
        },
        "next": "c4_m003"
      },
      {
        "id": "c4_m002_b",
        "text": {
          "de": "Dann brauchst du andere Strukturen und nicht nur gute Absichten.",
          "ja": "それなら必要なのは、良い意思だけじゃなく別の仕組みだよ。",
          "en": "Then you need different structures, not only good intentions."
        },
        "tags": [
          "direkt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "trust": 4,
              "tension": 2,
              "compatibility": 3
            }
          },
          "flags": {
            "asked_michael_for_structural_change": true
          }
        },
        "feedback": {
          "de": "Du verlangst eine organisatorische Veränderung statt eines weiteren Versprechens.",
          "ja": "また約束するのではなく、運営方法そのものの変更を求めた。",
          "en": "You ask for organizational change rather than another promise."
        },
        "next": "c4_m003"
      },
      {
        "id": "c4_m002_c",
        "text": {
          "de": "Ich verstehe die Situation. Aber Verständnis macht Warten nicht automatisch angenehm.",
          "ja": "事情は分かる。でも理解したからといって、待つのが快適になるわけじゃない。",
          "en": "I understand the situation. But understanding does not automatically make waiting pleasant."
        },
        "tags": [
          "empathisch",
          "grenze"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 1
            }
          },
          "flags": {
            "understood_but_rejected_waiting": true
          }
        },
        "feedback": {
          "de": "Du zeigst Verständnis, ohne die Wirkung auf dich zu leugnen.",
          "ja": "事情は理解しつつ、自分への影響を否定しなかった。",
          "en": "You show understanding without denying the effect on you."
        },
        "next": "c4_m003"
      }
    ]
  },
  {
    "id": "c4_m003",
    "chapter": 4,
    "location": "michael_cafe",
    "speaker": "michael",
    "text": {
      "de": "Ich könnte Aufgaben abgeben und feste freie Abende planen. Aber dann müsste ich akzeptieren, dass andere Menschen Dinge anders machen als ich.",
      "ja": "仕事を人に任せて、決まった休みの夜を作ることはできる。でもそのためには、他人が自分と違うやり方をすることを受け入れなきゃならない。",
      "en": "I could delegate tasks and plan fixed free evenings. But then I would have to accept that other people do things differently from me."
    },
    "vocabularyIds": [
      "aufgaben_abgeben",
      "feste_freie_abende",
      "akzeptieren"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Dann müsste ich ...“ verwendet den Konjunktiv II für eine mögliche Konsequenz.",
        "ja": "「Dann müsste ich ...」は、可能な結果を接続法2式で表している。",
        "en": "“Then I would have to ...” uses the subjunctive for a possible consequence."
      },
      "naturalness": {
        "de": "„Aufgaben abgeben“ bedeutet, Verantwortung bewusst an andere zu übertragen.",
        "ja": "「Aufgaben abgeben」は、仕事や責任を他人へ任せること。",
        "en": "“Delegating tasks” means intentionally transferring responsibility to others."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_m003_a",
        "text": {
          "de": "Dann ist Kontrolle vielleicht dein größeres Problem als Zeit.",
          "ja": "それなら時間より、支配したい気持ちのほうが大きな問題かもね。",
          "en": "Then control may be a bigger problem for you than time."
        },
        "tags": [
          "sehr_direkt",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "michael": {
              "trust": 4,
              "tension": 4
            }
          },
          "flags": {
            "identified_michael_control_issue": true
          }
        },
        "feedback": {
          "de": "Du formulierst die mögliche Ursache sehr direkt.",
          "ja": "問題の原因かもしれない点を、かなり直接的に言った。",
          "en": "You state the possible cause very directly."
        },
        "next": "c4_m004"
      },
      {
        "id": "c4_m003_b",
        "text": {
          "de": "Wenn du Platz für eine Beziehung willst, musst du auch Platz in deinem System schaffen.",
          "ja": "関係のための場所が欲しいなら、自分の仕組みの中にも場所を作らなきゃ。",
          "en": "If you want room for a relationship, you also have to create room in your system."
        },
        "tags": [
          "ernst",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "required_michael_system_change": true
          }
        },
        "feedback": {
          "de": "Du verbindest emotionale Absicht mit konkreter Organisation.",
          "ja": "感情的な意思と、具体的な運営方法を結びつけた。",
          "en": "You connect emotional intention with concrete organization."
        },
        "next": "c4_m004"
      },
      {
        "id": "c4_m003_c",
        "text": {
          "de": "Ich kann dir Zeit geben, aber ich möchte keine unbegrenzte Testphase.",
          "ja": "時間は与えられる。でも無期限の試用期間は嫌。",
          "en": "I can give you time, but I do not want an unlimited trial period."
        },
        "tags": [
          "grenze",
          "ausgewogen"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 2,
              "tension": 2
            }
          },
          "flags": {
            "set_michael_change_deadline": true
          }
        },
        "feedback": {
          "de": "Du gibst Entwicklung Raum, aber nicht unbegrenzt.",
          "ja": "変化の余地は与えるが、無期限ではないと示した。",
          "en": "You allow room for development, but not indefinitely."
        },
        "next": "c4_m004"
      }
    ]
  },
  {
    "id": "c4_m004",
    "chapter": 4,
    "location": "michael_cafe_exit",
    "speaker": "michael",
    "text": {
      "de": "Ich möchte es versuchen. Nicht nur, damit eine Beziehung funktioniert, sondern auch, weil ich selbst nicht ständig in einem Notfall leben will.",
      "ja": "やってみたい。関係を成立させるためだけじゃなく、自分自身もずっと緊急事態の中で生きたくないから。",
      "en": "I want to try. Not only so that a relationship works, but also because I do not want to live in a constant emergency myself."
    },
    "vocabularyIds": [
      "der_notfall",
      "staendig",
      "nicht_nur_sondern_auch"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nicht nur ..., sondern auch ...“ verbindet zwei Gründe.",
        "ja": "「nicht nur ..., sondern auch ...」は二つの理由を結ぶ。",
        "en": "“Not only ..., but also ...” connects two reasons."
      },
      "naturalness": {
        "de": "„In einem Notfall leben“ ist bildlich gemeint und beschreibt dauernden Stress.",
        "ja": "「緊急事態の中で生きる」は比喩で、慢性的なストレスを表す。",
        "en": "“Living in an emergency” is figurative and describes constant stress."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_m004_a",
        "text": {
          "de": "Dann möchte ich sehen, was du konkret änderst.",
          "ja": "それなら、具体的に何を変えるのか見たい。",
          "en": "Then I want to see what you change concretely."
        },
        "tags": [
          "direkt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "trust": 5,
              "compatibility": 3
            }
          },
          "flags": {
            "will_judge_michael_actions": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst seine Absicht, wartest aber auf sichtbares Verhalten.",
          "ja": "意思は受け止めたが、目に見える行動を待つことにした。",
          "en": "You accept his intention but wait for visible behavior."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_m004_b",
        "text": {
          "de": "Ich unterstütze dich, aber ich werde dein Zeitmanagement nicht übernehmen.",
          "ja": "応援はする。でもあなたの時間管理まで引き受けない。",
          "en": "I will support you, but I will not take over your time management."
        },
        "tags": [
          "grenze",
          "empathisch"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "unabhaengigkeit": 3
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 3,
              "compatibility": 4
            }
          },
          "flags": {
            "refused_managing_michael": true
          }
        },
        "feedback": {
          "de": "Du bietest Unterstützung an, ohne seine Verantwortung zu übernehmen.",
          "ja": "支援はするが、彼の責任までは背負わないと示した。",
          "en": "You offer support without taking over his responsibility."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_m004_c",
        "text": {
          "de": "Ich glaube dir, dass du es willst. Ich weiß nur noch nicht, ob du es kannst.",
          "ja": "やりたい気持ちは信じる。でも本当にできるかは、まだ分からない。",
          "en": "I believe that you want it. I just do not yet know whether you can do it."
        },
        "tags": [
          "ehrlich",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 5,
              "tension": 3
            }
          },
          "flags": {
            "doubted_michael_capacity_not_intention": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest zwischen Motivation und Fähigkeit.",
          "ja": "やる気と実行能力を区別した。",
          "en": "You distinguish between motivation and ability."
        },
        "next": "c4_s900"
      }
    ]
  },
  {
    "id": "c4_solo001",
    "chapter": 4,
    "location": "university_library",
    "speaker": "narrator",
    "text": {
      "de": "Du setzt dich in die Bibliothek und schreibst drei Überschriften auf eine Seite: „Was ich brauche“, „Worüber ich verhandeln kann“ und „Was für mich nicht funktioniert“.",
      "ja": "君は図書館に座り、一枚の紙に三つの見出しを書く。「必要なもの」「交渉できるもの」「自分には無理なもの」。",
      "en": "You sit down in the library and write three headings on a page: “What I need,” “What I can negotiate,” and “What does not work for me.”"
    },
    "vocabularyIds": [
      "die_ueberschrift",
      "verhandeln",
      "fuer_mich_funktionieren"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Worüber ich verhandeln kann“ ist eine indirekte Frage.",
        "ja": "「worüber ich verhandeln kann」は間接疑問文。",
        "en": "“What I can negotiate about” is an indirect question."
      },
      "naturalness": {
        "de": "„Etwas funktioniert für mich nicht“ ist eine klare, aber nicht aggressive Grenze.",
        "ja": "「etwas funktioniert für mich nicht」は、攻撃的すぎない明確な境界表現。",
        "en": "“Something does not work for me” is a clear but non-aggressive boundary."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_solo001_a",
        "text": {
          "de": "Ich schreibe unter „Was ich brauche“: Verlässlichkeit, Kultur und genug eigene Zeit.",
          "ja": "「必要なもの」の下に、信頼性、文化、自分の時間と書く。",
          "en": "Under “What I need,” I write: reliability, culture, and enough time of my own."
        },
        "tags": [
          "solo",
          "klar"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3,
            "direktheit": 1
          },
          "characters": {},
          "flags": {
            "needs_reliability_culture_time": true
          }
        },
        "feedback": {
          "de": "Du formulierst Bedürfnisse statt nur Wünsche an eine bestimmte Person.",
          "ja": "特定の相手への希望ではなく、自分の必要条件を言葉にした。",
          "en": "You formulate needs rather than wishes directed at one particular person."
        },
        "next": "c4_solo002"
      },
      {
        "id": "c4_solo001_b",
        "text": {
          "de": "Ich schreibe unter „Verhandelbar“: Wohnort, Beziehungsform und gemeinsame Zeit.",
          "ja": "「交渉できるもの」の下に、住む場所、関係の形、一緒に過ごす時間と書く。",
          "en": "Under “Negotiable,” I write: place of residence, relationship form, and shared time."
        },
        "tags": [
          "solo",
          "flexibel"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "negotiable_home_relationship_time": true
          }
        },
        "feedback": {
          "de": "Du lässt bewusst Raum für verschiedene Lebensmodelle.",
          "ja": "異なる生活モデルのための余地を意識的に残した。",
          "en": "You consciously leave room for different life models."
        },
        "next": "c4_solo002"
      },
      {
        "id": "c4_solo001_c",
        "text": {
          "de": "Ich schreibe unter „Funktioniert nicht“: Unklarheit, dauernde Anpassung und leere Versprechen.",
          "ja": "「無理なもの」の下に、曖昧さ、終わりのない適応、空約束と書く。",
          "en": "Under “Does not work,” I write: ambiguity, constant adjustment, and empty promises."
        },
        "tags": [
          "solo",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {},
          "flags": {
            "rejects_ambiguity_adjustment_promises": true
          }
        },
        "feedback": {
          "de": "Du benennst nicht nur Ziele, sondern auch klare Ausschlusskriterien.",
          "ja": "目標だけでなく、明確な除外条件も定めた。",
          "en": "You name not only goals, but also clear exclusion criteria."
        },
        "next": "c4_solo002"
      }
    ]
  },
  {
    "id": "c4_solo002",
    "chapter": 4,
    "location": "university_library",
    "speaker": "narrator",
    "text": {
      "de": "Als du die Seite liest, fällt dir auf, dass kein Name darauf steht. Die Liste beschreibt nicht Elias, Lukas oder Michael. Sie beschreibt dein Leben.",
      "ja": "書いたページを読み返すと、そこには誰の名前もないことに気づく。そのリストはElias、Lukas、Michaelを説明しているのではない。君自身の人生を説明している。",
      "en": "When you read the page, you notice that no name appears on it. The list does not describe Elias, Lukas, or Michael. It describes your life."
    },
    "vocabularyIds": [
      "jemandem_auffallen",
      "darauf_stehen",
      "beschreiben"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Dir fällt auf, dass ...“ bedeutet, dass du etwas plötzlich bemerkst.",
        "ja": "「Dir fällt auf, dass ...」は、何かにふと気づくこと。",
        "en": "“You notice that ...” means suddenly becoming aware of something."
      },
      "naturalness": {
        "de": "„Auf der Liste steht kein Name“ ist eine natürliche Formulierung.",
        "ja": "「Auf der Liste steht kein Name」は自然な表現。",
        "en": "“No name is on the list” is a natural expression."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_solo002_a",
        "text": {
          "de": "Ich möchte nur eine Beziehung, die zu diesem Leben passt.",
          "ja": "この人生に合う関係だけがほしい。",
          "en": "I only want a relationship that fits this life."
        },
        "tags": [
          "solo",
          "ernst"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 4,
            "direktheit": 2
          },
          "characters": {},
          "flags": {
            "relationship_must_fit_life": true
          }
        },
        "feedback": {
          "de": "Du stellst dein Lebensmodell über die bloße Existenz einer Beziehung.",
          "ja": "関係があること自体より、自分の生活モデルを優先した。",
          "en": "You place your life model above the mere existence of a relationship."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_solo002_b",
        "text": {
          "de": "Vielleicht muss ich nicht sofort entscheiden, wer dazu passt.",
          "ja": "誰がそれに合うか、今すぐ決めなくてもいいのかもしれない。",
          "en": "Perhaps I do not have to decide immediately who fits it."
        },
        "tags": [
          "solo",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "delayed_person_choice": true
          }
        },
        "feedback": {
          "de": "Du hältst deine Kriterien fest, ohne sofort eine Person auszuwählen.",
          "ja": "条件は保ちながら、すぐ相手を選ばないことにした。",
          "en": "You keep your criteria without immediately choosing a person."
        },
        "next": "c4_s900"
      },
      {
        "id": "c4_solo002_c",
        "text": {
          "de": "Vielleicht ist mein Leben schon vollständig und eine Beziehung nur eine mögliche Ergänzung.",
          "ja": "自分の人生はもう十分完成していて、関係は追加できる選択肢の一つなのかもしれない。",
          "en": "Perhaps my life is already complete and a relationship is only one possible addition."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 4
          },
          "characters": {},
          "flags": {
            "life_already_complete": true
          }
        },
        "feedback": {
          "de": "Du behandelst eine Beziehung als Ergänzung und nicht als Reparatur.",
          "ja": "関係を欠陥修理ではなく、追加要素として考えた。",
          "en": "You treat a relationship as an addition, not a repair."
        },
        "next": "c4_s900"
      }
    ]
  },
  {
    "id": "c4_s900",
    "chapter": 4,
    "location": "home_night",
    "speaker": "narrator",
    "text": {
      "de": "Am Abend bist du müde, aber nicht verwirrt. Der Konflikt hat nichts zerstört. Er hat nur sichtbar gemacht, welche Fragen bisher hinter schönen Orten, klugen Gesprächen und vorsichtigen Komplimenten versteckt waren.",
      "ja": "夜、君は疲れている。でも混乱はしていない。衝突は何かを壊したわけではない。ただ、きれいな場所、知的な会話、慎重な褒め言葉の裏に隠れていた問題を見えるようにした。",
      "en": "In the evening, you are tired but not confused. The conflict has not destroyed anything. It has only made visible which questions had previously been hidden behind beautiful places, intelligent conversations, and careful compliments."
    },
    "vocabularyIds": [
      "etwas_sichtbar_machen",
      "versteckt_sein",
      "verwirrt"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Welche Fragen ... versteckt waren“ ist eine indirekte Frage im Präteritum.",
        "ja": "「welche Fragen ... versteckt waren」は過去形の間接疑問文。",
        "en": "“Which questions had been hidden ...” is an indirect question in the simple past."
      },
      "naturalness": {
        "de": "„Ein Konflikt macht etwas sichtbar“ bedeutet, dass Unterschiede klarer werden.",
        "ja": "「衝突が何かを見えるようにする」は、違いが明確になるという意味。",
        "en": "“A conflict makes something visible” means differences become clearer."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c4_s900_a",
        "text": {
          "de": "Ich möchte im nächsten Gespräch eine konkrete Entscheidung treffen.",
          "ja": "次の会話では、具体的な決断をしたい。",
          "en": "I want to make a concrete decision in the next conversation."
        },
        "tags": [
          "entscheidung",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {},
          "flags": {
            "chapter4_outlook": "decide",
            "chapter4_complete": true
          }
        },
        "feedback": {
          "de": "Du möchtest die offenen Fragen nicht unbegrenzt weitertragen.",
          "ja": "未解決の問題を無期限に持ち続けたくないと考えた。",
          "en": "You do not want to carry the unresolved questions indefinitely."
        },
        "next": "chapter_4_end"
      },
      {
        "id": "c4_s900_b",
        "text": {
          "de": "Ich möchte einen konkreten Kompromiss vorschlagen.",
          "ja": "具体的な妥協案を提案したい。",
          "en": "I want to propose a concrete compromise."
        },
        "tags": [
          "kompromiss",
          "praktisch"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "direktheit": 1
          },
          "characters": {},
          "flags": {
            "chapter4_outlook": "compromise",
            "chapter4_complete": true
          }
        },
        "feedback": {
          "de": "Du willst nicht nur Probleme benennen, sondern ein Modell testen.",
          "ja": "問題を指摘するだけでなく、関係の形を試すことにした。",
          "en": "You want not only to name problems, but to test a model."
        },
        "next": "chapter_4_end"
      },
      {
        "id": "c4_s900_c",
        "text": {
          "de": "Ich möchte prüfen, ob Verhalten und Worte jetzt zusammenpassen.",
          "ja": "これから行動と言葉が一致するか確かめたい。",
          "en": "I want to see whether behavior and words now match."
        },
        "tags": [
          "vorsichtig",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "unabhaengigkeit": 1
          },
          "characters": {},
          "flags": {
            "chapter4_outlook": "observe",
            "chapter4_complete": true
          }
        },
        "feedback": {
          "de": "Du verschiebst die Entscheidung nicht aus Angst, sondern um Beweise zu sehen.",
          "ja": "恐れて決断を遅らせるのではなく、実際の証拠を見るために待つ。",
          "en": "You postpone the decision not out of fear, but to see evidence."
        },
        "next": "chapter_4_end"
      },
      {
        "id": "c4_s900_d",
        "text": {
          "de": "Ich möchte die Beziehung beenden, wenn der grundlegende Konflikt bleibt.",
          "ja": "根本的な衝突が残るなら、関係を終わらせたい。",
          "en": "I want to end the relationship if the fundamental conflict remains."
        },
        "tags": [
          "trennung",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "chapter4_outlook": "leave_if_unresolved",
            "chapter4_complete": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst, dass ein ehrliches Ende besser sein kann als dauernde Anpassung.",
          "ja": "終わりのない適応より、正直な別れのほうが良い場合もあると認めた。",
          "en": "You accept that an honest ending can be better than constant adjustment."
        },
        "next": "chapter_4_end"
      },
      {
        "id": "c4_s900_e",
        "text": {
          "de": "Ich entscheide mich dafür, mein eigenes Leben zuerst zu schützen.",
          "ja": "まず自分の人生を守ることを選ぶ。",
          "en": "I choose to protect my own life first."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 4
          },
          "characters": {},
          "flags": {
            "chapter4_outlook": "protect_own_life",
            "chapter4_complete": true
          }
        },
        "feedback": {
          "de": "Du behandelst Selbstschutz nicht als romantisches Scheitern.",
          "ja": "自分を守ることを、恋愛の失敗とは考えなかった。",
          "en": "You do not treat self-protection as romantic failure."
        },
        "next": "chapter_4_end"
      }
    ]
  },
  {
    "id": "chapter_4_end",
    "chapter": 4,
    "location": "chapter_end",
    "speaker": "system",
    "text": {
      "de": "Kapitel 4 abgeschlossen: Was ein gemeinsames Leben kostet",
      "ja": "第4章終了：一緒に生きるための代償",
      "en": "Chapter 4 completed: What a Shared Life Costs"
    },
    "vocabularyIds": [],
    "learningNotes": {
      "grammar": {
        "de": "",
        "ja": "",
        "en": ""
      },
      "naturalness": {
        "de": "",
        "ja": "",
        "en": ""
      },
      "austrianUsage": {
        "de": "",
        "ja": "",
        "en": ""
      }
    },
    "choices": [
      {
        "id": "chapter_4_end_to_chapter_5",
        "text": {
          "de": "Weiter zu Kapitel 5.",
          "ja": "第5章へ進む。",
          "en": "Continue to chapter 5."
        },
        "tags": [
          "neutral"
        ],
        "effects": {
          "player": {},
          "characters": {},
          "flags": {}
        },
        "feedback": {
          "de": "Kapitel 5 beginnt.",
          "ja": "第5章が始まります。",
          "en": "Chapter 5 begins."
        },
        "next": "c5_s001"
      }
    ],
    "end": false
  }
];
})();
