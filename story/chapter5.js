(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[5] = [
  {
    "id": "c5_s001",
    "chapter": 5,
    "location": "home_morning",
    "speaker": "narrator",
    "text": {
      "de": "Am nächsten Morgen wachst du früher auf als geplant. Die Gespräche der letzten Wochen wirken plötzlich weniger theoretisch. Du weißt, dass du heute nicht alle Fragen lösen musst. Aber du möchtest entscheiden, welchen Weg du weitergehen willst.",
      "ja": "翌朝、君は予定より早く目を覚ます。ここ数週間の会話が、突然もう理論だけの話ではなく感じられる。今日すべての問題を解決する必要はない。それでも、どの道を進むのかは決めたいと思う。",
      "en": "The next morning, you wake up earlier than planned. The conversations of the last few weeks suddenly seem less theoretical. You know that you do not have to solve every question today. But you want to decide which path you want to continue on."
    },
    "vocabularyIds": [
      "frueher_als_geplant",
      "theoretisch",
      "einen_weg_weitergehen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Welchen Weg du weitergehen willst“ ist eine indirekte Frage.",
        "ja": "「welchen Weg du weitergehen willst」は間接疑問文。",
        "en": "“Which path you want to continue on” is an indirect question."
      },
      "naturalness": {
        "de": "„Nicht alle Fragen lösen müssen“ bedeutet, dass eine Entscheidung auch ohne vollständige Sicherheit möglich ist.",
        "ja": "「すべての問題を解決する必要はない」は、完全な確実性がなくても決断できるという意味。",
        "en": "“Not having to solve every question” means a decision is possible without complete certainty."
      },
      "austrianUsage": {
        "de": "Keine besondere österreichische Form.",
        "ja": "特別なオーストリア表現ではない。",
        "en": "There is no special Austrian form."
      }
    },
    "choices": [
      {
        "id": "c5_s001_a",
        "text": {
          "de": "Ich treffe Elias.",
          "ja": "Eliasと会う。",
          "en": "I meet Elias."
        },
        "tags": [
          "elias_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_route",
              "equals": "elias"
            },
            {
              "character": "elias",
              "stat": "affection",
              "min": 10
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
            "chapter5_route": "elias"
          }
        },
        "feedback": {
          "de": "Du möchtest mit Elias eine klare Entscheidung treffen.",
          "ja": "Eliasと明確な決断をすることにした。",
          "en": "You want to make a clear decision with Elias."
        },
        "next": "c5_e001"
      },
      {
        "id": "c5_s001_b",
        "text": {
          "de": "Ich treffe Lukas.",
          "ja": "Lukasと会う。",
          "en": "I meet Lukas."
        },
        "tags": [
          "lukas_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_route",
              "equals": "lukas"
            },
            {
              "character": "lukas",
              "stat": "affection",
              "min": 10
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
            "chapter5_route": "lukas"
          }
        },
        "feedback": {
          "de": "Du möchtest mit Lukas über die Form eurer Beziehung entscheiden.",
          "ja": "Lukasと関係の形を決めることにした。",
          "en": "You want to decide on the form of your relationship with Lukas."
        },
        "next": "c5_l001"
      },
      {
        "id": "c5_s001_c",
        "text": {
          "de": "Ich treffe Michael.",
          "ja": "Michaelと会う。",
          "en": "I meet Michael."
        },
        "tags": [
          "michael_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_route",
              "equals": "michael"
            },
            {
              "character": "michael",
              "stat": "affection",
              "min": 10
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
            "chapter5_route": "michael"
          }
        },
        "feedback": {
          "de": "Du möchtest sehen, ob Michaels Veränderung praktisch begonnen hat.",
          "ja": "Michaelの変化が現実に始まっているか確かめることにした。",
          "en": "You want to see whether Michael's change has begun in practice."
        },
        "next": "c5_m001"
      },
      {
        "id": "c5_s001_d",
        "text": {
          "de": "Ich treffe heute niemanden und entscheide allein.",
          "ja": "今日は誰とも会わず、一人で決める。",
          "en": "I meet no one today and decide alone."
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
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "chapter5_route": "solo"
          }
        },
        "feedback": {
          "de": "Auch eine Entscheidung ohne Abschlussgespräch ist möglich.",
          "ja": "最後の話し合いをせず、自分で決めることもできる。",
          "en": "A decision without a final conversation is also possible."
        },
        "next": "c5_solo001"
      }
    ]
  },
  {
    "id": "c5_e001",
    "chapter": 5,
    "location": "museum_courtyard",
    "speaker": "narrator",
    "text": {
      "de": "Du triffst Elias im Innenhof des Museums. Es ist früher Abend, und die letzten Besucher gehen langsam nach Hause. Elias hat zwei Kaffees mitgebracht. Diesmal beginnt er das Gespräch, bevor du etwas fragen musst.",
      "ja": "君は美術館の中庭でEliasと会う。夕方になり、最後の来館者たちがゆっくり帰っていく。Eliasはコーヒーを二つ持ってきている。今回は、君が質問する前に彼から話し始める。",
      "en": "You meet Elias in the museum courtyard. It is early evening, and the last visitors are slowly going home. Elias has brought two coffees. This time, he starts the conversation before you have to ask anything."
    },
    "vocabularyIds": [
      "der_besucher",
      "etwas_mitbringen",
      "bevor_du_fragen_musst"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Bevor du etwas fragen musst“ ist ein Nebensatz mit dem Verb am Ende.",
        "ja": "「bevor du etwas fragen musst」は、動詞が最後に来る副文。",
        "en": "“Before you have to ask anything” is a subordinate clause with the verb at the end."
      },
      "naturalness": {
        "de": "Dass Elias diesmal selbst beginnt, zeigt eine Veränderung seines Verhaltens.",
        "ja": "今回はEliasから話し始めることで、彼の行動の変化を示している。",
        "en": "The fact that Elias begins this time shows a change in his behavior."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_e001_a",
        "text": {
          "de": "Du wirkst, als hättest du etwas vorbereitet.",
          "ja": "何か準備してきた顔をしてるね。",
          "en": "You look as if you have prepared something."
        },
        "tags": [
          "humorvoll",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "elias": {
              "affection": 2
            }
          },
          "flags": {
            "noticed_elias_preparation": true
          }
        },
        "feedback": {
          "de": "Du bemerkst seine bewusste Vorbereitung.",
          "ja": "彼が意識的に準備してきたことに気づいた。",
          "en": "You notice his deliberate preparation."
        },
        "next": "c5_e002"
      },
      {
        "id": "c5_e001_b",
        "text": {
          "de": "Ich möchte heute ehrlich entscheiden, ob wir weitermachen.",
          "ja": "今日は、関係を続けるか正直に決めたい。",
          "en": "Today, I want to decide honestly whether we continue."
        },
        "tags": [
          "sehr_direkt",
          "ernst"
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
            "opened_elias_decision_directly": true
          }
        },
        "feedback": {
          "de": "Du machst den Zweck des Treffens sofort klar.",
          "ja": "会う目的を最初から明確にした。",
          "en": "You make the purpose of the meeting clear immediately."
        },
        "next": "c5_e002"
      },
      {
        "id": "c5_e001_c",
        "text": {
          "de": "Danke für den Kaffee. Fang du an.",
          "ja": "コーヒーありがとう。先に話して。",
          "en": "Thank you for the coffee. You start."
        },
        "tags": [
          "ruhig",
          "offen"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "elias": {
              "trust": 3
            }
          },
          "flags": {
            "let_elias_begin": true
          }
        },
        "feedback": {
          "de": "Du gibst Elias Raum, seine Position selbst zu erklären.",
          "ja": "Eliasに、自分の立場を説明する余地を与えた。",
          "en": "You give Elias room to explain his position himself."
        },
        "next": "c5_e002"
      }
    ]
  },
  {
    "id": "c5_e002",
    "chapter": 5,
    "location": "museum_courtyard",
    "speaker": "elias",
    "text": {
      "de": "Ich habe über unser Gespräch nachgedacht. Ich möchte keine Beziehung, in der einer von uns nur Gast im Leben des anderen ist. Ich möchte auch nicht sofort zusammenziehen. Aber ich möchte feste Zeit für uns planen und Entscheidungen nicht mehr allein treffen, wenn sie uns beide betreffen.",
      "ja": "僕たちの会話について考えた。どちらかが相手の人生の訪問客でしかない関係は望んでいない。すぐ同居したいわけでもない。でも二人の時間をきちんと予定に入れたいし、二人に関係する決断を一人だけではしたくない。",
      "en": "I have thought about our conversation. I do not want a relationship in which one of us is only a guest in the other's life. I also do not want to move in together immediately. But I want to schedule regular time for us and no longer make decisions alone when they affect both of us."
    },
    "vocabularyIds": [
      "jemanden_betreffen",
      "feste_zeit",
      "entscheidungen_treffen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wenn sie uns beide betreffen“ nennt die Bedingung für gemeinsame Entscheidungen.",
        "ja": "「wenn sie uns beide betreffen」は、共同で決める条件を表す。",
        "en": "“When they affect both of us” states the condition for joint decisions."
      },
      "naturalness": {
        "de": "Elias formuliert konkrete Verhaltensänderungen statt allgemeiner Gefühle.",
        "ja": "Eliasは一般的な感情ではなく、具体的な行動の変化を示している。",
        "en": "Elias states concrete behavioral changes rather than general feelings."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_e002_a",
        "text": {
          "de": "Das ist ungefähr die Form, die ich mir auch vorstellen kann.",
          "ja": "それは、あたしも考えられる関係の形に近い。",
          "en": "That is approximately the kind of relationship I can imagine too."
        },
        "tags": [
          "positiv",
          "ausgewogen"
        ],
        "requires": {
          "any": [
            {
              "flag": "defined_two_connected_lives",
              "equals": true
            },
            {
              "flag": "open_to_living_apart",
              "equals": true
            },
            {
              "character": "elias",
              "stat": "compatibility",
              "min": 8
            }
          ]
        },
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "elias": {
              "affection": 4,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "accepted_elias_model": true
          }
        },
        "feedback": {
          "de": "Eure Vorstellungen nähern sich einem konkreten gemeinsamen Modell.",
          "ja": "二人の考え方が、具体的な共同モデルへ近づいた。",
          "en": "Your ideas move toward a concrete shared model."
        },
        "next": "c5_e003"
      },
      {
        "id": "c5_e002_b",
        "text": {
          "de": "Ich möchte zusätzlich wissen, ob du langfristig überhaupt zusammenwohnen willst.",
          "ja": "それに加えて、長期的には同居したいのか知りたい。",
          "en": "In addition, I want to know whether you want to live together at all in the long term."
        },
        "tags": [
          "direkt",
          "ernst"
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
            "asked_elias_long_term_cohabitation": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst den Vorschlag nicht, ohne die langfristige Richtung zu klären.",
          "ja": "長期的な方向を確認せず、提案をそのまま受け入れなかった。",
          "en": "You do not accept the proposal without clarifying the long-term direction."
        },
        "next": "c5_e003"
      },
      {
        "id": "c5_e002_c",
        "text": {
          "de": "Das klingt vernünftig, aber ich möchte erst sehen, ob du es wirklich tust.",
          "ja": "合理的に聞こえる。でも本当に実行するか、まず見たい。",
          "en": "That sounds reasonable, but I first want to see whether you actually do it."
        },
        "tags": [
          "vorsichtig",
          "beobachtend"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_outlook",
              "equals": "observe"
            },
            {
              "flag": "slowed_elias_relationship",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 4,
              "affection": 1
            }
          },
          "flags": {
            "put_elias_on_trial_period": true
          }
        },
        "feedback": {
          "de": "Du verlangst keine Perfektion, aber überprüfbares Verhalten.",
          "ja": "完璧さではなく、確認できる行動を求めた。",
          "en": "You do not demand perfection, but verifiable behavior."
        },
        "next": "c5_e003"
      },
      {
        "id": "c5_e002_d",
        "text": {
          "de": "Ich glaube, dass wir Nähe zu unterschiedlich verstehen.",
          "ja": "あたしたちは親密さの理解が違いすぎると思う。",
          "en": "I think we understand closeness too differently."
        },
        "tags": [
          "trennung",
          "ehrlich"
        ],
        "requires": {
          "any": [
            {
              "flag": "questioned_elias_compatibility",
              "equals": true
            },
            {
              "flag": "chapter4_outlook",
              "equals": "leave_if_unresolved"
            },
            {
              "character": "elias",
              "stat": "compatibility",
              "max": 3
            }
          ]
        },
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 3
          },
          "characters": {
            "elias": {
              "trust": 4,
              "affection": -2
            }
          },
          "flags": {
            "ended_elias_over_closeness": true,
            "chapter5_decision": "elias_incompatible"
          }
        },
        "feedback": {
          "de": "Du beendest die Beziehung wegen eines grundlegenden Unterschieds.",
          "ja": "根本的な違いを理由に、関係を終えることにした。",
          "en": "You end the relationship because of a fundamental difference."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_e003",
    "chapter": 5,
    "location": "museum_courtyard",
    "speaker": "elias",
    "text": {
      "de": "Langfristig kann ich mir ein gemeinsames Zuhause vorstellen. Aber nur, wenn es wirklich gemeinsam entsteht. Nicht meine Wohnung mit deinen Dingen und nicht deine Wohnung mit meinen Büchern.",
      "ja": "長期的には、一緒の家を持つことを考えられる。ただ、本当に二人で作る場合だけだ。僕の部屋に君の物を置く形でも、君の部屋に僕の本を置く形でもなく。",
      "en": "In the long term, I can imagine a shared home. But only if it is truly created together. Not my apartment with your things, and not your apartment with my books."
    },
    "vocabularyIds": [
      "langfristig",
      "gemeinsam_entstehen",
      "sich_etwas_vorstellen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wenn es wirklich gemeinsam entsteht“ nennt eine klare Bedingung.",
        "ja": "「wenn es wirklich gemeinsam entsteht」は明確な条件を示す。",
        "en": "“If it is truly created together” states a clear condition."
      },
      "naturalness": {
        "de": "Elias greift die frühere Forderung nach einem gemeinsam gestalteten Zuhause auf.",
        "ja": "Eliasは以前出た「二人で作る家」という条件を受けている。",
        "en": "Elias refers back to the earlier requirement of a jointly created home."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_e003_a",
        "text": {
          "de": "Dann möchte ich die Beziehung mit dir ernsthaft weiterführen.",
          "ja": "それなら、あなたとの関係を真剣に続けたい。",
          "en": "Then I want to continue the relationship with you seriously."
        },
        "tags": [
          "romantisch",
          "ernst"
        ],
        "effects": {
          "player": {
            "romantik": 3,
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "affection": 5,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "chapter5_decision": "elias_romance",
            "committed_to_elias": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für eine ernsthafte Beziehung mit Elias.",
          "ja": "Eliasとの真剣な関係を選んだ。",
          "en": "You choose a serious relationship with Elias."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_e003_b",
        "text": {
          "de": "Ich möchte es sechs Monate versuchen und danach ehrlich Bilanz ziehen.",
          "ja": "六か月試して、そのあと正直に結果を見直したい。",
          "en": "I want to try it for six months and then evaluate it honestly."
        },
        "tags": [
          "bedingt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 5,
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "chapter5_decision": "elias_conditional",
            "elias_six_month_plan": true
          }
        },
        "feedback": {
          "de": "Du wählst eine ernsthafte, aber überprüfbare Testphase.",
          "ja": "真剣ではあるが、見直し可能な試行期間を選んだ。",
          "en": "You choose a serious but reviewable trial period."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_e003_c",
        "text": {
          "de": "Ich mag dich sehr, aber als Freund passt du vielleicht besser in mein Leben.",
          "ja": "あなたのことはかなり好き。でも恋人より友人のほうが、あたしの人生には合うかもしれない。",
          "en": "I like you very much, but perhaps you fit better into my life as a friend."
        },
        "tags": [
          "freundschaft",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "empathie": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 5,
              "affection": 1
            }
          },
          "flags": {
            "chapter5_decision": "elias_friendship",
            "friendship_with_elias": true
          }
        },
        "feedback": {
          "de": "Du bewahrst die Verbindung, ohne eine romantische Form zu erzwingen.",
          "ja": "恋愛関係を無理に作らず、つながりを残した。",
          "en": "You preserve the connection without forcing a romantic form."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_l001",
    "chapter": 5,
    "location": "alte_donau_cafe",
    "speaker": "narrator",
    "text": {
      "de": "Du triffst Lukas in einem kleinen Café an der Alten Donau. Er hat einen Tisch im Schatten reserviert. Neben seiner Tasse liegt ein gefaltetes Blatt Papier mit mehreren Notizen.",
      "ja": "君はアルテ・ドナウ沿いの小さなカフェでLukasと会う。彼は日陰の席を予約している。カップの隣には、いくつかのメモが書かれた折り畳みの紙が置かれている。",
      "en": "You meet Lukas in a small café by the Alte Donau. He has reserved a table in the shade. Beside his cup lies a folded sheet of paper with several notes."
    },
    "vocabularyIds": [
      "einen_tisch_reservieren",
      "gefaltet",
      "mehrere_notizen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Mit mehreren Notizen“ steht im Dativ.",
        "ja": "「mit mehreren Notizen」は3格。",
        "en": "“With several notes” uses the dative."
      },
      "naturalness": {
        "de": "Die vorbereiteten Notizen zeigen, dass Lukas das Gespräch ernst nimmt.",
        "ja": "メモを準備していることで、Lukasがこの話を真剣に考えていると分かる。",
        "en": "The prepared notes show that Lukas takes the conversation seriously."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_l001_a",
        "text": {
          "de": "Du hast tatsächlich Notizen gemacht.",
          "ja": "本当にメモを作ってきたんだ。",
          "en": "You actually made notes."
        },
        "tags": [
          "humorvoll",
          "positiv"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "affection": 2
            }
          },
          "flags": {
            "noticed_lukas_notes": true
          }
        },
        "feedback": {
          "de": "Du bemerkst, dass Lukas ausnahmsweise praktisch vorbereitet ist.",
          "ja": "Lukasが珍しく実務的に準備していることに気づいた。",
          "en": "You notice that Lukas is, unusually, practically prepared."
        },
        "next": "c5_l002"
      },
      {
        "id": "c5_l001_b",
        "text": {
          "de": "Ich möchte heute wissen, ob wir dasselbe Ziel haben.",
          "ja": "今日は、二人が同じ目的を持っているか知りたい。",
          "en": "Today, I want to know whether we have the same goal."
        },
        "tags": [
          "sehr_direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 2
            }
          },
          "flags": {
            "opened_lukas_goal_question": true
          }
        },
        "feedback": {
          "de": "Du stellst die Grundfrage sofort.",
          "ja": "根本的な問いを最初に出した。",
          "en": "You ask the fundamental question immediately."
        },
        "next": "c5_l002"
      },
      {
        "id": "c5_l001_c",
        "text": {
          "de": "Sag mir zuerst, was auf dem Papier steht.",
          "ja": "まず、その紙に何が書いてあるか教えて。",
          "en": "First tell me what is written on the paper."
        },
        "tags": [
          "direkt",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "lukas": {
              "trust": 3
            }
          },
          "flags": {
            "asked_lukas_for_notes": true
          }
        },
        "feedback": {
          "de": "Du möchtest konkrete Inhalte statt einer langen Einleitung.",
          "ja": "長い前置きではなく、具体的な内容を求めた。",
          "en": "You want concrete content rather than a long introduction."
        },
        "next": "c5_l002"
      }
    ]
  },
  {
    "id": "c5_l002",
    "chapter": 5,
    "location": "alte_donau_cafe",
    "speaker": "lukas",
    "text": {
      "de": "Ich habe drei Dinge aufgeschrieben. Erstens: Ich möchte eine verbindliche Beziehung mit dir. Zweitens: Ich kann mir eine Ehe vorstellen, wenn sie für uns einen praktischen und persönlichen Wert hat. Drittens: Ich möchte nicht, dass wir automatisch sofort zusammenziehen.",
      "ja": "三つ書いた。一つ目、君と責任ある関係を持ちたい。二つ目、結婚が二人にとって実務的にも個人的にも価値を持つなら、結婚を考えられる。三つ目、だからといってすぐ自動的に同居したくはない。",
      "en": "I wrote down three things. First: I want a committed relationship with you. Second: I can imagine marriage if it has practical and personal value for us. Third: I do not want us to automatically move in together immediately."
    },
    "vocabularyIds": [
      "erstens_zweitens_drittens",
      "eine_ehe_vorstellen",
      "praktischer_wert"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Erstens, zweitens, drittens“ strukturiert eine Erklärung klar.",
        "ja": "「erstens, zweitens, drittens」は、説明を明確に整理する。",
        "en": "“First, second, third” structures an explanation clearly."
      },
      "naturalness": {
        "de": "Lukas unterscheidet Beziehung, Ehe und Zusammenwohnen als drei getrennte Entscheidungen.",
        "ja": "Lukasは、関係、結婚、同居を三つの別の決断として扱っている。",
        "en": "Lukas treats relationship, marriage, and cohabitation as three separate decisions."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_l002_a",
        "text": {
          "de": "Das ist ziemlich genau das, was ich hören wollte.",
          "ja": "それは、あたしが聞きたかったことにかなり近い。",
          "en": "That is almost exactly what I wanted to hear."
        },
        "tags": [
          "positiv",
          "ernst"
        ],
        "requires": {
          "any": [
            {
              "flag": "wants_decision_not_wedding",
              "equals": true
            },
            {
              "flag": "defined_marriage_as_foundation",
              "equals": true
            },
            {
              "flag": "husband_not_boyfriend_statement",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "lukas": {
              "affection": 5,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "accepted_lukas_three_points": true
          }
        },
        "feedback": {
          "de": "Lukas' Vorschlag entspricht weitgehend deinen bisherigen Bedingungen.",
          "ja": "Lukasの提案は、これまで示した条件にほぼ合っている。",
          "en": "Lukas's proposal largely matches your previous conditions."
        },
        "next": "c5_l003"
      },
      {
        "id": "c5_l002_b",
        "text": {
          "de": "Ich möchte Ehe nicht nur als Möglichkeit. Ich möchte eine klare Zusage.",
          "ja": "結婚を可能性として残すだけでは嫌。明確な約束がほしい。",
          "en": "I do not want marriage only as a possibility. I want a clear commitment."
        },
        "tags": [
          "sehr_direkt",
          "ehe"
        ],
        "requires": {
          "any": [
            {
              "flag": "made_marriage_nonnegotiable",
              "equals": true
            },
            {
              "flag": "refused_waiting_for_marriage_change",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "direktheit": 5
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 4,
              "compatibility": 1
            }
          },
          "flags": {
            "demanded_clear_marriage_commitment": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst keine dauerhaft offene Ehefrage.",
          "ja": "結婚の問題を永遠に保留することを拒んだ。",
          "en": "You refuse to leave the question of marriage permanently open."
        },
        "next": "c5_l003"
      },
      {
        "id": "c5_l002_c",
        "text": {
          "de": "Eine rechtlich geregelte Partnerschaft ohne Ehe würde mir auch reichen.",
          "ja": "法的に整えたパートナー関係なら、結婚なしでも十分。",
          "en": "A legally arranged partnership without marriage would also be enough for me."
        },
        "tags": [
          "nicht_ehe",
          "kompromiss"
        ],
        "requires": {
          "any": [
            {
              "flag": "open_to_legal_nonmarriage",
              "equals": true
            },
            {
              "flag": "combined_behavior_and_marriage",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "empathie": 2,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "affection": 4,
              "compatibility": 5
            }
          },
          "flags": {
            "accepted_nonmarriage_partnership": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für Verbindlichkeit ohne klassische Ehe.",
          "ja": "伝統的な結婚ではなく、制度的責任のある関係を選んだ。",
          "en": "You choose commitment without a traditional marriage."
        },
        "next": "c5_l003"
      },
      {
        "id": "c5_l002_d",
        "text": {
          "de": "Ich glaube, wir wollen trotz aller Gespräche nicht dieselbe Form von Beziehung.",
          "ja": "これだけ話しても、望んでいる関係の形が同じではないと思う。",
          "en": "I think that despite all our conversations, we do not want the same kind of relationship."
        },
        "tags": [
          "trennung",
          "ehrlich"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_outlook",
              "equals": "leave_if_unresolved"
            },
            {
              "character": "lukas",
              "stat": "compatibility",
              "max": 3
            }
          ]
        },
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 3
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "affection": -2
            }
          },
          "flags": {
            "chapter5_decision": "lukas_incompatible",
            "ended_lukas_relationship": true
          }
        },
        "feedback": {
          "de": "Du beendest die Beziehung wegen eines nicht lösbaren Grundkonflikts.",
          "ja": "解決できない根本的な違いを理由に、関係を終えた。",
          "en": "You end the relationship because of an unresolved fundamental conflict."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_l003",
    "chapter": 5,
    "location": "alte_donau_cafe",
    "speaker": "lukas",
    "text": {
      "de": "Ich kann dir heute keinen fertigen Lebensvertrag geben. Aber ich kann eine Entscheidung treffen und danach mit dir Punkt für Punkt weiterplanen.",
      "ja": "今日、完成した人生契約書を渡すことはできない。でも決断をして、そのあと一つずつ君と計画を進めることはできる。",
      "en": "I cannot give you a completed life contract today. But I can make a decision and then continue planning point by point with you."
    },
    "vocabularyIds": [
      "der_lebensvertrag",
      "punkt_fuer_punkt",
      "weiterplanen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Danach mit dir weiterplanen“ beschreibt die nächste Phase nach einer Entscheidung.",
        "ja": "「danach mit dir weiterplanen」は、決断後の次の段階を示す。",
        "en": "“Continuing to plan with you afterward” describes the next phase following a decision."
      },
      "naturalness": {
        "de": "„Lebensvertrag“ ist hier humorvoll und nicht wörtlich gemeint.",
        "ja": "「Lebensvertrag」はここでは冗談っぽい比喩。",
        "en": "“Life contract” is humorous and not meant literally here."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_l003_a",
        "text": {
          "de": "Dann entscheide ich mich für dich und für eine Ehe, die wir selbst gestalten.",
          "ja": "それなら、あなたを選ぶ。そして二人で形を作る結婚を選ぶ。",
          "en": "Then I choose you and a marriage that we design ourselves."
        },
        "tags": [
          "ehe",
          "romantisch",
          "ernst"
        ],
        "requires": {
          "any": [
            {
              "flag": "wants_decision_not_wedding",
              "equals": true
            },
            {
              "flag": "defined_marriage_as_foundation",
              "equals": true
            },
            {
              "flag": "demanded_clear_marriage_commitment",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "romantik": 3,
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "affection": 5,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "chapter5_decision": "lukas_marriage",
            "committed_to_marry_lukas": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für eine Ehe, deren Alltag noch gemeinsam gestaltet wird.",
          "ja": "日常の形はこれから一緒に作る結婚を選んだ。",
          "en": "You choose a marriage whose everyday form will still be designed together."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_l003_b",
        "text": {
          "de": "Dann entscheide ich mich für eine verbindliche Partnerschaft ohne Ehe.",
          "ja": "それなら、結婚なしの責任あるパートナー関係を選ぶ。",
          "en": "Then I choose a committed partnership without marriage."
        },
        "tags": [
          "nicht_ehe",
          "ernst"
        ],
        "requires": {
          "any": [
            {
              "flag": "accepted_nonmarriage_partnership",
              "equals": true
            },
            {
              "flag": "open_to_legal_nonmarriage",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 2
          },
          "characters": {
            "lukas": {
              "affection": 5,
              "trust": 5,
              "compatibility": 5
            }
          },
          "flags": {
            "chapter5_decision": "lukas_nonmarriage",
            "committed_to_lukas_without_marriage": true
          }
        },
        "feedback": {
          "de": "Du wählst eine feste Partnerschaft ohne klassische Ehe.",
          "ja": "伝統的な結婚をせず、固定したパートナー関係を選んだ。",
          "en": "You choose a committed partnership without traditional marriage."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_l003_c",
        "text": {
          "de": "Ich möchte erst sechs Monate praktisch testen, wie wir mit Wohnen, Zeit und Familie umgehen.",
          "ja": "まず六か月、住居、時間、家族の問題を実際にどう扱えるか試したい。",
          "en": "I first want to test for six months how we handle housing, time, and family in practice."
        },
        "tags": [
          "bedingt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "chapter5_decision": "lukas_conditional",
            "lukas_six_month_test": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für eine konkrete Prüfphase statt einer sofortigen Endlösung.",
          "ja": "即時の最終決定ではなく、具体的な検証期間を選んだ。",
          "en": "You choose a concrete trial phase rather than an immediate final solution."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_l003_d",
        "text": {
          "de": "Ich möchte dich in meinem Leben behalten, aber nicht als Partner.",
          "ja": "あなたを人生には残したい。でもパートナーとしてではない。",
          "en": "I want to keep you in my life, but not as a partner."
        },
        "tags": [
          "freundschaft",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "empathie": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 5,
              "affection": 1
            }
          },
          "flags": {
            "chapter5_decision": "lukas_friendship",
            "friendship_with_lukas": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich gegen die Partnerschaft, aber nicht gegen die Person.",
          "ja": "パートナー関係は選ばないが、彼自身を拒絶はしなかった。",
          "en": "You decide against partnership, but not against the person."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_m001",
    "chapter": 5,
    "location": "michael_neighborhood",
    "speaker": "narrator",
    "text": {
      "de": "Michael schlägt diesmal einen Spaziergang vor, für den er keinen beruflichen Grund hat. Er ist fünf Minuten zu früh da und hat sein Handy auf lautlos gestellt.",
      "ja": "今回はMichaelが、仕事とは関係のない散歩を提案する。彼は5分早く到着し、スマートフォンを消音にしている。",
      "en": "This time, Michael suggests a walk for which he has no professional reason. He arrives five minutes early and has put his phone on silent."
    },
    "vocabularyIds": [
      "auf_lautlos_stellen",
      "fuenf_minuten_zu_frueh",
      "beruflicher_grund"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Für den er keinen beruflichen Grund hat“ ist ein Relativsatz.",
        "ja": "「für den er keinen beruflichen Grund hat」は関係文。",
        "en": "“For which he has no professional reason” is a relative clause."
      },
      "naturalness": {
        "de": "Die frühe Ankunft und das lautlose Handy zeigen konkrete Veränderungen.",
        "ja": "早く着いたことと消音設定が、具体的な変化を示している。",
        "en": "The early arrival and silent phone show concrete changes."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_m001_a",
        "text": {
          "de": "Du bist zu früh. Muss ich mir Sorgen machen?",
          "ja": "早く来てる。心配したほうがいい？",
          "en": "You are early. Should I be worried?"
        },
        "tags": [
          "humorvoll",
          "vertraut"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "michael": {
              "affection": 3
            }
          },
          "flags": {
            "joked_about_michael_punctuality": true
          }
        },
        "feedback": {
          "de": "Du bemerkst seine Veränderung und reagierst spielerisch.",
          "ja": "彼の変化に気づき、冗談で反応した。",
          "en": "You notice his change and respond playfully."
        },
        "next": "c5_m002"
      },
      {
        "id": "c5_m001_b",
        "text": {
          "de": "Ich sehe, dass du etwas verändert hast.",
          "ja": "何かを変えたのが分かる。",
          "en": "I can see that you have changed something."
        },
        "tags": [
          "positiv",
          "aufmerksam"
        ],
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "michael": {
              "trust": 3,
              "affection": 2
            }
          },
          "flags": {
            "acknowledged_michael_change": true
          }
        },
        "feedback": {
          "de": "Du erkennst sein Verhalten an, ohne sofort alles zu vergeben.",
          "ja": "すべてを即座に許すことなく、行動の変化を認めた。",
          "en": "You acknowledge his behavior without immediately forgiving everything."
        },
        "next": "c5_m002"
      },
      {
        "id": "c5_m001_c",
        "text": {
          "de": "Ein pünktliches Treffen beweist noch kein neues Leben.",
          "ja": "一回時間どおりに来ただけでは、新しい人生の証明にはならない。",
          "en": "One punctual meeting does not yet prove a new life."
        },
        "tags": [
          "kritisch",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "tension": 2
            }
          },
          "flags": {
            "refused_single_michael_proof": true
          }
        },
        "feedback": {
          "de": "Du erkennst die Handlung an, aber noch nicht als dauerhaftes Muster.",
          "ja": "行動は認めるが、まだ持続的な習慣とは見なさなかった。",
          "en": "You acknowledge the action, but not yet as a lasting pattern."
        },
        "next": "c5_m002"
      }
    ]
  },
  {
    "id": "c5_m002",
    "chapter": 5,
    "location": "michael_neighborhood",
    "speaker": "michael",
    "text": {
      "de": "Ich habe zwei Veranstaltungen abgegeben und einen festen freien Abend pro Woche geplant. Heute ist dieser Abend. Ich sage nicht, dass damit alles gelöst ist. Aber ich möchte, dass du einen wirklichen Platz in meinem Leben hast.",
      "ja": "イベントを二つ他の人へ任せて、週に一度の固定の休みを作った。今日はその夜だ。これで全部解決したとは言わない。でも君に、僕の人生の中で本当の居場所を持ってほしい。",
      "en": "I delegated two events and planned one fixed free evening per week. Today is that evening. I am not saying that this solves everything. But I want you to have a real place in my life."
    },
    "vocabularyIds": [
      "einen_festen_abend_planen",
      "etwas_abgeben",
      "einen_wirklichen_platz_haben"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Ich sage nicht, dass ...“ schränkt eine Aussage bewusst ein.",
        "ja": "「Ich sage nicht, dass ...」は、主張を意識的に限定する。",
        "en": "“I am not saying that ...” deliberately limits a claim."
      },
      "naturalness": {
        "de": "Michael nennt überprüfbare Änderungen statt nur guter Absichten.",
        "ja": "Michaelは良い意思だけでなく、確認できる変更を示している。",
        "en": "Michael names verifiable changes rather than only good intentions."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_m002_a",
        "text": {
          "de": "Das ist die Art von Veränderung, die ich sehen wollte.",
          "ja": "それが、あたしが見たかった種類の変化。",
          "en": "That is the kind of change I wanted to see."
        },
        "tags": [
          "positiv",
          "praktisch"
        ],
        "requires": {
          "any": [
            {
              "flag": "required_michael_system_change",
              "equals": true
            },
            {
              "flag": "asked_michael_for_structural_change",
              "equals": true
            },
            {
              "flag": "will_judge_michael_actions",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "michael": {
              "affection": 4,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "accepted_michael_changes": true
          }
        },
        "feedback": {
          "de": "Seine Änderung entspricht deiner Forderung nach neuen Strukturen.",
          "ja": "彼の変更は、新しい仕組みを求めた君の条件に合っている。",
          "en": "His change matches your requirement for new structures."
        },
        "next": "c5_m003"
      },
      {
        "id": "c5_m002_b",
        "text": {
          "de": "Ein Abend pro Woche wäre mir für eine Partnerschaft zu wenig.",
          "ja": "パートナー関係としては、週に一晩だけでは少なすぎる。",
          "en": "One evening per week would be too little for a partnership for me."
        },
        "tags": [
          "direkt",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "michael": {
              "trust": 4,
              "tension": 3,
              "compatibility": 1
            }
          },
          "flags": {
            "said_michael_one_evening_too_little": true
          }
        },
        "feedback": {
          "de": "Du erkennst seine Änderung an, sagst aber klar, dass sie dir nicht reicht.",
          "ja": "変化は認めたが、自分には十分でないと明確にした。",
          "en": "You acknowledge his change but clearly say that it is not enough for you."
        },
        "next": "c5_m003"
      },
      {
        "id": "c5_m002_c",
        "text": {
          "de": "Ich möchte erst sehen, ob dieser freie Abend auch in drei Monaten noch existiert.",
          "ja": "その休みが三か月後にも存在するか、まず見たい。",
          "en": "I first want to see whether this free evening still exists in three months."
        },
        "tags": [
          "bedingt",
          "vorsichtig"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_outlook",
              "equals": "observe"
            },
            {
              "flag": "set_michael_change_deadline",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 2
            }
          },
          "flags": {
            "michael_three_month_test": true
          }
        },
        "feedback": {
          "de": "Du prüfst, ob die neue Struktur dauerhaft ist.",
          "ja": "新しい仕組みが継続するか確かめることにした。",
          "en": "You test whether the new structure is lasting."
        },
        "next": "c5_m003"
      },
      {
        "id": "c5_m002_d",
        "text": {
          "de": "Ich glaube nicht, dass dein Lebensstil langfristig zu meinem passt.",
          "ja": "あなたの生活スタイルは、長期的にはあたしに合わないと思う。",
          "en": "I do not think your lifestyle fits mine in the long term."
        },
        "tags": [
          "trennung",
          "ehrlich"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter4_outlook",
              "equals": "leave_if_unresolved"
            },
            {
              "character": "michael",
              "stat": "compatibility",
              "max": 3
            }
          ]
        },
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 3
          },
          "characters": {
            "michael": {
              "trust": 4,
              "affection": -2
            }
          },
          "flags": {
            "chapter5_decision": "michael_incompatible",
            "ended_michael_relationship": true
          }
        },
        "feedback": {
          "de": "Du beendest die Beziehung wegen langfristiger Unvereinbarkeit.",
          "ja": "長期的な不一致を理由に、関係を終えた。",
          "en": "You end the relationship because of long-term incompatibility."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_m003",
    "chapter": 5,
    "location": "michael_quiet_square",
    "speaker": "michael",
    "text": {
      "de": "Ich möchte keine Beziehung, die nur in freien Stunden stattfindet. Aber ich kann dir heute nur zeigen, dass ich angefangen habe. Den Rest müsste ich über längere Zeit beweisen.",
      "ja": "空いた時間だけに存在する関係は望んでいない。でも今日見せられるのは、変化を始めたことだけだ。残りはもっと長い時間をかけて証明する必要がある。",
      "en": "I do not want a relationship that only takes place during free hours. But today, I can only show you that I have started. I would have to prove the rest over a longer period."
    },
    "vocabularyIds": [
      "stattfinden",
      "etwas_beweisen",
      "ueber_laengere_zeit"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Den Rest müsste ich beweisen“ verwendet den Konjunktiv II.",
        "ja": "「Den Rest müsste ich beweisen」は接続法2式。",
        "en": "“I would have to prove the rest” uses the subjunctive."
      },
      "naturalness": {
        "de": "Michael verspricht keinen sofortigen Erfolg, sondern einen überprüfbaren Prozess.",
        "ja": "Michaelは即時の成功ではなく、確認できる継続的な過程を示している。",
        "en": "Michael promises not immediate success, but a verifiable process."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_m003_a",
        "text": {
          "de": "Dann möchte ich die Beziehung mit dir versuchen.",
          "ja": "それなら、あなたとの関係をやってみたい。",
          "en": "Then I want to try a relationship with you."
        },
        "tags": [
          "romantisch",
          "ernst"
        ],
        "requires": {
          "all": [
            {
              "flag": "accepted_michael_changes",
              "equals": true
            },
            {
              "character": "michael",
              "stat": "trust",
              "min": 10
            }
          ]
        },
        "effects": {
          "player": {
            "romantik": 3,
            "empathie": 1
          },
          "characters": {
            "michael": {
              "affection": 5,
              "trust": 5,
              "compatibility": 4
            }
          },
          "flags": {
            "chapter5_decision": "michael_romance",
            "committed_to_michael": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für Michael, weil seine Veränderung begonnen hat.",
          "ja": "変化が始まったことを理由に、Michaelとの関係を選んだ。",
          "en": "You choose Michael because his change has begun."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_m003_b",
        "text": {
          "de": "Ich gebe uns drei Monate. Danach entscheiden wir neu.",
          "ja": "三か月試す。そのあと、もう一度決めよう。",
          "en": "I will give us three months. After that, we decide again."
        },
        "tags": [
          "bedingt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "chapter5_decision": "michael_conditional",
            "michael_relationship_trial": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für eine zeitlich begrenzte Prüfphase.",
          "ja": "期限付きの試行期間を選んだ。",
          "en": "You choose a time-limited trial phase."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_m003_c",
        "text": {
          "de": "Ich möchte mit dir befreundet bleiben, aber keine Partnerschaft beginnen.",
          "ja": "友人ではいたい。でもパートナー関係は始めたくない。",
          "en": "I want to remain friends with you, but not begin a partnership."
        },
        "tags": [
          "freundschaft",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "empathie": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "trust": 5,
              "affection": 1
            }
          },
          "flags": {
            "chapter5_decision": "michael_friendship",
            "friendship_with_michael": true
          }
        },
        "feedback": {
          "de": "Du erkennst seine Entwicklung an, ohne daraus eine Partnerschaft machen zu müssen.",
          "ja": "彼の変化は認めるが、パートナーになる必要はないと決めた。",
          "en": "You acknowledge his development without having to turn it into a partnership."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_m003_d",
        "text": {
          "de": "Ich möchte niemandes Veränderungsprojekt begleiten.",
          "ja": "誰かの変化プロジェクトに付き添うつもりはない。",
          "en": "I do not want to accompany anyone's personal transformation project."
        },
        "tags": [
          "trennung",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 4,
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "trust": 4,
              "affection": -1
            }
          },
          "flags": {
            "chapter5_decision": "michael_distance",
            "refused_michael_change_project": true
          }
        },
        "feedback": {
          "de": "Du entscheidest, dass seine Entwicklung seine eigene Verantwortung bleibt.",
          "ja": "彼の変化は彼自身の責任だと判断した。",
          "en": "You decide that his development remains his own responsibility."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_solo001",
    "chapter": 5,
    "location": "city_walk",
    "speaker": "narrator",
    "text": {
      "de": "Du gehst ohne festes Ziel durch die Stadt. Du läufst an einem Museum vorbei, kaufst Kaffee und setzt dich später auf eine Bank. Du denkst nicht zuerst an eine Person, sondern an die letzten Monate deines eigenen Lebens.",
      "ja": "君は目的地を決めずに街を歩く。美術館の前を通り、コーヒーを買い、あとでベンチに座る。最初に考えるのは特定の誰かではなく、ここ数か月の自分の人生だ。",
      "en": "You walk through the city without a fixed destination. You pass a museum, buy coffee, and later sit on a bench. You do not first think of a person, but of the last few months of your own life."
    },
    "vocabularyIds": [
      "ohne_festes_ziel",
      "an_etwas_vorbeigehen",
      "die_letzten_monate"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„An einem Museum vorbeigehen“ verwendet den Dativ.",
        "ja": "「an einem Museum vorbeigehen」は3格を使う。",
        "en": "“Walking past a museum” uses the dative."
      },
      "naturalness": {
        "de": "„Ohne festes Ziel“ bedeutet, dass der Weg selbst wichtiger ist als ein bestimmter Ort.",
        "ja": "「ohne festes Ziel」は、特定の目的地より歩くこと自体を重視している。",
        "en": "“Without a fixed destination” means the walk itself matters more than a particular place."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_solo001_a",
        "text": {
          "de": "Mein Leben ist bereits voll. Eine Beziehung müsste wirklich etwas Gutes hinzufügen.",
          "ja": "あたしの人生はすでに充実している。関係を持つなら、本当に良いものを加える必要がある。",
          "en": "My life is already full. A relationship would have to genuinely add something good."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "requires": {
          "any": [
            {
              "flag": "life_already_complete",
              "equals": true
            },
            {
              "flag": "relationship_must_fit_life",
              "equals": true
            }
          ]
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 4
          },
          "characters": {},
          "flags": {
            "chapter5_decision": "single_fulfilled",
            "chose_fulfilled_single_life": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich bewusst für ein erfülltes Leben ohne Partnerschaft.",
          "ja": "パートナー関係なしでも充実した人生を送ることを、意識的に選んだ。",
          "en": "You consciously choose a fulfilling life without partnership."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_solo001_b",
        "text": {
          "de": "Ich möchte mit allen drei Personen befreundet bleiben, aber niemanden wählen.",
          "ja": "三人とは友人でいたい。でも誰も選ばない。",
          "en": "I want to remain friends with all three people, but choose no one."
        },
        "tags": [
          "freundschaft",
          "solo"
        ],
        "effects": {
          "player": {
            "empathie": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 1
            },
            "lukas": {
              "trust": 1
            },
            "michael": {
              "trust": 1
            }
          },
          "flags": {
            "chapter5_decision": "all_friends",
            "chose_all_friendship": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für Verbindungen ohne romantische Auswahl.",
          "ja": "恋愛的に誰かを選ばず、つながりだけを残した。",
          "en": "You choose connection without a romantic selection."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_solo001_c",
        "text": {
          "de": "Ich möchte zu allen Abstand halten und mich auf Universität, Deutsch und mein eigenes Leben konzentrieren.",
          "ja": "全員から距離を置き、大学、ドイツ語、自分の生活に集中したい。",
          "en": "I want to keep my distance from everyone and focus on university, German, and my own life."
        },
        "tags": [
          "abstand",
          "solo"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 5,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "affection": -2
            },
            "lukas": {
              "affection": -2
            },
            "michael": {
              "affection": -2
            }
          },
          "flags": {
            "chapter5_decision": "distance_all",
            "chose_distance_from_all": true
          }
        },
        "feedback": {
          "de": "Du beendest alle romantischen Möglichkeiten und setzt andere Ziele an erste Stelle.",
          "ja": "すべての恋愛可能性を終わらせ、別の目標を最優先にした。",
          "en": "You end all romantic possibilities and place other goals first."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_solo001_d",
        "text": {
          "de": "Vielleicht ist die Stadt selbst gerade meine wichtigste Beziehung.",
          "ja": "今のあたしにとって、一番重要な関係はこの街そのものなのかもしれない。",
          "en": "Perhaps the city itself is my most important relationship right now."
        },
        "tags": [
          "hidden",
          "vienna"
        ],
        "requires": {
          "all": [
            {
              "player": "unabhaengigkeit",
              "min": 12
            },
            {
              "player": "neugier",
              "min": 8
            }
          ]
        },
        "effects": {
          "player": {
            "unabhaengigkeit": 3,
            "neugier": 3
          },
          "characters": {},
          "flags": {
            "chapter5_decision": "marry_vienna",
            "chose_vienna": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für die Stadt, ihre Kultur, ihre Widersprüche und dein Leben darin.",
          "ja": "街、その文化、その矛盾、そこで生きる自分自身を選んだ。",
          "en": "You choose the city, its culture, its contradictions, and your life within it."
        },
        "next": "c5_s900"
      },
      {
        "id": "c5_solo001_e",
        "text": {
          "de": "Ich möchte mich noch nicht endgültig entscheiden.",
          "ja": "まだ最終決定はしたくない。",
          "en": "I do not want to make a final decision yet."
        },
        "tags": [
          "offen",
          "unklar"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "chapter5_decision": "ambiguous",
            "kept_all_options_open": true
          }
        },
        "feedback": {
          "de": "Du hältst die Situation offen, akzeptierst aber auch die Unsicherheit.",
          "ja": "状況を開いたままにし、その不確実さも受け入れた。",
          "en": "You keep the situation open while accepting the uncertainty."
        },
        "next": "c5_s900"
      }
    ]
  },
  {
    "id": "c5_s900",
    "chapter": 5,
    "location": "vienna_evening",
    "speaker": "narrator",
    "text": {
      "de": "Am Abend gehst du durch Wien. Die Stadt sieht nicht anders aus als am Morgen, und trotzdem hat sich etwas verändert. Eine Entscheidung löst nicht automatisch alle Probleme. Sie zeigt nur, welche Probleme du gemeinsam lösen möchtest und welche nicht mehr zu deinem Leben gehören sollen.",
      "ja": "夜、君はウィーンの街を歩く。街は朝と変わって見えない。それでも何かが変わっている。決断はすべての問題を自動的に解決しない。ただ、どの問題を誰かと一緒に解きたいのか、どの問題はもう自分の人生に入れたくないのかを示す。",
      "en": "In the evening, you walk through Vienna. The city does not look different from the morning, and yet something has changed. A decision does not automatically solve every problem. It only shows which problems you want to solve together and which should no longer belong to your life."
    },
    "vocabularyIds": [
      "etwas_hat_sich_veraendert",
      "gemeinsam_loesen",
      "zu_einem_leben_gehoeren"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Welche Probleme du ... lösen möchtest“ ist eine indirekte Frage.",
        "ja": "「welche Probleme du ... lösen möchtest」は間接疑問文。",
        "en": "“Which problems you want to solve ...” is an indirect question."
      },
      "naturalness": {
        "de": "Die Szene betont, dass eine Entscheidung nicht dasselbe wie eine vollständige Lösung ist.",
        "ja": "この場面は、決断と完全な解決は別物だと強調している。",
        "en": "The scene emphasizes that a decision is not the same as a complete solution."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c5_s900_a",
        "text": {
          "de": "Ich gehe weiter und bin bereit für die Folgen meiner Entscheidung.",
          "ja": "歩き続け、自分の決断の結果を受け入れる。",
          "en": "I continue walking and am ready for the consequences of my decision."
        },
        "tags": [
          "abschluss",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 1,
            "unabhaengigkeit": 1
          },
          "characters": {},
          "flags": {
            "chapter5_complete": true
          }
        },
        "feedback": {
          "de": "Du gehst in den Epilog.",
          "ja": "エピローグへ進む。",
          "en": "You proceed to the epilogue."
        },
        "next": "chapter_5_end"
      }
    ]
  },
  {
    "id": "chapter_5_end",
    "chapter": 5,
    "location": "chapter_end",
    "speaker": "system",
    "text": {
      "de": "Kapitel 5 abgeschlossen: Eine Entscheidung ist auch ein Anfang",
      "ja": "第5章終了：決断もまた始まり",
      "en": "Chapter 5 completed: A Decision Is Also a Beginning"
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
    "choices": [],
    "end": true
  }
];
})();
