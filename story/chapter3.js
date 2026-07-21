(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[3] = [
  {
    "id": "c3_s001",
    "chapter": 3,
    "location": "home_evening",
    "speaker": "narrator",
    "text": {
      "de": "Eine Woche ist vergangen. Wien ist noch warm, obwohl die Sonne schon tiefer steht. Auf deinem Handy warten mehrere Nachrichten und Veranstaltungstipps.",
      "ja": "一週間が過ぎた。太陽はもう低くなっているのに、ウィーンはまだ暖かい。スマートフォンには、いくつかのメッセージとイベント情報が届いている。",
      "en": "A week has passed. Vienna is still warm, although the sun is already lower in the sky. Several messages and event suggestions are waiting on your phone."
    },
    "vocabularyIds": [
      "vergehen",
      "obwohl",
      "der_veranstaltungstipp"
    ],
    "learningNotes": {
      "grammar": {
        "de": "Nach „obwohl“ steht das Verb am Ende.",
        "ja": "「obwohl」の副文では動詞が最後に来る。",
        "en": "After “obwohl,” the verb goes to the end."
      },
      "naturalness": {
        "de": "„Eine Woche ist vergangen“ ist eine natürliche erzählerische Zeitangabe.",
        "ja": "「Eine Woche ist vergangen」は、物語で時間経過を示す自然な表現。",
        "en": "“A week has passed” is a natural narrative time expression."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別なオーストリア表現ではない。",
        "en": "There is no special Austrian form."
      }
    },
    "choices": [
      {
        "id": "c3_s001_a",
        "text": {
          "de": "Ich öffne Elias' Einladung zu einer kleinen Ausstellung.",
          "ja": "Eliasからの小さな展覧会への招待を開く。",
          "en": "I open Elias's invitation to a small exhibition."
        },
        "tags": [
          "elias_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter2_route",
              "equals": "elias"
            },
            {
              "flag": "solo_interest",
              "equals": "elias"
            },
            {
              "character": "elias",
              "stat": "affection",
              "min": 6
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
            "chapter3_route": "elias"
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für einen weiteren Abend mit Elias.",
          "ja": "Eliasともう一度夜を過ごすことにした。",
          "en": "You decide to spend another evening with Elias."
        },
        "next": "c3_e001"
      },
      {
        "id": "c3_s001_b",
        "text": {
          "de": "Ich antworte Lukas auf seine Nachricht von der Donauinsel.",
          "ja": "ドナウインゼルから届いたLukasのメッセージに返事をする。",
          "en": "I reply to Lukas's message from the Donauinsel."
        },
        "tags": [
          "lukas_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter2_route",
              "equals": "lukas"
            },
            {
              "flag": "solo_interest",
              "equals": "lukas"
            },
            {
              "character": "lukas",
              "stat": "affection",
              "min": 6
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
            "chapter3_route": "lukas"
          }
        },
        "feedback": {
          "de": "Du möchtest Lukas außerhalb seiner ruhigen Alltagswelt erleben.",
          "ja": "Lukasを、いつもの静かな生活とは少し違う状況で見てみる。",
          "en": "You want to experience Lukas outside his quiet everyday world."
        },
        "next": "c3_l001"
      },
      {
        "id": "c3_s001_c",
        "text": {
          "de": "Ich sehe mir Michaels Einladung zu einem Open-Air-Konzert an.",
          "ja": "Michaelから届いた野外コンサートへの招待を見る。",
          "en": "I look at Michael's invitation to an open-air concert."
        },
        "tags": [
          "michael_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter2_route",
              "equals": "michael"
            },
            {
              "flag": "solo_interest",
              "equals": "michael"
            },
            {
              "character": "michael",
              "stat": "affection",
              "min": 6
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
            "chapter3_route": "michael"
          }
        },
        "feedback": {
          "de": "Du entscheidest dich, Michael noch einmal in seinem Element zu sehen.",
          "ja": "Michaelを、もう一度彼らしい場所で見ることにした。",
          "en": "You decide to see Michael in his element once again."
        },
        "next": "c3_m001"
      },
      {
        "id": "c3_s001_d",
        "text": {
          "de": "Ich gehe allein zum Filmfestival am Rathausplatz.",
          "ja": "一人でRathausplatzのフィルムフェスティバルへ行く。",
          "en": "I go alone to the film festival at Rathausplatz."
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
            "chapter3_route": "solo"
          }
        },
        "feedback": {
          "de": "Du entscheidest selbst, wie dein Sommerabend aussieht.",
          "ja": "夏の夜をどう過ごすか、自分で決めた。",
          "en": "You decide for yourself what your summer evening will look like."
        },
        "next": "c3_solo001"
      }
    ]
  },
  {
    "id": "c3_e001",
    "chapter": 3,
    "location": "small_gallery",
    "speaker": "narrator",
    "text": {
      "de": "Die Ausstellung findet in einer kleinen Galerie in einem Innenhof statt. Durch die offenen Fenster hört man Straßenbahnen und Gespräche von der Straße.",
      "ja": "展覧会は中庭にある小さなギャラリーで開かれている。開いた窓から、路面電車の音と通りの話し声が聞こえる。",
      "en": "The exhibition takes place in a small gallery in a courtyard. Through the open windows, you can hear trams and conversations from the street."
    },
    "vocabularyIds": [
      "der_innenhof",
      "die_strassenbahn",
      "durch_das_fenster"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Durch“ verlangt hier den Akkusativ: durch die offenen Fenster.",
        "ja": "「durch」はここで4格を取るため、「durch die offenen Fenster」となる。",
        "en": "“Durch” takes the accusative here: “durch die offenen Fenster.”"
      },
      "naturalness": {
        "de": "„Man hört ...“ ist eine natürliche Art, Geräusche in einer Szene zu beschreiben.",
        "ja": "「man hört ...」は、場面の音を描写するときに自然な表現。",
        "en": "“Man hört ...” is a natural way to describe sounds in a scene."
      },
      "austrianUsage": {
        "de": "„Straßenbahn“ ist Standarddeutsch. In Wien hört man umgangssprachlich auch „Bim“.",
        "ja": "「Straßenbahn」は標準語。ウィーンでは口語で「Bim」とも言う。",
        "en": "“Straßenbahn” is standard German. In Vienna, “Bim” is also used colloquially."
      }
    },
    "choices": [
      {
        "id": "c3_e001_a",
        "text": {
          "de": "Der Ort ist schöner als die meisten großen Galerien.",
          "ja": "ここ、大きなギャラリーの多くよりきれいだね。",
          "en": "This place is more beautiful than most large galleries."
        },
        "tags": [
          "positiv",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "elias": {
              "affection": 2
            }
          },
          "flags": {
            "liked_small_gallery": true
          }
        },
        "feedback": {
          "de": "Du gibst einen klaren persönlichen Eindruck.",
          "ja": "自分の感想をはっきり伝えた。",
          "en": "You give a clear personal impression."
        },
        "next": "c3_e002"
      },
      {
        "id": "c3_e001_b",
        "text": {
          "de": "Ich mag, dass man die Stadt noch hören kann.",
          "ja": "街の音がまだ聞こえるのが好き。",
          "en": "I like that you can still hear the city."
        },
        "tags": [
          "nachdenklich",
          "romantisch"
        ],
        "effects": {
          "player": {
            "romantik": 1,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "affection": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "likes_city_sounds": true
          }
        },
        "feedback": {
          "de": "Du verbindest die Ausstellung mit dem Leben draußen.",
          "ja": "展示と外の都市生活を結びつけた。",
          "en": "You connect the exhibition with life outside."
        },
        "next": "c3_e002"
      },
      {
        "id": "c3_e001_c",
        "text": {
          "de": "Es ist schön, aber ziemlich voll.",
          "ja": "きれいだけど、かなり混んでるね。",
          "en": "It is beautiful, but quite crowded."
        },
        "tags": [
          "neutral",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "elias": {
              "trust": 1
            }
          },
          "flags": {
            "noticed_gallery_crowd": true
          }
        },
        "feedback": {
          "de": "Du kombinierst einen positiven und einen kritischen Eindruck.",
          "ja": "良い印象と批判的な印象を組み合わせた。",
          "en": "You combine a positive and a critical impression."
        },
        "next": "c3_e002"
      }
    ]
  },
  {
    "id": "c3_e002",
    "chapter": 3,
    "location": "small_gallery_artwork",
    "speaker": "elias",
    "text": {
      "de": "Dieses Bild erinnert mich an eine Wohnung, in der ich früher gelebt habe. Damals dachte ich, dass ein schöner Raum automatisch ein gutes Leben bedeutet.",
      "ja": "この絵を見ると、昔住んでいた部屋を思い出す。当時は、きれいな空間なら自動的に良い人生になると思っていた。",
      "en": "This picture reminds me of an apartment where I used to live. Back then, I thought that a beautiful space automatically meant a good life."
    },
    "vocabularyIds": [
      "jemanden_an_etwas_erinnern",
      "frueher",
      "damals"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„In der ich früher gelebt habe“ ist ein Relativsatz im Perfekt.",
        "ja": "「in der ich früher gelebt habe」は完了形の関係文。",
        "en": "“In der ich früher gelebt habe” is a relative clause in the present perfect."
      },
      "naturalness": {
        "de": "„Damals dachte ich ...“ eignet sich gut, um frühere Überzeugungen zu beschreiben.",
        "ja": "「Damals dachte ich ...」は、昔の考え方を説明するときに便利。",
        "en": "“Back then, I thought ...” is useful for describing former beliefs."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_e002_a",
        "text": {
          "de": "Und heute glaubst du das nicht mehr?",
          "ja": "今はもう、そうは思ってないの？",
          "en": "And today you no longer believe that?"
        },
        "tags": [
          "neugierig",
          "direkt"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "elias": {
              "trust": 3
            }
          },
          "flags": {
            "asked_elias_changed_belief": true
          }
        },
        "feedback": {
          "de": "Du fragst nach seiner Entwicklung, nicht nur nach der Vergangenheit.",
          "ja": "過去だけでなく、その後どう変わったかを尋ねた。",
          "en": "You ask about his development, not only his past."
        },
        "next": "c3_e003"
      },
      {
        "id": "c3_e002_b",
        "text": {
          "de": "Ein schöner Raum hilft, aber er löst keine schlechten Beziehungen.",
          "ja": "きれいな空間は助けになるけど、悪い人間関係までは解決しない。",
          "en": "A beautiful space helps, but it does not solve bad relationships."
        },
        "tags": [
          "nachdenklich",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 1,
            "empathie": 1
          },
          "characters": {
            "elias": {
              "trust": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "linked_space_and_relationships": true
          }
        },
        "feedback": {
          "de": "Du entwickelst das Thema in eine persönlichere Richtung.",
          "ja": "話題を、より個人的な方向へ発展させた。",
          "en": "You develop the topic in a more personal direction."
        },
        "next": "c3_e003"
      },
      {
        "id": "c3_e002_c",
        "text": {
          "de": "Ich habe eher das Gegenteil erlebt. Ein unpraktischer Ort kann ein gutes Leben ziemlich anstrengend machen.",
          "ja": "あたしはむしろ逆を経験した。住みにくい場所は、良い生活もかなり大変にする。",
          "en": "I have experienced rather the opposite. An impractical place can make a good life quite exhausting."
        },
        "tags": [
          "persoenlich",
          "praktisch"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 1,
            "direktheit": 1
          },
          "characters": {
            "elias": {
              "trust": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "shared_housing_experience": true
          }
        },
        "feedback": {
          "de": "Du bringst eine eigene Erfahrung ein und widersprichst teilweise.",
          "ja": "自分の経験を出し、部分的に反対した。",
          "en": "You introduce your own experience and partly disagree."
        },
        "next": "c3_e003"
      }
    ]
  },
  {
    "id": "c3_e003",
    "chapter": 3,
    "location": "gallery_courtyard",
    "speaker": "elias",
    "text": {
      "de": "Meine letzte Beziehung ist auch daran gescheitert, dass wir sehr verschiedene Vorstellungen vom Alltag hatten. Wir mochten dieselben Bilder, aber nicht dasselbe Leben.",
      "ja": "前の関係も、日常生活についての考え方がかなり違ったことが原因で終わった。同じ絵は好きだったけど、同じ人生は好きじゃなかった。",
      "en": "My last relationship also failed because we had very different ideas about everyday life. We liked the same pictures, but not the same life."
    },
    "vocabularyIds": [
      "an_etwas_scheitern",
      "die_vorstellung",
      "dieselbe"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Daran, dass ...“ verbindet einen Grund mit dem Verb „scheitern“.",
        "ja": "「daran, dass ...」は「scheitern」の原因を示す。",
        "en": "“Daran, dass ...” connects a reason with the verb “scheitern.”"
      },
      "naturalness": {
        "de": "„Wir mochten dieselben Bilder, aber nicht dasselbe Leben“ ist bildhaft und persönlich.",
        "ja": "「同じ絵は好きだったが、同じ人生は好きではなかった」は比喩的で個人的な表現。",
        "en": "“We liked the same pictures, but not the same life” is figurative and personal."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_e003_a",
        "text": {
          "de": "Gemeinsamer Geschmack reicht eben nicht für einen gemeinsamen Alltag.",
          "ja": "好みが同じでも、それだけで一緒に暮らせるわけじゃないよね。",
          "en": "Shared taste is simply not enough for a shared everyday life."
        },
        "tags": [
          "ernst",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "trust": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "agreed_lifestyle_more_important": true
          }
        },
        "feedback": {
          "de": "Du formulierst klar, dass Ästhetik und Alltag nicht dasselbe sind.",
          "ja": "美的好みと日常生活は別物だと、明確に言葉にした。",
          "en": "You clearly state that aesthetics and everyday life are not the same."
        },
        "next": "c3_e004"
      },
      {
        "id": "c3_e003_b",
        "text": {
          "de": "Das klingt traurig, aber auch ziemlich vernünftig.",
          "ja": "悲しいけど、かなり合理的にも聞こえる。",
          "en": "That sounds sad, but also quite reasonable."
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
            "elias": {
              "trust": 3,
              "affection": 1
            }
          },
          "flags": {
            "responded_to_elias_breakup_calmly": true
          }
        },
        "feedback": {
          "de": "Du erkennst sowohl das Gefühl als auch die Entscheidung an.",
          "ja": "感情と判断の両方を認めた。",
          "en": "You acknowledge both the feeling and the decision."
        },
        "next": "c3_e004"
      },
      {
        "id": "c3_e003_c",
        "text": {
          "de": "Ich würde eine Beziehung lieber früh beenden, als jahrelang auf eine Änderung zu warten.",
          "ja": "何年も変化を待つくらいなら、関係は早めに終わらせたい。",
          "en": "I would rather end a relationship early than wait years for a change."
        },
        "tags": [
          "sehr_direkt",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 3,
              "tension": 1,
              "compatibility": 2
            }
          },
          "flags": {
            "would_end_incompatible_relationship": true
          }
        },
        "feedback": {
          "de": "Du erklärst deutlich, wie du mit langfristiger Unvereinbarkeit umgehen würdest.",
          "ja": "長期的な不一致にどう対応するか、はっきり説明した。",
          "en": "You clearly explain how you would deal with long-term incompatibility."
        },
        "next": "c3_e004"
      }
    ]
  },
  {
    "id": "c3_e004",
    "chapter": 3,
    "location": "gallery_courtyard",
    "speaker": "elias",
    "text": {
      "de": "Mit dir kann man angenehm direkt sprechen. Das ist selten. Und ein bisschen gefährlich.",
      "ja": "君とは気持ちよく率直に話せる。珍しいことだよ。それに、少し危険でもある。",
      "en": "It is pleasantly easy to speak directly with you. That is rare. And a little dangerous."
    },
    "vocabularyIds": [
      "angenehm",
      "selten",
      "gefaehrlich"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Mit dir kann man ...“ beschreibt eine allgemeine Erfahrung mit einer bestimmten Person.",
        "ja": "「Mit dir kann man ...」は、特定の相手との一般的な感覚を表す。",
        "en": "“Mit dir kann man ...” describes a general experience with a particular person."
      },
      "naturalness": {
        "de": "„Ein bisschen gefährlich“ ist hier nicht wörtlich, sondern flirtend gemeint.",
        "ja": "ここでの「少し危険」は文字どおりではなく、少し恋愛的な含みがある。",
        "en": "“A little dangerous” is not literal here; it is flirtatious."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_e004_a",
        "text": {
          "de": "Gefährlich für wen?",
          "ja": "誰にとって危険なの？",
          "en": "Dangerous for whom?"
        },
        "tags": [
          "flirtend",
          "direkt"
        ],
        "effects": {
          "player": {
            "romantik": 2,
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "affection": 4,
              "tension": 2
            }
          },
          "flags": {
            "flirted_with_elias_danger": true
          }
        },
        "feedback": {
          "de": "Du nimmst den flirtenden Ton auf und gibst ihn zurück.",
          "ja": "恋愛的な含みを拾い、そのまま返した。",
          "en": "You pick up the flirtatious tone and return it."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_e004_b",
        "text": {
          "de": "Direktheit ist nur gefährlich, wenn man lieber in Illusionen lebt.",
          "ja": "率直さが危険なのは、幻想の中で生きたい場合だけ。",
          "en": "Directness is only dangerous if someone prefers to live in illusions."
        },
        "tags": [
          "ernst",
          "sehr_direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 4
          },
          "characters": {
            "elias": {
              "trust": 4,
              "compatibility": 3,
              "tension": 1
            }
          },
          "flags": {
            "defined_directness_for_elias": true
          }
        },
        "feedback": {
          "de": "Du machst aus dem Flirt eine klare Aussage über deine Werte.",
          "ja": "軽い恋愛表現を、自分の価値観の説明へ変えた。",
          "en": "You turn the flirtation into a clear statement about your values."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_e004_c",
        "text": {
          "de": "Dann solltest du vielleicht vorsichtig sein.",
          "ja": "じゃあ、少し気をつけたほうがいいかもね。",
          "en": "Then perhaps you should be careful."
        },
        "tags": [
          "flirtend",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "romantik": 2
          },
          "characters": {
            "elias": {
              "affection": 4
            }
          },
          "flags": {
            "warned_elias_playfully": true
          }
        },
        "feedback": {
          "de": "Du antwortest leicht und selbstbewusst.",
          "ja": "軽く、自信のある返答。",
          "en": "You respond lightly and confidently."
        },
        "next": "c3_s900"
      }
    ]
  },
  {
    "id": "c3_l001",
    "chapter": 3,
    "location": "donauinsel_evening",
    "speaker": "narrator",
    "text": {
      "de": "Auf der Donauinsel stehen kleine Essensstände und eine Bühne. Familien, Radfahrer und Gruppen mit Decken teilen sich die Wiese. Lukas wartet neben einem Stand mit Limonade.",
      "ja": "ドナウインゼルには小さな屋台とステージがある。家族連れ、自転車の人、敷物を広げたグループが芝生を共有している。Lukasはレモネードの屋台の横で待っている。",
      "en": "On the Donauinsel, there are small food stands and a stage. Families, cyclists, and groups with blankets share the grass. Lukas is waiting beside a lemonade stand."
    },
    "vocabularyIds": [
      "der_essensstand",
      "die_wiese",
      "sich_etwas_teilen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Sich die Wiese teilen“ bedeutet, denselben Ort gemeinsam zu benutzen.",
        "ja": "「sich die Wiese teilen」は、同じ芝生を一緒に使うという意味。",
        "en": "“Sich die Wiese teilen” means using the same grassy area together."
      },
      "naturalness": {
        "de": "„Neben einem Stand warten“ ist eine natürliche Ortsangabe.",
        "ja": "「neben einem Stand warten」は自然な場所の説明。",
        "en": "“Waiting beside a stand” is a natural location description."
      },
      "austrianUsage": {
        "de": "Die Donauinsel ist ein typischer Wiener Ort für Freizeit und Veranstaltungen.",
        "ja": "ドナウインゼルは、余暇やイベントでよく使われるウィーンらしい場所。",
        "en": "The Donauinsel is a typical Viennese place for leisure and events."
      }
    },
    "choices": [
      {
        "id": "c3_l001_a",
        "text": {
          "de": "Heute sieht es hier weniger philosophisch aus.",
          "ja": "今日はここ、あまり哲学的には見えないね。",
          "en": "Today this place looks less philosophical."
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
            "lukas": {
              "affection": 3
            }
          },
          "flags": {
            "teased_lukas_at_event": true
          }
        },
        "feedback": {
          "de": "Du greifst einen gemeinsamen Witz aus früheren Gesprächen auf.",
          "ja": "以前の会話から生まれた共通の冗談を使った。",
          "en": "You refer back to a shared joke from earlier conversations."
        },
        "next": "c3_l002"
      },
      {
        "id": "c3_l001_b",
        "text": {
          "de": "Ich hätte nicht gedacht, dass du solche Veranstaltungen magst.",
          "ja": "こういうイベントが好きだとは思わなかった。",
          "en": "I would not have thought that you liked events like this."
        },
        "tags": [
          "ehrlich",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "lukas": {
              "trust": 2
            }
          },
          "flags": {
            "questioned_lukas_event_preference": true
          }
        },
        "feedback": {
          "de": "Du sprichst eine frühere Annahme offen an.",
          "ja": "以前の思い込みを率直に口にした。",
          "en": "You openly mention a previous assumption."
        },
        "next": "c3_l002"
      },
      {
        "id": "c3_l001_c",
        "text": {
          "de": "Es ist lebendiger als an der Alten Donau.",
          "ja": "アルテ・ドナウより賑やかだね。",
          "en": "It is livelier than at the Alte Donau."
        },
        "tags": [
          "neutral",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "compared_donau_places": true
          }
        },
        "feedback": {
          "de": "Du vergleichst zwei Orte aus euren bisherigen Treffen.",
          "ja": "これまで一緒に訪れた二つの場所を比較した。",
          "en": "You compare two places from your previous meetings."
        },
        "next": "c3_l002"
      }
    ]
  },
  {
    "id": "c3_l002",
    "chapter": 3,
    "location": "donauinsel_wiese",
    "speaker": "lukas",
    "text": {
      "de": "Früher war ich oft bei großen Festivals. Ich habe sogar einmal drei Tage in einem Zelt geschlafen. Heute brauche ich danach wahrscheinlich eine Woche Erholung.",
      "ja": "昔は大きなフェスによく行っていた。一度なんて、テントで3日間寝たこともある。今なら、そのあと一週間は休養が必要だと思う。",
      "en": "I used to go to large festivals often. I even once slept in a tent for three days. Today, I would probably need a week of recovery afterward."
    },
    "vocabularyIds": [
      "sogar",
      "das_zelt",
      "die_erholung"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Früher war ich oft ...“ beschreibt eine frühere Gewohnheit.",
        "ja": "「Früher war ich oft ...」は、昔の習慣を表す。",
        "en": "“I used to often be ...” describes a past habit."
      },
      "naturalness": {
        "de": "„Heute brauche ich danach ...“ stellt Vergangenheit und Gegenwart gegenüber.",
        "ja": "「Heute brauche ich danach ...」は、過去と現在を対比している。",
        "en": "“Today I need afterward ...” contrasts the past and present."
      },
      "austrianUsage": {
        "de": "„Erholung brauchen“ ist auch in Österreich eine normale Formulierung.",
        "ja": "「Erholung brauchen」はオーストリアでも普通の表現。",
        "en": "“Needing recovery” is also a normal expression in Austria."
      }
    },
    "choices": [
      {
        "id": "c3_l002_a",
        "text": {
          "de": "Drei Tage im Zelt wären für mich auch früher schon zu viel gewesen.",
          "ja": "テントで3日は、あたしなら昔でも無理だったと思う。",
          "en": "Three days in a tent would have been too much for me even in the past."
        },
        "tags": [
          "humorvoll",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "lukas": {
              "affection": 2
            }
          },
          "flags": {
            "rejected_tent_lifestyle": true
          }
        },
        "feedback": {
          "de": "Du reagierst ehrlich, ohne seine Erfahrung abzuwerten.",
          "ja": "彼の経験を否定せず、自分には合わないと正直に言った。",
          "en": "You respond honestly without dismissing his experience."
        },
        "next": "c3_l003"
      },
      {
        "id": "c3_l002_b",
        "text": {
          "de": "Was hat dir damals an Festivals gefallen?",
          "ja": "当時、フェスの何が好きだったの？",
          "en": "What did you like about festivals back then?"
        },
        "tags": [
          "neugierig",
          "persoenlich"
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
            "asked_lukas_past_festivals": true
          }
        },
        "feedback": {
          "de": "Du fragst nach dem Gefühl hinter seiner Erinnerung.",
          "ja": "思い出の中にある感情を尋ねた。",
          "en": "You ask about the feeling behind his memory."
        },
        "next": "c3_l003"
      },
      {
        "id": "c3_l002_c",
        "text": {
          "de": "Vielleicht bist du weniger ruhig, als du gern wirkst.",
          "ja": "本当は、自分で見せたいほど静かな人じゃないのかもね。",
          "en": "Perhaps you are less calm than you like to appear."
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
            "lukas": {
              "trust": 2,
              "tension": 2,
              "affection": 1
            }
          },
          "flags": {
            "challenged_lukas_self_image_again": true
          }
        },
        "feedback": {
          "de": "Du stellst seine Selbstdarstellung erneut infrage.",
          "ja": "彼の自己イメージに、もう一度疑問を投げかけた。",
          "en": "You question his self-image again."
        },
        "next": "c3_l003"
      }
    ]
  },
  {
    "id": "c3_l003",
    "chapter": 3,
    "location": "donauinsel_music",
    "speaker": "lukas",
    "text": {
      "de": "Damals mochte ich das Gefühl, für ein paar Tage zu einer Gruppe zu gehören. Später habe ich gemerkt, dass Gemeinschaft auch anstrengend sein kann, wenn man immer verfügbar sein soll.",
      "ja": "当時は、数日間だけでもグループの一員になる感覚が好きだった。あとになって、いつも対応できることを求められると、共同体も疲れるものだと分かった。",
      "en": "Back then, I liked the feeling of belonging to a group for a few days. Later, I realized that community can also be exhausting when one is expected to be available all the time."
    },
    "vocabularyIds": [
      "zu_einer_gruppe_gehoeren",
      "verfuegbar",
      "die_gemeinschaft"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Später habe ich gemerkt, dass ...“ beschreibt eine spätere Erkenntnis.",
        "ja": "「Später habe ich gemerkt, dass ...」は、あとになって気づいたことを表す。",
        "en": "“Later I realized that ...” describes a later insight."
      },
      "naturalness": {
        "de": "„Immer verfügbar sein“ bedeutet, jederzeit Zeit oder Aufmerksamkeit geben zu sollen.",
        "ja": "「immer verfügbar sein」は、いつでも時間や注意を向けることを期待されるという意味。",
        "en": "“Being always available” means being expected to give time or attention at any moment."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_l003_a",
        "text": {
          "de": "Nähe bedeutet für mich nicht, jederzeit erreichbar zu sein.",
          "ja": "あたしにとって親密さは、いつでも連絡が取れることじゃない。",
          "en": "For me, closeness does not mean being reachable at all times."
        },
        "tags": [
          "direkt",
          "grenze"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "compatibility": 3
            }
          },
          "flags": {
            "defined_closeness_and_availability": true
          }
        },
        "feedback": {
          "de": "Du formulierst eine klare Grenze für Beziehungen.",
          "ja": "人間関係における境界線を、はっきり示した。",
          "en": "You formulate a clear boundary for relationships."
        },
        "next": "c3_l004"
      },
      {
        "id": "c3_l003_b",
        "text": {
          "de": "Ich finde, in einer Beziehung sollte man schon füreinander da sein.",
          "ja": "関係の中では、ある程度はお互いを支えるべきだと思う。",
          "en": "I think people in a relationship should be there for each other."
        },
        "tags": [
          "ernst",
          "empathisch"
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
            "values_mutual_support": true
          }
        },
        "feedback": {
          "de": "Du betonst Verantwortung und gegenseitige Unterstützung.",
          "ja": "責任と相互支援を重視する立場を示した。",
          "en": "You emphasize responsibility and mutual support."
        },
        "next": "c3_l004"
      },
      {
        "id": "c3_l003_c",
        "text": {
          "de": "Es kommt darauf an, ob die andere Person Unterstützung braucht oder nur Kontrolle möchte.",
          "ja": "相手が支えを必要としているのか、それとも支配したいだけなのかによる。",
          "en": "It depends on whether the other person needs support or merely wants control."
        },
        "tags": [
          "differenziert",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "neugier": 1
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "compatibility": 3,
              "tension": 1
            }
          },
          "flags": {
            "distinguished_support_and_control": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest zwischen Fürsorge und Kontrolle.",
          "ja": "配慮と支配を区別した。",
          "en": "You distinguish between care and control."
        },
        "next": "c3_l004"
      }
    ]
  },
  {
    "id": "c3_l004",
    "chapter": 3,
    "location": "donauinsel_riverbank",
    "speaker": "lukas",
    "text": {
      "de": "Ich glaube, ich würde gern herausfinden, wie Nähe mit dir funktioniert. Ohne so zu tun, als wäre schon alles entschieden.",
      "ja": "君との親密さがどういう形になるのか、知ってみたいと思う。もう全部決まっているふりはせずに。",
      "en": "I think I would like to find out how closeness works with you. Without pretending that everything has already been decided."
    },
    "vocabularyIds": [
      "herausfinden",
      "so_tun_als",
      "entschieden_sein"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Als wäre ...“ ist ein irrealer Vergleich mit Konjunktiv II.",
        "ja": "「als wäre ...」は接続法2式を使う非現実的な比較。",
        "en": "“Als wäre ...” is an unreal comparison using the subjunctive."
      },
      "naturalness": {
        "de": "„Herausfinden, wie Nähe funktioniert“ klingt vorsichtig und persönlich.",
        "ja": "「親密さがどう機能するか知る」は、慎重で個人的な表現。",
        "en": "“Finding out how closeness works” sounds cautious and personal."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_l004_a",
        "text": {
          "de": "Das möchte ich auch. Aber ich möchte, dass wir über Erwartungen sprechen.",
          "ja": "あたしもそうしたい。でも、期待していることは話し合いたい。",
          "en": "I want that too. But I want us to talk about expectations."
        },
        "tags": [
          "ernst",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "affection": 3,
              "trust": 4,
              "compatibility": 3
            }
          },
          "flags": {
            "accepted_lukas_with_expectation_talk": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst die Nähe und verlangst gleichzeitig klare Kommunikation.",
          "ja": "親密さを受け入れながら、明確な対話も求めた。",
          "en": "You accept closeness while also asking for clear communication."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_l004_b",
        "text": {
          "de": "Für mich wäre wichtig, dass die Beziehung ein klares Ziel hat.",
          "ja": "あたしには、その関係に明確な目的があることが大事。",
          "en": "For me, it would be important for the relationship to have a clear goal."
        },
        "tags": [
          "sehr_direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "tension": 3,
              "compatibility": 2
            }
          },
          "flags": {
            "requires_clear_relationship_goal": true
          }
        },
        "feedback": {
          "de": "Du machst deutlich, dass Offenheit für dich nicht Ziellosigkeit bedeutet.",
          "ja": "開かれた関係でも、目的がなくていいわけではないと示した。",
          "en": "You make clear that openness does not mean aimlessness to you."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_l004_c",
        "text": {
          "de": "Ich möchte es langsam angehen, aber ich möchte nicht monatelang im Unklaren bleiben.",
          "ja": "ゆっくり進めたい。でも何か月も曖昧なままではいたくない。",
          "en": "I want to take it slowly, but I do not want to remain uncertain for months."
        },
        "tags": [
          "ausgewogen",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "direktheit": 2
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "affection": 2,
              "compatibility": 3
            }
          },
          "flags": {
            "set_time_limit_for_ambiguity": true
          }
        },
        "feedback": {
          "de": "Du verbindest Geduld mit einer klaren Grenze.",
          "ja": "慎重さと明確な限界を組み合わせた。",
          "en": "You combine patience with a clear limit."
        },
        "next": "c3_s900"
      }
    ]
  },
  {
    "id": "c3_m001",
    "chapter": 3,
    "location": "open_air_concert",
    "speaker": "narrator",
    "text": {
      "de": "Das Open-Air-Konzert findet auf einem Platz zwischen alten Gebäuden statt. Lichter hängen über den Tischen, und die Musik beginnt, bevor die Sonne ganz verschwunden ist.",
      "ja": "野外コンサートは古い建物の間にある広場で開かれる。テーブルの上には照明が吊られ、太陽が完全に沈む前に音楽が始まる。",
      "en": "The open-air concert takes place in a square between old buildings. Lights hang above the tables, and the music begins before the sun has completely disappeared."
    },
    "vocabularyIds": [
      "verschwinden",
      "ueber_den_tischen",
      "bevor"
    ],
    "learningNotes": {
      "grammar": {
        "de": "Nach „bevor“ steht das Verb am Ende.",
        "ja": "「bevor」の副文では動詞が最後に来る。",
        "en": "After “bevor,” the verb goes to the end."
      },
      "naturalness": {
        "de": "„Die Sonne ist verschwunden“ bedeutet hier, dass sie untergegangen ist.",
        "ja": "ここでの「die Sonne ist verschwunden」は、日が沈んだという意味。",
        "en": "Here, “the sun has disappeared” means it has set."
      },
      "austrianUsage": {
        "de": "Open-Air-Veranstaltungen sind im Wiener Sommer sehr verbreitet.",
        "ja": "ウィーンの夏には野外イベントが多い。",
        "en": "Open-air events are common in Vienna during summer."
      }
    },
    "choices": [
      {
        "id": "c3_m001_a",
        "text": {
          "de": "Die Atmosphäre ist besser als beim letzten Konzert.",
          "ja": "前のコンサートより雰囲気がいいね。",
          "en": "The atmosphere is better than at the last concert."
        },
        "tags": [
          "positiv",
          "vergleich"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "michael": {
              "affection": 2
            }
          },
          "flags": {
            "preferred_second_concert": true
          }
        },
        "feedback": {
          "de": "Du vergleichst zwei gemeinsame Erfahrungen.",
          "ja": "二人で経験した二つのイベントを比較した。",
          "en": "You compare two shared experiences."
        },
        "next": "c3_m002"
      },
      {
        "id": "c3_m001_b",
        "text": {
          "de": "Heute wirkst du weniger gestresst.",
          "ja": "今日は前よりストレスが少なそう。",
          "en": "You seem less stressed today."
        },
        "tags": [
          "persoenlich",
          "aufmerksam"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 2,
              "affection": 2
            }
          },
          "flags": {
            "noticed_michael_less_stressed": true
          }
        },
        "feedback": {
          "de": "Du zeigst, dass du seine Stimmung wahrnimmst.",
          "ja": "彼の気分の変化に気づいていることを示した。",
          "en": "You show that you notice his mood."
        },
        "next": "c3_m002"
      },
      {
        "id": "c3_m001_c",
        "text": {
          "de": "Ich hoffe, heute muss ich nicht zwischen Kabeln stehen.",
          "ja": "今日はケーブルの間に立たなくて済むといいけど。",
          "en": "I hope I do not have to stand among cables today."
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
            "joked_about_previous_concert": true
          }
        },
        "feedback": {
          "de": "Du greifst eine gemeinsame Erinnerung humorvoll auf.",
          "ja": "共通の思い出を冗談として使った。",
          "en": "You refer humorously to a shared memory."
        },
        "next": "c3_m002"
      }
    ]
  },
  {
    "id": "c3_m002",
    "chapter": 3,
    "location": "open_air_table",
    "speaker": "michael",
    "text": {
      "de": "Früher wollte ich immer dort sein, wo etwas passiert. Ich hatte Angst, etwas Wichtiges zu verpassen. Heute frage ich mich öfter, ob das Wichtige vielleicht woanders passiert.",
      "ja": "昔はいつも、何かが起きている場所にいたかった。大事なことを逃すのが怖かったんだ。今は、その大事なことは別の場所で起きているんじゃないかと考えることが増えた。",
      "en": "I used to always want to be where something was happening. I was afraid of missing something important. Today, I more often wonder whether the important thing might be happening somewhere else."
    },
    "vocabularyIds": [
      "etwas_verpassen",
      "sich_fragen",
      "woanders"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Ich hatte Angst, etwas zu verpassen“ verwendet einen Infinitiv mit „zu“.",
        "ja": "「Ich hatte Angst, etwas zu verpassen」は「zu」不定詞を使う。",
        "en": "“I was afraid of missing something” uses an infinitive with “zu.”"
      },
      "naturalness": {
        "de": "„Etwas Wichtiges verpassen“ bedeutet, bei einem wichtigen Moment nicht dabei zu sein.",
        "ja": "「etwas Wichtiges verpassen」は、大事な瞬間を逃すこと。",
        "en": "“Missing something important” means not being present for an important moment."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_m002_a",
        "text": {
          "de": "Vielleicht passiert das Wichtige manchmal an einem ruhigen Ort.",
          "ja": "大事なことは、静かな場所で起きることもあるのかも。",
          "en": "Perhaps the important thing sometimes happens in a quiet place."
        },
        "tags": [
          "nachdenklich",
          "romantisch"
        ],
        "effects": {
          "player": {
            "romantik": 1,
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "affection": 2
            }
          },
          "flags": {
            "suggested_quiet_importance": true
          }
        },
        "feedback": {
          "de": "Du antwortest offen und leicht persönlich.",
          "ja": "少し個人的な含みを持たせつつ、開かれた返答をした。",
          "en": "You respond openly and somewhat personally."
        },
        "next": "c3_m003"
      },
      {
        "id": "c3_m002_b",
        "text": {
          "de": "Oder du bist einfach müder geworden.",
          "ja": "あるいは、単に前より疲れやすくなっただけかも。",
          "en": "Or perhaps you have simply become more tired."
        },
        "tags": [
          "humorvoll",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "affection": 3
            }
          },
          "flags": {
            "teased_michael_about_age_energy": true
          }
        },
        "feedback": {
          "de": "Du nimmst seiner Aussage etwas Dramatik.",
          "ja": "彼の発言のドラマ性を少し減らした。",
          "en": "You take some of the drama out of his statement."
        },
        "next": "c3_m003"
      },
      {
        "id": "c3_m002_c",
        "text": {
          "de": "Ich finde, man muss nicht überall sein, um ein interessantes Leben zu haben.",
          "ja": "面白い人生を送るために、どこにでも顔を出す必要はないと思う。",
          "en": "I think you do not have to be everywhere to have an interesting life."
        },
        "tags": [
          "ernst",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "direktheit": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "compatibility": 2
            }
          },
          "flags": {
            "rejected_constant_event_lifestyle": true
          }
        },
        "feedback": {
          "de": "Du formulierst einen klaren Gegenentwurf zu seinem früheren Lebensstil.",
          "ja": "彼の以前の生活スタイルとは別の考え方を示した。",
          "en": "You present a clear alternative to his former lifestyle."
        },
        "next": "c3_m003"
      }
    ]
  },
  {
    "id": "c3_m003",
    "chapter": 3,
    "location": "open_air_side_street",
    "speaker": "michael",
    "text": {
      "de": "Meine letzte Beziehung ist daran kaputtgegangen, dass ich ständig unterwegs war. Ich dachte, Freiheit bedeutet, keine Pläne erklären zu müssen. Für meine Partnerin bedeutete es, dass sie nie wusste, wann ich da bin.",
      "ja": "前の関係は、僕がいつも外に出ていたことが原因で壊れた。自由とは、予定を説明しなくていいことだと思っていた。でも相手にとっては、僕がいつ家にいるのか分からないという意味だった。",
      "en": "My last relationship fell apart because I was constantly out. I thought freedom meant not having to explain my plans. For my partner, it meant that she never knew when I would be there."
    },
    "vocabularyIds": [
      "kaputtgehen",
      "staendig",
      "fuer_jemanden_bedeuten"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Daran kaputtgehen, dass ...“ beschreibt den Grund für das Ende.",
        "ja": "「daran kaputtgehen, dass ...」は、終わった原因を示す。",
        "en": "“Falling apart because ...” describes the reason for the ending."
      },
      "naturalness": {
        "de": "„Ständig unterwegs sein“ bedeutet, sehr oft außer Haus oder beschäftigt zu sein.",
        "ja": "「ständig unterwegs sein」は、頻繁に外出していたり忙しかったりすること。",
        "en": "“Being constantly on the go” means frequently being away or busy."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_m003_a",
        "text": {
          "de": "Freiheit ohne Verlässlichkeit funktioniert für mich nicht.",
          "ja": "信頼できない自由は、あたしには無理。",
          "en": "Freedom without reliability does not work for me."
        },
        "tags": [
          "direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "trust": 4,
              "tension": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "requires_reliable_freedom": true
          }
        },
        "feedback": {
          "de": "Du formulierst eine klare Bedingung für eine Beziehung.",
          "ja": "関係に必要な条件を明確に示した。",
          "en": "You formulate a clear condition for a relationship."
        },
        "next": "c3_m004"
      },
      {
        "id": "c3_m003_b",
        "text": {
          "de": "Ich verstehe beide Seiten. Aber Unsicherheit wird auf Dauer anstrengend.",
          "ja": "両方の立場は分かる。でも不確実さは長期的には疲れる。",
          "en": "I understand both sides. But uncertainty becomes exhausting in the long term."
        },
        "tags": [
          "empathisch",
          "ausgewogen"
        ],
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "michael": {
              "trust": 4,
              "affection": 1
            }
          },
          "flags": {
            "understood_both_michael_sides": true
          }
        },
        "feedback": {
          "de": "Du erkennst beide Perspektiven an und nennst trotzdem das Problem.",
          "ja": "双方の立場を認めつつ、問題点も指摘した。",
          "en": "You acknowledge both perspectives while still naming the problem."
        },
        "next": "c3_m004"
      },
      {
        "id": "c3_m003_c",
        "text": {
          "de": "Hast du seitdem wirklich etwas geändert?",
          "ja": "それ以来、本当に何か変えたの？",
          "en": "Have you really changed anything since then?"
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
              "tension": 3
            }
          },
          "flags": {
            "asked_michael_if_changed": true
          }
        },
        "feedback": {
          "de": "Du interessierst dich nicht nur für Einsicht, sondern für Verhalten.",
          "ja": "反省だけでなく、実際の行動が変わったかを重視した。",
          "en": "You care not only about insight, but also about behavior."
        },
        "next": "c3_m004"
      }
    ]
  },
  {
    "id": "c3_m004",
    "chapter": 3,
    "location": "open_air_lights",
    "speaker": "michael",
    "text": {
      "de": "Ich kann dir nicht versprechen, plötzlich ein völlig anderer Mensch zu sein. Aber ich möchte nicht mehr so leben, als hätten andere Menschen keinen Platz in meinen Plänen.",
      "ja": "突然まったく別の人間になるとは約束できない。でも、自分の予定の中に他人の居場所がないような生き方は、もうしたくない。",
      "en": "I cannot promise you that I will suddenly become a completely different person. But I no longer want to live as if other people had no place in my plans."
    },
    "vocabularyIds": [
      "voellig",
      "keinen_platz_haben",
      "so_leben_als"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Als hätten ...“ verwendet den Konjunktiv II.",
        "ja": "「als hätten ...」は接続法2式を使う。",
        "en": "“As if ... had” uses the subjunctive."
      },
      "naturalness": {
        "de": "Die Aussage verspricht keine perfekte Veränderung, sondern eine Richtung.",
        "ja": "完璧な変化ではなく、変わろうとする方向を示す発言。",
        "en": "The statement promises not perfect change, but a direction."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_m004_a",
        "text": {
          "de": "Das klingt realistischer als ein großes Versprechen.",
          "ja": "大げさな約束より現実的に聞こえる。",
          "en": "That sounds more realistic than a grand promise."
        },
        "tags": [
          "ruhig",
          "ernst"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 4,
              "affection": 2
            }
          },
          "flags": {
            "accepted_michael_realistic_change": true
          }
        },
        "feedback": {
          "de": "Du bewertest seine Aussage positiv, ohne sie zu idealisieren.",
          "ja": "理想化せず、前向きに受け止めた。",
          "en": "You evaluate his statement positively without idealizing it."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_m004_b",
        "text": {
          "de": "Ich brauche keine perfekte Veränderung. Ich brauche verlässliches Verhalten.",
          "ja": "完璧な変化はいらない。必要なのは、信頼できる行動。",
          "en": "I do not need perfect change. I need reliable behavior."
        },
        "tags": [
          "sehr_direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 4,
              "compatibility": 3,
              "tension": 2
            }
          },
          "flags": {
            "requires_michael_reliable_behavior": true
          }
        },
        "feedback": {
          "de": "Du formulierst konkret, woran du Veränderung messen würdest.",
          "ja": "変化を何で判断するか、具体的に示した。",
          "en": "You state concretely how you would measure change."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_m004_c",
        "text": {
          "de": "Dann zeig mir beim nächsten Mal, wie ein Platz in deinen Plänen aussieht.",
          "ja": "じゃあ次は、あなたの予定の中に居場所があるってどういうことか見せて。",
          "en": "Then next time, show me what having a place in your plans looks like."
        },
        "tags": [
          "flirtend",
          "direkt"
        ],
        "effects": {
          "player": {
            "romantik": 2,
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "affection": 4,
              "trust": 3
            }
          },
          "flags": {
            "challenged_michael_to_make_plan": true
          }
        },
        "feedback": {
          "de": "Du gibst ihm eine konkrete Möglichkeit, seine Aussage durch Verhalten zu zeigen.",
          "ja": "言葉を行動で示すための、具体的な機会を与えた。",
          "en": "You give him a concrete opportunity to show his words through behavior."
        },
        "next": "c3_s900"
      }
    ]
  },
  {
    "id": "c3_solo001",
    "chapter": 3,
    "location": "rathausplatz",
    "speaker": "narrator",
    "text": {
      "de": "Am Rathausplatz läuft ein alter Film auf einer großen Leinwand. Du findest einen Platz am Rand, kaufst etwas zu essen und beobachtest die Menschen um dich herum.",
      "ja": "Rathausplatzでは、大きなスクリーンに古い映画が上映されている。君は端の席を見つけ、食べ物を買い、周囲の人々を眺める。",
      "en": "An old film is playing on a large screen at Rathausplatz. You find a seat at the edge, buy something to eat, and observe the people around you."
    },
    "vocabularyIds": [
      "die_leinwand",
      "am_rand",
      "beobachten"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Um dich herum“ bedeutet in deiner direkten Umgebung.",
        "ja": "「um dich herum」は、自分のすぐ周囲という意味。",
        "en": "“Around you” means in your immediate surroundings."
      },
      "naturalness": {
        "de": "„Einen Platz finden“ ist eine feste Verbindung.",
        "ja": "「einen Platz finden」は自然な定型表現。",
        "en": "“Finding a place” is a common fixed phrase."
      },
      "austrianUsage": {
        "de": "Der Rathausplatz ist im Sommer ein bekannter Veranstaltungsort in Wien.",
        "ja": "Rathausplatzは、夏のウィーンでよく知られたイベント会場。",
        "en": "Rathausplatz is a well-known summer event venue in Vienna."
      }
    },
    "choices": [
      {
        "id": "c3_solo001_a",
        "text": {
          "de": "Ich genieße, dass niemand etwas von mir erwartet.",
          "ja": "誰にも何も期待されていないことを楽しむ。",
          "en": "I enjoy that nobody expects anything from me."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "enjoyed_solo_freedom": true
          }
        },
        "feedback": {
          "de": "Du erlebst Alleinsein als Freiheit und nicht als Mangel.",
          "ja": "一人でいることを欠如ではなく、自由として味わった。",
          "en": "You experience being alone as freedom rather than lack."
        },
        "next": "c3_solo002"
      },
      {
        "id": "c3_solo001_b",
        "text": {
          "de": "Ich frage mich, mit wem ich diesen Film gern sehen würde.",
          "ja": "この映画を誰と見たいか考える。",
          "en": "I wonder with whom I would like to watch this film."
        },
        "tags": [
          "solo",
          "romantisch"
        ],
        "effects": {
          "player": {
            "romantik": 2,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "thought_about_companionship": true
          }
        },
        "feedback": {
          "de": "Du nimmst deine eigene Sehnsucht wahr, ohne sofort zu handeln.",
          "ja": "すぐ行動せず、自分の願望に気づいた。",
          "en": "You notice your own longing without acting immediately."
        },
        "next": "c3_solo002"
      },
      {
        "id": "c3_solo001_c",
        "text": {
          "de": "Ich konzentriere mich auf den Film und nicht auf Beziehungen.",
          "ja": "人間関係ではなく、映画に集中する。",
          "en": "I focus on the film and not on relationships."
        },
        "tags": [
          "solo",
          "neutral"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "focused_on_film": true
          }
        },
        "feedback": {
          "de": "Du lässt den Abend einfach ein kultureller Abend sein.",
          "ja": "その夜を、ただの文化的な夜として過ごした。",
          "en": "You allow the evening to simply be a cultural evening."
        },
        "next": "c3_solo002"
      }
    ]
  },
  {
    "id": "c3_solo002",
    "chapter": 3,
    "location": "rathausplatz_after_film",
    "speaker": "narrator",
    "text": {
      "de": "Nach dem Film gehst du langsam über den Platz. Die Lichter spiegeln sich auf dem nassen Boden. Du merkst, dass ein schöner Abend nicht weniger vollständig ist, nur weil du ihn allein erlebt hast.",
      "ja": "映画のあと、君はゆっくり広場を歩く。照明が濡れた地面に反射している。一人で過ごしたからといって、きれいな夜の価値が減るわけではないと気づく。",
      "en": "After the film, you slowly walk across the square. The lights are reflected on the wet ground. You realize that a beautiful evening is not less complete just because you experienced it alone."
    },
    "vocabularyIds": [
      "sich_spiegeln",
      "vollstaendig",
      "nur_weil"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nur weil ...“ nennt einen Grund, der nicht ausreicht, um etwas anderes zu behaupten.",
        "ja": "「nur weil ...」は、それだけでは結論にならない理由を示す。",
        "en": "“Just because ...” introduces a reason that is not sufficient to support another claim."
      },
      "naturalness": {
        "de": "„Nicht weniger vollständig“ betont, dass etwas auch allein wertvoll sein kann.",
        "ja": "「nicht weniger vollständig」は、一人でも十分価値があることを強調する。",
        "en": "“Not less complete” emphasizes that something can still be valuable when experienced alone."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c3_solo002_a",
        "text": {
          "de": "Ich möchte solche Abende öfter allein verbringen.",
          "ja": "こういう夜を、もっと一人で過ごしたい。",
          "en": "I want to spend evenings like this alone more often."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "wants_more_solo_evenings": true
          }
        },
        "feedback": {
          "de": "Du entscheidest dich bewusst für mehr eigene Zeit.",
          "ja": "自分のための時間を増やすことを、意識的に選んだ。",
          "en": "You consciously choose more time for yourself."
        },
        "next": "c3_s900"
      },
      {
        "id": "c3_solo002_b",
        "text": {
          "de": "Ich möchte beides: gute Zeit allein und gute Beziehungen.",
          "ja": "一人で過ごす良い時間も、良い人間関係も両方ほしい。",
          "en": "I want both: good time alone and good relationships."
        },
        "tags": [
          "ausgewogen",
          "solo"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 1
          },
          "characters": {},
          "flags": {
            "wants_solo_and_relationships": true
          }
        },
        "feedback": {
          "de": "Du behandelst Unabhängigkeit und Nähe nicht als Gegensätze.",
          "ja": "自立と親密さを、対立するものとして扱わなかった。",
          "en": "You do not treat independence and closeness as opposites."
        },
        "next": "c3_s900"
      }
    ]
  },
  {
    "id": "c3_s900",
    "chapter": 3,
    "location": "night_tram",
    "speaker": "narrator",
    "text": {
      "de": "Auf dem Heimweg sitzt du in einer fast leeren Straßenbahn. Der Abend hat nichts endgültig entschieden. Aber einige Sätze bleiben bei dir, weil sie mehr über ein gemeinsames Leben gesagt haben als über einen einzelnen schönen Moment.",
      "ja": "帰り道、君はほとんど空の路面電車に座っている。その夜に何かが最終決定したわけではない。でもいくつかの言葉が心に残っている。それは、一度のきれいな瞬間よりも、一緒に暮らす可能性について多くを語っていたからだ。",
      "en": "On the way home, you sit in an almost empty tram. The evening has not decided anything finally. But several sentences stay with you because they said more about a shared life than about one beautiful moment."
    },
    "vocabularyIds": [
      "endgueltig",
      "bei_jemandem_bleiben",
      "mehr_ueber"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Weil sie mehr ... gesagt haben“ ist ein Nebensatz im Perfekt.",
        "ja": "「weil sie mehr ... gesagt haben」は完了形の副文。",
        "en": "“Because they said more ...” is a subordinate clause in the present perfect."
      },
      "naturalness": {
        "de": "„Ein Satz bleibt bei mir“ bedeutet, dass man später weiter darüber nachdenkt.",
        "ja": "「Ein Satz bleibt bei mir」は、その言葉をあとでも考え続けるという意味。",
        "en": "“A sentence stays with me” means that one keeps thinking about it later."
      },
      "austrianUsage": {
        "de": "In Wien könnte man umgangssprachlich auch „Bim“ statt „Straßenbahn“ sagen.",
        "ja": "ウィーンの口語では「Straßenbahn」の代わりに「Bim」とも言える。",
        "en": "In colloquial Viennese, “Bim” can be used instead of “Straßenbahn.”"
      }
    },
    "choices": [
      {
        "id": "c3_s900_a",
        "text": {
          "de": "Ich möchte wissen, ob unsere Lebensvorstellungen wirklich zusammenpassen.",
          "ja": "人生についての考え方が、本当に合うのか知りたい。",
          "en": "I want to know whether our ideas about life truly fit together."
        },
        "tags": [
          "ernst",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "chapter3_outlook": "test_compatibility",
            "chapter3_complete": true
          }
        },
        "feedback": {
          "de": "Du möchtest nicht nur Gefühle, sondern auch Alltagstauglichkeit prüfen.",
          "ja": "感情だけでなく、日常生活での相性も確かめたいと考えた。",
          "en": "You want to examine not only feelings, but also everyday compatibility."
        },
        "next": "chapter_3_end"
      },
      {
        "id": "c3_s900_b",
        "text": {
          "de": "Ich möchte den nächsten Schritt machen, auch wenn noch nicht alles sicher ist.",
          "ja": "まだ全部は確かじゃなくても、次の段階へ進みたい。",
          "en": "I want to take the next step, even though not everything is certain yet."
        },
        "tags": [
          "romantisch",
          "mutig"
        ],
        "effects": {
          "player": {
            "romantik": 3,
            "neugier": 1
          },
          "characters": {},
          "flags": {
            "chapter3_outlook": "move_closer",
            "chapter3_complete": true
          }
        },
        "feedback": {
          "de": "Du akzeptierst, dass Nähe nie völlig ohne Unsicherheit beginnt.",
          "ja": "親密さは完全な確実性なしに始まることもあると受け入れた。",
          "en": "You accept that closeness never begins without some uncertainty."
        },
        "next": "chapter_3_end"
      },
      {
        "id": "c3_s900_c",
        "text": {
          "de": "Ich möchte vorsichtig bleiben und auf Verhalten achten.",
          "ja": "慎重なままで、言葉より行動を見たい。",
          "en": "I want to remain careful and pay attention to behavior."
        },
        "tags": [
          "vorsichtig",
          "praktisch"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "direktheit": 1
          },
          "characters": {},
          "flags": {
            "chapter3_outlook": "watch_behavior",
            "chapter3_complete": true
          }
        },
        "feedback": {
          "de": "Du gibst Worten Bedeutung, aber Verhalten mehr Gewicht.",
          "ja": "言葉も無視しないが、行動をより重く見ることにした。",
          "en": "You give words meaning, but behavior more weight."
        },
        "next": "chapter_3_end"
      },
      {
        "id": "c3_s900_d",
        "text": {
          "de": "Vielleicht möchte ich gerade niemandem näherkommen.",
          "ja": "今は、誰ともこれ以上近づきたくないのかもしれない。",
          "en": "Perhaps I do not want to become closer to anyone right now."
        },
        "tags": [
          "solo",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "chapter3_outlook": "step_back",
            "chapter3_complete": true
          }
        },
        "feedback": {
          "de": "Auch Abstand kann eine bewusste Entscheidung sein.",
          "ja": "距離を取ることも、意識的な選択になりうる。",
          "en": "Distance can also be a conscious decision."
        },
        "next": "chapter_3_end"
      }
    ]
  },
  {
    "id": "chapter_3_end",
    "chapter": 3,
    "location": "chapter_end",
    "speaker": "system",
    "text": {
      "de": "Kapitel 3 abgeschlossen: Was im Sommerlicht sichtbar wird",
      "ja": "第3章終了：夏の光で見えてくるもの",
      "en": "Chapter 3 completed: What Becomes Visible in the Summer Light"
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
        "id": "chapter_3_end_to_chapter_4",
        "text": {
          "de": "Weiter zu Kapitel 4.",
          "ja": "第4章へ進む。",
          "en": "Continue to chapter 4."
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
          "de": "Kapitel 4 beginnt.",
          "ja": "第4章が始まります。",
          "en": "Chapter 4 begins."
        },
        "next": "c4_s001"
      }
    ],
    "end": false
  }
];
})();
