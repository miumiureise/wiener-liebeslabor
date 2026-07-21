(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[2] = [
  {
    "id": "c2_s001",
    "chapter": 2,
    "location": "home",
    "speaker": "narrator",
    "text": {
      "de": "Drei Tage nach dem Deutschkurs sitzt du am Küchentisch. Neben deinem Kaffee liegt ein Notizbuch. Du hast drei Namen aufgeschrieben: Elias, Lukas und Michael.",
      "ja": "ドイツ語講座から3日後。君はキッチンのテーブルに座っている。コーヒーの横にはノートがあり、Elias、Lukas、Michaelという三つの名前が書かれている。",
      "en": "Three days after the German class, you are sitting at the kitchen table. A notebook lies beside your coffee. You have written down three names: Elias, Lukas, and Michael."
    },
    "vocabularyIds": [
      "drei_tage_spaeter",
      "aufschreiben",
      "neben"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Drei Tage nach dem Deutschkurs“ beschreibt den Zeitpunkt.",
        "ja": "「Drei Tage nach dem Deutschkurs」は、出来事から何日後かを表す。",
        "en": "“Three days after the German course” describes the time."
      },
      "naturalness": {
        "de": "„Einen Namen aufschreiben“ ist eine sehr häufige Verbindung.",
        "ja": "「einen Namen aufschreiben」は、名前を書き留めるという自然な表現。",
        "en": "“Einen Namen aufschreiben” is a common expression."
      },
      "austrianUsage": {
        "de": "Keine besondere österreichische Form.",
        "ja": "特別なオーストリア表現ではない。",
        "en": "There is no special Austrian form."
      }
    },
    "choices": [
      {
        "id": "c2_s001_a",
        "text": {
          "de": "Ich öffne Elias' Nachricht.",
          "ja": "Eliasからのメッセージを開く。",
          "en": "I open Elias's message."
        },
        "tags": [
          "elias_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter1_focus",
              "equals": "elias"
            },
            {
              "character": "elias",
              "stat": "affection",
              "min": 4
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
            "chapter2_route": "elias"
          }
        },
        "feedback": {
          "de": "Du entscheidest dich, Elias näher kennenzulernen.",
          "ja": "Eliasをもう少し知ることにした。",
          "en": "You decide to get to know Elias better."
        },
        "next": "c2_e001"
      },
      {
        "id": "c2_s001_b",
        "text": {
          "de": "Ich antworte Lukas.",
          "ja": "Lukasへ返事をする。",
          "en": "I reply to Lukas."
        },
        "tags": [
          "lukas_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter1_focus",
              "equals": "lukas"
            },
            {
              "character": "lukas",
              "stat": "affection",
              "min": 4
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
            "chapter2_route": "lukas"
          }
        },
        "feedback": {
          "de": "Du entscheidest dich für ein weiteres Gespräch mit Lukas.",
          "ja": "Lukasともう一度話してみることにした。",
          "en": "You decide to have another conversation with Lukas."
        },
        "next": "c2_l001"
      },
      {
        "id": "c2_s001_c",
        "text": {
          "de": "Ich suche Michaels Konzert.",
          "ja": "Michaelのコンサートを調べる。",
          "en": "I look up Michael's concert."
        },
        "tags": [
          "michael_route"
        ],
        "requires": {
          "any": [
            {
              "flag": "chapter1_focus",
              "equals": "michael"
            },
            {
              "character": "michael",
              "stat": "affection",
              "min": 4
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
            "chapter2_route": "michael"
          }
        },
        "feedback": {
          "de": "Du entscheidest dich, Michaels Welt außerhalb des Kurses zu sehen.",
          "ja": "講座の外にあるMichaelの世界を見てみることにした。",
          "en": "You decide to see Michael's world outside the class."
        },
        "next": "c2_m001"
      },
      {
        "id": "c2_s001_d",
        "text": {
          "de": "Ich treffe heute niemanden und gehe allein in die Bibliothek.",
          "ja": "今日は誰とも会わず、一人で図書館へ行く。",
          "en": "I meet no one today and go to the library alone."
        },
        "tags": [
          "unabhaengig",
          "neutral"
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
            "chapter2_route": "solo"
          }
        },
        "feedback": {
          "de": "Du musst nicht jede freie Stunde in eine romantische Gelegenheit verwandeln.",
          "ja": "空いた時間を毎回恋愛イベントへ変換する必要はない。",
          "en": "You do not have to turn every free hour into a romantic opportunity."
        },
        "next": "c2_solo001"
      }
    ]
  },
  {
    "id": "c2_e001",
    "chapter": 2,
    "location": "phone_message",
    "speaker": "elias",
    "text": {
      "de": "Hallo {{playerName}}. Im Museum, in dem ich arbeite, gibt es am Donnerstag eine kleine Führung. Wenn du möchtest, kann ich dir danach auch die neue Ausstellung zeigen.",
      "ja": "こんにちは、{{playerName}}。僕が働いている美術館で、木曜日に小さなガイドツアーがある。よかったら、そのあと新しい展示も案内できるよ。",
      "en": "Hello {{playerName}}. There is a small guided tour at the museum where I work on Thursday. If you like, I can show you the new exhibition afterward."
    },
    "vocabularyIds": [
      "die_fuehrung",
      "die_ausstellung",
      "danach"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„In dem ich arbeite“ ist ein Relativsatz mit Dativ.",
        "ja": "「in dem ich arbeite」は3格を使う関係文。",
        "en": "“In dem ich arbeite” is a relative clause using the dative."
      },
      "naturalness": {
        "de": "„Wenn du möchtest“ klingt höflich und gibt der anderen Person Raum.",
        "ja": "「Wenn du möchtest」は、相手に選択の余地を与える柔らかい誘い方。",
        "en": "“Wenn du möchtest” is polite and gives the other person space."
      },
      "austrianUsage": {
        "de": "Auch in Österreich ist diese Formulierung ganz üblich.",
        "ja": "オーストリアでも普通に使われる表現。",
        "en": "This expression is also common in Austria."
      }
    },
    "choices": [
      {
        "id": "c2_e001_a",
        "text": {
          "de": "Gern. Wann soll ich dort sein?",
          "ja": "ぜひ。何時に行けばいい？",
          "en": "Gladly. What time should I be there?"
        },
        "tags": [
          "direkt",
          "interessiert"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "elias": {
              "affection": 2,
              "trust": 2
            }
          },
          "flags": {
            "accepted_elias_invitation": true
          }
        },
        "feedback": {
          "de": "Du sagst klar zu und fragst direkt nach den Details.",
          "ja": "はっきり承諾し、必要な詳細を直接尋ねた。",
          "en": "You accept clearly and ask directly for the details."
        },
        "next": "c2_e002"
      },
      {
        "id": "c2_e001_b",
        "text": {
          "de": "Ist das eine private Führung oder eine normale Einladung?",
          "ja": "それは個人的な案内？　それとも普通の招待？",
          "en": "Is that a private tour or a normal invitation?"
        },
        "tags": [
          "direkt",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 3,
              "tension": 1
            }
          },
          "flags": {
            "clarified_elias_intention": true
          }
        },
        "feedback": {
          "de": "Du fragst früh nach der Bedeutung der Einladung.",
          "ja": "招待の意味を早い段階で確認した。",
          "en": "You ask early what the invitation means."
        },
        "next": "c2_e002"
      },
      {
        "id": "c2_e001_c",
        "text": {
          "de": "Ich komme gern zur Führung. Danach entscheide ich spontan.",
          "ja": "ガイドツアーには行く。そのあとのことは、その場で決める。",
          "en": "I would be happy to come to the tour. I will decide about afterward spontaneously."
        },
        "tags": [
          "vorsichtig",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 2,
              "affection": 1
            }
          },
          "flags": {
            "accepted_only_public_part": true
          }
        },
        "feedback": {
          "de": "Du nimmst die Einladung an, ohne dich zu mehr zu verpflichten.",
          "ja": "招待は受けたが、それ以上の約束はしなかった。",
          "en": "You accept the invitation without committing to more."
        },
        "next": "c2_e002"
      }
    ]
  },
  {
    "id": "c2_e002",
    "chapter": 2,
    "location": "museum_entrance",
    "speaker": "narrator",
    "text": {
      "de": "Am Donnerstagabend wartest du vor dem Museum. Elias kommt pünktlich aus einer Seitentür. Er trägt kein Jackett, sondern einen dunkelblauen Pullover und sieht dadurch weniger offiziell aus als im Kurs.",
      "ja": "木曜日の夕方、君は美術館の前で待っている。Eliasは時間どおりに横の扉から出てくる。ジャケットではなく濃紺のセーターを着ていて、講座のときより少し堅く見えない。",
      "en": "On Thursday evening, you wait in front of the museum. Elias comes out of a side door on time. He is wearing a dark blue sweater instead of a jacket and therefore looks less formal than he did in the class."
    },
    "vocabularyIds": [
      "puenktlich",
      "die_seitentuer",
      "offiziell"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Weniger offiziell als“ ist ein Vergleich.",
        "ja": "「weniger offiziell als」は比較表現。",
        "en": "“Less formal than” is a comparison."
      },
      "naturalness": {
        "de": "„Dadurch“ beschreibt eine Folge.",
        "ja": "「dadurch」は、その結果どう見えるかを示している。",
        "en": "“Dadurch” describes a consequence."
      },
      "austrianUsage": {
        "de": "„Jackett“ und „Sakko“ werden beide verstanden. In Österreich hört man oft „Sakko“.",
        "ja": "「Jackett」も「Sakko」も通じるが、オーストリアでは「Sakko」もよく使われる。",
        "en": "Both “Jackett” and “Sakko” are understood. “Sakko” is common in Austria."
      }
    },
    "choices": [
      {
        "id": "c2_e002_a",
        "text": {
          "de": "Du siehst heute weniger nach Arbeit aus.",
          "ja": "今日は仕事中っぽく見えないね。",
          "en": "You look less like you are at work today."
        },
        "tags": [
          "humorvoll",
          "direkt"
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
            "commented_on_elias_clothes": true
          }
        },
        "feedback": {
          "de": "Die Bemerkung ist persönlich, aber nicht zu intim.",
          "ja": "個人的ではあるが、親密すぎない一言。",
          "en": "The comment is personal without being too intimate."
        },
        "next": "c2_e003"
      },
      {
        "id": "c2_e002_b",
        "text": {
          "de": "Danke für die Einladung. Ich bin gespannt auf die Ausstellung.",
          "ja": "誘ってくれてありがとう。展示を楽しみにしてる。",
          "en": "Thank you for the invitation. I am curious about the exhibition."
        },
        "tags": [
          "hoeflich",
          "interessiert"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "trust": 2,
              "affection": 1
            }
          },
          "flags": {
            "thanked_elias": true
          }
        },
        "feedback": {
          "de": "Du zeigst Interesse an der Sache und nicht nur an der Person.",
          "ja": "人物だけでなく、展示そのものへの関心も示した。",
          "en": "You show interest in the event, not only in the person."
        },
        "next": "c2_e003"
      },
      {
        "id": "c2_e002_c",
        "text": {
          "de": "Bevor wir anfangen: Ist das für dich ein beruflicher Termin oder ein Treffen?",
          "ja": "始める前に聞くけど、これは仕事の予定？　それとも個人的な約束？",
          "en": "Before we start: Is this a work appointment for you or a personal meeting?"
        },
        "tags": [
          "sehr_direkt",
          "klar"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 3,
              "tension": 2
            }
          },
          "flags": {
            "asked_if_date": true
          }
        },
        "feedback": {
          "de": "Die Frage ist ungewöhnlich direkt, verhindert aber Missverständnisse.",
          "ja": "かなり率直だが、誤解は防げる質問。",
          "en": "The question is unusually direct, but it prevents misunderstandings."
        },
        "next": "c2_e003"
      }
    ]
  },
  {
    "id": "c2_e003",
    "chapter": 2,
    "location": "museum_gallery",
    "speaker": "elias",
    "text": {
      "de": "Die Ausstellung geht darum, wie Menschen Räume benutzen. Interessant ist nicht nur, was gezeigt wird, sondern auch, wo man stehen bleibt und was man übersieht.",
      "ja": "この展示は、人が空間をどう使うかを扱っている。面白いのは展示されている物だけじゃなく、どこで立ち止まり、何を見落とすかということなんだ。",
      "en": "The exhibition is about how people use spaces. What is interesting is not only what is shown, but also where people stop and what they overlook."
    },
    "vocabularyIds": [
      "uebersehen",
      "stehen_bleiben",
      "es_geht_um"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nicht nur ..., sondern auch ...“ verbindet zwei wichtige Informationen.",
        "ja": "「nicht nur ..., sondern auch ...」は二つの重要な情報を結ぶ。",
        "en": "“Not only ..., but also ...” connects two important pieces of information."
      },
      "naturalness": {
        "de": "„Es geht um“ ist sehr nützlich, um das Thema eines Buches, Films oder einer Ausstellung zu erklären.",
        "ja": "「Es geht um」は、本、映画、展示などのテーマを説明するときに便利。",
        "en": "“Es geht um” is useful for explaining the subject of a book, film, or exhibition."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_e003_a",
        "text": {
          "de": "Menschen übersehen oft Dinge, die nicht zu ihrer Erwartung passen.",
          "ja": "人は自分の予想に合わないものを、よく見落とすよね。",
          "en": "People often overlook things that do not fit their expectations."
        },
        "tags": [
          "nachdenklich",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "elias": {
              "affection": 2,
              "compatibility": 3
            }
          },
          "flags": {
            "discussed_expectations": true
          }
        },
        "feedback": {
          "de": "Du überträgst das Ausstellungsthema auf menschliches Verhalten.",
          "ja": "展示のテーマを、人間の行動へ広げた。",
          "en": "You apply the exhibition theme to human behavior."
        },
        "next": "c2_e004"
      },
      {
        "id": "c2_e003_b",
        "text": {
          "de": "Ich bleibe meistens dort stehen, wo es eine Bank gibt.",
          "ja": "あたしはたいてい、ベンチがある場所で立ち止まる。",
          "en": "I usually stop where there is a bench."
        },
        "tags": [
          "humorvoll",
          "praktisch"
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
            "made_museum_bench_joke": true
          }
        },
        "feedback": {
          "de": "Die Antwort ist leicht und alltagsnah.",
          "ja": "軽くて日常的な返答。",
          "en": "The answer is light and practical."
        },
        "next": "c2_e004"
      },
      {
        "id": "c2_e003_c",
        "text": {
          "de": "Ich finde die Idee gut, aber manche Räume wirken absichtlich unfreundlich.",
          "ja": "考え方は面白いけど、わざと居心地悪く作られてる空間もあると思う。",
          "en": "I like the idea, but some spaces seem deliberately unfriendly."
        },
        "tags": [
          "direkt",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "trust": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "criticized_gallery_space": true
          }
        },
        "feedback": {
          "de": "Du widersprichst nicht einfach, sondern begründest deine Kritik.",
          "ja": "ただ反対するのではなく、批判の理由を示した。",
          "en": "You do not simply disagree; you explain your criticism."
        },
        "next": "c2_e004"
      }
    ]
  },
  {
    "id": "c2_e004",
    "chapter": 2,
    "location": "museum_cafe",
    "speaker": "elias",
    "text": {
      "de": "Ich wollte dich übrigens wirklich privat einladen. Ich sage das nur nicht besonders elegant.",
      "ja": "ちなみに、本当に個人的に誘いたかったんだ。ただ、あまり上手に言えないだけで。",
      "en": "By the way, I really did want to invite you personally. I just do not say it particularly elegantly."
    },
    "vocabularyIds": [
      "uebrigens",
      "privat",
      "elegant"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wollte“ ist das Präteritum von „wollen“.",
        "ja": "「wollte」は「wollen」の過去形。",
        "en": "“Wollte” is the simple past of “wollen.”"
      },
      "naturalness": {
        "de": "„Übrigens“ führt oft eine zusätzliche oder etwas persönliche Information ein.",
        "ja": "「übrigens」は、追加情報や少し個人的な話題を出すときによく使う。",
        "en": "“Übrigens” often introduces additional or slightly personal information."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_e004_a",
        "text": {
          "de": "Gut. Dann weiß ich wenigstens, woran ich bin.",
          "ja": "よかった。これで少なくとも、どういう状況か分かる。",
          "en": "Good. Then at least I know where I stand."
        },
        "tags": [
          "direkt",
          "ruhig"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "trust": 3,
              "affection": 2
            }
          },
          "flags": {
            "accepted_elias_personal_interest": true
          }
        },
        "feedback": {
          "de": "Du reagierst positiv, ohne sofort große Gefühle zu erklären.",
          "ja": "大げさな感情表現をせず、前向きに受け止めた。",
          "en": "You respond positively without immediately declaring strong feelings."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_e004_b",
        "text": {
          "de": "Ich suche keinen unverbindlichen Freund. Wenn ich jemanden kennenlerne, interessiert mich eine ernsthafte Beziehung.",
          "ja": "気軽な彼氏は探してない。誰かと知り合うなら、真剣な関係に関心がある。",
          "en": "I am not looking for a casual boyfriend. If I get to know someone, I am interested in a serious relationship."
        },
        "tags": [
          "sehr_direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 4,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 4,
              "tension": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "stated_serious_relationship_goal": true
          }
        },
        "feedback": {
          "de": "Du erklärst früh und klar, welche Art von Beziehung für dich sinnvoll ist.",
          "ja": "どんな関係に意味を感じるか、早い段階ではっきり伝えた。",
          "en": "You explain early and clearly what kind of relationship makes sense to you."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_e004_c",
        "text": {
          "de": "Ich mag dich, aber ich möchte dich noch nicht in eine Kategorie einordnen.",
          "ja": "あなたのことは好きだけど、まだ関係を何かの分類に入れたくない。",
          "en": "I like you, but I do not want to put you into a category yet."
        },
        "tags": [
          "vorsichtig",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 3,
              "affection": 1
            }
          },
          "flags": {
            "kept_elias_undefined": true
          }
        },
        "feedback": {
          "de": "Du zeigst Interesse und setzt gleichzeitig eine Grenze.",
          "ja": "関心を示しながら、同時に境界線も引いた。",
          "en": "You show interest while setting a boundary."
        },
        "next": "c2_s900"
      }
    ]
  },
  {
    "id": "c2_l001",
    "chapter": 2,
    "location": "phone_message",
    "speaker": "lukas",
    "text": {
      "de": "Servus {{playerName}}. Ich gehe am Samstag an die Alte Donau. Wenn du Lust hast, können wir dort spazieren und später etwas trinken.",
      "ja": "やあ、{{playerName}}。土曜日にアルテ・ドナウへ行くんだ。よかったら一緒に歩いて、そのあと何か飲もう。",
      "en": "Hi {{playerName}}. I am going to the Alte Donau on Saturday. If you feel like it, we can walk there and have something to drink afterward."
    },
    "vocabularyIds": [
      "wenn_du_lust_hast",
      "spazieren",
      "etwas_trinken"
    ],
    "learningNotes": {
      "grammar": {
        "de": "Nach „wenn“ steht das Verb am Ende.",
        "ja": "「wenn」の副文では動詞が最後に来る。",
        "en": "After “wenn,” the verb goes to the end."
      },
      "naturalness": {
        "de": "„Wenn du Lust hast“ ist eine lockere Einladung ohne Druck.",
        "ja": "「Wenn du Lust hast」は、圧力の少ない気軽な誘い方。",
        "en": "“Wenn du Lust hast” is a casual invitation without pressure."
      },
      "austrianUsage": {
        "de": "„Servus“ ist in Österreich sehr üblich.",
        "ja": "「Servus」はオーストリアで非常によく使われる。",
        "en": "“Servus” is very common in Austria."
      }
    },
    "choices": [
      {
        "id": "c2_l001_a",
        "text": {
          "de": "Gern. Aber bitte keine dreistündige philosophische Wanderung.",
          "ja": "いいよ。でも3時間の哲学散歩はなしね。",
          "en": "Gladly. But please, no three-hour philosophical walk."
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
            "lukas": {
              "affection": 3,
              "trust": 1
            }
          },
          "flags": {
            "accepted_lukas_with_joke": true
          }
        },
        "feedback": {
          "de": "Du nimmst an und setzt gleichzeitig eine spielerische Grenze.",
          "ja": "誘いを受けながら、冗談で境界線も示した。",
          "en": "You accept while setting a playful boundary."
        },
        "next": "c2_l002"
      },
      {
        "id": "c2_l001_b",
        "text": {
          "de": "Ist das ein Spaziergang unter Freunden oder meinst du es romantisch?",
          "ja": "それは友人としての散歩？　それとも恋愛的な意味？",
          "en": "Is this a walk between friends, or do you mean it romantically?"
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
            "lukas": {
              "trust": 3,
              "tension": 2
            }
          },
          "flags": {
            "asked_lukas_intention": true
          }
        },
        "feedback": {
          "de": "Du möchtest keine romantischen Rätsel lösen.",
          "ja": "恋愛の暗号解読に参加する気がないことを示した。",
          "en": "You make it clear that you do not want to solve romantic riddles."
        },
        "next": "c2_l002"
      },
      {
        "id": "c2_l001_c",
        "text": {
          "de": "Ich komme gern mit. Ich möchte die Alte Donau besser kennenlernen.",
          "ja": "一緒に行きたい。アルテ・ドナウをもっと知りたい。",
          "en": "I would like to come. I want to get to know the Alte Donau better."
        },
        "tags": [
          "neutral",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "lukas": {
              "trust": 2,
              "affection": 1
            }
          },
          "flags": {
            "accepted_lukas_for_place": true
          }
        },
        "feedback": {
          "de": "Du nimmst die Einladung an, ohne die Beziehung sofort zu definieren.",
          "ja": "関係をすぐ定義せず、誘いを受けた。",
          "en": "You accept the invitation without defining the relationship immediately."
        },
        "next": "c2_l002"
      }
    ]
  },
  {
    "id": "c2_l002",
    "chapter": 2,
    "location": "alte_donau",
    "speaker": "narrator",
    "text": {
      "de": "Am Samstag ist es warm, aber nicht zu heiß. Lukas wartet mit zwei Flaschen Wasser an einem schattigen Weg. Er trägt Sandalen und sieht aus, als hätte er den Sommer persönlich organisiert.",
      "ja": "土曜日は暖かいが、暑すぎない。Lukasは日陰の道で、水を二本持って待っている。サンダル姿で、まるで夏を自分で企画したみたいに見える。",
      "en": "On Saturday, it is warm but not too hot. Lukas is waiting with two bottles of water on a shaded path. He is wearing sandals and looks as if he personally organized the summer."
    },
    "vocabularyIds": [
      "schattig",
      "die_sandalen",
      "aussehen_als"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Als hätte er ...“ ist ein irrealer Vergleich mit Konjunktiv II.",
        "ja": "「als hätte er ...」は接続法2式を使う非現実的な比較。",
        "en": "“Als hätte er ...” is an unreal comparison using the subjunctive."
      },
      "naturalness": {
        "de": "Die Formulierung ist humorvoll und leicht übertrieben.",
        "ja": "少し大げさで、冗談っぽい表現。",
        "en": "The phrase is humorous and slightly exaggerated."
      },
      "austrianUsage": {
        "de": "Die Alte Donau ist ein beliebtes Freizeitgebiet in Wien.",
        "ja": "アルテ・ドナウはウィーンで人気の余暇エリア。",
        "en": "The Alte Donau is a popular recreational area in Vienna."
      }
    },
    "choices": [
      {
        "id": "c2_l002_a",
        "text": {
          "de": "Du siehst aus, als würdest du hier wohnen.",
          "ja": "ここに住んでる人みたいに見える。",
          "en": "You look as if you live here."
        },
        "tags": [
          "humorvoll",
          "freundlich"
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
            "joked_about_lukas_nature": true
          }
        },
        "feedback": {
          "de": "Du greifst seine entspannte Wirkung spielerisch auf.",
          "ja": "彼のくつろいだ雰囲気を、冗談として拾った。",
          "en": "You playfully comment on his relaxed appearance."
        },
        "next": "c2_l003"
      },
      {
        "id": "c2_l002_b",
        "text": {
          "de": "Danke, dass du auch Wasser für mich mitgebracht hast.",
          "ja": "あたしの分の水も持ってきてくれてありがとう。",
          "en": "Thank you for bringing water for me too."
        },
        "tags": [
          "freundlich",
          "aufmerksam"
        ],
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "lukas": {
              "trust": 2,
              "affection": 1
            }
          },
          "flags": {
            "noticed_lukas_care": true
          }
        },
        "feedback": {
          "de": "Du bemerkst eine kleine praktische Aufmerksamkeit.",
          "ja": "小さな実用的な気遣いに気づいた。",
          "en": "You notice a small practical gesture."
        },
        "next": "c2_l003"
      },
      {
        "id": "c2_l002_c",
        "text": {
          "de": "Wie lange willst du heute gehen?",
          "ja": "今日はどれくらい歩くつもり？",
          "en": "How long do you want to walk today?"
        },
        "tags": [
          "direkt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "lukas": {
              "trust": 2
            }
          },
          "flags": {
            "clarified_walk_length": true
          }
        },
        "feedback": {
          "de": "Du klärst praktische Erwartungen direkt.",
          "ja": "実用的な条件を直接確認した。",
          "en": "You clarify practical expectations directly."
        },
        "next": "c2_l003"
      }
    ]
  },
  {
    "id": "c2_l003",
    "chapter": 2,
    "location": "alte_donau_bench",
    "speaker": "lukas",
    "text": {
      "de": "Ich mag Orte, an denen niemand etwas von mir will. An der Universität muss ich erklären, zu Hause muss ich organisieren, aber hier kann ich einfach sitzen.",
      "ja": "誰も僕に何かを求めない場所が好きなんだ。大学では説明しなきゃならないし、家ではいろいろ段取りしなきゃならない。でもここでは、ただ座っていられる。",
      "en": "I like places where nobody wants anything from me. At the university, I have to explain things, at home I have to organize things, but here I can simply sit."
    },
    "vocabularyIds": [
      "etwas_von_jemandem_wollen",
      "organisieren",
      "einfach_sitzen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„An denen“ bezieht sich auf das Pluralwort „Orte“.",
        "ja": "「an denen」は複数形の「Orte」を受ける。",
        "en": "“An denen” refers to the plural noun “Orte.”"
      },
      "naturalness": {
        "de": "„Niemand will etwas von mir“ kann bedeuten, dass niemand Erwartungen oder Forderungen hat.",
        "ja": "「Niemand will etwas von mir」は、誰からも期待や要求を向けられないという意味にもなる。",
        "en": "“Nobody wants anything from me” can mean that nobody has expectations or demands."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_l003_a",
        "text": {
          "de": "Das verstehe ich. Ich brauche auch Orte, an denen ich keine Rolle spielen muss.",
          "ja": "分かる。あたしも、何かの役割を演じなくていい場所が必要。",
          "en": "I understand that. I also need places where I do not have to play a role."
        },
        "tags": [
          "empathisch",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "empathie": 2
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "trust": 3,
              "compatibility": 2
            }
          },
          "flags": {
            "shared_need_for_rest": true
          }
        },
        "feedback": {
          "de": "Du teilst etwas Persönliches, ohne das Gespräch zu übernehmen.",
          "ja": "会話を奪わずに、自分のことも少し共有した。",
          "en": "You share something personal without taking over the conversation."
        },
        "next": "c2_l004"
      },
      {
        "id": "c2_l003_b",
        "text": {
          "de": "Dann verstehe ich nicht, warum du noch zusätzlich Menschen einlädst.",
          "ja": "それなら、どうしてさらに人を誘うのか分からない。",
          "en": "Then I do not understand why you invite additional people."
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
            "lukas": {
              "trust": 2,
              "tension": 2
            }
          },
          "flags": {
            "challenged_lukas_solitude": true
          }
        },
        "feedback": {
          "de": "Du bemerkst einen Widerspruch und sprichst ihn offen an.",
          "ja": "矛盾に気づき、率直に指摘した。",
          "en": "You notice a contradiction and address it openly."
        },
        "next": "c2_l004"
      },
      {
        "id": "c2_l003_c",
        "text": {
          "de": "Für mich wäre das auf Dauer zu ruhig.",
          "ja": "あたしには、長期的には静かすぎる。",
          "en": "For me, that would be too quiet in the long term."
        },
        "tags": [
          "ehrlich",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "direktheit": 1
          },
          "characters": {
            "lukas": {
              "trust": 2,
              "compatibility": -1,
              "tension": 1
            }
          },
          "flags": {
            "said_lukas_life_too_quiet": true
          }
        },
        "feedback": {
          "de": "Du erkennst an, dass ein schöner Moment nicht automatisch zu deinem ganzen Leben passt.",
          "ja": "心地よい一瞬が、そのまま自分の人生全体に合うとは限らないと示した。",
          "en": "You recognize that a pleasant moment does not automatically fit your whole life."
        },
        "next": "c2_l004"
      }
    ]
  },
  {
    "id": "c2_l004",
    "chapter": 2,
    "location": "alte_donau_cafe",
    "speaker": "lukas",
    "text": {
      "de": "Ich habe dich eingeladen, weil ich mich beim Kurs gern mit dir unterhalten habe. Ich suche nichts Oberflächliches, aber ich möchte auch nichts versprechen, bevor wir uns kennen.",
      "ja": "講座で君と話すのが楽しかったから誘ったんだ。表面的な関係は求めていない。でも、まだお互いを知らないうちから何かを約束したくもない。",
      "en": "I invited you because I enjoyed talking with you during the course. I am not looking for anything superficial, but I also do not want to promise anything before we know each other."
    },
    "vocabularyIds": [
      "oberflaechlich",
      "etwas_versprechen",
      "bevor"
    ],
    "learningNotes": {
      "grammar": {
        "de": "Nach „bevor“ steht das Verb am Ende.",
        "ja": "「bevor」の副文では動詞が最後に来る。",
        "en": "After “bevor,” the verb goes to the end."
      },
      "naturalness": {
        "de": "„Nichts Oberflächliches suchen“ bedeutet, eine ernstere Verbindung zu wollen.",
        "ja": "「nichts Oberflächliches suchen」は、表面的ではない真剣な関係を望むという意味。",
        "en": "“Not looking for anything superficial” means wanting a more serious connection."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_l004_a",
        "text": {
          "de": "Das passt zu mir. Ich möchte Klarheit, aber keine falschen Versprechen.",
          "ja": "それはあたしにも合う。明確さは欲しいけど、嘘っぽい約束はいらない。",
          "en": "That suits me. I want clarity, but no false promises."
        },
        "tags": [
          "direkt",
          "ausgewogen"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 3,
              "affection": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "agreed_on_serious_without_promise": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest zwischen Klarheit und voreiligen Versprechen.",
          "ja": "明確さと、早すぎる約束を区別した。",
          "en": "You distinguish between clarity and premature promises."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_l004_b",
        "text": {
          "de": "Ich suche eigentlich einen Ehemann und keinen Freund.",
          "ja": "実は、あたしは彼氏じゃなくて夫を探してる。",
          "en": "Actually, I am looking for a husband, not a boyfriend."
        },
        "tags": [
          "sehr_direkt",
          "ernst",
          "hidden"
        ],
        "effects": {
          "player": {
            "direktheit": 5,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 4,
              "affection": 2,
              "tension": 3,
              "compatibility": 2
            }
          },
          "flags": {
            "husband_not_boyfriend_statement": true
          }
        },
        "feedback": {
          "de": "Die Aussage ist extrem direkt. Sie erklärt aber sofort, welches Ziel du hast.",
          "ja": "極端に率直だが、何を求めているかは即座に伝わる。",
          "en": "The statement is extremely direct, but it immediately explains your goal."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_l004_c",
        "text": {
          "de": "Ich möchte im Moment weder eine Beziehung noch ein Versprechen. Ich möchte nur sehen, ob wir gern Zeit miteinander verbringen.",
          "ja": "今は関係も約束も求めてない。ただ、一緒にいて楽しいかを見たい。",
          "en": "At the moment, I want neither a relationship nor a promise. I only want to see whether we enjoy spending time together."
        },
        "tags": [
          "vorsichtig",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 3,
              "affection": 1
            }
          },
          "flags": {
            "kept_lukas_slow": true
          }
        },
        "feedback": {
          "de": "Du definierst klar, was du im Moment möchtest und was nicht.",
          "ja": "今ほしいものと、ほしくないものを明確にした。",
          "en": "You clearly define what you want and do not want at the moment."
        },
        "next": "c2_s900"
      }
    ]
  },
  {
    "id": "c2_m001",
    "chapter": 2,
    "location": "phone_search",
    "speaker": "narrator",
    "text": {
      "de": "Du findest Michaels Veranstaltung auf einer kleinen Kulturseite. Das Konzert findet in einer alten Werkhalle im 15. Bezirk statt. Der Eintritt ist frei, aber man soll sich anmelden.",
      "ja": "君は小さな文化情報サイトでMichaelのイベントを見つける。コンサートは15区の古い作業場で開かれる。入場は無料だが、事前登録が必要らしい。",
      "en": "You find Michael's event on a small cultural website. The concert is taking place in an old workshop hall in the 15th district. Admission is free, but visitors are supposed to register."
    },
    "vocabularyIds": [
      "der_eintritt",
      "sich_anmelden",
      "stattfinden"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Stattfinden“ ist ein trennbares Verb: Das Konzert findet statt.",
        "ja": "「stattfinden」は分離動詞で、「Das Konzert findet statt」のように使う。",
        "en": "“Stattfinden” is a separable verb: “Das Konzert findet statt.”"
      },
      "naturalness": {
        "de": "„Der Eintritt ist frei“ bedeutet, dass man nichts bezahlen muss.",
        "ja": "「Der Eintritt ist frei」は入場無料という意味。",
        "en": "“Der Eintritt ist frei” means admission is free."
      },
      "austrianUsage": {
        "de": "„Sich anmelden“ wird auch in Österreich häufig für Veranstaltungen verwendet.",
        "ja": "オーストリアでもイベント登録に「sich anmelden」をよく使う。",
        "en": "“Sich anmelden” is also commonly used in Austria for events."
      }
    },
    "choices": [
      {
        "id": "c2_m001_a",
        "text": {
          "de": "Ich melde mich an und schreibe Michael nichts.",
          "ja": "登録だけして、Michaelには何も連絡しない。",
          "en": "I register and do not write anything to Michael."
        },
        "tags": [
          "unabhaengig",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "trust": 1
            }
          },
          "flags": {
            "attended_michael_without_notice": true
          }
        },
        "feedback": {
          "de": "Du gehst wegen der Veranstaltung und nicht nur wegen Michael.",
          "ja": "Michaelだけでなく、イベントそのものを目的に参加する。",
          "en": "You attend because of the event, not only because of Michael."
        },
        "next": "c2_m002"
      },
      {
        "id": "c2_m001_b",
        "text": {
          "de": "Ich schreibe Michael: „Ich komme am Freitag. Hast du danach Zeit?“",
          "ja": "Michaelに「金曜日に行くよ。そのあと時間ある？」と書く。",
          "en": "I write to Michael: “I am coming on Friday. Do you have time afterward?”"
        },
        "tags": [
          "direkt",
          "interessiert"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "michael": {
              "affection": 3,
              "trust": 2
            }
          },
          "flags": {
            "asked_michael_after_concert": true
          }
        },
        "feedback": {
          "de": "Du zeigst deutlich, dass du auch persönlich Zeit mit ihm verbringen möchtest.",
          "ja": "イベントだけでなく、個人的にも彼と時間を過ごしたいと明確に示した。",
          "en": "You clearly show that you also want to spend personal time with him."
        },
        "next": "c2_m002"
      },
      {
        "id": "c2_m001_c",
        "text": {
          "de": "Ich frage, ob ich jemanden mitbringen kann.",
          "ja": "誰かを連れて行ってもいいか尋ねる。",
          "en": "I ask whether I can bring someone."
        },
        "tags": [
          "vorsichtig",
          "neutral"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 2,
              "tension": 1
            }
          },
          "flags": {
            "asked_to_bring_friend": true
          }
        },
        "feedback": {
          "de": "Du hältst die Situation zunächst sozial und offen.",
          "ja": "最初は社交的で開かれた状況に保った。",
          "en": "You keep the situation social and open at first."
        },
        "next": "c2_m002"
      }
    ]
  },
  {
    "id": "c2_m002",
    "chapter": 2,
    "location": "concert_hall",
    "speaker": "narrator",
    "text": {
      "de": "Am Freitagabend ist die alte Halle voller Stimmen, Kabel und halb fertiger Getränke. Michael läuft zwischen der Bühne und dem Eingang hin und her. Als er dich sieht, bleibt er sofort stehen.",
      "ja": "金曜日の夜、古いホールは話し声、ケーブル、飲みかけの飲み物でいっぱいだ。Michaelはステージと入口の間を行き来している。君を見つけると、すぐに立ち止まる。",
      "en": "On Friday evening, the old hall is full of voices, cables, and half-finished drinks. Michael walks back and forth between the stage and the entrance. When he sees you, he stops immediately."
    },
    "vocabularyIds": [
      "hin_und_her",
      "halb_fertig",
      "die_buehne"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Als er dich sieht“ beschreibt einen einmaligen Moment.",
        "ja": "「Als er dich sieht」は、一度だけ起きる瞬間を表している。",
        "en": "“Als er dich sieht” describes a one-time moment."
      },
      "naturalness": {
        "de": "„Hin und her laufen“ bedeutet, sich wiederholt zwischen zwei Orten zu bewegen.",
        "ja": "「hin und her laufen」は、二つの場所を何度も行き来すること。",
        "en": "“Hin und her laufen” means repeatedly moving between two places."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_m002_a",
        "text": {
          "de": "Du siehst beschäftigt aus. Ich kann mich erst einmal allein umsehen.",
          "ja": "忙しそうだね。まずは一人で見て回るよ。",
          "en": "You look busy. I can look around by myself for now."
        },
        "tags": [
          "unabhaengig",
          "aufmerksam"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "affection": 1
            }
          },
          "flags": {
            "gave_michael_space_at_work": true
          }
        },
        "feedback": {
          "de": "Du respektierst, dass Michael gerade arbeitet.",
          "ja": "Michaelが仕事中であることを尊重した。",
          "en": "You respect that Michael is working."
        },
        "next": "c2_m003"
      },
      {
        "id": "c2_m002_b",
        "text": {
          "de": "Ich bin gekommen, wie angekündigt.",
          "ja": "予告どおり来たよ。",
          "en": "I came, as announced."
        },
        "tags": [
          "direkt",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "michael": {
              "affection": 2
            }
          },
          "flags": {
            "announced_arrival_to_michael": true
          }
        },
        "feedback": {
          "de": "Die Antwort wirkt locker und selbstbewusst.",
          "ja": "軽くて自信のある返答。",
          "en": "The reply sounds relaxed and confident."
        },
        "next": "c2_m003"
      },
      {
        "id": "c2_m002_c",
        "text": {
          "de": "Ist das hier immer so chaotisch?",
          "ja": "ここ、いつもこんなに混沌としてるの？",
          "en": "Is it always this chaotic here?"
        },
        "tags": [
          "direkt",
          "kritisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "trust": 1,
              "tension": 1
            }
          },
          "flags": {
            "commented_on_event_chaos": true
          }
        },
        "feedback": {
          "de": "Die Frage ist ehrlich, kann aber wie Kritik an seiner Arbeit klingen.",
          "ja": "正直な質問だが、彼の仕事への批判にも聞こえる。",
          "en": "The question is honest, but it can sound like criticism of his work."
        },
        "next": "c2_m003"
      }
    ]
  },
  {
    "id": "c2_m003",
    "chapter": 2,
    "location": "concert_backyard",
    "speaker": "michael",
    "text": {
      "de": "Ich mag diese Momente kurz vor dem Anfang. Alles ist fast fertig, alle sind nervös, und trotzdem kann noch alles schiefgehen.",
      "ja": "始まる直前のこの瞬間が好きなんだ。ほとんど準備は終わっていて、みんな緊張してる。それでも、まだ全部失敗する可能性がある。",
      "en": "I like these moments shortly before the beginning. Everything is almost ready, everyone is nervous, and still everything can go wrong."
    },
    "vocabularyIds": [
      "schiefgehen",
      "nervoes",
      "kurz_vor_dem_anfang"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Kann schiefgehen“ beschreibt eine Möglichkeit.",
        "ja": "「kann schiefgehen」は、失敗する可能性を表す。",
        "en": "“Kann schiefgehen” describes a possibility."
      },
      "naturalness": {
        "de": "„Etwas geht schief“ bedeutet, dass etwas nicht wie geplant funktioniert.",
        "ja": "「etwas geht schief」は、計画どおりにいかないという意味。",
        "en": "“Etwas geht schief” means something does not go as planned."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_m003_a",
        "text": {
          "de": "Du magst also kontrolliertes Chaos.",
          "ja": "つまり、制御された混沌が好きなんだね。",
          "en": "So you like controlled chaos."
        },
        "tags": [
          "humorvoll",
          "beobachtend"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "michael": {
              "affection": 3,
              "compatibility": 1
            }
          },
          "flags": {
            "called_michael_controlled_chaos": true
          }
        },
        "feedback": {
          "de": "Du fasst seinen Lebensstil in einem kurzen Bild zusammen.",
          "ja": "彼の生活スタイルを短い比喩で表した。",
          "en": "You summarize his lifestyle with a short image."
        },
        "next": "c2_m004"
      },
      {
        "id": "c2_m003_b",
        "text": {
          "de": "Mich würde das auf Dauer erschöpfen.",
          "ja": "あたしなら、長く続くと疲れると思う。",
          "en": "That would exhaust me in the long term."
        },
        "tags": [
          "ehrlich",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "trust": 2,
              "compatibility": -1
            }
          },
          "flags": {
            "said_michael_lifestyle_exhausting": true
          }
        },
        "feedback": {
          "de": "Du unterscheidest klar zwischen interessant und passend.",
          "ja": "面白いことと、自分に合うことを区別した。",
          "en": "You clearly distinguish between interesting and suitable."
        },
        "next": "c2_m004"
      },
      {
        "id": "c2_m003_c",
        "text": {
          "de": "Ich mag Situationen, in denen noch nicht alles entschieden ist.",
          "ja": "まだ全部が決まっていない状況は好き。",
          "en": "I like situations in which not everything has been decided yet."
        },
        "tags": [
          "offen",
          "romantisch"
        ],
        "effects": {
          "player": {
            "romantik": 2,
            "neugier": 1
          },
          "characters": {
            "michael": {
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "likes_open_situations": true
          }
        },
        "feedback": {
          "de": "Die Aussage passt zu Michaels spontaner Art.",
          "ja": "Michaelの即興的な性格とよく合う返答。",
          "en": "The statement fits Michael's spontaneous nature."
        },
        "next": "c2_m004"
      }
    ]
  },
  {
    "id": "c2_m004",
    "chapter": 2,
    "location": "concert_exit",
    "speaker": "michael",
    "text": {
      "de": "Ich finde es gut, dass du gekommen bist. Ich wollte dich nicht nur als Teilnehmerin aus dem Deutschkurs sehen.",
      "ja": "来てくれてよかった。君をドイツ語講座の参加者としてだけ見ていたわけじゃない。",
      "en": "I am glad you came. I did not want to see you only as a participant from the German class."
    },
    "vocabularyIds": [
      "die_teilnehmerin",
      "nicht_nur",
      "ich_finde_es_gut"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Dass du gekommen bist“ ist ein Nebensatz im Perfekt.",
        "ja": "「dass du gekommen bist」は完了形の副文。",
        "en": "“Dass du gekommen bist” is a subordinate clause in the present perfect."
      },
      "naturalness": {
        "de": "„Ich finde es gut, dass ...“ ist eine natürliche Form, Freude oder Zustimmung auszudrücken.",
        "ja": "「Ich finde es gut, dass ...」は、喜びや賛成を自然に表す言い方。",
        "en": "“Ich finde es gut, dass ...” is a natural way to express pleasure or approval."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_m004_a",
        "text": {
          "de": "Gut. Ich sehe dich auch nicht nur als Kurskontakt.",
          "ja": "よかった。あたしも、あなたを講座の知り合いとしてだけ見てない。",
          "en": "Good. I also do not see you only as someone from the course."
        },
        "tags": [
          "direkt",
          "romantisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "romantik": 2
          },
          "characters": {
            "michael": {
              "affection": 4,
              "trust": 2
            }
          },
          "flags": {
            "returned_michael_interest": true
          }
        },
        "feedback": {
          "de": "Du erwiderst sein Interesse deutlich.",
          "ja": "彼の関心に、はっきり応えた。",
          "en": "You clearly return his interest."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_m004_b",
        "text": {
          "de": "Ich mag dich, aber ich brauche einen verlässlichen Platz im Leben eines Menschen.",
          "ja": "あなたのことは好き。でも、誰かの人生の中で安定した居場所が必要。",
          "en": "I like you, but I need a reliable place in another person's life."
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
              "compatibility": 1
            }
          },
          "flags": {
            "asked_michael_for_reliability": true
          }
        },
        "feedback": {
          "de": "Du sagst klar, dass Interesse allein für dich nicht reicht.",
          "ja": "好意だけでは足りないと、明確に伝えた。",
          "en": "You clearly say that interest alone is not enough for you."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_m004_c",
        "text": {
          "de": "Das freut mich. Aber heute möchte ich erst einmal nur das Konzert genießen.",
          "ja": "それは嬉しい。でも今日は、まずコンサートを楽しみたい。",
          "en": "That makes me happy. But today, I first just want to enjoy the concert."
        },
        "tags": [
          "vorsichtig",
          "freundlich"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 3,
              "affection": 1
            }
          },
          "flags": {
            "kept_michael_slow": true
          }
        },
        "feedback": {
          "de": "Du nimmst sein Interesse positiv auf, ohne den Abend sofort zu definieren.",
          "ja": "彼の関心を前向きに受け止めつつ、その夜をすぐ恋愛に定義しなかった。",
          "en": "You receive his interest positively without immediately defining the evening."
        },
        "next": "c2_s900"
      }
    ]
  },
  {
    "id": "c2_solo001",
    "chapter": 2,
    "location": "library",
    "speaker": "narrator",
    "text": {
      "de": "Du verbringst den Nachmittag allein in der Bibliothek. Zwischen zwei Büchern über Wien findest du einen kleinen Ausstellungskatalog und ein Programm für ein Konzert im 15. Bezirk.",
      "ja": "君は午後を一人で図書館で過ごす。ウィーンについての本二冊の間から、小さな展覧会カタログと15区のコンサート案内を見つける。",
      "en": "You spend the afternoon alone in the library. Between two books about Vienna, you find a small exhibition catalogue and a program for a concert in the 15th district."
    },
    "vocabularyIds": [
      "der_ausstellungskatalog",
      "verbringen",
      "zwischen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Zwischen zwei Büchern“ steht im Dativ, weil es um einen Ort geht.",
        "ja": "「zwischen zwei Büchern」は場所を表すので3格。",
        "en": "“Zwischen zwei Büchern” uses the dative because it describes a location."
      },
      "naturalness": {
        "de": "„Zeit allein verbringen“ ist eine neutrale und häufige Formulierung.",
        "ja": "「Zeit allein verbringen」は、一人で時間を過ごすという中立的で自然な表現。",
        "en": "“Zeit allein verbringen” is a neutral and common phrase."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_solo001_a",
        "text": {
          "de": "Ich nehme den Ausstellungskatalog mit.",
          "ja": "展覧会カタログを持っていく。",
          "en": "I take the exhibition catalogue with me."
        },
        "tags": [
          "elias_interest",
          "solo"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "affection": 1
            }
          },
          "flags": {
            "solo_interest": "elias"
          }
        },
        "feedback": {
          "de": "Du näherst dich Elias' Welt auf deine eigene Weise.",
          "ja": "Eliasの世界へ、自分のやり方で近づいた。",
          "en": "You approach Elias's world in your own way."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_solo001_b",
        "text": {
          "de": "Ich suche ein Buch über die Alte Donau.",
          "ja": "アルテ・ドナウについての本を探す。",
          "en": "I look for a book about the Alte Donau."
        },
        "tags": [
          "lukas_interest",
          "solo"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "affection": 1
            }
          },
          "flags": {
            "solo_interest": "lukas"
          }
        },
        "feedback": {
          "de": "Du interessierst dich für den Ort, ohne sofort eine Verabredung daraus zu machen.",
          "ja": "すぐ約束に変えず、場所そのものに関心を向けた。",
          "en": "You become interested in the place without immediately turning it into a date."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_solo001_c",
        "text": {
          "de": "Ich fotografiere das Konzertprogramm.",
          "ja": "コンサート案内を写真に撮る。",
          "en": "I photograph the concert program."
        },
        "tags": [
          "michael_interest",
          "solo"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "affection": 1
            }
          },
          "flags": {
            "solo_interest": "michael"
          }
        },
        "feedback": {
          "de": "Du hältst dir eine Möglichkeit offen.",
          "ja": "選択肢を一つ残した。",
          "en": "You keep an option open."
        },
        "next": "c2_s900"
      },
      {
        "id": "c2_solo001_d",
        "text": {
          "de": "Ich lege beides zurück und lese mein eigenes Buch.",
          "ja": "両方戻して、自分の本を読む。",
          "en": "I put both back and read my own book."
        },
        "tags": [
          "unabhaengig",
          "solo"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "solo_interest": "none"
          }
        },
        "feedback": {
          "de": "Nicht jede Geschichte muss sofort weitergehen.",
          "ja": "すべての物語を、すぐ先へ進める必要はない。",
          "en": "Not every story has to continue immediately."
        },
        "next": "c2_s900"
      }
    ]
  },
  {
    "id": "c2_s900",
    "chapter": 2,
    "location": "home_evening",
    "speaker": "narrator",
    "text": {
      "de": "Am Abend denkst du über den Tag nach. Eine Einladung hat noch nichts entschieden. Trotzdem weißt du jetzt etwas mehr darüber, welche Art von Nähe du möchtest und welche nicht.",
      "ja": "夜、君は今日のことを振り返る。誘い一つで何かが決まったわけではない。それでも、自分がどんな親密さを望み、どんなものは望まないのか、少し分かってきた。",
      "en": "In the evening, you think about the day. One invitation has not decided anything yet. Still, you now know a little more about what kind of closeness you want and what kind you do not."
    },
    "vocabularyIds": [
      "ueber_etwas_nachdenken",
      "die_naehe",
      "noch_nichts_entscheiden"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Welche Art von Nähe du möchtest“ ist eine indirekte Frage.",
        "ja": "「welche Art von Nähe du möchtest」は間接疑問文。",
        "en": "“Welche Art von Nähe du möchtest” is an indirect question."
      },
      "naturalness": {
        "de": "„Über den Tag nachdenken“ bedeutet, die Ereignisse später noch einmal innerlich zu prüfen.",
        "ja": "「über den Tag nachdenken」は、一日の出来事をあとで振り返ること。",
        "en": "“Über den Tag nachdenken” means reflecting on the day's events."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c2_s900_a",
        "text": {
          "de": "Ich möchte jemanden weiter kennenlernen, aber ohne meine eigenen Pläne zu vergessen.",
          "ja": "誰かをもっと知りたい。でも、自分の計画を忘れたくはない。",
          "en": "I want to get to know someone better, but without forgetting my own plans."
        },
        "tags": [
          "ausgewogen",
          "unabhaengig"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2,
            "empathie": 1
          },
          "characters": {},
          "flags": {
            "chapter2_outlook": "balanced",
            "chapter2_complete": true
          }
        },
        "feedback": {
          "de": "Du lässt Nähe zu, ohne dein eigenes Leben aufzugeben.",
          "ja": "自分の人生を手放さず、親密さを受け入れる姿勢。",
          "en": "You allow closeness without giving up your own life."
        },
        "next": "chapter_2_end"
      },
      {
        "id": "c2_s900_b",
        "text": {
          "de": "Ich möchte früh wissen, ob jemand eine ernsthafte Beziehung will.",
          "ja": "相手が真剣な関係を望んでいるか、早めに知りたい。",
          "en": "I want to know early whether someone wants a serious relationship."
        },
        "tags": [
          "direkt",
          "ernst"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {},
          "flags": {
            "chapter2_outlook": "serious",
            "chapter2_complete": true
          }
        },
        "feedback": {
          "de": "Du willst keine lange Phase voller unklarer Signale.",
          "ja": "曖昧な合図だらけの長い期間は望んでいない。",
          "en": "You do not want a long period full of unclear signals."
        },
        "next": "chapter_2_end"
      },
      {
        "id": "c2_s900_c",
        "text": {
          "de": "Ich möchte im Moment vor allem interessante Menschen und Orte kennenlernen.",
          "ja": "今は何より、面白い人や場所を知りたい。",
          "en": "At the moment, I mainly want to get to know interesting people and places."
        },
        "tags": [
          "offen",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 3
          },
          "characters": {},
          "flags": {
            "chapter2_outlook": "open",
            "chapter2_complete": true
          }
        },
        "feedback": {
          "de": "Du hältst die Entwicklung bewusst offen.",
          "ja": "今後の展開を、意識的に開いたままにした。",
          "en": "You deliberately keep the future open."
        },
        "next": "chapter_2_end"
      },
      {
        "id": "c2_s900_d",
        "text": {
          "de": "Vielleicht brauche ich gerade gar keine Beziehung.",
          "ja": "もしかすると、今は関係そのものが必要じゃないのかもしれない。",
          "en": "Perhaps I do not need a relationship at all right now."
        },
        "tags": [
          "unabhaengig",
          "nachdenklich"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 3
          },
          "characters": {},
          "flags": {
            "chapter2_outlook": "solo",
            "chapter2_complete": true
          }
        },
        "feedback": {
          "de": "Auch diese Möglichkeit bleibt ein gültiger Weg.",
          "ja": "その選択も、正当な道として残る。",
          "en": "This option also remains a valid path."
        },
        "next": "chapter_2_end"
      }
    ]
  },
  {
    "id": "chapter_2_end",
    "chapter": 2,
    "location": "chapter_end",
    "speaker": "system",
    "text": {
      "de": "Kapitel 2 abgeschlossen: Eine Einladung ist keine Entscheidung",
      "ja": "第2章終了：誘いは決断ではない",
      "en": "Chapter 2 completed: An Invitation Is Not a Decision"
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
        "id": "chapter_2_end_to_chapter_3",
        "text": {
          "de": "Weiter zu Kapitel 3.",
          "ja": "第3章へ進む。",
          "en": "Continue to chapter 3."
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
          "de": "Kapitel 3 beginnt.",
          "ja": "第3章が始まります。",
          "en": "Chapter 3 begins."
        },
        "next": "c3_s001"
      }
    ],
    "end": false
  }
];
})();
