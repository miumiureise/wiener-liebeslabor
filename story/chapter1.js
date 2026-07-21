(function () {
  "use strict";

  window.StoryChapters = window.StoryChapters || {};
  window.StoryChapters[1] = [
  {
    "id": "c1_s001",
    "chapter": 1,
    "location": "wasserpark_entrance",
    "speaker": "narrator",
    "text": {
      "de": "Es ist kurz vor neun Uhr. Im Wasserpark stehen mehrere Stühle im Schatten der Bäume. Auf einem kleinen Schild steht: „Deutsch im Park – Niveau B1“.",
      "ja": "9時少し前。Wasserparkでは、木陰にいくつかの椅子が並んでいる。小さな看板には「公園でドイツ語―B1レベル」と書かれている。",
      "en": "It is shortly before nine. Several chairs stand in the shade of the trees in the Wasserpark. A small sign reads: “German in the Park – Level B1.”"
    },
    "vocabularyIds": [
      "kurz_vor",
      "der_schatten",
      "das_schild",
      "das_niveau"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Kurz vor neun“ bedeutet wenige Minuten vor neun Uhr.",
        "ja": "「kurz vor neun」は、9時の少し前という意味。",
        "en": "“Kurz vor neun” means a few minutes before nine."
      },
      "naturalness": {
        "de": "Diese Zeitangabe ist im Alltag sehr üblich.",
        "ja": "日常会話でよく使われる時刻表現。",
        "en": "This way of telling time is very common in everyday speech."
      },
      "austrianUsage": {
        "de": "In Österreich sagt man genauso „kurz vor neun“.",
        "ja": "オーストリアでも同じように「kurz vor neun」と言う。",
        "en": "The same expression is used in Austria."
      }
    },
    "choices": [
      {
        "id": "c1_s001_a",
        "text": {
          "de": "Ich setze mich gleich zu den anderen.",
          "ja": "すぐにほかの参加者のところへ座る。",
          "en": "I sit down with the others right away."
        },
        "tags": [
          "offen",
          "direkt"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "direktheit": 1
          },
          "characters": {},
          "flags": {
            "arrived_confidently": true
          }
        },
        "feedback": {
          "de": "Du gehst offen auf die Gruppe zu.",
          "ja": "積極的にグループへ入っていった。",
          "en": "You approach the group openly."
        },
        "next": "c1_s002"
      },
      {
        "id": "c1_s001_b",
        "text": {
          "de": "Ich sehe mich zuerst in Ruhe um.",
          "ja": "まずは落ち着いて周囲を見る。",
          "en": "I look around calmly first."
        },
        "tags": [
          "vorsichtig",
          "neutral"
        ],
        "effects": {
          "player": {
            "neugier": 1,
            "unabhaengigkeit": 1
          },
          "characters": {},
          "flags": {
            "observed_group_first": true
          }
        },
        "feedback": {
          "de": "Du möchtest zuerst verstehen, wie die Gruppe funktioniert.",
          "ja": "まずグループの雰囲気を理解しようとした。",
          "en": "You first want to understand how the group works."
        },
        "next": "c1_s002"
      },
      {
        "id": "c1_s001_c",
        "text": {
          "de": "Ich überlege kurz, ob ich wieder nach Hause fahre.",
          "ja": "一瞬、家へ帰ろうか考える。",
          "en": "For a moment, I consider going home again."
        },
        "tags": [
          "humorvoll",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {},
          "flags": {
            "considered_leaving": true
          }
        },
        "feedback": {
          "de": "Neue Gruppen kosten manchmal Überwindung.",
          "ja": "新しいグループに入るには、少し勇気がいることもある。",
          "en": "Joining a new group sometimes takes courage."
        },
        "next": "c1_s002"
      }
    ]
  },
  {
    "id": "c1_s002",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "teacher",
    "text": {
      "de": "Guten Morgen! Bitte setzt euch in einen Kreis. Heute sprechen wir über das Leben in Wien und über Orte, an denen wir uns wohlfühlen.",
      "ja": "おはようございます。輪になって座ってください。今日はウィーンでの生活と、自分が心地よく感じる場所について話します。",
      "en": "Good morning! Please sit in a circle. Today we will talk about life in Vienna and about places where we feel comfortable."
    },
    "vocabularyIds": [
      "der_kreis",
      "sich_wohlfuehlen",
      "der_ort"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„An denen“ bezieht sich auf das Pluralwort „Orte“.",
        "ja": "「an denen」は複数形の「Orte」を受ける関係代名詞。",
        "en": "“An denen” refers back to the plural noun “Orte.”"
      },
      "naturalness": {
        "de": "„Sich wohlfühlen“ ist eine sehr nützliche Formulierung für persönliche Vorlieben.",
        "ja": "「sich wohlfühlen」は、自分の好みや居心地を話すときに便利な表現。",
        "en": "“Sich wohlfühlen” is very useful for talking about personal preferences."
      },
      "austrianUsage": {
        "de": "Diese Formulierung ist auch in Österreich ganz normal.",
        "ja": "この表現はオーストリアでも普通に使われる。",
        "en": "This expression is completely normal in Austria as well."
      }
    },
    "choices": [
      {
        "id": "c1_s002_a",
        "text": {
          "de": "Ich setze mich neben den ruhigen Mann mit dem Notizbuch.",
          "ja": "ノートを持った静かな男性の隣に座る。",
          "en": "I sit next to the quiet man with the notebook."
        },
        "tags": [
          "neugierig",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "elias": {
              "affection": 1,
              "trust": 1
            }
          },
          "flags": {
            "sat_next_to_elias": true
          }
        },
        "feedback": {
          "de": "Der Mann bemerkt dich und nickt freundlich.",
          "ja": "男性は君に気づき、穏やかにうなずいた。",
          "en": "The man notices you and gives you a friendly nod."
        },
        "next": "c1_s003"
      },
      {
        "id": "c1_s002_b",
        "text": {
          "de": "Ich setze mich neben den Mann, der gerade mit allen redet.",
          "ja": "みんなと話している男性の隣に座る。",
          "en": "I sit next to the man who is talking to everyone."
        },
        "tags": [
          "offen",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "michael": {
              "affection": 1,
              "trust": 1
            }
          },
          "flags": {
            "sat_next_to_michael": true
          }
        },
        "feedback": {
          "de": "Der Mann macht sofort Platz für dich.",
          "ja": "男性はすぐに君のために場所を空けた。",
          "en": "The man immediately makes room for you."
        },
        "next": "c1_s003"
      },
      {
        "id": "c1_s002_c",
        "text": {
          "de": "Ich setze mich an den Rand des Kreises.",
          "ja": "輪の端に座る。",
          "en": "I sit at the edge of the circle."
        },
        "tags": [
          "unabhaengig",
          "neutral"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "sat_at_edge": true
          }
        },
        "feedback": {
          "de": "Ein Mann mit einer grünen Trinkflasche setzt sich wenig später in deine Nähe.",
          "ja": "少しして、緑色の水筒を持った男性が近くに座った。",
          "en": "A man with a green water bottle sits near you a little later."
        },
        "next": "c1_s003"
      }
    ]
  },
  {
    "id": "c1_s003",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "teacher",
    "text": {
      "de": "Bitte stellt euch kurz vor. Sagt euren Namen, woher ihr kommt und warum ihr Deutsch lernt.",
      "ja": "短く自己紹介してください。名前、出身地、そしてなぜドイツ語を学んでいるのかを話してください。",
      "en": "Please introduce yourselves briefly. Say your name, where you come from, and why you are learning German."
    },
    "vocabularyIds": [
      "sich_vorstellen",
      "woher",
      "warum"
    ],
    "learningNotes": {
      "grammar": {
        "de": "Nach „sagen“ folgt hier eine indirekte Frage: „woher ihr kommt“.",
        "ja": "ここでは「sagen」の後に「woher ihr kommt」という間接疑問文が続く。",
        "en": "After “sagen,” an indirect question follows: “woher ihr kommt.”"
      },
      "naturalness": {
        "de": "Diese Aufgabe ist typisch für Sprachkurse.",
        "ja": "語学講座でよくある自己紹介課題。",
        "en": "This is a typical task in language classes."
      },
      "austrianUsage": {
        "de": "Keine besondere österreichische Variante.",
        "ja": "特別なオーストリア表現ではない。",
        "en": "There is no special Austrian variation here."
      }
    },
    "choices": [
      {
        "id": "c1_s003_a",
        "text": {
          "de": "Ich heiße {{playerName}}. Ich komme aus Japan und lerne Deutsch, weil ich in Wien studiere und hier selbstständig leben möchte.",
          "ja": "あたしは{{playerName}}。日本出身で、ウィーンで大学に通い、自立して暮らしたいからドイツ語を勉強している。",
          "en": "My name is {{playerName}}. I come from Japan and learn German because I study in Vienna and want to live independently here."
        },
        "tags": [
          "direkt",
          "klar"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 2
          },
          "characters": {
            "elias": {
              "trust": 1
            },
            "michael": {
              "trust": 1
            },
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "introduced_as_independent": true
          }
        },
        "feedback": {
          "de": "Die Antwort ist klar, natürlich und gut strukturiert.",
          "ja": "明確で自然、構成も分かりやすい自己紹介。",
          "en": "The answer is clear, natural, and well structured."
        },
        "next": "c1_s004"
      },
      {
        "id": "c1_s003_b",
        "text": {
          "de": "Ich bin {{playerName}} und komme aus Japan. Deutsch lerne ich, weil mein Alltag sonst unnötig kompliziert wäre.",
          "ja": "あたしは{{playerName}}で、日本から来た。ドイツ語を勉強しているのは、できないと日常生活が無駄に複雑になるから。",
          "en": "I am {{playerName}} and come from Japan. I learn German because otherwise my everyday life would be unnecessarily complicated."
        },
        "tags": [
          "humorvoll",
          "direkt"
        ],
        "effects": {
          "player": {
            "direktheit": 3,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "affection": 1
            },
            "michael": {
              "affection": 2
            },
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "introduced_with_dry_humor": true
          }
        },
        "feedback": {
          "de": "Die Antwort klingt trocken und humorvoll.",
          "ja": "ドライで少し皮肉のある自己紹介。",
          "en": "The answer sounds dry and humorous."
        },
        "next": "c1_s004"
      },
      {
        "id": "c1_s003_c",
        "text": {
          "de": "Ich heiße {{playerName}}. Ich komme aus Japan und möchte einfach besser mit verschiedenen Menschen sprechen können.",
          "ja": "あたしは{{playerName}}。日本出身で、いろいろな人ともっと上手に話せるようになりたい。",
          "en": "My name is {{playerName}}. I come from Japan and simply want to be able to speak better with different people."
        },
        "tags": [
          "freundlich",
          "offen"
        ],
        "effects": {
          "player": {
            "empathie": 2,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "trust": 1
            },
            "michael": {
              "trust": 1
            },
            "lukas": {
              "affection": 1
            }
          },
          "flags": {
            "introduced_as_social": true
          }
        },
        "feedback": {
          "de": "Die Antwort wirkt freundlich und offen.",
          "ja": "親しみやすく、開かれた印象の自己紹介。",
          "en": "The answer sounds friendly and open."
        },
        "next": "c1_s004"
      }
    ]
  },
  {
    "id": "c1_s004",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "elias",
    "text": {
      "de": "Ich heiße Elias. Ich komme aus Graz, lebe aber schon lange in Wien. Ich arbeite mit Ausstellungen und lerne hier eigentlich, klarer zu sprechen.",
      "ja": "僕はElias。グラーツ出身だけど、もう長くウィーンに住んでいる。展示関係の仕事をしていて、ここでは実は、もっと分かりやすく話す練習をしている。",
      "en": "My name is Elias. I come from Graz, but I have lived in Vienna for a long time. I work with exhibitions, and I am actually learning to speak more clearly here."
    },
    "vocabularyIds": [
      "die_ausstellung",
      "klarer",
      "eigentlich"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Schon lange“ beschreibt eine Handlung oder Situation, die seit längerer Zeit besteht.",
        "ja": "「schon lange」は、長い間続いている状況を表す。",
        "en": "“Schon lange” describes a situation that has existed for a long time."
      },
      "naturalness": {
        "de": "„Eigentlich“ kann eine kleine Korrektur oder unerwartete Information einleiten.",
        "ja": "「eigentlich」は、意外な情報や軽い訂正を導くときにも使える。",
        "en": "“Eigentlich” can introduce a correction or unexpected information."
      },
      "austrianUsage": {
        "de": "Graz liegt in der Steiermark.",
        "ja": "グラーツはシュタイアーマルク州にある。",
        "en": "Graz is located in Styria."
      }
    },
    "choices": [
      {
        "id": "c1_s004_a",
        "text": {
          "de": "Was genau machst du bei Ausstellungen?",
          "ja": "展示では具体的に何をしているの？",
          "en": "What exactly do you do with exhibitions?"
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
              "affection": 2,
              "trust": 1
            }
          },
          "flags": {
            "asked_elias_about_work": true
          }
        },
        "feedback": {
          "de": "Eine konkrete Frage zeigt echtes Interesse.",
          "ja": "具体的な質問は、本当に関心があることを示す。",
          "en": "A specific question shows genuine interest."
        },
        "next": "c1_s005"
      },
      {
        "id": "c1_s004_b",
        "text": {
          "de": "Du sprichst schon sehr klar.",
          "ja": "もう十分分かりやすく話してるよ。",
          "en": "You already speak very clearly."
        },
        "tags": [
          "freundlich",
          "romantisch"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "romantik": 1
          },
          "characters": {
            "elias": {
              "affection": 2
            }
          },
          "flags": {
            "complimented_elias": true
          }
        },
        "feedback": {
          "de": "Das Kompliment ist freundlich, aber noch nicht zu persönlich.",
          "ja": "親切だけど、まだ個人的すぎない褒め方。",
          "en": "The compliment is friendly without being too personal."
        },
        "next": "c1_s005"
      },
      {
        "id": "c1_s004_c",
        "text": {
          "de": "Interessant. Ich mag Museen, aber schlechte Ausstellungstexte machen mich aggressiv.",
          "ja": "面白いね。美術館は好きだけど、ひどい展示文を見ると腹が立つ。",
          "en": "Interesting. I like museums, but bad exhibition texts make me aggressive."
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
            "elias": {
              "affection": 3,
              "trust": 1
            }
          },
          "flags": {
            "criticized_exhibition_texts": true
          }
        },
        "feedback": {
          "de": "Die Formulierung ist bewusst etwas stark und humorvoll.",
          "ja": "少し強めの言い方を、冗談として使っている。",
          "en": "The wording is deliberately strong and humorous."
        },
        "next": "c1_s005"
      }
    ]
  },
  {
    "id": "c1_s005",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "elias",
    "text": {
      "de": "Dann haben wir schon ein gemeinsames Problem. Viele Texte erklären alles und sagen trotzdem nichts.",
      "ja": "それなら、もう共通の問題があるね。展示文の中には、全部説明しているのに何も言っていないものが多い。",
      "en": "Then we already have a problem in common. Many texts explain everything and still say nothing."
    },
    "vocabularyIds": [
      "gemeinsam",
      "trotzdem",
      "nichts_sagen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Trotzdem“ verbindet hier zwei Informationen, die nicht gut zusammenpassen.",
        "ja": "「trotzdem」は、矛盾する二つの情報をつなぐ。",
        "en": "“Trotzdem” connects two pieces of information that do not fit together logically."
      },
      "naturalness": {
        "de": "Die Aussage klingt trocken und leicht ironisch.",
        "ja": "ドライで少し皮肉のある言い方。",
        "en": "The statement sounds dry and slightly ironic."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c1_s005_a",
        "text": {
          "de": "Vielleicht sollten Ausstellungstexte öfter wie Gespräche klingen.",
          "ja": "展示文は、もっと会話みたいに書いたほうがいいのかも。",
          "en": "Perhaps exhibition texts should sound more like conversations."
        },
        "tags": [
          "nachdenklich",
          "kreativ"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "empathie": 1
          },
          "characters": {
            "elias": {
              "affection": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "shared_exhibition_idea": true
          }
        },
        "feedback": {
          "de": "Du entwickelst das Thema weiter, statt nur zuzustimmen.",
          "ja": "ただ同意するだけでなく、話題を発展させた。",
          "en": "You develop the topic instead of merely agreeing."
        },
        "next": "c1_s006"
      },
      {
        "id": "c1_s005_b",
        "text": {
          "de": "Oder man schreibt einfach weniger.",
          "ja": "あるいは、単純にもっと短く書けばいい。",
          "en": "Or people could simply write less."
        },
        "tags": [
          "direkt",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "direktheit": 2
          },
          "characters": {
            "elias": {
              "affection": 2
            }
          },
          "flags": {
            "preferred_short_texts": true
          }
        },
        "feedback": {
          "de": "Kurze, direkte Antworten passen gut zu Elias' Humor.",
          "ja": "短く率直な返答は、Eliasのユーモアと相性がいい。",
          "en": "Short, direct answers fit Elias's sense of humor."
        },
        "next": "c1_s006"
      },
      {
        "id": "c1_s005_c",
        "text": {
          "de": "Ich lese sie meistens sowieso nicht.",
          "ja": "あたしはどうせ、たいてい読まないけど。",
          "en": "I usually do not read them anyway."
        },
        "tags": [
          "direkt",
          "distanziert"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "elias": {
              "affection": -1,
              "compatibility": -1
            }
          },
          "flags": {
            "dismissed_exhibition_texts": true
          }
        },
        "feedback": {
          "de": "Die Antwort ist ehrlich, beendet das Thema aber fast.",
          "ja": "正直ではあるけど、会話をほとんど終わらせてしまう返答。",
          "en": "The answer is honest, but it almost ends the topic."
        },
        "next": "c1_s006"
      }
    ]
  },
  {
    "id": "c1_s006",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "michael",
    "text": {
      "de": "Entschuldigt, dass ich mich einmische. Aber wenn ihr über langweilige Texte redet, muss ich an Konzertprogramme denken. Manche klingen wie Steuererklärungen.",
      "ja": "割り込んで悪い。でも退屈な文章の話なら、コンサートのプログラムを思い出すよ。中には税務申告書みたいなものもある。",
      "en": "Sorry for interrupting. But when you talk about boring texts, I have to think of concert programs. Some of them sound like tax returns."
    },
    "vocabularyIds": [
      "sich_einmischen",
      "die_steuererklaerung",
      "klingen_wie"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Wenn ihr über ... redet“ ist ein Nebensatz mit dem Verb am Ende.",
        "ja": "「Wenn ihr über ... redet」は、動詞が最後に来る副文。",
        "en": "“Wenn ihr über ... redet” is a subordinate clause with the verb at the end."
      },
      "naturalness": {
        "de": "„Entschuldigt, dass ich mich einmische“ ist höflich, aber nicht steif.",
        "ja": "「Entschuldigt, dass ich mich einmische」は、堅すぎない丁寧な割り込み表現。",
        "en": "“Entschuldigt, dass ich mich einmische” is polite without sounding stiff."
      },
      "austrianUsage": {
        "de": "In Österreich hört man auch oft „Entschuldigung, wenn ich mich einmische“.",
        "ja": "オーストリアでは「Entschuldigung, wenn ich mich einmische」もよく使われる。",
        "en": "In Austria, “Entschuldigung, wenn ich mich einmische” is also common."
      }
    },
    "choices": [
      {
        "id": "c1_s006_a",
        "text": {
          "de": "Das klingt, als hättest du Erfahrung damit.",
          "ja": "それ、かなり経験がありそうな言い方だね。",
          "en": "That sounds as if you have experience with it."
        },
        "tags": [
          "humorvoll",
          "neugierig"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "michael": {
              "affection": 2,
              "trust": 1
            }
          },
          "flags": {
            "teased_michael": true
          }
        },
        "feedback": {
          "de": "Die Antwort lädt Michael ein, mehr über sich zu erzählen.",
          "ja": "Michaelが自分の話を続けやすくなる返答。",
          "en": "The reply invites Michael to say more about himself."
        },
        "next": "c1_s007"
      },
      {
        "id": "c1_s006_b",
        "text": {
          "de": "Was für Konzerte organisierst du?",
          "ja": "どんなコンサートを企画してるの？",
          "en": "What kind of concerts do you organize?"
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
            "michael": {
              "affection": 2,
              "trust": 2
            }
          },
          "flags": {
            "asked_michael_about_music": true
          }
        },
        "feedback": {
          "de": "Eine direkte Sachfrage zeigt klares Interesse.",
          "ja": "具体的な質問で、はっきり関心を示した。",
          "en": "A direct factual question shows clear interest."
        },
        "next": "c1_s007"
      },
      {
        "id": "c1_s006_c",
        "text": {
          "de": "Steuererklärungen sind manchmal ehrlicher.",
          "ja": "税務申告書のほうが、まだ正直なこともある。",
          "en": "Tax returns are sometimes more honest."
        },
        "tags": [
          "trocken",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "direktheit": 1
          },
          "characters": {
            "michael": {
              "affection": 3
            },
            "elias": {
              "affection": 1
            }
          },
          "flags": {
            "made_tax_joke": true
          }
        },
        "feedback": {
          "de": "Der trockene Witz passt zu beiden Gesprächspartnern.",
          "ja": "ドライな冗談が、二人の会話相手に受けた。",
          "en": "The dry joke suits both conversation partners."
        },
        "next": "c1_s007"
      }
    ]
  },
  {
    "id": "c1_s007",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "michael",
    "text": {
      "de": "Ich organisiere kleine Konzerte und Kunstveranstaltungen. Meistens im 15. Bezirk oder in alten Hallen, die für einen Abend wieder lebendig werden.",
      "ja": "小さなコンサートや芸術イベントを企画してる。たいてい15区か、一晩だけ再び生き返るような古いホールでね。",
      "en": "I organize small concerts and art events. Mostly in the 15th district or in old halls that come alive again for one evening."
    },
    "vocabularyIds": [
      "die_veranstaltung",
      "die_halle",
      "lebendig_werden"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Die ... lebendig werden“ ist ein Relativsatz.",
        "ja": "「die ... lebendig werden」は関係文。",
        "en": "“Die ... lebendig werden” is a relative clause."
      },
      "naturalness": {
        "de": "„Für einen Abend wieder lebendig werden“ klingt bildhaft, aber noch gut verständlich.",
        "ja": "「一晩だけ再び生き返る」は比喩的だけど、理解しやすい表現。",
        "en": "“Come alive again for one evening” is figurative but still easy to understand."
      },
      "austrianUsage": {
        "de": "„Im 15. Bezirk“ ist eine typische Wiener Ortsangabe.",
        "ja": "「im 15. Bezirk」はウィーンでよく使われる場所の言い方。",
        "en": "“Im 15. Bezirk” is a typical way of referring to location in Vienna."
      }
    },
    "choices": [
      {
        "id": "c1_s007_a",
        "text": {
          "de": "Das klingt viel interessanter als ein normales Kino.",
          "ja": "普通の映画館より、ずっと面白そう。",
          "en": "That sounds much more interesting than a normal cinema."
        },
        "tags": [
          "offen",
          "interessiert"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "michael": {
              "affection": 2,
              "compatibility": 1
            }
          },
          "flags": {
            "liked_michaels_events": true
          }
        },
        "feedback": {
          "de": "Du stellst eine klare Verbindung zu deinen eigenen Interessen her.",
          "ja": "自分の興味と相手の活動を、はっきり結びつけた。",
          "en": "You make a clear connection to your own interests."
        },
        "next": "c1_s008"
      },
      {
        "id": "c1_s007_b",
        "text": {
          "de": "Und verdient man damit genug Geld?",
          "ja": "それで十分なお金は稼げるの？",
          "en": "And can you earn enough money with that?"
        },
        "tags": [
          "direkt",
          "praktisch"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 2,
              "tension": 1
            }
          },
          "flags": {
            "asked_about_income": true
          }
        },
        "feedback": {
          "de": "Die Frage ist direkt. Manche Menschen finden sie früh im Gespräch etwas persönlich.",
          "ja": "かなり率直な質問。会話の序盤では、少し個人的すぎると感じる人もいる。",
          "en": "The question is direct. Some people may find it a little personal this early."
        },
        "next": "c1_s008"
      },
      {
        "id": "c1_s007_c",
        "text": {
          "de": "Ich mag Orte, die nicht jeden Tag gleich aussehen.",
          "ja": "毎日同じ顔をしていない場所が好き。",
          "en": "I like places that do not look the same every day."
        },
        "tags": [
          "nachdenklich",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "neugier": 1,
            "romantik": 1
          },
          "characters": {
            "michael": {
              "affection": 2,
              "compatibility": 2
            },
            "elias": {
              "affection": 1
            }
          },
          "flags": {
            "likes_changing_places": true
          }
        },
        "feedback": {
          "de": "Die Aussage ist persönlich und öffnet ein neues Gesprächsthema.",
          "ja": "個人的な価値観を示し、新しい話題を開く返答。",
          "en": "The statement is personal and opens a new topic."
        },
        "next": "c1_s008"
      }
    ]
  },
  {
    "id": "c1_s008",
    "chapter": 1,
    "location": "wasserpark_break",
    "speaker": "narrator",
    "text": {
      "de": "Nach einer halben Stunde macht die Gruppe eine kurze Pause. Du gehst zu einem Tisch mit Wasser und Obst. Dort steht Lukas, der Mann mit der grünen Trinkflasche.",
      "ja": "30分後、グループは短い休憩に入る。君は水と果物が置かれたテーブルへ向かう。そこには、緑色の水筒を持った男性、Lukasが立っている。",
      "en": "After half an hour, the group takes a short break. You go to a table with water and fruit. Lukas, the man with the green water bottle, is standing there."
    },
    "vocabularyIds": [
      "eine_pause_machen",
      "der_tisch",
      "das_obst"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nach einer halben Stunde“ steht im Dativ.",
        "ja": "「Nach einer halben Stunde」は3格。",
        "en": "“Nach einer halben Stunde” uses the dative case."
      },
      "naturalness": {
        "de": "„Eine Pause machen“ ist eine feste und häufige Verbindung.",
        "ja": "「eine Pause machen」はよく使われる定型表現。",
        "en": "“Eine Pause machen” is a common fixed expression."
      },
      "austrianUsage": {
        "de": "In Österreich hört man auch „eine kurze Pause machen“.",
        "ja": "オーストリアでも「eine kurze Pause machen」と普通に言う。",
        "en": "The same phrase is commonly used in Austria."
      }
    },
    "choices": [
      {
        "id": "c1_s008_a",
        "text": {
          "de": "Ich frage Lukas, ob das Wasser noch frei ist.",
          "ja": "その水を取ってもいいか、Lukasに尋ねる。",
          "en": "I ask Lukas whether the water is still available."
        },
        "tags": [
          "hoeflich",
          "neutral"
        ],
        "effects": {
          "player": {
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "approached_lukas_politely": true
          }
        },
        "feedback": {
          "de": "Eine einfache Alltagsfrage eröffnet das Gespräch.",
          "ja": "簡単な日常会話から自然に話を始めた。",
          "en": "A simple everyday question opens the conversation."
        },
        "next": "c1_s009"
      },
      {
        "id": "c1_s008_b",
        "text": {
          "de": "Ich sage: „Die grüne Flasche passt gut zu diesem Park.“",
          "ja": "「その緑の水筒、この公園に似合うね」と言う。",
          "en": "I say, “The green bottle fits this park well.”"
        },
        "tags": [
          "humorvoll",
          "ungewoehnlich"
        ],
        "effects": {
          "player": {
            "neugier": 1,
            "romantik": 1
          },
          "characters": {
            "lukas": {
              "affection": 2
            }
          },
          "flags": {
            "commented_on_green_bottle": true
          }
        },
        "feedback": {
          "de": "Die Bemerkung ist ungewöhnlich, aber freundlich.",
          "ja": "少し変わっているけど、親しみのある話しかけ方。",
          "en": "The comment is unusual but friendly."
        },
        "next": "c1_s009"
      },
      {
        "id": "c1_s008_c",
        "text": {
          "de": "Ich nehme Wasser und warte, ob Lukas selbst etwas sagt.",
          "ja": "水を取り、Lukasから話しかけるか待つ。",
          "en": "I take some water and wait to see whether Lukas says something."
        },
        "tags": [
          "vorsichtig",
          "distanziert"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "trust": 1
            }
          },
          "flags": {
            "waited_for_lukas": true
          }
        },
        "feedback": {
          "de": "Du lässt Lukas entscheiden, ob er sprechen möchte.",
          "ja": "話すかどうかをLukasに委ねた。",
          "en": "You let Lukas decide whether he wants to speak."
        },
        "next": "c1_s009"
      }
    ]
  },
  {
    "id": "c1_s009",
    "chapter": 1,
    "location": "wasserpark_break",
    "speaker": "lukas",
    "text": {
      "de": "Servus. I bin da Lukas. Also, auf Hochdeutsch: Ich bin Lukas. Ich unterrichte Philosophie und wohne nicht weit von hier.",
      "ja": "やあ。僕はLukasや。……標準ドイツ語なら、「Ich bin Lukas」だね。哲学を教えていて、ここからあまり遠くない場所に住んでる。",
      "en": "Hi. I’m Lukas. Or in standard German: I am Lukas. I teach philosophy and live not far from here."
    },
    "vocabularyIds": [
      "servus",
      "hochdeutsch",
      "unterrichten",
      "nicht_weit"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„I bin“ ist Wienerisch und entspricht „Ich bin“.",
        "ja": "「I bin」はウィーン方言で、標準語の「Ich bin」にあたる。",
        "en": "“I bin” is Viennese dialect and corresponds to “Ich bin.”"
      },
      "naturalness": {
        "de": "Lukas korrigiert sich bewusst, weil er mit einer Deutschlernenden spricht.",
        "ja": "Lukasはドイツ語学習者と話しているため、意識して標準語へ言い直している。",
        "en": "Lukas corrects himself deliberately because he is speaking with a German learner."
      },
      "austrianUsage": {
        "de": "„Servus“ ist in Österreich eine sehr häufige informelle Begrüßung.",
        "ja": "「Servus」はオーストリアで非常によく使われるくだけた挨拶。",
        "en": "“Servus” is a very common informal greeting in Austria."
      }
    },
    "choices": [
      {
        "id": "c1_s009_a",
        "text": {
          "de": "Du musst nicht jedes Mal auf Hochdeutsch wechseln. Ich kann nachfragen, wenn ich etwas nicht verstehe.",
          "ja": "毎回標準ドイツ語に変えなくていいよ。分からなかったら、あたしから聞けるから。",
          "en": "You do not have to switch to standard German every time. I can ask if I do not understand something."
        },
        "tags": [
          "direkt",
          "selbstbewusst"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 2
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "trust": 2,
              "compatibility": 1
            }
          },
          "flags": {
            "accepted_dialect": true
          }
        },
        "feedback": {
          "de": "Du setzt eine klare und selbstständige Kommunikationsregel.",
          "ja": "自立した、明確な会話ルールを示した。",
          "en": "You establish a clear and independent communication rule."
        },
        "next": "c1_s010"
      },
      {
        "id": "c1_s009_b",
        "text": {
          "de": "Danke. Wienerisch und Philosophie zusammen sind für mich noch etwas extrem.",
          "ja": "ありがとう。ウィーン方言と哲学が同時に来るのは、あたしにはまだ少しエクストリームだから。",
          "en": "Thank you. Viennese dialect and philosophy together are still a little extreme for me."
        },
        "tags": [
          "humorvoll",
          "ehrlich"
        ],
        "effects": {
          "player": {
            "direktheit": 1,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "affection": 3,
              "trust": 1
            }
          },
          "flags": {
            "joked_about_dialect_philosophy": true
          }
        },
        "feedback": {
          "de": "Du sagst ehrlich, was schwierig ist, ohne Lukas abzulehnen.",
          "ja": "難しさを正直に伝えつつ、Lukas自身を拒絶してはいない。",
          "en": "You honestly describe the difficulty without rejecting Lukas."
        },
        "next": "c1_s010"
      },
      {
        "id": "c1_s009_c",
        "text": {
          "de": "Philosophie? Dann sprichst du wahrscheinlich auch auf Hochdeutsch kompliziert.",
          "ja": "哲学？　じゃあ標準ドイツ語でも、たぶん話が難しいんだね。",
          "en": "Philosophy? Then you probably speak in a complicated way even in standard German."
        },
        "tags": [
          "frech",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "tension": 1
            }
          },
          "flags": {
            "teased_lukas_about_philosophy": true
          }
        },
        "feedback": {
          "de": "Die Antwort ist frech, aber nicht feindlich.",
          "ja": "生意気ではあるけど、敵意はない返答。",
          "en": "The reply is cheeky, but not hostile."
        },
        "next": "c1_s010"
      }
    ]
  },
  {
    "id": "c1_s010",
    "chapter": 1,
    "location": "wasserpark_break",
    "speaker": "lukas",
    "text": {
      "de": "Das kann sein. Aber komplizierte Gedanken brauchen nicht immer komplizierte Sätze. Das versuche ich zumindest meinen Studierenden zu erklären.",
      "ja": "そうかもしれない。でも複雑な考えに、必ずしも複雑な文が必要なわけじゃない。少なくとも学生には、そう説明しようとしてるよ。",
      "en": "That may be true. But complicated thoughts do not always need complicated sentences. At least, that is what I try to explain to my students."
    },
    "vocabularyIds": [
      "zumindest",
      "der_gedanke",
      "die_studierenden"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nicht immer“ bedeutet, dass etwas manchmal stimmt, aber nicht in jedem Fall.",
        "ja": "「nicht immer」は、場合によっては正しいが、いつもではないという意味。",
        "en": "“Nicht immer” means that something is sometimes true, but not in every case."
      },
      "naturalness": {
        "de": "„Das kann sein“ ist eine ruhige Form, teilweise zuzustimmen.",
        "ja": "「Das kann sein」は、落ち着いて部分的に同意する表現。",
        "en": "“Das kann sein” is a calm way to partly agree."
      },
      "austrianUsage": {
        "de": "„Studierende“ wird auch an österreichischen Universitäten häufig verwendet.",
        "ja": "「Studierende」はオーストリアの大学でもよく使われる。",
        "en": "“Studierende” is also commonly used at Austrian universities."
      }
    },
    "choices": [
      {
        "id": "c1_s010_a",
        "text": {
          "de": "Da stimme ich dir zu. Klarheit ist keine Vereinfachung.",
          "ja": "それには同意する。明確に話すことは、単純化とは違う。",
          "en": "I agree with you. Clarity is not the same as simplification."
        },
        "tags": [
          "nachdenklich",
          "direkt"
        ],
        "effects": {
          "player": {
            "neugier": 1,
            "direktheit": 1
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "trust": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "agreed_on_clarity": true
          }
        },
        "feedback": {
          "de": "Die Antwort zeigt inhaltliche Übereinstimmung.",
          "ja": "考え方が一致していることを示す返答。",
          "en": "The answer shows agreement in substance."
        },
        "next": "c1_s011"
      },
      {
        "id": "c1_s010_b",
        "text": {
          "de": "Das klingt gut. Aber hältst du dich selbst auch daran?",
          "ja": "それはいいね。でも、自分でもちゃんと守ってるの？",
          "en": "That sounds good. But do you follow that rule yourself?"
        },
        "tags": [
          "direkt",
          "frech"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "affection": 2,
              "trust": 1,
              "tension": 1
            }
          },
          "flags": {
            "challenged_lukas": true
          }
        },
        "feedback": {
          "de": "Du stellst Lukas' Selbstbild direkt infrage.",
          "ja": "Lukasの自己評価へ、率直に疑問を投げかけた。",
          "en": "You directly question Lukas's self-image."
        },
        "next": "c1_s011"
      },
      {
        "id": "c1_s010_c",
        "text": {
          "de": "Ich mag Menschen, die Dinge verständlich erklären können.",
          "ja": "物事を分かりやすく説明できる人は好き。",
          "en": "I like people who can explain things clearly."
        },
        "tags": [
          "romantisch",
          "freundlich"
        ],
        "effects": {
          "player": {
            "romantik": 2
          },
          "characters": {
            "lukas": {
              "affection": 3
            }
          },
          "flags": {
            "complimented_clear_explanations": true
          }
        },
        "feedback": {
          "de": "Die Aussage kann als allgemeine Meinung oder als persönliches Kompliment verstanden werden.",
          "ja": "一般論にも、個人的な褒め言葉にも聞こえる表現。",
          "en": "The statement can be understood as a general opinion or a personal compliment."
        },
        "next": "c1_s011"
      }
    ]
  },
  {
    "id": "c1_s011",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "teacher",
    "text": {
      "de": "Die Pause ist vorbei. Zum Abschluss arbeitet ihr zu zweit. Fragt einander: Welcher Ort in Wien passt am besten zu deinem Leben?",
      "ja": "休憩は終わりです。最後に二人組で練習します。お互いに「ウィーンのどの場所が、あなたの生活に一番合っていますか」と質問してください。",
      "en": "The break is over. To finish, you will work in pairs. Ask each other: Which place in Vienna suits your life best?"
    },
    "vocabularyIds": [
      "zum_abschluss",
      "zweit",
      "zueinander_passen"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Welcher Ort“ steht im Nominativ, weil der Ort das Subjekt des Satzes ist.",
        "ja": "「Welcher Ort」は文の主語なので1格。",
        "en": "“Welcher Ort” is in the nominative because it is the subject."
      },
      "naturalness": {
        "de": "„Zu deinem Leben passen“ bedeutet, mit deinem Alltag und deinen Wünschen gut zusammenzupassen.",
        "ja": "「zu deinem Leben passen」は、生活や希望に合うという意味。",
        "en": "“Zu deinem Leben passen” means to fit well with your everyday life and wishes."
      },
      "austrianUsage": {
        "de": "In Wien spricht man häufig über Bezirke statt nur über einzelne Straßen.",
        "ja": "ウィーンでは、通りよりも区を基準に生活環境を語ることが多い。",
        "en": "In Vienna, people often talk about districts rather than individual streets."
      }
    },
    "choices": [
      {
        "id": "c1_s011_a",
        "text": {
          "de": "Ich arbeite mit Elias zusammen.",
          "ja": "Eliasとペアになる。",
          "en": "I work with Elias."
        },
        "tags": [
          "elias_route"
        ],
        "effects": {
          "player": {},
          "characters": {
            "elias": {
              "affection": 1,
              "trust": 1
            }
          },
          "flags": {
            "chapter1_partner": "elias"
          }
        },
        "feedback": {
          "de": "Du setzt das Gespräch mit Elias fort.",
          "ja": "Eliasとの会話を続ける。",
          "en": "You continue the conversation with Elias."
        },
        "next": "c1_s012_elias"
      },
      {
        "id": "c1_s011_b",
        "text": {
          "de": "Ich arbeite mit Lukas zusammen.",
          "ja": "Lukasとペアになる。",
          "en": "I work with Lukas."
        },
        "tags": [
          "lukas_route"
        ],
        "effects": {
          "player": {},
          "characters": {
            "lukas": {
              "affection": 1,
              "trust": 1
            }
          },
          "flags": {
            "chapter1_partner": "lukas"
          }
        },
        "feedback": {
          "de": "Du setzt das Gespräch mit Lukas fort.",
          "ja": "Lukasとの会話を続ける。",
          "en": "You continue the conversation with Lukas."
        },
        "next": "c1_s012_lukas"
      },
      {
        "id": "c1_s011_c",
        "text": {
          "de": "Ich arbeite mit Michael zusammen.",
          "ja": "Michaelとペアになる。",
          "en": "I work with Michael."
        },
        "tags": [
          "michael_route"
        ],
        "effects": {
          "player": {},
          "characters": {
            "michael": {
              "affection": 1,
              "trust": 1
            }
          },
          "flags": {
            "chapter1_partner": "michael"
          }
        },
        "feedback": {
          "de": "Du setzt das Gespräch mit Michael fort.",
          "ja": "Michaelとの会話を続ける。",
          "en": "You continue the conversation with Michael."
        },
        "next": "c1_s012_michael"
      }
    ]
  },
  {
    "id": "c1_s012_elias",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "elias",
    "text": {
      "de": "Für mich ist der 8. Bezirk ideal. Er ist ruhig, aber ich kann fast überall zu Fuß hingehen. Und welcher Ort passt zu dir?",
      "ja": "僕には8区が理想的だよ。静かだけど、ほとんどどこへでも歩いて行ける。君にはどんな場所が合ってる？",
      "en": "For me, the 8th district is ideal. It is quiet, but I can walk almost everywhere. And what kind of place suits you?"
    },
    "vocabularyIds": [
      "ideal",
      "zu_fuss",
      "fast_ueberall"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Aber“ verbindet zwei Gegensätze: ruhig und trotzdem zentral.",
        "ja": "「aber」は「静か」と「中心的」という対照をつないでいる。",
        "en": "“Aber” connects two contrasting ideas: quiet yet central."
      },
      "naturalness": {
        "de": "„Fast überall zu Fuß hingehen“ ist eine natürliche Beschreibung eines zentralen Wohnorts.",
        "ja": "「ほとんどどこへでも歩いて行ける」は、中心部の住環境を自然に表す言い方。",
        "en": "“Walk almost everywhere” is a natural way to describe a central neighborhood."
      },
      "austrianUsage": {
        "de": "Der 8. Bezirk heißt Josefstadt.",
        "ja": "8区の名称はJosefstadt。",
        "en": "The 8th district is called Josefstadt."
      }
    },
    "choices": [
      {
        "id": "c1_s012_elias_a",
        "text": {
          "de": "Ich brauche Museen, Bibliotheken und interessante Orte in der Nähe.",
          "ja": "近くに美術館、図書館、面白い場所が必要。",
          "en": "I need museums, libraries, and interesting places nearby."
        },
        "tags": [
          "direkt",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "direktheit": 1,
            "neugier": 1
          },
          "characters": {
            "elias": {
              "affection": 2,
              "compatibility": 3
            }
          },
          "flags": {
            "prefers_cultural_neighborhood": true
          }
        },
        "feedback": {
          "de": "Du beschreibst deine Bedürfnisse klar.",
          "ja": "自分に必要な環境を明確に説明した。",
          "en": "You describe your needs clearly."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_elias_b",
        "text": {
          "de": "Ein schönes Haus ist wichtig, aber die Umgebung muss auch lebendig sein.",
          "ja": "きれいな家も大事だけど、周辺にも活気が必要。",
          "en": "A beautiful house is important, but the surroundings also have to feel alive."
        },
        "tags": [
          "ausgewogen",
          "nachdenklich"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "unabhaengigkeit": 1
          },
          "characters": {
            "elias": {
              "trust": 2,
              "compatibility": 2
            }
          },
          "flags": {
            "values_house_and_location": true
          }
        },
        "feedback": {
          "de": "Du formulierst zwei Bedürfnisse, ohne eines davon abzuwerten.",
          "ja": "二つの希望を、どちらも否定せずに表現した。",
          "en": "You express two needs without dismissing either one."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_elias_c",
        "text": {
          "de": "Ich bin noch nicht sicher. Vielleicht kenne ich Wien noch nicht gut genug.",
          "ja": "まだよく分からない。ウィーンのことを、まだ十分に知らないのかも。",
          "en": "I am not sure yet. Perhaps I do not know Vienna well enough."
        },
        "tags": [
          "vorsichtig",
          "offen"
        ],
        "effects": {
          "player": {
            "neugier": 2
          },
          "characters": {
            "elias": {
              "trust": 1
            }
          },
          "flags": {
            "still_exploring_vienna": true
          }
        },
        "feedback": {
          "de": "Die Antwort ist vorsichtig, aber offen für neue Erfahrungen.",
          "ja": "慎重だけど、新しい経験には開かれている返答。",
          "en": "The answer is cautious but open to new experiences."
        },
        "next": "c1_s013"
      }
    ]
  },
  {
    "id": "c1_s012_lukas",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "lukas",
    "text": {
      "de": "Für mich passt Floridsdorf. Es gibt Wasser, Bäume und genug Platz. Ich brauche nicht jeden Tag ein Museum vor der Haustür. Und du?",
      "ja": "僕にはフロリズドルフが合ってる。水も木もあるし、十分な広さもある。毎日、玄関前に美術館が必要なわけじゃない。君は？",
      "en": "Floridsdorf suits me. There is water, there are trees, and there is enough space. I do not need a museum outside my door every day. And you?"
    },
    "vocabularyIds": [
      "genug_platz",
      "vor_der_haustuer",
      "jeden_tag"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Nicht jeden Tag“ bedeutet, dass etwas manchmal wichtig sein kann, aber nicht täglich.",
        "ja": "「nicht jeden Tag」は、必要なこともあるが毎日ではない、という意味。",
        "en": "“Nicht jeden Tag” means that something may matter sometimes, but not daily."
      },
      "naturalness": {
        "de": "„Vor der Haustür“ bedeutet hier nicht wörtlich direkt vor der Tür, sondern sehr nah.",
        "ja": "「vor der Haustür」は、文字どおり玄関前ではなく「すぐ近く」という比喩。",
        "en": "“Vor der Haustür” figuratively means very close by."
      },
      "austrianUsage": {
        "de": "Floridsdorf ist der 21. Wiener Bezirk.",
        "ja": "フロリズドルフはウィーン21区。",
        "en": "Floridsdorf is Vienna's 21st district."
      }
    },
    "choices": [
      {
        "id": "c1_s012_lukas_a",
        "text": {
          "de": "Ich brauche vielleicht nicht jeden Tag ein Museum, aber die Möglichkeit möchte ich haben.",
          "ja": "毎日美術館へ行く必要はないけど、行ける選択肢は欲しい。",
          "en": "I may not need a museum every day, but I want to have the option."
        },
        "tags": [
          "direkt",
          "ausgewogen"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 1
          },
          "characters": {
            "lukas": {
              "trust": 2,
              "compatibility": 1,
              "tension": 1
            }
          },
          "flags": {
            "needs_cultural_options": true
          }
        },
        "feedback": {
          "de": "Du widersprichst ruhig und erklärst dein Bedürfnis.",
          "ja": "穏やかに反対し、自分の必要を説明した。",
          "en": "You disagree calmly and explain your need."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_lukas_b",
        "text": {
          "de": "Natur ist schön, aber ohne Kultur wird mir schnell langweilig.",
          "ja": "自然はきれいだけど、文化がないとすぐ退屈する。",
          "en": "Nature is beautiful, but without culture I quickly get bored."
        },
        "tags": [
          "direkt",
          "persoenlich"
        ],
        "effects": {
          "player": {
            "direktheit": 3
          },
          "characters": {
            "lukas": {
              "trust": 2,
              "compatibility": -1,
              "tension": 2
            }
          },
          "flags": {
            "said_nature_is_not_enough": true
          }
        },
        "feedback": {
          "de": "Du formulierst den Unterschied sehr klar.",
          "ja": "価値観の違いを、かなりはっきり言葉にした。",
          "en": "You express the difference very clearly."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_lukas_c",
        "text": {
          "de": "Wasser und Bäume mag ich auch. Aber ich möchte nicht für jeden interessanten Ort eine Stunde fahren.",
          "ja": "水や木はあたしも好き。でも面白い場所へ行くたびに、1時間移動したくはない。",
          "en": "I like water and trees too. But I do not want to travel for an hour every time I want to go somewhere interesting."
        },
        "tags": [
          "direkt",
          "differenziert"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "empathie": 1
          },
          "characters": {
            "lukas": {
              "trust": 3,
              "compatibility": 1,
              "tension": 1
            }
          },
          "flags": {
            "explained_transport_problem": true
          }
        },
        "feedback": {
          "de": "Du erkennst Lukas' Perspektive an und erklärst trotzdem deine eigene.",
          "ja": "Lukasの考えも認めながら、自分の立場を説明した。",
          "en": "You acknowledge Lukas's perspective while explaining your own."
        },
        "next": "c1_s013"
      }
    ]
  },
  {
    "id": "c1_s012_michael",
    "chapter": 1,
    "location": "wasserpark_course",
    "speaker": "michael",
    "text": {
      "de": "Für mich passt der 15. Bezirk. Er ist nicht perfekt, aber man findet dort Musik, Essen und Menschen aus vielen Ländern. Was brauchst du in deiner Umgebung?",
      "ja": "僕には15区が合ってる。完璧ではないけど、音楽も食べ物も、いろいろな国の人もいる。君は住む場所に何が必要？",
      "en": "The 15th district suits me. It is not perfect, but you can find music, food, and people from many countries there. What do you need in your neighborhood?"
    },
    "vocabularyIds": [
      "die_umgebung",
      "aus_vielen_laendern",
      "nicht_perfekt"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Was brauchst du in deiner Umgebung?“ fragt direkt nach persönlichen Bedürfnissen.",
        "ja": "「Was brauchst du in deiner Umgebung?」は、住環境への個人的な希望を直接尋ねている。",
        "en": "“Was brauchst du in deiner Umgebung?” directly asks about personal needs."
      },
      "naturalness": {
        "de": "„Nicht perfekt, aber ...“ ist eine häufige und ausgewogene Formulierung.",
        "ja": "「完璧ではないけど…」は、バランスの取れたよく使う表現。",
        "en": "“Not perfect, but...” is a common and balanced phrase."
      },
      "austrianUsage": {
        "de": "Der 15. Bezirk heißt Rudolfsheim-Fünfhaus.",
        "ja": "15区の名称はRudolfsheim-Fünfhaus。",
        "en": "The 15th district is called Rudolfsheim-Fünfhaus."
      }
    },
    "choices": [
      {
        "id": "c1_s012_michael_a",
        "text": {
          "de": "Ich brauche Orte, an denen spontan etwas passieren kann.",
          "ja": "ふらっと行って、何かが起きる場所が必要。",
          "en": "I need places where something can happen spontaneously."
        },
        "tags": [
          "offen",
          "romantisch"
        ],
        "effects": {
          "player": {
            "neugier": 2,
            "romantik": 1
          },
          "characters": {
            "michael": {
              "affection": 3,
              "compatibility": 3
            }
          },
          "flags": {
            "needs_spontaneous_places": true
          }
        },
        "feedback": {
          "de": "Die Antwort passt sehr gut zu Michaels Lebensstil.",
          "ja": "Michaelの生活スタイルと非常に相性のいい返答。",
          "en": "The answer fits Michael's lifestyle very well."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_michael_b",
        "text": {
          "de": "Ich brauche vor allem Ruhe. Veranstaltungen sind gut, aber nicht jeden Abend.",
          "ja": "一番必要なのは静けさ。イベントはいいけど、毎晩はいらない。",
          "en": "Above all, I need peace. Events are good, but not every evening."
        },
        "tags": [
          "ausgewogen",
          "vorsichtig"
        ],
        "effects": {
          "player": {
            "empathie": 1,
            "unabhaengigkeit": 1
          },
          "characters": {
            "michael": {
              "trust": 2,
              "compatibility": 1
            }
          },
          "flags": {
            "needs_balance_between_culture_and_quiet": true
          }
        },
        "feedback": {
          "de": "Du setzt eine klare Grenze, ohne seine Interessen abzuwerten.",
          "ja": "相手の趣味を否定せず、自分の境界線を明確にした。",
          "en": "You set a clear boundary without dismissing his interests."
        },
        "next": "c1_s013"
      },
      {
        "id": "c1_s012_michael_c",
        "text": {
          "de": "Gutes Essen, Kultur und öffentliche Verkehrsmittel. Romantik kommt erst danach.",
          "ja": "美味しい食事、文化、公共交通。そのあとにロマンチックさが来る。",
          "en": "Good food, culture, and public transport. Romance comes after that."
        },
        "tags": [
          "direkt",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "direktheit": 2,
            "unabhaengigkeit": 2
          },
          "characters": {
            "michael": {
              "affection": 3,
              "trust": 1,
              "compatibility": 2
            }
          },
          "flags": {
            "prioritized_practical_life": true
          }
        },
        "feedback": {
          "de": "Die Antwort zeigt klar, dass Lebensqualität für dich vor Romantik kommt.",
          "ja": "ロマンチックさより生活の質を優先することを、はっきり示した。",
          "en": "The answer clearly shows that quality of life comes before romance for you."
        },
        "next": "c1_s013"
      }
    ]
  },
  {
    "id": "c1_s013",
    "chapter": 1,
    "location": "wasserpark_exit",
    "speaker": "narrator",
    "text": {
      "de": "Der Kurs endet kurz vor zwölf. Elias verabschiedet sich mit einem ruhigen Lächeln. Lukas sagt, dass er nächste Woche wiederkommt. Michael erwähnt ein kleines Konzert am Freitag. Du gehst langsam Richtung Ausgang und merkst, dass der Vormittag interessanter war als erwartet.",
      "ja": "講座は12時少し前に終わる。Eliasは穏やかな笑顔で別れを告げる。Lukasは来週も来ると言い、Michaelは金曜日の小さなコンサートについて話す。君はゆっくり出口へ向かいながら、思っていたより面白い午前だったと気づく。",
      "en": "The class ends shortly before twelve. Elias says goodbye with a calm smile. Lukas says that he will come again next week. Michael mentions a small concert on Friday. You slowly walk toward the exit and realize that the morning was more interesting than expected."
    },
    "vocabularyIds": [
      "sich_verabschieden",
      "erwaehnen",
      "als_erwartet"
    ],
    "learningNotes": {
      "grammar": {
        "de": "„Interessanter als erwartet“ ist ein Vergleich mit „als“.",
        "ja": "「interessanter als erwartet」は「als」を使う比較表現。",
        "en": "“Interessanter als erwartet” is a comparison using “als.”"
      },
      "naturalness": {
        "de": "„Mehr oder interessanter als erwartet“ ist eine häufige Form, um eine positive Überraschung auszudrücken.",
        "ja": "「思ったより～だった」は、良い意味で予想を裏切られたときによく使う。",
        "en": "“More or better than expected” is a common way to express a positive surprise."
      },
      "austrianUsage": {
        "de": "Keine besondere regionale Form.",
        "ja": "特別な地域表現ではない。",
        "en": "There is no special regional form."
      }
    },
    "choices": [
      {
        "id": "c1_s013_a",
        "text": {
          "de": "Ich speichere Elias' Museums-Empfehlung für später.",
          "ja": "Eliasの美術館のおすすめを、あとで見るために保存する。",
          "en": "I save Elias's museum recommendation for later."
        },
        "tags": [
          "elias_interest"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "elias": {
              "affection": 1
            }
          },
          "flags": {
            "chapter1_focus": "elias",
            "chapter1_complete": true
          }
        },
        "feedback": {
          "de": "Elias bleibt dir im Gedächtnis.",
          "ja": "Eliasが少し気になる存在として残った。",
          "en": "Elias stays in your mind."
        },
        "next": "chapter_1_end"
      },
      {
        "id": "c1_s013_b",
        "text": {
          "de": "Ich notiere mir, nächste Woche wieder mit Lukas zu sprechen.",
          "ja": "来週またLukasと話すことをメモする。",
          "en": "I make a note to speak with Lukas again next week."
        },
        "tags": [
          "lukas_interest"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "lukas": {
              "affection": 1
            }
          },
          "flags": {
            "chapter1_focus": "lukas",
            "chapter1_complete": true
          }
        },
        "feedback": {
          "de": "Lukas' Mischung aus Dialekt und Philosophie hat deine Neugier geweckt.",
          "ja": "Lukasの方言と哲学の組み合わせが、君の好奇心を刺激した。",
          "en": "Lukas's mixture of dialect and philosophy has made you curious."
        },
        "next": "chapter_1_end"
      },
      {
        "id": "c1_s013_c",
        "text": {
          "de": "Ich suche später nach Michaels Konzert.",
          "ja": "あとでMichaelのコンサートを調べる。",
          "en": "I look up Michael's concert later."
        },
        "tags": [
          "michael_interest"
        ],
        "effects": {
          "player": {
            "neugier": 1
          },
          "characters": {
            "michael": {
              "affection": 1
            }
          },
          "flags": {
            "chapter1_focus": "michael",
            "chapter1_complete": true
          }
        },
        "feedback": {
          "de": "Michaels Konzert könnte ein guter Grund sein, am Freitag auszugehen.",
          "ja": "Michaelのコンサートは、金曜日に出かける良い理由になりそう。",
          "en": "Michael's concert could be a good reason to go out on Friday."
        },
        "next": "chapter_1_end"
      },
      {
        "id": "c1_s013_d",
        "text": {
          "de": "Ich entscheide noch nichts. Zuerst brauche ich Kaffee.",
          "ja": "まだ何も決めない。まずコーヒーが必要。",
          "en": "I do not decide anything yet. First, I need coffee."
        },
        "tags": [
          "unabhaengig",
          "humorvoll"
        ],
        "effects": {
          "player": {
            "unabhaengigkeit": 2
          },
          "characters": {},
          "flags": {
            "chapter1_focus": "none",
            "chapter1_complete": true
          }
        },
        "feedback": {
          "de": "Nicht jede Begegnung muss sofort zu einer Entscheidung führen.",
          "ja": "出会いのたびに、すぐ何かを決める必要はない。",
          "en": "Not every encounter has to lead to an immediate decision."
        },
        "next": "chapter_1_end"
      }
    ]
  },
  {
    "id": "chapter_1_end",
    "chapter": 1,
    "location": "chapter_end",
    "speaker": "system",
    "text": {
      "de": "Kapitel 1 abgeschlossen: Ein Morgen im Wasserpark",
      "ja": "第1章終了：Wasserparkの朝",
      "en": "Chapter 1 completed: A Morning in the Wasserpark"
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
        "id": "chapter_1_end_to_chapter_2",
        "text": {
          "de": "Weiter zu Kapitel 2.",
          "ja": "第2章へ進む。",
          "en": "Continue to chapter 2."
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
          "de": "Kapitel 2 beginnt.",
          "ja": "第2章が始まります。",
          "en": "Chapter 2 begins."
        },
        "next": "c2_s001"
      }
    ],
    "end": false
  }
];
})();
