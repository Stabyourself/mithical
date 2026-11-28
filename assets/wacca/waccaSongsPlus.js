// Optional sheet properties that keep that difficulty's chart preview on the
// song page hidden (it shows a placeholder instead):
//   hideUntilOnePlayed: true - until the profile has played the song on specific difficulty
//   hideUntilAnyPlayed: true - until the profile has played the song on any difficulty
//   hideUntilUnlocked: true  - until the profile owns the difficulty unlock (item kind 4)

const waccaSongs = [
  {
    id: 3,
    title: "Rainbow Dream",
    titleEnglish: null,
    artist: "DJ Genki feat. Yukacco",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "e7f2de4d9fc3ba66dd1ce15966708d4acd1d155e3b16ffb083296be9b893e5b0.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 4,
    title: "Knight Rider",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "f2774f75c0a2830f2804e7bda0fdc3b8bf6972d00892b42c90ffcb4c1c587a78.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 5,
    title: "Poseidon",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 155,
    imageName:
      "544a0487889573ce85bf8ebad8a143d098e9107fe691d95416de1404c1dbdebb.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 6,
    title: "PARALLEL★PRISM",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "9276b2ec3e628e1540322f04edc6ec93421e640c3397dc721c53218f9a5a9c3f.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "TII★GER"
      }
    ]
  },
  {
    id: 7,
    title: "千本桜",
    titleEnglish: "Senbonzakura",
    artist: "黒うさP feat. 初音ミク",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 154,
    imageName:
      "38cf54ac6dae6f949715cd52deea722ac44aa0cf69e37e40c9fc3144fb68cb37.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 8,
    title: "シュガーソングとビターステップ",
    titleEnglish: "Sugar Song and Bitter Step",
    artist: "UNISON SQUARE GARDEN",
    dateAdded: 0,
    dateRemoved: 20211018,
    gameVersion: 100,
    bpm: 132,
    imageName:
      "3b66721c86cf49334cdbc482fc14a7462b9175916132d5129f22e584e04e0b46.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-18",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 9,
    title: "ピースサイン",
    titleEnglish: "Peace Sign",
    artist: "米津玄師",
    dateAdded: 0,
    dateRemoved: 20220124,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "66eaa0c22b1e4068f058cbe52ab55fc80b7103a192f9bb208b8ac853fe4244d6.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 10,
    title: "Singin'☆Shine！",
    titleEnglish: null,
    artist: "あんさんぶるスターズ！ オン・ステージ",
    dateAdded: 0,
    dateRemoved: 20211018,
    gameVersion: 100,
    bpm: 142,
    imageName:
      "a3c77ed0c115bd0f5eb9bbbfb1968e86c82837a097515cd55a207aa39e039ae3.webp",
    category: "2.5次元",
    releaseDate: "2019-07-18",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 20,
    title: "MEMORiZE",
    titleEnglish: null,
    artist: "REDALiCE feat. Ayumi Nomiya",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "953422f24184eb7b15a3e7836f867e16c9d534e6fb10151a6d1e6e1c8fc1ca39.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 21,
    title: "illanai-assorted",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 191,
    imageName:
      "4b7b39f5d86087e22dd5e6c87b190a9ff068d7bcf30d84312730f5af9313c559.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 23,
    title: "ファティマ",
    titleEnglish: "Fatima",
    artist: "いとうかなこ",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 179,
    imageName:
      "e392e8e627fbc48161d8a3b6840d3d5719ed8cc395d8e16c0675850a8636dcc4.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 400,
        charter: "008 Sweep // rw2036",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 24,
    title: "Soldiers",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "4a7627e09891b97d1a273326546f3bada20129ac08760ade1a4c070175530474.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 25,
    title: "Fight for the CORE feat. Daisuke",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "87f8ae1e778028e884cee72c603844af958f9cb0ba1e8f25d33ee5b67ed72336.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 26,
    title: "回レ！雪月花",
    titleEnglish: "Maware! Setsugekka",
    artist: "歌組雪月花(夜々(原田ひとみ)・いろり(茅野愛衣)・小紫(小倉唯))",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "9fde4819488483e8a5abb84d4bb1a607cacc036c35fdc765471fc939199dfb61.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-09-21",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 27,
    title: "エイリアンエイリアン",
    titleEnglish: "Alien Alien",
    artist: "ナユタン星人 feat. 初音ミク",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 152,
    imageName:
      "9007ffc8de24e2aa43b2f677c0f3f05ab71e257c66cb445bef63ae32f4e7832f.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 30,
    title: "砂の惑星 feat. 初音ミク",
    titleEnglish: "Sand Planet feat. Hatsune Miku",
    artist: "ハチ",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 95,
    imageName:
      "58129a3f45ff089e9b3eee033e9ba14b9df526b91b7d9436df04b64c44fe4dc5.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 31,
    title: "マトリョシカ",
    titleEnglish: "Matryoshka",
    artist: "ハチ",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 205,
    imageName:
      "6149b2a6a18ffcd54d9dd62c78bf408b4f9a896e2b111139a820c19498255748.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Dj"
      }
    ]
  },
  {
    id: 32,
    title: "Let you DIVE!",
    titleEnglish: null,
    artist: "HARDCORE TANO*C & エリザベス（CV:大西沙織）",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 185,
    imageName:
      "15ac30127d43f254c69acdb4006d2823406f6bf04a08c95f924321e22a43b523.webp",
    category: "オリジナル",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1003,
    title: "かくしん的☆めたまるふぉ～ぜっ!",
    titleEnglish: "Kakushinteki☆Metamorphose!",
    artist: "土間うまる(田中あいみ)",
    dateAdded: 0,
    dateRemoved: 20210525,
    gameVersion: 100,
    bpm: 139,
    imageName:
      "e3bdf3f01cfc768d6d43f9da60fb65593a020136199557bd94c8f84f513cb6d5.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-18",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1006,
    title: "徒花ネクロマンシー",
    titleEnglish: "Adabana Necromancy",
    artist: "フランシュシュ",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 172,
    imageName:
      "5933e3ae26bc8de0b35882424d58420754de4f1138d9d5b031ef2427944e3324.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1010,
    title: "POP TEAM EPIC",
    titleEnglish: null,
    artist: "上坂すみれ",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 142,
    imageName:
      "5450cf5897236b06d8a1c13bfe2c25103837ac4d166c56faa91dbe52ecb5412b.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1011,
    title: "ようこそジャパリパークへ",
    titleEnglish: "Welcome to Japari Park",
    artist: "どうぶつビスケッツ×PPP",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "2c2b26356dc6040bcf2060867c0ef2fffd12334698d6f39aab17ce89c15acb24.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1014,
    title: "ロキ",
    titleEnglish: "ROKI",
    artist: "みきとP",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "5da980709d7792824a2a8c639722ec14f4b10b197a26815903aedc93c05aa520.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1017,
    title: "ウマーベラス",
    titleEnglish: "Umarvelous",
    artist: "MONKEY MAJIK × サンドウィッチマン",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 116,
    imageName:
      "32917d692ff9dd99eb0a4a56c0d534b9598f7505726b60ecbe552f3f16fb9607.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1027,
    title: "ギミチョコ!!",
    titleEnglish: "Gimme Chocolate!!",
    artist: "BABYMETAL",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 220,
    imageName:
      "7ed03d81e2998cce63e37a29095d11633d34abf502a3c0a893e2e73650b7fb7e.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1035,
    title: "ウミユリ海底譚",
    titleEnglish: "Umiyuri Kaiteitan",
    artist: "n-buna",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 120,
    imageName:
      "136a2809d31c8cf310aeca499734b1845505c8813e769b88b1efe6b98232bb7d.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 400,
        charter: "Leitmotif, Watching the Sea Lilies"
      }
    ]
  },
  {
    id: 1036,
    title: "Seyana. ～何でも言うことを聞いてくれるアカネチャン～",
    titleEnglish: "Seyana.~nandemo iu koto wo kiite kureru Akane-chan~",
    artist: "GYARI(ココアシガレットP)",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 144,
    imageName:
      "f1c3d4420c3b83df5c82530cc22b643e81243d9f44ca7f8c61e0e7327f1fe422.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1041,
    title: "フラジール",
    titleEnglish: "Fragile",
    artist: "ぬゆり",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 127,
    imageName:
      "d577c6d3a3bd9454e38f4ae1aa2031344f37a217b1390ffab07c64f0b3c95735.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1049,
    title: "EZ DO DANCE -K.O.P. REMIX-",
    titleEnglish: null,
    artist: "仁科カヅキ vs 大和アレクサンダー(増田俊樹・武内駿輔)",
    dateAdded: 0,
    dateRemoved: 20200717,
    gameVersion: 100,
    bpm: 144,
    imageName:
      "a5dcb041b9d58f166a5886c503c94fc9e210bddd805aef854400c2612d1ee8be.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-18",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1051,
    title: "ルーンファクトリー４スペシャルより「この想いを乗せて」",
    titleEnglish: 'Rune Factory 4 Special "Kono Omoi wo Nosete"',
    artist: "ジョー・リノイエ with 安西美貴",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 165,
    imageName:
      "367ce305b3de8119e27fae674a8802f2a8552a1ddf9106e420bc589155b02d68.webp",
    category: "バラエティ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1054,
    title: "LEVATEiN feat. 野宮あゆみ",
    titleEnglish: "LEVATEiN feat. Ayumi Nomiya",
    artist: "REDALiCE",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 181,
    imageName:
      "e934eab848138ecfbcd45ef3633de5cac17ee44355dba4f621e8e3f123fc3c54.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1055,
    title: "BIG HEAD BANGING",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 240,
    imageName:
      "307695dd3114ab48eb3fb0ccd85bfd1b00419863d5d165ce572ccbf9aa508094.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1056,
    title: "Quon",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "63b962eed9de8c738e483090bc5d93dde1af21cc300234eb4f9d86979f222fa8.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1057,
    title: "HELL FLAME",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "566d1da7e865ac875b081e48c895934296bfa8750e6bd141c8a857d8c89e50e3.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1058,
    title: "Gate One",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "44c56f69eb010eab7e7dcb2d9e0b21f7b18eb71ac06a48068d5aa3e043082624.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1059,
    title: "Are You Ready",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "9deaf9a7e3290ebb3641096e257af1c9431023b0fcf65f9bc32d4ae55a99e09f.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1060,
    title: "Over My Hand",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "6c6be2066507003888dd9d5684fb0a3dd81832ad7a947ca3b7a61dacb8167459.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1069,
    title: "Sunshine",
    titleEnglish: null,
    artist: "DJ Genki VS かめりあ (feat. moimoi)",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "1a14a7415c953ca5175b2eab1428f9aed6ffac1e88301b9a6e689581080ef721.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1070,
    title: "Try again",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "013f2aedc3dc32e6aeb4d4468732e84150d850d9611d4686497eea681c6a6ec8.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1071,
    title: "Ever Free(Raw Edit)",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "9af1419eeb415cc738765148dd9b62b87d26f221a61801aa974401f07fb9c647.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1072,
    title: "BOOM! BOOM!! BOOM!!!",
    titleEnglish: null,
    artist: "P*Light feat. mow*2",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "06c6518943f4563ec84038234c080eedb19587eb170748618b5cf681026848cd.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1073,
    title: "BLUE SKY feat. 野宮あゆみ",
    titleEnglish: "BLUE SKY feat. Ayumi Nomiya",
    artist: "源屋",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "a1dbf65563d28ba47412b1e284a5426e75ee1f95f5efde1a4ba34864b6fc506c.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1076,
    title: "Sound Chimera",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 190,
    imageName:
      "4970131765281eb0a6d8a0f4a2f483e7150dfddafdc14094475d7da01063a16a.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1088,
    title: "Nameless Story",
    titleEnglish: null,
    artist: "寺島拓篤",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 195,
    imageName:
      "054c088ad4a8c8f8760be35ad89f0d8e4752deb7483d2fc76ae0e2618a7bf2ce.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1089,
    title: "TOMORROW",
    titleEnglish: null,
    artist: "Machico",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 134,
    imageName:
      "ea4fb881dfd779cb23419bfeb933d76f83df42586380c27ff35c6318e40bff95.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "D+1: THE DELAYER/ Tiiger",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 1090,
    title: "五等分の気持ち",
    titleEnglish: "Gotoubun no Kimochi",
    artist:
      "中野家の五つ子（花澤香菜・竹達彩奈・伊藤美来・佐倉綾音・水瀬いのり）",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "c461d89a43d89f885f786acded6dc3345b7020d5dc91dd258b669ae3d0f196a7.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1094,
    title: "ゲームオーバー (feat. TORIENA)",
    titleEnglish: "Game Over (feat. TORIENA)",
    artist: "Yunomi",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 138,
    imageName:
      "1c1cbe5e109731d758c4d0446a5b20395d0cac85900384f696d346cf05839eaa.webp",
    category: "バラエティ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1095,
    title: "ファッとして桃源郷",
    titleEnglish: "Fattoshite Tougenkyou",
    artist: "新庄かなえ（三森すずこ）",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "11a978dadb99ca5c94a5c464c25ed7191c04a6ef2495a86aa957a9f381a12483.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1099,
    title: "乙女解剖",
    titleEnglish: "Otome Kaibou",
    artist: "DECO*27",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 134,
    imageName:
      "0bbc0279d0bef8e6a9f65502eb43dd6f05e9a3f3404f5aa48812498f1d3be31e.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1100,
    title: "スクランブル交際",
    titleEnglish: "Scramble Kousai",
    artist: "DECO*27",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "e82b473cead728daad379bee51c2f8e6b3047857674d5cc28aaf15d20b2d6177.webp",
    category: "ボカロ",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1101,
    title: "Shining Harmony",
    titleEnglish: null,
    artist: "Harmonies(P*Light & Massive New Krew)",
    dateAdded: 0,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "0ceae99280ec30dae5d45a85f39f31391b454c7526bc946c15c5c3a59a125e25.webp",
    category: "TANO*C",
    releaseDate: "2019-07-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1079,
    title: "Jingle",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "7ab27d493cb338454cd63cea8926185ebcf69c5cd90c0d53f04079129979e739.webp",
    category: "TANO*C",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1081,
    title: "GRiDGALAXY",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 174,
    imageName:
      "0533222b804bdc385aea9ef7f7577608119ac7f8c0cdc45f1b9488c6019c0fc5.webp",
    category: "TANO*C",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "さけ"
      }
    ]
  },
  {
    id: 1104,
    title: "conflict",
    titleEnglish: null,
    artist: "siromaru + cranky",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "131df2951b9b7c742b3df4281d29418150fd7d3fa2aff80fe6d3bf8f3f11b674.webp",
    category: "バラエティ",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1105,
    title: "BATTLE NO.1",
    titleEnglish: null,
    artist: "TANO*C Sound Team",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "4189c1a52e4f9a4a611757eadef1866f358b3f165375a7c67d5f8d88247c0736.webp",
    category: "TANO*C",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1043,
    title: "こんにちは、ARuFaです。",
    titleEnglish: "Hello, I am ARuFa.",
    artist: "ARuFa",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 168,
    imageName:
      "2c52485cf60072d6383faf9a4520dbe7e7796c91ee025630d423aca73cb4e27c.webp",
    category: "バラエティ",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1044,
    title: "ぼくの夢、メチャクソ無限湧き",
    titleEnglish: "My dreams were totally crushed!",
    artist: "ARuFa & t+pazolite & かめりあ",
    dateAdded: 20190801,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 205,
    imageName:
      "b9f34c06376e97f16ad2fd15e922bd1b08407f6ecfc8c7db99f8df7c9a49f72e.webp",
    category: "バラエティ",
    releaseDate: "2019-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1026,
    title: "EXCITE",
    titleEnglish: null,
    artist: "三浦大知",
    dateAdded: 20190815,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 151,
    imageName:
      "a8d086c533f5ea9b44008a5f8617f9b869c5076cd3f610acf4dae86f458d1211.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-08-13",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1068,
    title: "Exitium",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20190815,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 260,
    imageName:
      "36ac5b48792c713640ace2a93cd6702db1d6e9b2d1c8fea17f7528d8df168dd1.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-08-13",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1082,
    title: "Blaze",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 20190815,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "368703e2e31c7754e99d0a457926ef1952ed19412fa4ee3d7a6fb1c73774a763.webp",
    category: "TANO*C",
    releaseDate: "2019-08-13",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1093,
    title: "幸せになれる隠しコマンドがあるらしい",
    titleEnglish: "Shiawase ni Nareru Kakushi Command ga Arurashii",
    artist: "うたたP",
    dateAdded: 20190815,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 142,
    imageName:
      "cb0af66a359c85a13f346a7fc1f3b21b40f58753ba3389a1c8520f392976441a.webp",
    category: "ボカロ",
    releaseDate: "2019-08-13",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 0,
        gameVersion: 400,
        charter: "DO YOU REMEMBER THE CODE? [ 覚 ]"
      }
    ]
  },
  {
    id: 1062,
    title: "ATARAX1A",
    titleEnglish: null,
    artist: "DJ Genki",
    dateAdded: 20190905,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "d88f295f50619748777e2175a9f5c3bba382a23d06bb9ebb42a94b3b76ebabc8.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-09-03",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "Eulogy of a Dandel1on"
      }
    ]
  },
  {
    id: 1064,
    title: "13 Donkeys",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 20190905,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 155,
    imageName:
      "8c0b9c0ff0a2ac7cfa48fc12f1aeb33c2da622b128928a05860ee6f3a6a3fd05.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-09-03",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1065,
    title: "ADAM",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 20190905,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "29e219426a1eb2a821b013bc7d2588bc1246fa17b687161e4cc12e7201a772dc.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-09-03",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1077,
    title: "HiGHER",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20190905,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 169,
    imageName:
      "2f0a36f0ad5881d81e36f0c0cca67c3409de2e719da3a97576ccf372fa277b50.webp",
    category: "TANO*C",
    releaseDate: "2019-09-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "REiEZU vs やくさんす？"
      }
    ]
  },
  {
    id: 1080,
    title: "Source of Creation",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20190905,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 190,
    imageName:
      "c4f828b9d77924f8c3608a12673c53502273d02277672f792a372a5c3de4c34a.webp",
    category: "TANO*C",
    releaseDate: "2019-09-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1015,
    title: "気まぐれメルシィ feat. 初音ミク",
    titleEnglish: "Kimagure Mercy feat. Hatsune Miku",
    artist: "八王子P",
    dateAdded: 20190919,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "ba9616c4027cf4d4cb37be9b7fcbdb9889a48eb6465a18199435e897c85b654a.webp",
    category: "ボカロ",
    releaseDate: "2019-09-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1016,
    title: "太陽系デスコ",
    titleEnglish: "Solar System Disco",
    artist: "ナユタン星人",
    dateAdded: 20190919,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "2fea6352ef78d3a2b45adb37368789b2a83a7441b4378dd1a4922a86ec4c1572.webp",
    category: "ボカロ",
    releaseDate: "2019-09-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1037,
    title: "アカリがやってきたぞっ",
    titleEnglish: "Akari ga Yatte Kita zo",
    artist: "GYARI(ココアシガレットP)",
    dateAdded: 20190919,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 136,
    imageName:
      "36ffc2eae3d5057d77ad5d849de002a0bf26d776ef5911bfc8adc53f0ca8e099.webp",
    category: "ボカロ",
    releaseDate: "2019-09-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1083,
    title: "Akareram",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 20190919,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "2653163e34cf97e90f1ed803790a8380e1aef3bfb31aab11b94d31796054fca2.webp",
    category: "TANO*C",
    releaseDate: "2019-09-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1084,
    title: "Galaxy Friends",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20190919,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 300,
    imageName:
      "478a03461af30bef87684403310ffede8c770b0d9ed2a4f9061b59b3e357e650.webp",
    category: "TANO*C",
    releaseDate: "2019-09-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "XVII:THE STARS/WACCA PLUS FUMEN TEAM"
      }
    ]
  },
  {
    id: 1001,
    title: "Bad Apple!! feat. nomico",
    titleEnglish: null,
    artist: "Masayoshi Minoshima",
    dateAdded: 20191010,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 138,
    imageName:
      "f718ec596f26ef6dceede2bd2ed61a610c8910dbb28ef37e3bfb16c0add0ad24.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-08",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "BAD ENGINE"
      }
    ]
  },
  {
    id: 1002,
    title: "ナイト・オブ・ナイツ",
    titleEnglish: "Night of Nights",
    artist: "ビートまりお（COOL&CREATE）",
    dateAdded: 20191010,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "10d5995f636155cd21e276273a7deaaa8ce1c0325f4016690cb1f16764b1fbf9.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-08",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1119,
    title: "WARNING×WARNING×WARNING",
    titleEnglish: null,
    artist: "暁Records",
    dateAdded: 20191010,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 172,
    imageName:
      "7ed127f09d936503213429c69247290b1efe118c701901d14d3084f4fe651215.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-08",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "ゴルマス 「地獄の蝕」"
      }
    ]
  },
  {
    id: 1124,
    title: "Raise Your Heart!!",
    titleEnglish: null,
    artist: "亜咲花",
    dateAdded: 20191010,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 143,
    imageName:
      "d4f001eccf01bb8d77a9e0114770afc4ba3d17fe7e272824d256c50ba7cf0850.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-10-08",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1125,
    title: "SHINY DAYS",
    titleEnglish: null,
    artist: "亜咲花",
    dateAdded: 20191010,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 110,
    imageName:
      "0cbff660a545a64824d241939ca3c40e0f2a0c0e8a2205d4bbf788200ddef641.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-10-08",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1052,
    title: "集結の華々",
    titleEnglish: "Shuuketsu no Panapana",
    artist: "飛鳥(原田ひとみ)・焔(喜多村英梨)・雅緋(平田宏美)・雪泉(原由実)",
    dateAdded: 20191017,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 134,
    imageName:
      "14446cbb8dbf5f02b501ddddea72bdc775eaf3b28efc9fc183b3c11179cf4539.webp",
    category: "バラエティ",
    releaseDate: "2019-10-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1107,
    title: "チルノのパーフェクトさんすう教室",
    titleEnglish: "Cirno's Perfect Math Class",
    artist: "ARM＋夕野ヨシミ (IOSYS) feat. miko",
    dateAdded: 20191017,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "e0f2bf3f479be1a263827925014d583337091d26bf2cd09adbc476e2e1e15286.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1108,
    title: "taboo tears you up 2017",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20191017,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 180,
    imageName:
      "8d97e8a4a3fc3e4e2f693ce42cba7811ac728441bf57159d0a70e4d6d8d696d5.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1118,
    title: "待チ人ハ来ズ。",
    titleEnglish: "Machibitohakozu.",
    artist: "豚乙女",
    dateAdded: 20191017,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "d2571510951af6d68175d6ce7587282da5a807c47b1c12377569d3cc5090fd4b.webp",
    category: "東方アレンジ",
    releaseDate: "2019-10-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1063,
    title: "Chariot",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20191031,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 128,
    imageName:
      "2a0f7c7db09712917fd4bd5b57130745e6f7a05988f77c5cf4195bdf7e1ecd5e.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-10-30",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "VII:THE CHARIOT/YUKIDAMA"
      }
    ]
  },
  {
    id: 1097,
    title: "The Light",
    titleEnglish: null,
    artist: "W&W ft. Kizuna AI",
    dateAdded: 20191031,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "ed9d3e586ac7c48e6998376589554fe7b0fd873eb55035fff689cdac5f0fa35e.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-10-30",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1098,
    title: "AIAIAI (feat. 中田ヤスタカ)",
    titleEnglish: "AIAIAI (feat. Yasutaka Nakata)",
    artist: "Kizuna AI",
    dateAdded: 20191031,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 128,
    imageName:
      "6894935c7ca7b4feecaeea03bf48fde6e0d1d732a05491515df038dad21b6455.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-10-30",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1109,
    title: "Hello, Morning",
    titleEnglish: null,
    artist: "Kizuna AI",
    dateAdded: 20191031,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "d0f1bae67c92c497ced75ab2e038a88c6bf8e8821266ddc44637ffaa826fc088.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-10-30",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1018,
    title: "ただ君に晴れ",
    titleEnglish: "Just a Sunny Day for You",
    artist: "ヨルシカ",
    dateAdded: 20191114,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 140,
    imageName:
      "422483e1ff106b9567a83d1d1694514c14f56e26da35327b238e334d1f237732.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-11-14",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1078,
    title: "VOX Diamond",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20191114,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "b322fee1ba75240bc288cdb59a07741dffd13117d3942589b6f73524e03e7bb8.webp",
    category: "TANO*C",
    releaseDate: "2019-11-14",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1091,
    title: "残酷な天使のテーゼ",
    titleEnglish: "Cruel Angel's Thesis",
    artist: "高橋洋子",
    dateAdded: 20191114,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 129,
    imageName:
      "5a38994ba55318aeb657d88856678385b93fe3579ba1e6d4a3d35cbf558566d5.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-11-14",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1110,
    title: "Pixel Galaxy",
    titleEnglish: null,
    artist: "Snail's House",
    dateAdded: 20191114,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "75d98280f93128ba0543c04f3fbae54fa0d58896291352ffed124ae739d152e8.webp",
    category: "バラエティ",
    releaseDate: "2019-11-14",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1121,
    title: "Utopia feat. shully",
    titleEnglish: null,
    artist: "HiTECH NINJA",
    dateAdded: 20191114,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 165,
    imageName:
      "d6693ab94ed95031b65e2a596f1aa4de301ecdf2be17ff6aa4f21649d638fa50.webp",
    category: "オリジナル",
    releaseDate: "2019-11-14",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "fraudulentRAV#R"
      }
    ]
  },
  {
    id: 1004,
    title: "You Only Live Once",
    titleEnglish: null,
    artist: "YURI!!! on ICE feat. w.hatano",
    dateAdded: 20191128,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 126,
    imageName:
      "8bf230313591d3a7df7cc09fbfa5424fef32a0722dc066b3dd81a5067da481bb.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-11-27",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1005,
    title: "にめんせい☆ウラオモテライフ!",
    titleEnglish: "Nimensei☆Uraomote Life!",
    artist: "土間うまる(田中あいみ)",
    dateAdded: 20191128,
    dateRemoved: 20210525,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "e557c85412a83d4ccfe6dfb58ebe2811928d7f094da26403a9931077b9a01584.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2019-11-28",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1042,
    title: "劣等上等",
    titleEnglish: "Rettou Joutou",
    artist: "Giga feat. 鏡音リン・レン",
    dateAdded: 20191128,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "5e69174847bb2c2e26c3dade7b8a7f9fd98fcacbf899370f3d482a2ebfa9e38e.webp",
    category: "ボカロ",
    releaseDate: "2019-11-27",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "Lightning Sword vs 深红鬼"
      }
    ]
  },
  {
    id: 1122,
    title: "Stratoliner",
    titleEnglish: null,
    artist: "C-Show",
    dateAdded: 20191128,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 175,
    imageName:
      "25177669afc4cfac15f372a6d7d3f8abd9a58dcd925c135b15b01a716cbf491f.webp",
    category: "オリジナル",
    releaseDate: "2019-11-27",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "YUKIDAMA"
      }
    ]
  },
  {
    id: 1127,
    title: "Honey Panic!",
    titleEnglish: null,
    artist: "KO3&Relect",
    dateAdded: 20191128,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 190,
    imageName:
      "65116708a74ec68c67fc3158e7336e73c5c06ccfccfe51353b0ce77c842b2b23.webp",
    category: "バラエティ",
    releaseDate: "2019-11-27",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1030,
    title: "初音ミクの消失",
    titleEnglish: "Hatsune Miku no Shoushitsu",
    artist: "cosMo@暴走P",
    dateAdded: 20191212,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 240,
    imageName:
      "8f552e76c1c52e461a2b5e1dc62cb44ef55cf2baa8007f99478a037cabe91685.webp",
    category: "ボカロ",
    releaseDate: "2019-12-11",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1061,
    title: "Invisible Frenzy",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20191212,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 245,
    imageName:
      "8c29e74a237df05ce701bec384f9a7f589546e1fc75a0df6afb53cb87527aed5.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-12-11",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1111,
    title: "FREEDOM DiVE↓",
    titleEnglish: null,
    artist: "xi",
    dateAdded: 20191212,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 222,
    imageName:
      "24b298ad97f0f60be0fc4ffc4db800d6c540672d23b4d89918cbda208e31ffaa.webp",
    category: "バラエティ",
    releaseDate: "2019-12-11",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1045,
    title: "Jägermeister",
    titleEnglish: null,
    artist: "Da Tweekaz",
    dateAdded: 20191224,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "35e4385a02785f265a3c9d707baa84e69e491ed33f8eb796c284498b47239425.webp",
    category: "バラエティ",
    releaseDate: "2019-12-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "Djäger"
      }
    ]
  },
  {
    id: 1047,
    title: "『エキセントリック少年ボウイ』のテーマ",
    titleEnglish: "'Eccentric Shounen Boy All Stars' Theme",
    artist: "エキセントリック少年ボウイ　オールスターズ",
    dateAdded: 20191224,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 150,
    imageName:
      "8e3d7c4281470e6ca72ac904d2769104223ddac9745415a59cf190eaa7ab23a9.webp",
    category: "バラエティ",
    releaseDate: "2019-12-23",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.7,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1050,
    title: "What's this?",
    titleEnglish: null,
    artist: "超魂團（ウルトラソウルズ）",
    dateAdded: 20191224,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 200,
    imageName:
      "6730d2b544ba7292b94436857766e119f3da5b9f615b81e1d24621a49721e348.webp",
    category: "バラエティ",
    releaseDate: "2019-12-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 6.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1123,
    title: "JINGLE DEATH",
    titleEnglish: null,
    artist: "DJ Myosuke & Gram",
    dateAdded: 20191224,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 222,
    imageName:
      "ecf4de3d02f5c8df7adbb23aa2fa0676ea41736b49355b24a33a1960bb3b964c.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2019-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1126,
    title: "Over the sweat and tears",
    titleEnglish: null,
    artist: "舞台『弱虫ペダル』キャスト",
    dateAdded: 20191224,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 160,
    imageName:
      "951277121b4ae791018224327606caa7cc3b5487bf98d546f5dcd958a5988b14.webp",
    category: "2.5次元",
    releaseDate: "2019-12-23",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 5.6,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1085,
    title: "jacaranda",
    titleEnglish: null,
    artist: "西村 隆文",
    dateAdded: 20200109,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 187,
    imageName:
      "bf69d7cf45e7968699a93bf93ba8f2fd58fdf8f97194efd06b6552c40fafe4d8.webp",
    category: "オリジナル",
    releaseDate: "2020-01-07",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1117,
    title: "CHECKER FLAG",
    titleEnglish: null,
    artist: "COSIO",
    dateAdded: 20200109,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 182,
    imageName:
      "791b604bcb3177e2b98eef71e512b9b00853653640332e8c7c142ef4256e3caa.webp",
    category: "オリジナル",
    releaseDate: "2020-01-07",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 7.2,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1128,
    title: "BLVST BEVT",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 20200109,
    dateRemoved: 0,
    gameVersion: 100,
    bpm: 170,
    imageName:
      "0ae4d790692382c32b10546a3574bf636808155f907fae84af96aa16a162046d.webp",
    category: "TANO*C",
    releaseDate: "2020-01-07",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 100,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 100,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1009,
    title: "only my railgun",
    titleEnglish: null,
    artist: "fripSide",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 143,
    imageName:
      "bc91c26599c06799a87e3e41968859df174a00c984d969d2f85e07ec65a70297.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1013,
    title: "ゴーストルール",
    titleEnglish: "Ghost Rule",
    artist: "DECO*27",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 210,
    imageName:
      "2702631eaedefaa773b957ab45af5088298966f590f27db6889494a46b04f7ae.webp",
    category: "ボカロ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1086,
    title: "Shiny Memory feat.Yukacco",
    titleEnglish: null,
    artist: "USAO & DJ Genki",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 190,
    imageName:
      "39d7ad009113ebe6b8ef6b70b7cd12f32dac7003e891c5201abdb379ea7f2a36.webp",
    category: "TANO*C",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1113,
    title: "オドループ",
    titleEnglish: "oddloop",
    artist: "フレデリック",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 172,
    imageName:
      "77f3c132935e0c269f3c2832627de539eb1d5bac0ed81f7bb4327e2c084f7361.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1115,
    title: "燐廻",
    titleEnglish: "Phosphorus",
    artist: "飛鳥(原田ひとみ)&焔(喜多村英梨)",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 195,
    imageName:
      "bb8db03c48091e08a14eadaf317f321589314c4f58000520dbbfb40eeb26bdd3.webp",
    category: "バラエティ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1207,
    title: "ロストワンの号哭",
    titleEnglish: "Lost One's Weeping",
    artist: "Neru",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 162,
    imageName:
      "cdd148c656d97ec961c67737f6df6d71eb2c98153b5072a63fb98281e330f98d.webp",
    category: "ボカロ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1208,
    title: "いーあるふぁんくらぶ",
    titleEnglish: "Ii Aru Fanclub",
    artist: "みきとP",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 145,
    imageName:
      "0e4da16d6c06fb74b158466c078b415c7307dfbc62a01580cdc601c906ac0c6d.webp",
    category: "ボカロ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1210,
    title: "悪戯センセーション",
    titleEnglish: "Mischievous Sensation",
    artist: "森羅万象",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 192,
    imageName:
      "f949a370369896f25ea5ec37841c18b1a5c8cf079ff6feedd52d28eed4dfd40f.webp",
    category: "東方アレンジ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1211,
    title: "Mami Mami Zone",
    titleEnglish: null,
    artist: "REDALiCE feat. 野宮あゆみ",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 173,
    imageName:
      "116692ac76bc1d374cdce73548f4ae00fb812b41c06075a2f85cbec69e6e3df7.webp",
    category: "東方アレンジ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1212,
    title: "Demon's Rave",
    titleEnglish: null,
    artist: "Hommarju",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 170,
    imageName:
      "fe32b8cdbd5578f67366f258ef9c862637a34fcf2d85d27678c19ba541b67f2b.webp",
    category: "オリジナル",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1213,
    title: "Murasaki",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 180,
    imageName:
      "7786d2552f5068ec96d68f7f10e1a77e12d9f3aa8845a5a53eb2269fa209e27b.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1214,
    title: "Mazy Metroplex",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 155,
    imageName:
      "303af6aa5d0c435a5964bccb34c23b01755e38417586737b17df98e1f1281a7c.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1217,
    title: "ドラマツルギー",
    titleEnglish: "Dramaturgy",
    artist: "Eve",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 149,
    imageName:
      "0672d2dfef5412f5868e0e707a95262319bf550954c2696819b60f7bb75eb288.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1265,
    title: "ナイト・オブ・ナイツ (かめりあ’s“ワンス・アポン・ア・ナイト”Remix)",
    titleEnglish: 'Night of Nights (Carmelia\'s "Once Upon a Night" Remix)',
    artist: "かめりあ",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 188,
    imageName:
      "465b94ca3cde7913410c9b612a9153be42ab4e47871060cc29986d265512b57d.webp",
    category: "東方アレンジ",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1267,
    title: "†DOOF†SENC†",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 200,
    imageName:
      "197be068231fbdaea7022d5de96fb6e28d910923033af5024a855984893e2e60.webp",
    category: "TANO*C",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1268,
    title: "LOSE CONTROL",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 20200123,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 150,
    imageName:
      "7048d6d5c17d9bdf243a02498e9abb41f4b984dc2d4c25b0545051232e1f3c79.webp",
    category: "TANO*C",
    releaseDate: "2020-01-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1215,
    title: "ベースラインやってる？笑",
    titleEnglish: "Can I Friend You on Bassbook? LOL",
    artist: "かめりあ feat. ななひら",
    dateAdded: 20200206,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 128,
    imageName:
      "4926d0164c88a89b2be9c2664987bdd216438caeb844fb5394bc713891edcbc5.webp",
    category: "バラエティ",
    releaseDate: "2020-02-04",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1216,
    title: "EU over Progress",
    titleEnglish: null,
    artist: "E.G.G. a.k.a. COSIO",
    dateAdded: 20200206,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 260,
    imageName:
      "ceafb0be7a84719a384db96f857e64efa21c1087e8bbe728ce5e3716d2a8b09c.webp",
    category: "バラエティ",
    releaseDate: "2020-02-04",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1218,
    title: "シャルル",
    titleEnglish: "Charles",
    artist: "バルーン",
    dateAdded: 20200206,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 145,
    imageName:
      "953d656957865589aa421cb04a68ebff4a8529e1bc3d9a3c535eb34524414543.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-04",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1269,
    title: "Shiny Smily Story",
    titleEnglish: null,
    artist: "hololive IDOL PROJECT",
    dateAdded: 20200213,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 168,
    imageName:
      "ae8e0747f2837d8ad73a3bb4831118c14624533d8a26e40d4d2eab54808e8c85.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1270,
    title: "Dream☆Story",
    titleEnglish: null,
    artist: "ときのそら",
    dateAdded: 20200213,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 136,
    imageName:
      "22da1c7d12b2528557d21c44b0bb220ba2006479cafc916ddda82d8ca8f113ab.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-11",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1273,
    title: "without U",
    titleEnglish: null,
    artist: "AZKi",
    dateAdded: 20200213,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 173,
    imageName:
      "8bb9ce616d23b7e17b189ceddc4813cab9b3b6344b85051a769cbdd5614e223f.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1021,
    title: "新宝島",
    titleEnglish: "Shin Takarajima",
    artist: "サカナクション",
    dateAdded: 20200220,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 157,
    imageName:
      "648a5a29830f678641998519a271946af859542e4ca951d356740e6535d40eaa.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-18",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1203,
    title: "U.S.A.",
    titleEnglish: null,
    artist: "DA PUMP",
    dateAdded: 20200220,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 140,
    imageName:
      "d9c0dad6795eb91bea7297206aa65b6b66c61343b2797c8d920da9603536b91c.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-02-18",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1221,
    title: "セツナトリップ",
    titleEnglish: "Setsuna Trip",
    artist: "Last Note.",
    dateAdded: 20200227,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 145,
    imageName:
      "fd61222762004e6a4d5557c19dc5b62c908932d07198999f1ddbbfa87a109544.webp",
    category: "ボカロ",
    releaseDate: "2020-02-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1222,
    title: "カゲロウデイズ",
    titleEnglish: "Kagerou Daze",
    artist: "じん(自然の敵P)",
    dateAdded: 20200227,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 200,
    imageName:
      "5f116745b811923ea48ed2ccb6be0ad4dc4fd48df6cd590e5270c5de4b348c18.webp",
    category: "ボカロ",
    releaseDate: "2020-02-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1272,
    title: "天ノ弱",
    titleEnglish: "Amanojaku",
    artist: "164",
    dateAdded: 20200227,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 200,
    imageName:
      "a42918eaa6b904d88ed07a730d2a78fb75201f816b0d647ad12748f1ccd8cf29.webp",
    category: "ボカロ",
    releaseDate: "2020-02-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1226,
    title: "ケロ⑨Destiny",
    titleEnglish: "Kero ⑨ Destiny",
    artist: "Silver Forest",
    dateAdded: 20200305,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 172,
    imageName:
      "dbf83efa1c92cbaf22494a671c5b9d93830647bb990688d07f848c7c9b19243f.webp",
    category: "東方アレンジ",
    releaseDate: "2020-03-03",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1227,
    title: "LOVE EAST",
    titleEnglish: null,
    artist: "暁Records",
    dateAdded: 20200305,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 168,
    imageName:
      "efe74b622b89d96268eeb6284f8b61dc304d67677471a6caf64150e6d294dfee.webp",
    category: "東方アレンジ",
    releaseDate: "2020-03-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1228,
    title: "天狗の落とし文 feat. ytr",
    titleEnglish: "Tengu no Otoshibumi feat. ytr",
    artist: "魂音泉",
    dateAdded: 20200305,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 160,
    imageName:
      "d12cbc6fb3c8d9476a5f1a17a921aa5e631a1fcfab931973534b33865d287908.webp",
    category: "東方アレンジ",
    releaseDate: "2020-03-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1229,
    title: "神寂",
    titleEnglish: "Kamisabi",
    artist: "t+pazolite",
    dateAdded: 20200305,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 180,
    imageName:
      "16c3b45f05b64292b5fc3a018f8a800402353f710667541a93b163f1488dd187.webp",
    category: "東方アレンジ",
    releaseDate: "2020-03-03",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1274,
    title: "風に乗せた願い",
    titleEnglish: "Kaze ni Noseta Omoi",
    artist: "豚乙女",
    dateAdded: 20200305,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 188,
    imageName:
      "50765ed6497fda9abc5bc7905717f8d1ac69f72d0e1ebb6e024be95732f15bda.webp",
    category: "東方アレンジ",
    releaseDate: "2020-03-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1230,
    title: "GASHATT",
    titleEnglish: null,
    artist: "onoken",
    dateAdded: 20200319,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 175,
    imageName:
      "eb96d2b51c8d3c752f1b9713b024f7e985b79632e8cc3c89a4f1173abf6f6a7a.webp",
    category: "オリジナル",
    releaseDate: "2020-03-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1275,
    title: "Strange Bar",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20200319,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 110,
    imageName:
      "d160524e48855ddcc43894a34e50aed9e55ea7e693b66095818381548837f855.webp",
    category: "TANO*C",
    releaseDate: "2020-03-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "スターリー・バニー"
      }
    ]
  },
  {
    id: 1092,
    title: "輪廻転生",
    titleEnglish: "Reincarnation",
    artist: "まふまふ",
    dateAdded: 20200326,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 196,
    imageName:
      "df1983d7ea1b51a9f6323d79c76d2647299f4ef63b9c68256ac2ea4d812fa919.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-03-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1114,
    title: "ストライク・ザ・ブラッド",
    titleEnglish: "Strike the Blood",
    artist: "岸田教団&THE明星ロケッツ",
    dateAdded: 20200326,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 208,
    imageName:
      "501fdff9243aa75cac141672e5f46de39cabab24ae13744262fa859c92815952.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-03-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1232,
    title: "Eyes on me feat. Such",
    titleEnglish: null,
    artist: "PSYQUI",
    dateAdded: 20200402,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 168,
    imageName:
      "72d13eae7b726fa7fe863573eb55380a5750eb03c1e349056dad1bbe8cae5611.webp",
    category: "バラエティ",
    releaseDate: "2020-03-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1242,
    title: "GOODWORLD",
    titleEnglish: null,
    artist: "EBIMAYO",
    dateAdded: 20200402,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 165,
    imageName:
      "9143e3645ec7e8ce8e05240afa35a2518a2c426788d8cae143e409a2db560180.webp",
    category: "バラエティ",
    releaseDate: "2020-03-31",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1243,
    title: "Altale",
    titleEnglish: null,
    artist: "削除",
    dateAdded: 20200402,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 90,
    imageName:
      "e196c34954f4f3a0a7dec5affbafd05d5da2b6f0027c0f7bac2c7e7bb223f798.webp",
    category: "バラエティ",
    releaseDate: "2020-03-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1260,
    title: "君のStarlight Road",
    titleEnglish: "Kimi no Starlight Road",
    artist: "セイネ (CV: 河上英里子) 「グルーヴコースター」より",
    dateAdded: 20200409,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 178,
    imageName:
      "ee2a09b0c18b4ae055de12207edf07733c99e6c931fe416ee499a66d6a8c3a2d.webp",
    category: "バラエティ",
    releaseDate: "2020-04-07",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1262,
    title: "FUJIN Rumble",
    titleEnglish: null,
    artist: "COSIO (ZUNTATA) 「グルーヴコースター」より",
    dateAdded: 20200409,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 192,
    imageName:
      "8b03620d396f026e373fe4dda7dd0c0f74909a259a7a85c84d16f46edaad8178.webp",
    category: "バラエティ",
    releaseDate: "2020-04-07",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1261,
    title: "聖者の鼓動",
    titleEnglish: "A Saint of Heartbeat",
    artist: "世阿弥 「グルーヴコースター」より",
    dateAdded: 20200416,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 169,
    imageName:
      "232a18d1c34dfdf2665a914b778475ecee4e457de90e810228fcb3b3274f1e3c.webp",
    category: "バラエティ",
    releaseDate: "2020-04-15",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1263,
    title: "BUCHiGiRE Berserker",
    titleEnglish: null,
    artist: "REDALiCE vs MASAKI 「グルーヴコースター」より",
    dateAdded: 20200416,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 200,
    imageName:
      "82cfabc2d2dc1841dfba08633859bca27ef67d776dfbee215b4c1f192862dbba.webp",
    category: "バラエティ",
    releaseDate: "2020-04-15",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1116,
    title: "Brain Power",
    titleEnglish: null,
    artist: "NOMA",
    dateAdded: 20200618,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 170,
    imageName:
      "34dad32f9e7263757f18e2c19864cce166601d737ebd18348d6983b749745976.webp",
    category: "バラエティ",
    releaseDate: "2020-06-15",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1258,
    title: "Ultra Red",
    titleEnglish: null,
    artist: "REDALiCE & Hommarju",
    dateAdded: 20200618,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 170,
    imageName:
      "fdb101888910354d32532dece3276e46e0e5da79d8e6cd530c6d7ebed0acf15c.webp",
    category: "TANO*C",
    releaseDate: "2020-06-15",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1259,
    title: "サイクルヒット",
    titleEnglish: "Cycle Hit",
    artist: "葛西ハーコーズ",
    dateAdded: 20200618,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 175,
    imageName:
      "c005d0b36abf43ff96477c5263e8ee2ea41b8df40944b46fd2e8e1fc15b74e4c.webp",
    category: "TANO*C",
    releaseDate: "2020-06-15",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1102,
    title: "ガンガン・ドンドン",
    titleEnglish: "GANGAN DONDON",
    artist: "ミュージカル『テニスの王子様』3rdシーズン",
    dateAdded: 20200702,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 134,
    imageName:
      "b6c0b25c6de057936565d44d794d21125117442f81def9a09a47e772c147ac11.webp",
    category: "2.5次元",
    releaseDate: "2020-06-29",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1278,
    title: "スマイル・アンド・ティアズ",
    titleEnglish: "Smile and Tears",
    artist: "ミュージカル『テニスの王子様』3rdシーズン",
    dateAdded: 20200702,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 155,
    imageName:
      "d83a36cb7a6881a5572704edd104aa2f51a1c7754643c4fe397c69c1f42b5ee6.webp",
    category: "2.5次元",
    releaseDate: "2020-06-29",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1279,
    title: "STILL HOT IN MY HEART",
    titleEnglish: null,
    artist: "ミュージカル『テニスの王子様』3rdシーズン",
    dateAdded: 20200702,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 155,
    imageName:
      "990408afa009efba27595caf828f8739d4c01dd73797eccaf897ab39d412669d.webp",
    category: "2.5次元",
    releaseDate: "2020-06-29",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1236,
    title: "ぼなぺてぃーと♡S",
    titleEnglish: "Bon Appétit♡S",
    artist: "ブレンド・A",
    dateAdded: 20200709,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 152,
    imageName:
      "31c73de24a61376ec89dbf5c3edaebed1849627710a9436da995db82c310d0a4.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-07-06",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1237,
    title: "デタラメなマイナスとプラスにおけるブレンド考",
    titleEnglish: "Detarame na Minus to Plus ni Okeru Blend Ko",
    artist: "ブレンド・A",
    dateAdded: 20200709,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 164,
    imageName:
      "569fc916713567ca354dcbdef1250ba20c98b68e7a43013e74778da88e4f460e.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-07-06",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 5.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1031,
    title: "リアル初音ミクの消失",
    titleEnglish: "Real Hatsune Miku no Shoushitsu",
    artist: "cosMo@暴走P",
    dateAdded: 20200723,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 232,
    imageName:
      "055f13a2529854cc1dfdbaf0f9d076008c8d196aa78dffe184052d5ab1a088bc.webp",
    category: "ボカロ",
    releaseDate: "2020-07-20",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1244,
    title: "チュルリラ・チュルリラ・ダッダッダ！",
    titleEnglish: "Chururira Chururira Daddadda!",
    artist: "和田たけあき(くらげP)",
    dateAdded: 20200723,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 220,
    imageName:
      "0c8a7dc0680f1d2767bdf4a89d7ba084dc228c5f2e6b7e7a3de555258e45d415.webp",
    category: "ボカロ",
    releaseDate: "2020-07-20",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1245,
    title: "おばけのウケねらい",
    titleEnglish: "Ghosts Play to the Audience",
    artist: "ピノキオピー",
    dateAdded: 20200723,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 148,
    imageName:
      "8fa2a8e85b660759a0ef0538a56ad189e58213956c0ca8898fede41330e5fb6a.webp",
    category: "ボカロ",
    releaseDate: "2020-07-20",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1246,
    title: "ベノム",
    titleEnglish: "Venom",
    artist: "かいりきベア",
    dateAdded: 20200723,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 152,
    imageName:
      "e25c0c3f35b9ef2317e607b2818781a0d7970a618d689de6184494e71385fcca.webp",
    category: "ボカロ",
    releaseDate: "2020-07-20",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1247,
    title: "Metamorphose",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 160,
    imageName:
      "5f0a5d71448b760ef250e3471845af9d29b0e492b35fb40f4c92056ce6c2731e.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "kitsura"
      }
    ]
  },
  {
    id: 1248,
    title: "MAGiC4LG1RL M3GA S7R1KE!",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 198,
    imageName:
      "d6cf229550efccb6c90df34d48f28a21c4891f5218d3bef5de4c18b79d66b689.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1249,
    title: "METEOR BURST",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 200,
    imageName:
      "9acb5bd894388ce400d32102395861f85b89bc10efd2f29bbe4dce9693e1978b.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1250,
    title: "XTREME",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 205,
    imageName:
      "06b44e158a7dbf4e88362760b93b38aab1907e090b7fabd3e0a5fdaad5d38b68.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 14,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1251,
    title: "天使光輪",
    titleEnglish: "Angel Halo",
    artist: "REDALiCE & cosMo＠暴走P",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 203,
    imageName:
      "9aa7ee0b336353c9dd98ec3737c25236c8431d5b37fbf7a575e695c1fbd1b0bd.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1276,
    title: "ツアー・ファイナル",
    titleEnglish: "Tour Final",
    artist: "C-Show",
    dateAdded: 20200806,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 108,
    imageName:
      "3998c81dab18ddebf2fc73700301077b137c68bc7420595bfd0a7a33c508906a.webp",
    category: "TANO*C",
    releaseDate: "2020-08-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1205,
    title: "青空のラプソディ",
    titleEnglish: "Aozora no Rhapsody",
    artist: "fhána",
    dateAdded: 20200820,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 135,
    imageName:
      "ef2e0f4cc10c43b8e764a9bc394f2391860cfebb2984d8b58f214b8465c87e53.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-09-21",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1206,
    title: "ダダダダ天使",
    titleEnglish: "Dadadada Tenshi",
    artist: "ナナヲアカリ",
    dateAdded: 20200820,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 180,
    imageName:
      "ec99c9063fee60a9165355d29bb87e67aeb860bf15e96e7287b9635f7d584dee.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-08-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1238,
    title: "Bravely You",
    titleEnglish: null,
    artist: "Lia",
    dateAdded: 20200820,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 152,
    imageName:
      "2aaec1397b9538c515da9f49962658f8ecec01a8ef0698228d7e5d5b00563221.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-08-17",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 6.5,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1254,
    title: "ダンシング☆サムライ",
    titleEnglish: "Dancing☆Samurai",
    artist: "崎山つばさ",
    dateAdded: 20200903,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 142,
    imageName:
      "f7ddcd3cb9dfac8704125b8a5fc0edc22ad9bfed586e69d72c6dfdee01eb2bdd.webp",
    category: "バラエティ",
    releaseDate: "2020-08-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1255,
    title: "WHITE",
    titleEnglish: null,
    artist: "超魂團（ウルトラソウルズ）",
    dateAdded: 20200903,
    dateRemoved: 0,
    gameVersion: 150,
    bpm: 186,
    imageName:
      "c9088599c47536dbdb993f75905bb13b61b6fea89b0942652d82b0f27d14f48e.webp",
    category: "バラエティ",
    releaseDate: "2020-08-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 150,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 150,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1008,
    title: "HOT LIMIT",
    titleEnglish: null,
    artist: "T.M.Revolution",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 138,
    imageName:
      "53e8ca5d8255e6a1637af3dd05b36eb9a615e7d99621c73b5c31e2055ba5291e.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1020,
    title: "ないものねだり",
    titleEnglish: "NAIMONONEDARI",
    artist: "KANA-BOON",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 175,
    imageName:
      "e15c6137e3f464ebed319b104125651c518aabcf4be34676b8a52cf7312fc9a9.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.1,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1087,
    title: "While Shining feat.Yukacco",
    titleEnglish: null,
    artist: "aran & Kobaryo",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 175,
    imageName:
      "794fed8f770284c926e522bb8732896384f237e1b2a47360b5648a99600d7dfc.webp",
    category: "TANO*C",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1224,
    title: "ブリキノダンス",
    titleEnglish: "Buriki no Dance",
    artist: "日向電工",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 172,
    imageName:
      "989244a625a54e5b5ff0bbf97d66915a79b32e7491b496395b68eeddd475bb81.webp",
    category: "ボカロ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1231,
    title: "LETHAL;WEAPON",
    titleEnglish: null,
    artist: "NOMA w/ Apo11o program ft. Yuyoyuppe",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 160,
    imageName:
      "8ac7be89fedd48d5dc0dd5d4bdd6a20a9174045e247ec46160f46d1112b43f78.webp",
    category: "オリジナル",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "LIGHTNING;SWORD"
      }
    ]
  },
  {
    id: 1264,
    title: "RAGE OF DUST",
    titleEnglish: null,
    artist: "ＳＰＹＡＩＲ",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 240,
    imageName:
      "02347653dfc0c948a6b0b9e8182325d68e0dcec3cdb41a63e4d2781bd2ef2c6a.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2001,
    title: "秒針を噛む",
    titleEnglish: "Bite the Second Hand",
    artist: "ずっと真夜中でいいのに。",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 130,
    imageName:
      "d6136b3d8116a0fde5f012a3d8421aeee0cd9ae3085fb7ce09189309a4e14467.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2002,
    title: "ガヴリールドロップキック",
    titleEnglish: "Gabriel Dropkick",
    artist:
      "ガヴリール(CV:富田美憂)、ヴィーネ(CV:大西沙織)、サターニャ(CV:大空直美)、ラフィエル(CV:花澤香菜)",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 168,
    imageName:
      "ed73a7d69bc7b9441660f4a5fdff265378ae9751bcb20cff82ea1d7ca2845ea0.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2003,
    title: "This game",
    titleEnglish: null,
    artist: "鈴木このみ",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 147,
    imageName:
      "f3a7e749202316ea4d63032482677283e1c6cb6f6c308a10ee2290581ff17927.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2004,
    title: "ポジティブ☆ダンスタイム",
    titleEnglish: "Positive☆Dance Time",
    artist: "キノシタ(kinoshita) feat.音街ウナ・鏡音リン",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 210,
    imageName:
      "06498d7c7dbc103652a89668002e6ed4f25e31ea704905d322f11d97c5432156.webp",
    category: "ボカロ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2005,
    title: "Gimme×Gimme feat. 初音ミク・鏡音リン",
    titleEnglish: "Gimme×Gimme feat. Hatsune Miku/Kagamine Rin",
    artist: "八王子P × Giga",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 105,
    imageName:
      "9ea90b46d6b17d3adbdaafea55e252132de7211f16ab8ce6f1512e96e3051e97.webp",
    category: "ボカロ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2006,
    title: "39みゅーじっく！",
    titleEnglish: "39 Music!",
    artist: "みきとP",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 130,
    imageName:
      "858c6f44463537a1c7a8e7e60df50c42b7ca5af418d550402315daafee9ded21.webp",
    category: "ボカロ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2007,
    title: "ゆけむり魂温泉 II",
    titleEnglish: "Yukemuri TamaOnSen II",
    artist: "魂音泉",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 140,
    imageName:
      "6a3624e75e2612421cf87de3fc7ae7058f660c56d6f0002a9df7fa79d307c43a.webp",
    category: "東方アレンジ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2008,
    title: "明星ロケット",
    titleEnglish: "Akeboshi Rocket",
    artist: "岸田教団&THE明星ロケッツ",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 163,
    imageName:
      "46bb96103ee195362abe16a57857c4dd6cebd543271f421b94085814f8ab503a.webp",
    category: "東方アレンジ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2009,
    title: "Calamity Fortune",
    titleEnglish: null,
    artist: "LeaF",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 200,
    imageName:
      "bcd1dd82845b886e2ee6e86bd202e3f6847449cb844fb2c82d182424491b0c6c.webp",
    category: "東方アレンジ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2011,
    title: "インドア系ならトラックメイカー",
    titleEnglish: "Indoor Kei Nara Trackmaker",
    artist: "Yunomi",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 128,
    imageName:
      "91f711573de4f5655f2e31c977ee8f732b8289694f18f903db8c0c3dbe0cf23a.webp",
    category: "バラエティ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2012,
    title: "with U",
    titleEnglish: null,
    artist: "t+pazolite & Massive New Krew feat. リリィ(CV:青木志貴)",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 155,
    imageName:
      "8b8fb8b70e6ba196be49878e880b4a4d7dacb53f39b1fe0ef0f6de4fd0c75ff7.webp",
    category: "オリジナル",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2013,
    title: "Tell Me",
    titleEnglish: null,
    artist: "RiraN",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 150,
    imageName:
      "1113fa97a84c5bc8970ceb90157bcd7214e3355d904ba64eeee7634ad6f449bd.webp",
    category: "オリジナル",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "Lightning Sword"
      }
    ]
  },
  {
    id: 2014,
    title: "THE MUZZLE FACING",
    titleEnglish: null,
    artist: "かめりあ",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 213,
    imageName:
      "3a998ed730b9b9a59a725b9481a6acb24342fbb0a5a98c1fb15f8aafb00dc048.webp",
    category: "オリジナル",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2015,
    title: "SUPER REACTOR",
    titleEnglish: null,
    artist: "Kobaryo feat. HiTNEX-X",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 152,
    imageName:
      "d52af8dc27ecad5903bbb67ded3166242f07dd9bbd96de6fb453977b85e67a47.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2016,
    title: "ONOMATO Pairing!!!",
    titleEnglish: null,
    artist: "t+pazolite feat. ななひら",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 158,
    imageName:
      "f4852b3973216a9628660c9b5f64fe18876d5742cc9cfeb9b7611d4a768d8ae8.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2017,
    title: "GENOCIDER",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 250,
    imageName:
      "cd3fb085a7706d3e8b5490b3389b800713d8e7b194f90ac5130060af2d5827e8.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2019,
    title: "ALiVE",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 170,
    imageName:
      "0e7b4fc6eec3df7165cc523c9af277997a04f1caaf87a4bfd2fb39dac4d1c0c2.webp",
    category: "TANO*C",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2023,
    title: "キラメキライダー☆",
    titleEnglish: "Kirameki Rider ☆",
    artist: "hololive IDOL PROJECT",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 182,
    imageName:
      "89ddd8297fb0502968980503c0995ad55afab90a8f585c9d50e1fbd0d171c723.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2027,
    title: "キラッとスタート (USAO Remix)",
    titleEnglish: "Kiratto Start (USAO Remix)",
    artist: "Run Girls, Run！",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 178,
    imageName:
      "dd89e5046e637c9e6ed1964fc69ac481f31ffc114631c8b29b6e93ca5e92e7c8.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2028,
    title: "Make it！ (DJ Genki Remix)",
    titleEnglish: null,
    artist: "i☆Ris",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 172,
    imageName:
      "8e562535ed7e30fa809a55654118f75f5c1ad05f62c59998a238f754ef46dff1.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2029,
    title: "ハート♥イロ♥トリドリ〜ム",
    titleEnglish: "Heart♥Iro♥Tridream",
    artist: "彩瀬なる（CV.加藤英美里）",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 140,
    imageName:
      "fbcd7ab3cb5e3473c72ef2143ec5a97f439e9eea2c34f339c22e467a0c49fa41.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2030,
    title: "Make it！",
    titleEnglish: null,
    artist: "i☆Ris",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 172,
    imageName:
      "c8092ef108427de9e12e6e1dcf8c602fd7fe9dc99ebc7292665c378edfce0743.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 5.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.4,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2031,
    title: "キラッとスタート",
    titleEnglish: "Kiratto Start",
    artist: "Run Girls, Run！",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 168,
    imageName:
      "6fc34930a3a73510bd2e3fa2d342845e89072b95ca1e291a0d476cfb77780048.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2065,
    title: "ニュー・ウェーブ",
    titleEnglish: "New Wave",
    artist: "ミュージカル『テニスの王子様』3rdシーズン",
    dateAdded: 20200917,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 150,
    imageName:
      "97d1c8d812f3e1466122f9e3fc97b2b5b0ab79369ce587e6275f6193a33c65b2.webp",
    category: "2.5次元",
    releaseDate: "2020-09-16",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2032,
    title: "アスノヨゾラ哨戒班",
    titleEnglish: "Night Sky Patrol of Tomorrow",
    artist: "Orangestar feat.IA",
    dateAdded: 20201001,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 185,
    imageName:
      "222d40b6450662187cad4d455c7b035fb9bc7b6eebc2131a4395d41cd2b31e35.webp",
    category: "ボカロ",
    releaseDate: "2020-09-28",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2033,
    title: "ヒビカセ",
    titleEnglish: "Hibikase",
    artist: "GigaReol",
    dateAdded: 20201001,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 140,
    imageName:
      "b504ed0a449ad2b8395217c5cbebcfd57675f55fd20226a822f93d1265469676.webp",
    category: "ボカロ",
    releaseDate: "2020-09-28",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2034,
    title: "脳漿炸裂ガール",
    titleEnglish: "Noushou Sakuretsu Girl",
    artist: "れるりり",
    dateAdded: 20201001,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 155,
    imageName:
      "a0c5a20e1be2f2ad467ebe195e307f3a1fcd260f024796964a85104a0673fdb1.webp",
    category: "ボカロ",
    releaseDate: "2020-09-28",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2010,
    title: "Grayed Out-Antifront-",
    titleEnglish: null,
    artist: "Getty vs. DJ DiA",
    dateAdded: 20201008,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 190,
    imageName:
      "9c01fe7a70edaa36678417c6a19b011dcd5fd11a0232aa4eea96ab7623bfe752.webp",
    category: "バラエティ",
    releaseDate: "2020-10-05",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2036,
    title: "ARTEMiS",
    titleEnglish: null,
    artist: "BlackY",
    dateAdded: 20201008,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 186,
    imageName:
      "7629d2e989f875f3990d1ec6b2602a45458d4140a59f17ea8e6508a0be780468.webp",
    category: "オリジナル",
    releaseDate: "2020-10-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2047,
    title: "Poppin' Shower",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 20201008,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 175,
    imageName:
      "7939f3e28b7272e4bc67d346294e75ab191b2788720b0558e605e921f97db4cd.webp",
    category: "TANO*C",
    releaseDate: "2020-10-05",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "ダンデライオン"
      }
    ]
  },
  {
    id: 1240,
    title: "進捗どうですか？",
    titleEnglish: "How is the Progress Going!?",
    artist: "sumijun(Halozy) feat. ななひら(Confetto)",
    dateAdded: 20201015,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 199,
    imageName:
      "8955aaa4fade748abae735d95235b38c8f0c800354e10f696c1e40e2197c5994.webp",
    category: "東方アレンジ",
    releaseDate: "2020-10-13",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2040,
    title: "Sweet Requiem",
    titleEnglish: null,
    artist: "REDALiCE & aran",
    dateAdded: 20201015,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 190,
    imageName:
      "69cfb4e68a14b57554c6a3c97d50455770af9524a16dc0f18a8ac316a8de9d2e.webp",
    category: "東方アレンジ",
    releaseDate: "2020-10-13",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2042,
    title: "Help me, ERINNNNNN!!",
    titleEnglish: null,
    artist: "ビートまりお（COOL&CREATE）",
    dateAdded: 20201015,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 184,
    imageName:
      "ad50af4ca81e7142543766932d62f2589e811c86285b1b407e24bf1c66aa92fb.webp",
    category: "東方アレンジ",
    releaseDate: "2020-10-13",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2068,
    title: "HELLO to DREAM",
    titleEnglish: null,
    artist: "井口裕香",
    dateAdded: 20201022,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 160,
    imageName:
      "1f9f81a88ca248db244efe9a912376c0d5ebe98dbba9ea111a4c6a3cfb6f8754.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-10-20",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2069,
    title: "over and over",
    titleEnglish: null,
    artist: "井口裕香",
    dateAdded: 20201022,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 170,
    imageName:
      "70c5b7ede17cf5e4bd1c13e78559bd890df6c3cd3f5d3c3bc195a2f5cdf16a2c.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-10-20",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2084,
    title: "トロピカッ☆バケーション",
    titleEnglish: "Tropica☆Vacation",
    artist: "アイズ・ヴァレンシュタイン（cv.大西沙織）",
    dateAdded: 20201022,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 162,
    imageName:
      "4bf0d16066ef637540863e57a7dc41f9e14a549f34791bf18ccda0820c77c0e0.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-10-20",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1204,
    title: "お願いマッスル",
    titleEnglish: "Onegai Muscle",
    artist: "紗倉ひびき(CV：ファイルーズあい)＆街雄鳴造(CV：石川界人)",
    dateAdded: 20201105,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 132,
    imageName:
      "03115b8281cb176ef67f85fd0a5a8b03131df2b9680fd1817a7541844610b973.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-03",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2043,
    title: "マッチョアネーム？",
    titleEnglish: "Macho Man?",
    artist: "街雄鳴造（ＣＶ：石川界人）",
    dateAdded: 20201105,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 132,
    imageName:
      "e2beb7ea5dacbe53d513d87abda5fb9722b9dd2ec8ee25edf9fc18bf8b3a2e45.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-03",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2021,
    title: "ぺこみこ大戦争！！",
    titleEnglish: "Pekomiko Great War!!",
    artist: "REDALiCE feat. 兎田ぺこら&さくらみこ",
    dateAdded: 20201119,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 180,
    imageName:
      "0835e1128ce13a0f58ba812456e635744f85a6348a5f82121e30edcb85c8fe28.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-18",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2024,
    title: "Say!ファンファーレ!",
    titleEnglish: "Say! Fanfare!",
    artist: "白上フブキ",
    dateAdded: 20201119,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 170,
    imageName:
      "ee6bfd298768df39b5085ffb1fe6eaeba2b2cfe20ff51a685b8718d849f13351.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-18",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2066,
    title: "夢見る空へ",
    titleEnglish: "Yumemiru Sora He",
    artist: "hololive IDOL PROJECT",
    dateAdded: 20201119,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 180,
    imageName:
      "7c5c07b47c32341aa6056aa91a89bb1a986e36c27886b8bd18ab493d0f4b25c6.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-18",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2067,
    title: "NEXT COLOR PLANET",
    titleEnglish: null,
    artist: "星街すいせい",
    dateAdded: 20201119,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 132,
    imageName:
      "ce903004e8df957b4009b747f3d9e72455906d6ffe312f06ebf6716cf089293b.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2020-11-18",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2037,
    title: "パニックポップ☆フェスティバル!!!",
    titleEnglish: "PanicPop☆Festival!!!",
    artist: "DJ Genki",
    dateAdded: 20201203,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 230,
    imageName:
      "c1e5c576e1e2a055ceb798f2201a9d7cf030ab03ee88d987cdf404ef556969c2.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-12-01",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2048,
    title: "Stasis feat.motoko -WACCA EDiT-",
    titleEnglish: null,
    artist: "源屋",
    dateAdded: 20201203,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 172,
    imageName:
      "143c891879bd709a508d00641f1986396c6829b34344c71face47284520dec35.webp",
    category: "TANO*C",
    releaseDate: "2020-12-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2049,
    title: "RAV#GIRL",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 20201203,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 175,
    imageName:
      "9d0c1726e2b1a8877570a044f72a5965635b98830a7ef1949bfed751ace7ab6c.webp",
    category: "TANO*C",
    releaseDate: "2020-12-01",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2070,
    title: "KALACAKLA",
    titleEnglish: null,
    artist: "aran & lapix",
    dateAdded: 20201203,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 165,
    imageName:
      "13bca3858de2618db3bd3528f35f2e5eb2934bf91b50230d13aa1441c8385d2e.webp",
    category: "TANO*C",
    releaseDate: "2020-12-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2088,
    title: "Good Night, Bad Luck.",
    titleEnglish: null,
    artist: "t+pazolite 「グルーヴコースター」より",
    dateAdded: 20201216,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 285,
    imageName:
      "c70a2a7ec51b5e2eb5a6d0cf4726120c869680e6fbcc91cd45d83f8dc2f5d335.webp",
    category: "バラエティ",
    releaseDate: "2020-12-16",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2089,
    title: "Got more raves?",
    titleEnglish: null,
    artist: "E.G.G. 「グルーヴコースター」より",
    dateAdded: 20201216,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 266,
    imageName:
      "d2c68f67d11af57437e67b6dcb353636965cdc57fff58e707632691d15af3ad0.webp",
    category: "バラエティ",
    releaseDate: "2020-12-16",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2090,
    title: "グルーヴ・ザ・ハート",
    titleEnglish: "Groove The Heart",
    artist: "ビートまりお＋あまね 「グルーヴコースター」より",
    dateAdded: 20201216,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 190,
    imageName:
      "3a050e44b53b35cf78095f2d7a68824c081436487eef0100756910af78681358.webp",
    category: "バラエティ",
    releaseDate: "2020-12-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2091,
    title: "QiXiN MAdN3ss 2153",
    titleEnglish: null,
    artist: "DJ Noriken vs MASAKI",
    dateAdded: 20201216,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 200,
    imageName:
      "de6d74e8ca7e824743fb0ad53379ba8f702c063a79c68671ee0d5fdcab134da6.webp",
    category: "オリジナル",
    releaseDate: "2020-12-16",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1256,
    title: "恋メタル",
    titleEnglish: "Koi Metal",
    artist: "P*Light",
    dateAdded: 20201224,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 165,
    imageName:
      "2b6e9d555d227894425c78f9bec42d8bb2b5bca23da6637979d7bebd8512dd10.webp",
    category: "TANO*C",
    releaseDate: "2020-12-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2059,
    title: "Fish Fight!",
    titleEnglish: null,
    artist: "野猿",
    dateAdded: 20201224,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 147,
    imageName:
      "2dc626c7725737a966a8856ce52f19a8056e51cc0eabc65dc0b4c8a35eba2471.webp",
    category: "バラエティ",
    releaseDate: "2020-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2060,
    title: "THERAPY",
    titleEnglish: null,
    artist: "group_inou",
    dateAdded: 20201224,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 150,
    imageName:
      "c2d6f1473fe81c49bb0344a9b5f116b57c85b96d5b88dc5713d6dcf46d97ec2e.webp",
    category: "バラエティ",
    releaseDate: "2020-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2062,
    title: "はげしこの夜 -Psylent Crazy Night-",
    titleEnglish: "Hageshi Kono Yoru -Psylent Crazy Night-",
    artist: "aran & Kobaryo",
    dateAdded: 20201224,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 150,
    imageName:
      "995d676035ed10af759b03775d85fc934a846350fe0a41919d0bce0906fbcb55.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2020-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2075,
    title: "シャカリキ・ファイト・ブンブン",
    titleEnglish: "Shakariki Fight Boom-Boom",
    artist: "ミュージカル『テニスの王子様』3rdシーズン",
    dateAdded: 20201224,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 158,
    imageName:
      "271875d9c6ac1a25c6d2733fdcdf5d800f384448cf8f6fe834a8d4bd25a14302.webp",
    category: "2.5次元",
    releaseDate: "2020-12-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 6.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1239,
    title: "進捗どうですか！",
    titleEnglish: "How is the Progress Going!?",
    artist: "オワタP",
    dateAdded: 20210107,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 120,
    imageName:
      "332b273a486da9aec2c9c9e63c59ca9417f9738a8c151ed8d8e00e5b96a13eaf.webp",
    category: "ボカロ",
    releaseDate: "2021-01-05",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2076,
    title: "ワールドイズマイン",
    titleEnglish: "World is Mine",
    artist: "supercell",
    dateAdded: 20210107,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 165,
    imageName:
      "ec515a700fb69c66c892520a760504070563bc7b5e01597720eecfdfdb17e833.webp",
    category: "ボカロ",
    releaseDate: "2021-01-05",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2077,
    title: "ぼくらの16bit戦争",
    titleEnglish: "Our 16bit Wars",
    artist: "sasakure. UK",
    dateAdded: 20210107,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 122,
    imageName:
      "88e91a709946a088b48f015665bfdfdd8961269af770808e186149d73dd04875.webp",
    category: "ボカロ",
    releaseDate: "2021-01-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2078,
    title: "隔絶≡タナトス",
    titleEnglish: "Kakuzetsu ≡ Thanatos",
    artist: "ろひ",
    dateAdded: 20210107,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 200,
    imageName:
      "9141ce8fa22a6e80f57086ddeb3e5a97332b6f26fef443d84997dfb6216f6b3b.webp",
    category: "ボカロ",
    releaseDate: "2021-01-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2071,
    title: "From Zero feat. 利香",
    titleEnglish: "From Zero feat. Rika",
    artist: "Neko Hacker",
    dateAdded: 20210204,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 160,
    imageName:
      "3526054d8582a865c74e6c5b2a249cefd09ab044ebcbdec9857724a8ecdf3b4a.webp",
    category: "バラエティ",
    releaseDate: "2021-02-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2072,
    title: "PRESS START!",
    titleEnglish: null,
    artist: "KOTONOHOUSE",
    dateAdded: 20210204,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 140,
    imageName:
      "fd3332dbd6d7eee8f45f5453f1cca906449611372febe04c17299570f9990f18.webp",
    category: "バラエティ",
    releaseDate: "2021-02-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2073,
    title: "TWISTSTEP",
    titleEnglish: null,
    artist: "Pa's Lam System",
    dateAdded: 20210204,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 170,
    imageName:
      "b0d3f00fd1287b3497399f454dfe583598460fa69f4150781e2e56ec15d85586.webp",
    category: "バラエティ",
    releaseDate: "2021-02-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2074,
    title: "Future Cαndy",
    titleEnglish: null,
    artist: "YUC'e",
    dateAdded: 20210204,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 180,
    imageName:
      "9adcfa281f68c1f94accb5dd889f0a458e2fb44638a7ee44301122e5ad9b1c31.webp",
    category: "バラエティ",
    releaseDate: "2021-02-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2046,
    title: "猫娘",
    titleEnglish: "Neko Musume",
    artist: "かねこちはる",
    dateAdded: 20210218,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 140,
    imageName:
      "47b67be668f9136e73a15cf5f7c1345bf4a6726fc04cc7422fda13ed83a46e63.webp",
    category: "オリジナル",
    releaseDate: "2021-02-16",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2053,
    title: "フリーフォール",
    titleEnglish: "Freefall",
    artist: "Zekk",
    dateAdded: 20210218,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 180,
    imageName:
      "b2fcbaf38886d691751fd8dcc893c521af95b35b72f16c972c4a799eb1289aca.webp",
    category: "オリジナル",
    releaseDate: "2021-02-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "↓Rafraud↓"
      }
    ]
  },
  {
    id: 2054,
    title: "Liberate",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20210218,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 155,
    imageName:
      "ac261381f3399380cad798e2607cf5e8cdd9bee46cd496632476a0f4223d5f27.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-02-16",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2055,
    title: "Animosity",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20210218,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 210,
    imageName:
      "6d8f5431a0581e7615aebece00f75154be37b5609e4f15e0442eee8da1e37597.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-02-16",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2056,
    title: "Big Bang",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 20210218,
    dateRemoved: 0,
    gameVersion: 200,
    bpm: 160,
    imageName:
      "9a088e49971fe41c9b152e59bfc13a5346430ec6583b6b15444e1229a77170b5.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-02-16",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 200,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 200,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1209,
    title: "六兆年と一夜物語",
    titleEnglish: "Rokuchonen to Ichiya Monogatari",
    artist: "kemu",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 186,
    imageName:
      "e6ccc26a6452dcad96b89d8261b900611f737b9ee30af6019d437f938d9cdb68.webp",
    category: "ボカロ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1219,
    title: "サクリファイス",
    titleEnglish: "Sacrifice",
    artist: "まふまふ",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 192,
    imageName:
      "c9c56adfec65017958d8f7bcb940a3f2dd338895aef5af950af1209555a0413a.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1241,
    title: "進捗WARS feat．ビートまりお",
    titleEnglish: "Shinchoku WARS feat. Beat Mario",
    artist: "ARM(IOSYS)",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 170,
    imageName:
      "5bba02cf5f7431932f777c257b8a27ae2384c792d2ae4feb746374943b36737b.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2058,
    title: "sister's noise",
    titleEnglish: null,
    artist: "fripSide",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 144,
    imageName:
      "712aec6ab2cbf4940fc1781b69f6b5b320d9f2e34c607bed18ee345c326b4f30.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2079,
    title: "Weg",
    titleEnglish: null,
    artist: "ユアミトス ｢Lanota｣より",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 188,
    imageName:
      "c8fdcade2a5d82a94cb88915ea0b4d6af5509666da7eb2909aad7b20aa54cd5f.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2080,
    title: "Apocalypse",
    titleEnglish: null,
    artist: "アリスシャッハと魔法の楽団 ｢Lanota｣より",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 220,
    imageName:
      "17356f1b8878e053bb502d6f04355788f654d7fa4c3a5eb3e78208c4340cf397.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2081,
    title: "Rainmaker",
    titleEnglish: null,
    artist: "Kamome sano ｢Lanota｣より",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "13e7f0da79dad006646cae162c00c4a8fe0c39bf87e3a12b5055bacccc9fcc69.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2082,
    title: "You are the Miserable",
    titleEnglish: null,
    artist: "t+pazolite ｢Lanota｣より",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 163,
    imageName:
      "08e5154f757cac9d09490162b95607d5a0bb6b1b94c648375e05e1c121c723de.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2083,
    title: "Stasis",
    titleEnglish: null,
    artist: "Maozon ｢Lanota｣より",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "5e84dd24b72c7eece7e8f565afda72a4bf03ed78dfaa574344d00e9155bcc267.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2092,
    title: "ホイホイ☆幻想ホロイズム",
    titleEnglish: "HOI-HOI☆Illusory Holoism",
    artist: "宝鐘マリン with ホロイズムファンタジー",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 195,
    imageName:
      "af671f750e25e40657cdbebf992ae0e1069176022d2f2fe97c84178eced14fd3.webp",
    category: "東方アレンジ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2202,
    title: "なだめスかし Negotiation",
    titleEnglish: null,
    artist: "鹿乃と宇崎ちゃん",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 150,
    imageName:
      "bc55f70466a0f1e98e5a6842d89278513158c1a0b55a3ad15066e13430cb0d85.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2203,
    title: "非実在系女子たちはどうすりゃいいですか？",
    titleEnglish: "What Should I Do for Non-Existent Girls?",
    artist: "綾瀬理恵",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 158,
    imageName:
      "43481f6869666d2e6929670f591379a3b2c873bb46d4fe2eff79aedf15f9e375.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2206,
    title: "Scream out!",
    titleEnglish: null,
    artist: "A-One",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 165,
    imageName:
      "f3c5096fed9421ad1e5155335ca411809ef94c00000bc22357a7bc056c7ab058.webp",
    category: "東方アレンジ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2207,
    title: "MAGENTA POTION",
    titleEnglish: null,
    artist: "EmoCosine",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 150,
    imageName:
      "4a09f7111ced87cc860c027bca2c1539cbb41955652b21caececc8b324ced80e.webp",
    category: "バラエティ",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2208,
    title: "Megaton Killer",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 220,
    imageName:
      "d0b6718662cc40750f5a29733d81f31c300258c87f6b7823d9badc589b0604a9.webp",
    category: "TANO*C",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2209,
    title: "ATAMA WARUI",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 175,
    imageName:
      "e19d3a40c7c7510e8776e73419f933951de0212459d21d8afa1dd820d809f58f.webp",
    category: "TANO*C",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 400,
        charter: "やくさんす？ VS レイエズ"
      }
    ]
  },
  {
    id: 2210,
    title: "LIN NE KRO NE feat. lasah",
    titleEnglish: null,
    artist: "sasakure.UK",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 250,
    imageName:
      "6bb9aa9501f623e5314f9360232de790b7884e07fba4268a813ededf99ee8dfb.webp",
    category: "オリジナル",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2211,
    title: "Lhaksha",
    titleEnglish: null,
    artist: "Feryquitous",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 191,
    imageName:
      "c6aef61fa2501481c1bc1f85761e74e67d40ceea59b1514bd7b87d7075cba822.webp",
    category: "オリジナル",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2212,
    title: "SHAKE!",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "bc3200a18e39d76224075729cdbb012c08850e8236fdc583180e3840bd05c39d.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2213,
    title: "DUAL BREAKER XX",
    titleEnglish: null,
    artist: "Srav3R vs Getty",
    dateAdded: 20210311,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 200,
    imageName:
      "5d55dfeb21e6aa589e4b3e31cb8e5788f12e276d4266a241e8b96224d25ef935.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-03-10",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2205,
    title: "テレキャスタービーボーイ",
    titleEnglish: "Telecaster B-Boy",
    artist: "すりぃ feat.鏡音レン",
    dateAdded: 20210325,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 182,
    imageName:
      "7d72de57b85291fd82c4f448c3bc6c91201409ef7b67c822cae2c9c65093374c.webp",
    category: "ボカロ",
    releaseDate: "2021-03-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2214,
    title: "バレリーコ",
    titleEnglish: "Barerii Ko",
    artist: "みきとP",
    dateAdded: 20210325,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 150,
    imageName:
      "9afa7c3b731465edad8f94c6f6e72760dedfa7c4c87d3c98c97b204ed74cabac.webp",
    category: "ボカロ",
    releaseDate: "2021-03-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2215,
    title: "フィクサー",
    titleEnglish: "Fixer",
    artist: "ぬゆり",
    dateAdded: 20210325,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 135,
    imageName:
      "cacbb5997115f880fe1ac358f0308196ee99e6bede85ba95c6f9a3a779e15248.webp",
    category: "ボカロ",
    releaseDate: "2021-03-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2216,
    title: "だれかの心臓になれたなら",
    titleEnglish: "Darekano Shinzou ni Naretanara",
    artist: "ユリイ・カノン feat.GUMI",
    dateAdded: 20210325,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 145,
    imageName:
      "5175dd340258412f0e51b70bcc544422a6b6c2b57448240cd3c66e75019fa084.webp",
    category: "ボカロ",
    releaseDate: "2021-03-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.1,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2038,
    title: "患部で止まってすぐ溶ける ～ 狂気の優曇華院",
    titleEnglish: "Kanbu de Tomatte Sugu Tokeru - Kyouki no Udongein",
    artist: "ARM＋夕野ヨシミ (IOSYS) feat. miko",
    dateAdded: 20210408,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 200,
    imageName:
      "13a562a1ccce4939dee4cec168591ecc8d5835dccb6c33f9e1c248624d7c076a.webp",
    category: "東方アレンジ",
    releaseDate: "2021-04-06",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2039,
    title: "物凄い勢いでけーねが物凄いうた",
    titleEnglish: "Monosugoi Ikioi de Keine ga Monosugoi Uta",
    artist: "Halozy",
    dateAdded: 20210408,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "1776844ca83165b5ae1ce78911bddedbed4d0c0653d6713f0dd3664b00d758d3.webp",
    category: "東方アレンジ",
    releaseDate: "2021-04-06",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2085,
    title: "PUPA",
    titleEnglish: null,
    artist: "モリモリあつし",
    dateAdded: 20210415,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 202,
    imageName:
      "feece5b0bedb3f7e37190b6f16247efff8356523e5b2571e0da4516c2fd6cefa.webp",
    category: "バラエティ",
    releaseDate: "2021-04-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2217,
    title: "Destr0yer",
    titleEnglish: null,
    artist: "削除 feat Nikki Simmons",
    dateAdded: 20210415,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 90,
    imageName:
      "aba8290ff05294e2b72607b3b9682222820bcc6c68a7d73c01d0217bdab9823a.webp",
    category: "バラエティ",
    releaseDate: "2021-04-13",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2218,
    title: "もぺもぺ",
    titleEnglish: "Mope Mope",
    artist: "LeaF",
    dateAdded: 20210415,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 100,
    imageName:
      "44ceb2fa1dca869c148645ba1611f5b930f4c8b1bafa76c0b578b09f2b8183fb.webp",
    category: "バラエティ",
    releaseDate: "2021-04-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2219,
    title: "Popping Happiness!",
    titleEnglish: null,
    artist: "DJ Genki & P*Light",
    dateAdded: 20210429,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "f628a540634458175a9b665e528cb6225fe49f5821d826fa8687ae3ae6454ff9.webp",
    category: "TANO*C",
    releaseDate: "2021-04-27",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2220,
    title: "Madwing",
    titleEnglish: null,
    artist: "DJ Myosuke & aran",
    dateAdded: 20210429,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "dd76c14414624f5311289c8f3e0292919b149b79c6ac4a989b0648a8eb225ec2.webp",
    category: "TANO*C",
    releaseDate: "2021-04-27",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2221,
    title: "TRICKL4SH 220",
    titleEnglish: null,
    artist: "Lite Show Magic",
    dateAdded: 20210429,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 220,
    imageName:
      "c7836946b9bee08a0104208a67bc10de3b823876cd93b4409417e9f89401c0f1.webp",
    category: "TANO*C",
    releaseDate: "2021-04-27",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2222,
    title: "チルノは覚醒サマーデイズ！",
    titleEnglish: "Cirno Awakens to Summer Days!",
    artist: "森羅万象",
    dateAdded: 20210513,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 174,
    imageName:
      "d39003477e2204615badd168c99b0b8a3df210d23c7b143a88c7cde04c16456b.webp",
    category: "東方アレンジ",
    releaseDate: "2021-05-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2223,
    title: "エピクロスの虹はもう見えない",
    titleEnglish: "Epicross no Niji wa mo Mienai",
    artist: "SYNC.ART'S feat. 美里",
    dateAdded: 20210513,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 155,
    imageName:
      "35d576cbc1252915f65e360b5cb08692d6e60c90141c1637564cee70d2d90c73.webp",
    category: "東方アレンジ",
    releaseDate: "2021-05-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.3,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2224,
    title: "ARROW RAIN feat.ayame",
    titleEnglish: null,
    artist: "Masayoshi Minoshima(Alstroemeria Records)",
    dateAdded: 20210513,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 180,
    imageName:
      "2014cf84e109a7add29540731e9fac58c94e7caed5370ec3b86fc90e5c094137.webp",
    category: "東方アレンジ",
    releaseDate: "2021-05-11",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2225,
    title: "四次元跳躍機関",
    titleEnglish: "Yon Jigen Choyaku Kikan [4D Jump Engine]",
    artist: "koutaq",
    dateAdded: 20210513,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 135,
    imageName:
      "792c3e70cc49b0860b655588b11f664d759ed3056729a04754c2d27fa4aa0b97.webp",
    category: "東方アレンジ",
    releaseDate: "2021-05-11",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2226,
    title: "Destructive Little Sister",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20210513,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 495,
    imageName:
      "3e05b39464c2af38cc9632c435e48234a199529036a68939561f8537dac36f97.webp",
    category: "東方アレンジ",
    releaseDate: "2021-05-11",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2243,
    title: "LOVE!HUG!GROOVY!!",
    titleEnglish: null,
    artist: "Happy Around!＆Peaky P-key 「D4DJ Groovy Mix」より",
    dateAdded: 20210527,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 157,
    imageName:
      "7d5866da27e421e0a66da110f030e336b2cee82cb6be68d9b8654ed058f6cd41.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-05-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2244,
    title: "Dig Delight!",
    titleEnglish: null,
    artist: "Happy Around! 「D4DJ Groovy Mix」より",
    dateAdded: 20210527,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 179,
    imageName:
      "6fdb6f8d1adfa6937be3a6e40292c5a94d49ef9963f525cebf232ce158879f2d.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-05-26",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2245,
    title: "電乱★カウントダウン",
    titleEnglish: "Electric Chaos★Countdown",
    artist: "Peaky P-key 「D4DJ Groovy Mix」より",
    dateAdded: 20210527,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 139,
    imageName:
      "9f18a4d96da7dd20c550312d32397d80692fcd352a318daa2b6890b973212250.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-05-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2246,
    title: "Photon Melodies",
    titleEnglish: null,
    artist: "Photon Maiden 「D4DJ Groovy Mix」より",
    dateAdded: 20210527,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 128,
    imageName:
      "a19f5c0e7f8f2551b898639335ff4f52d6b3afceebf7cc2ab4a363c71cc53aa6.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-05-26",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 11.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2251,
    title: "ぐるぐるDJ TURN!!",
    titleEnglish: "Guru Guru DJ TURN!!",
    artist: "Happy Around! feat. KYOKO & SAKI 「D4DJ Groovy Mix」より",
    dateAdded: 20210527,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 220,
    imageName:
      "0c632d28155d98f7076eeb9b2c5f5ab1fd75b4cf5f5eac0ef9530d4df1f0857b.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-05-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.1,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2247,
    title: "やけにインザレイン feat. 小林私",
    titleEnglish: "YAKENI in the Rain feat. Kobayashi Watashi",
    artist: "t+pazolite",
    dateAdded: 20210610,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 220,
    imageName:
      "6b3b6039403ace643c2cde7f86206178d2e083e8c41019b9ae42dd94157d074a.webp",
    category: "TANO*C",
    releaseDate: "2021-06-08",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2248,
    title: "Traveller feat.moimoi",
    titleEnglish: null,
    artist: "かめりあ vs DJ Genki",
    dateAdded: 20210610,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 170,
    imageName:
      "dc59c35a84fdce2488c4749675261d5769a889dd67cde2fe3265b38138e7a9bf.webp",
    category: "TANO*C",
    releaseDate: "2021-06-08",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2249,
    title: "FLVSH OUT",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 20210610,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 160,
    imageName:
      "8603ec91379055726538a015f3591da57889bd0b08c3b9d2ee9a84031136bd96.webp",
    category: "TANO*C",
    releaseDate: "2021-06-08",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2250,
    title: "BSCS",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 20210610,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 155,
    imageName:
      "d43aba573228f252c2948893bcdef95792068a4dfbdac69b75f99df34ae1f1ca.webp",
    category: "TANO*C",
    releaseDate: "2021-06-08",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2229,
    title: "Night Club Junkie",
    titleEnglish: null,
    artist: "YUC'e",
    dateAdded: 20210624,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 120,
    imageName:
      "285e014d10872bc428e1f3a0e5a7f9b9c4297a4068323277c70745bc4c1a86a7.webp",
    category: "バラエティ",
    releaseDate: "2021-06-23",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 6.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2230,
    title: "Cauliflower",
    titleEnglish: null,
    artist: "HiTECH NINJA",
    dateAdded: 20210624,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 138,
    imageName:
      "6dfff158b6877b32755499f7d84ebf0da8bb3ea59b6d061bedcd7a7c54a8e814.webp",
    category: "オリジナル",
    releaseDate: "2021-06-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2231,
    title: "Purple Skies",
    titleEnglish: null,
    artist: "Mameyudoufu",
    dateAdded: 20210624,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 185,
    imageName:
      "e182a0ba93a7c56a68c0f11f313fa0bc31c98ba4e95c9493c5e9de21ed697b9d.webp",
    category: "オリジナル",
    releaseDate: "2021-06-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "YUKIDAMA"
      }
    ]
  },
  {
    id: 2252,
    title: "ソロモン・ナイト",
    titleEnglish: "Solomon Night",
    artist: "「アズールレーン」より",
    dateAdded: 20210701,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 170,
    imageName:
      "9aaa9d7dc2d5bb086a67a106962245a279cd4cbf261d7f1f58ce5ab1d1a6ab88.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-06-29",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2253,
    title: "cœur",
    titleEnglish: null,
    artist: "Polaris「アズールレーン」より",
    dateAdded: 20210701,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 188,
    imageName:
      "bd89a3f43fb76481adb6b2a21488a010ebc33c828b5bb54b5b0136e7c52f1b9f.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-06-29",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2254,
    title: "私はNo 1！",
    titleEnglish: "I am No 1",
    artist: "サンディエゴ（CV:伊藤あすか）「アズールレーン」より",
    dateAdded: 20210701,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 178,
    imageName:
      "d9a2fc196cd9a4f69470a005de7c4f63bd08179749cdd5d90797e27c2459527e.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-06-29",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2232,
    title: "EVE",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 20210715,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 200,
    imageName:
      "58cbbaa8d29c7936af95bb27088c08a6f2156e83a42385f4b28539731ca16c35.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-07-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2234,
    title: "Lost Illusion",
    titleEnglish: null,
    artist: "Yooh",
    dateAdded: 20210715,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 135,
    imageName:
      "6b7dc7e3972e6a1fec1bf97a9c648a280132d28fb1163f36dd742a8d83bba849.webp",
    category: "オリジナル",
    releaseDate: "2021-07-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2235,
    title: "eden",
    titleEnglish: null,
    artist: '漆黒の堕天使《Gram》†Versus† "聖刻"の熾天使《Gram》',
    dateAdded: 20210715,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 245,
    imageName:
      "3afce4c0b8feb273da8d498133d37a11e137c60b01e5723335bab07733980df9.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-07-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2236,
    title: "Silentphobia",
    titleEnglish: null,
    artist: "t+pazolite VS 削除",
    dateAdded: 20210715,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 290,
    imageName:
      "ed772b255b7968e315d9bd3fc59626a8c37a47aaee7846a0fb00588bbbf1160b.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-07-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 14.0,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2255,
    title: "Eternal Ending",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20210715,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 400,
    imageName:
      "c7a60f32e24e6ac90796c46012c8c68c96ee47ae9034bf74cd1c9166ecc0020e.webp",
    category: "TANO*C",
    releaseDate: "2021-07-13",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2256,
    title: "さんさーら！",
    titleEnglish: "Samsara!",
    artist: "ARuFa",
    dateAdded: 20210729,
    dateRemoved: 0,
    gameVersion: 250,
    bpm: 140,
    imageName:
      "e76ae15b0244740abe8f6321f8ff476d617f651b5e0c57008a48a97eeacdf71a.webp",
    category: "バラエティ",
    releaseDate: "2021-07-27",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 250,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 250,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2239,
    title: "トリノコシティ",
    titleEnglish: "Torinoko City",
    artist: "40mP",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 135,
    imageName:
      "1b5cebb191e7db0da7d3be2dc73a89382e385305fc1a078dab38e5c19861867e.webp",
    category: "ボカロ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3003,
    title: "Fam☆Fam☆Time!",
    titleEnglish: null,
    artist: "ド葛本社",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 150,
    imageName:
      "6974da4b6c8db1a1d9d57100bac1476e033d5c12da8693c4644e9265538baae8.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3005,
    title: "KING",
    titleEnglish: null,
    artist: "Kanaria",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 166,
    imageName:
      "68e1dd456b16e0720e1ec8aaf8f3029828f394755388c2262478c87a2560c5f0.webp",
    category: "ボカロ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3006,
    title: "ダーリンダンス",
    titleEnglish: "Darling Dance",
    artist: "かいりきベア",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 153,
    imageName:
      "7eab87c6dad838a1bb345933a23a6385f2db0d42d81aaf2f10472457a4d3c486.webp",
    category: "ボカロ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3007,
    title: "サマータイムレコード",
    titleEnglish: "Summertime Record",
    artist: "じん",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 185,
    imageName:
      "aaf5e2d403e985c47328d8a806f41ee42e3ecec80f8f040b301df42453d8c032.webp",
    category: "ボカロ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3008,
    title: "Machinery of Avoid",
    titleEnglish: null,
    artist: "Noizenecio",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "8d733ddfcce404ffce2757a54f3f444a40cb28a0f866c5d2572d6954e79634bc.webp",
    category: "TANO*C",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3009,
    title: "Datamania (tpz Overheat Remix)",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "27b8cadb830a6fad411a276216ce1be19f9b8f4d7856868d6696a6ce1226f838.webp",
    category: "TANO*C",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3011,
    title: "Ouvertüre",
    titleEnglish: null,
    artist: "USAO & DJ Genki feat. ルーン(CV:河瀬茉希)",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "1b74151ef7a98c68f85579c219f8500f011523150fdd7e00b844845cef8bc934.webp",
    category: "オリジナル",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3012,
    title: "Love Kills U",
    titleEnglish: null,
    artist: "EmoCosine",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 160,
    imageName:
      "a1fd5fceb401d835593700b8a354350e5f08c2422b9598b939bb6c66096c9332.webp",
    category: "オリジナル",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "PastelTangent"
      }
    ]
  },
  {
    id: 3013,
    title: "超MANJIラッシュ",
    titleEnglish: "Super Manji Rush",
    artist: "Massive New Krew",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 205,
    imageName:
      "3954db3c156d9177e53548b6563f11f491021fc5f7ee9ede05bdf0a9384fc893.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3015,
    title: "YOG",
    titleEnglish: null,
    artist: "モリモリあつし",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 201,
    imageName:
      "beac9430988072ce57c2532da4e4d554355b255e231101a0d6d7811ec6321f5a.webp",
    category: "オリジナル",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3016,
    title: "Meta-Mysteria",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 205,
    imageName:
      "b2220ad58ea1bbbc315d86a13662afeb020c442d6dddd2694f5804a0dd318c7e.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3017,
    title: "Avant Raze",
    titleEnglish: null,
    artist: "Sampling Masters MEGA",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "98871d98029612d929e5c08f9dc9fe575fb14d5ab86c2140b21ec76a576594d4.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3018,
    title: "#1f1e33",
    titleEnglish: null,
    artist: "かめりあ(EDP)",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 181,
    imageName:
      "ea34dd9c2ba7cd3ecb0cd85e0277de7234bfb07ed77038434e25d38121777e8b.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3019,
    title: "Arcahv",
    titleEnglish: null,
    artist: "Feryquitous",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 191,
    imageName:
      "a36c9861ffe4d5a327b1e157b5055fd51f8a256cd7d76d41ddeba4b419c90fa2.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3020,
    title: "最強STRONGER",
    titleEnglish: "SAIKYOSTRONGER",
    artist: "REDALiCE vs USAO",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 205,
    imageName:
      "641fd96700ee92cfa920972b92359aa00dfe4c70a6e2bf49791c4355d4e6bca7.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3021,
    title: "Sheriruth (Laur Remix)",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "22cb6e0190eabc6f3e8e60e3af68f419e03927875777158ee06e512171be9d25.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3022,
    title: "Let you DIVE! (nitro rmx)",
    titleEnglish: null,
    artist: "nitro (lowiro)",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 185,
    imageName:
      "057348477eb69e9fe507270e528fe8ab6ffaba100408ab33cc84963437d6f2e3.webp",
    category: "バラエティ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3023,
    title: "うっせぇわ",
    titleEnglish: "Usseewa",
    artist: "Ado",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 178,
    imageName:
      "b815e2c9a9017d15d34bba1425397a95b499090c9d960f8c01f6dc89f250b834.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-12-07",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3028,
    title: "Kira☆Kira☆Night",
    titleEnglish: null,
    artist: "KO3 & Relect",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 190,
    imageName:
      "4b3864506e40834f01dcc108d6de0cc49563e1ff9968613e3a2cbe95c267375f.webp",
    category: "オリジナル",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3029,
    title: "Crime Wave",
    titleEnglish: null,
    artist: "REDALiCE feat. 野宮あゆみ",
    dateAdded: 20210810,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 156,
    imageName:
      "25280b213975ea67579b9357816124bb7c45d208f085516695f6f66ef526d9c0.webp",
    category: "東方アレンジ",
    releaseDate: "2021-08-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2204,
    title: "叩ケ　叩ケ　手ェ叩ケ",
    titleEnglish: "Clap, Clap, Clap Your Hands (Tatake Tatake Tetatake)",
    artist: "SIRO",
    dateAdded: 20210826,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 160,
    imageName:
      "02464df8f7fbc2eb87e8541dad8368d1e9548faac1e9b37d5e9136c1c265bb95.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-12-07",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2227,
    title: "透明声彩",
    titleEnglish: "Toumei Seisai",
    artist: "YuNi",
    dateAdded: 20210826,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 140,
    imageName:
      "34a5cfe80c8fcd561992bc5ecb07e1b9ddd0f5712c517d39b48319d895c02a9b.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-08-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2228,
    title: "Fly to NEW WORLD",
    titleEnglish: null,
    artist: "ミライアカリ",
    dateAdded: 20210826,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 158,
    imageName:
      "9acfb2799d1441be4c93d667f14cdd178b28cc8114726d523056d063f621ea5a.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-08-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3031,
    title: "Break Through Myself feat. Risa Yuzuki",
    titleEnglish: null,
    artist: "DJ Myosuke & Laur",
    dateAdded: 20210909,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "01b1ab3218b98d39e1489fd6bba704f0668f1ae2d7cd0c9182754f5bf16c886a.webp",
    category: "TANO*C",
    releaseDate: "2021-09-07",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3033,
    title: "Chobit Flavor",
    titleEnglish: null,
    artist: "aran & t+pazolite",
    dateAdded: 20210909,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "bdff7b505e30dad647d57954233f724b4eb6b52a7d58085850d2897e90d363b2.webp",
    category: "TANO*C",
    releaseDate: "2021-09-07",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3034,
    title: "D3LTA QOMPLEX",
    titleEnglish: null,
    artist: "Getty & Srav3R & DJ Noriken",
    dateAdded: 20210909,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "92ee1542d37e20b3184628c311f04a8671fd826d90d8b100b1e236b3b7f2788a.webp",
    category: "TANO*C",
    releaseDate: "2021-09-07",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2240,
    title: "メニメニマニマニ",
    titleEnglish: "Menimeni Manimani",
    artist: "高宮なすの(鳴海杏子)",
    dateAdded: 20210923,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 154,
    imageName:
      "aa229c8d8c90d3aa974f35206387120a911fd27540ea7f18dba6d2b6c587c95d.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-09-21",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3024,
    title: "怪盗Fの台本（シナリオ）〜消えたダイヤの謎〜",
    titleEnglish: "Phantom Thief F's Scenario ~Mystery of the Missing Diamond~",
    artist: "ひとしずく×やま△",
    dateAdded: 20211007,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 128,
    imageName:
      "557840c61c0b3e86120c07fd4f8e499b4f3e343a6b94f4861d8a82f274d29bde.webp",
    category: "ボカロ",
    releaseDate: "2021-10-05",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3026,
    title: "おねがいダーリン",
    titleEnglish: "Onegai Darling",
    artist: "OИE (song by ナナホシ管弦楽団)",
    dateAdded: 20211007,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "b6fc5227e6ebabdffb7ab17e7fea9ae3165346d2c3aa3514479e00637c42d322.webp",
    category: "ボカロ",
    releaseDate: "2021-10-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3035,
    title: "ちがう!!!",
    titleEnglish: "We Are Different!!! (or Same)",
    artist: "ダイナミック自演ズ",
    dateAdded: 20211007,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 181,
    imageName:
      "19aef4366d5f8430e56a95a3c1603f849106de6541c4d6a070b18e2ac05bb299.webp",
    category: "ボカロ",
    releaseDate: "2021-10-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 1032,
    title: "ワールズエンド・ダンスホール",
    titleEnglish: "World's End Dancehall",
    artist: "wowaka",
    dateAdded: 20211021,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 171,
    imageName:
      "f84f4ee0cf7527a23d05d877137c94827ffe09796f4fef2cc5a5ee4c1962f306.webp",
    category: "ボカロ",
    releaseDate: "2021-10-20",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 2238,
    title: "炉心融解",
    titleEnglish: "Meltdown",
    artist: "iroha",
    dateAdded: 20211021,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 165,
    imageName:
      "274e4ac71da11274c2be3e0926037b685f36b9e7f3207895aacc82aee47f9702.webp",
    category: "ボカロ",
    releaseDate: "2021-10-20",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3025,
    title: "∞(2018Remake)",
    titleEnglish: null,
    artist: "cosMo＠暴走P feat.初音ミク",
    dateAdded: 20211021,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 190,
    imageName:
      "31e3b164c0827515f2a98302d9dfb89bd6ad29bcdcf25b6c258ea48ce6a210f4.webp",
    category: "ボカロ",
    releaseDate: "2021-10-20",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3036,
    title: "Lights of Muse",
    titleEnglish: null,
    artist: "Ayatsugu_Otowa",
    dateAdded: 20211111,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "9b69a1f9c178d4e0032fb494dc2f1b2e64bf00d803a9add9997cbcc424fbef3b.webp",
    category: "バラエティ",
    releaseDate: "2021-11-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3040,
    title: "粉骨砕身カジノゥ",
    titleEnglish: "Funkotsu Saishin Casino",
    artist: "モリモリあつし",
    dateAdded: 20211111,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 198,
    imageName:
      "b2faaf897e0842a9826215de35a09dbbc3122eba97b525fcfe16bbf66888aedf.webp",
    category: "バラエティ",
    releaseDate: "2021-11-03",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.1,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3041,
    title: "The 90's Decision",
    titleEnglish: null,
    artist: "MYUKKE.",
    dateAdded: 20211111,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 128,
    imageName:
      "f087b22e6acb98c9676eccc08a92753c37f6f662031def0c79b5aaf6d517acc6.webp",
    category: "バラエティ",
    releaseDate: "2021-11-03",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3037,
    title: "XODUS",
    titleEnglish: null,
    artist: "DJ Myosuke & Gram",
    dateAdded: 20211118,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 202,
    imageName:
      "1050c89b965b5ccfdd7aa71c013318e17a2b258ef77423cf30f4b8229e415e19.webp",
    category: "バラエティ",
    releaseDate: "2021-11-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3038,
    title: "Comet Coaster",
    titleEnglish: null,
    artist: "DJ Noriken & aran",
    dateAdded: 20211118,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "5e1b68f10175468f6fb5395a9f4fe8ee27535b813150607461123ce804e6c538.webp",
    category: "バラエティ",
    releaseDate: "2021-11-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3039,
    title: "恋のMoonlight",
    titleEnglish: "Koi no Moonlight",
    artist: "REDALiCE feat. 犬山たまき",
    dateAdded: 20211118,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 128,
    imageName:
      "90adcb85396dee6accd729726ee9e73d5d0c45abb19cf72a3e74f7a0962f7e2e.webp",
    category: "バラエティ",
    releaseDate: "2021-11-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3027,
    title: "花たちに希望を",
    titleEnglish: "Hanatachi ni Kibou o",
    artist: "Sound piercer feat.DAZBEE",
    dateAdded: 20211202,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 187,
    imageName:
      "3f79bf851a2c72cd84d6f02199d1a3ff57dd3d7e72bd442f6938ef7909ca1f06.webp",
    category: "バラエティ",
    releaseDate: "2021-11-30",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3042,
    title: "NightTheater",
    titleEnglish: null,
    artist: "わかどり",
    dateAdded: 20211202,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 151,
    imageName:
      "8b1d7caf4d69011dcff629a7acd7e452451e118eb9307fa6ae82c503847d97f9.webp",
    category: "バラエティ",
    releaseDate: "2021-11-30",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3030,
    title: "ヒトガタ",
    titleEnglish: "HITOGATA",
    artist: "HIMEHINA",
    dateAdded: 20211209,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 150,
    imageName:
      "d4479681124a15fbfe98a8d5bca37b456f69a6686c05af6cc0cd173aaaa89b8f.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2021-12-07",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3044,
    title: "DANGEROOOOUS JUNGLE",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20211224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 160,
    imageName:
      "07c3255b3148dc794c15d6c701572fba6e5ad49b78466e07b893648b0eaa3413.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-12-23",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3045,
    title: "Dimension Hacker",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20211224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 343,
    imageName:
      "8193056f16db5df3f3df8b0f09aa0b9245a6f1402d0bdfcdab92a7653922df70.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3046,
    title: "EPHMR",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20211224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 202,
    imageName:
      "e657225f11be3ab8bcaa12bdf32a7eac623d9bff1f3742282abee5ab142ebe39.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-12-23",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3047,
    title: "クリムゾン帝王",
    titleEnglish: "Crimson Emperor",
    artist: "REDALiCE",
    dateAdded: 20211224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 230,
    imageName:
      "8073a6da9209aafc6ca44bb285f44c175f99cb9aa7257a0c27334d595e305c42.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2021-12-23",
    sheets: [
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3048,
    title: "メルト",
    titleEnglish: "Melt",
    artist: "supercell",
    dateAdded: 20220113,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 170,
    imageName:
      "710913864d84c3b9735122f3e9c8689b2548243d71e86542a70a9fe2b3b93ee9.webp",
    category: "ボカロ",
    releaseDate: "2022-01-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3049,
    title: "天樂",
    titleEnglish: "Tengaku",
    artist: "ゆうゆ",
    dateAdded: 20220113,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 232,
    imageName:
      "54350416bdfd1bf76f066353a232c084ef6bc1c29e65f82d2feebc58dcc49b20.webp",
    category: "ボカロ",
    releaseDate: "2022-01-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3050,
    title: "吉原ラメント",
    titleEnglish: "Yoshiwara Lament",
    artist: "亜沙",
    dateAdded: 20220113,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 192,
    imageName:
      "8f235c5325a066792f4d98680583ecb58e9de07907e015289254293fd6f25318.webp",
    category: "ボカロ",
    releaseDate: "2022-01-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3055,
    title: "アゲナゲン",
    titleEnglish: "Again And Again",
    artist: "餓鬼レンジャー feat. 梅田サイファー",
    dateAdded: 20220120,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "fd6af8df7600b3d57ae716667fb8b419ab22308bbc7a1cb5d81707f1d31ca804.webp",
    category: "バラエティ",
    releaseDate: "2022-01-18",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3056,
    title: "ファムファタール",
    titleEnglish: "Femme Fatale",
    artist:
      "ギルガメッシュ（CV：大塚剛央）、千極兆司（CV：立花慎之介）、緋野天魔（CV：小野賢章）、神水鶴久遠（CV：広瀬裕也）、皇麗夢（CV：豊永利行）",
    dateAdded: 20220127,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 124,
    imageName:
      "cf8a0588221c6df6113c1272cb81f2baea39397909a695a0999a87f4b0ad47fc.webp",
    category: "バラエティ",
    releaseDate: "2022-01-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3057,
    title: "cloud IX",
    titleEnglish: null,
    artist: "NOMA",
    dateAdded: 20220210,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 150,
    imageName:
      "bdaad390ec2ac33073f45808d2bf21b67a04027e0bbca46af6cc9ce79b49d05d.webp",
    category: "オリジナル",
    releaseDate: "2022-02-08",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3004,
    title: "Grip & Break down !!",
    titleEnglish: null,
    artist: "SOUND HOLIC feat. Nana Takahashi",
    dateAdded: 20220224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 160,
    imageName:
      "5263e5ad7885710afa7de0a24dbcf5e9c6dce238d7a76217dac02e3d0e392e99.webp",
    category: "東方アレンジ",
    releaseDate: "2022-02-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3059,
    title: "CENSORED!!",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20220224,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 195,
    imageName:
      "3a4125ea4df77a6859b2deb3da57676bf8b78679dfe103142cdaaba893da459f.webp",
    category: "東方アレンジ",
    releaseDate: "2022-02-22",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3058,
    title: "神",
    titleEnglish: "Kami",
    artist: "DJ Myosuke vs MASAKI",
    dateAdded: 20220227,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 190,
    imageName:
      "865567c59e026a9158c09329f3add9d7e89acce088c63404b1379ac04f649e0c.webp",
    category: "オリジナル",
    releaseDate: "2022-02-26",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3052,
    title: "Candy Star",
    titleEnglish: null,
    artist: "DJ Genki feat. Yukacco",
    dateAdded: 20220324,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "ccb1a73ba122fbc3cea84b93af708273aaec32317aab69981f6aad0e05a852a9.webp",
    category: "TANO*C",
    releaseDate: "2022-03-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3053,
    title: "Onigami",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20220324,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 150,
    imageName:
      "ea4949d6d210e5cc39264f213e75009484ef1117c74b6eb7f023bedd5394b6da.webp",
    category: "TANO*C",
    releaseDate: "2022-03-22",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.2,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3060,
    title: 'Invisible Frenzy (Camellia\'s "593: Insanely Fluctuated" Remix)',
    titleEnglish: null,
    artist: "Camellia",
    dateAdded: 20220414,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 593,
    imageName:
      "186ab1faacc9a110e21720d8ef8c938fa3c9663a0900d414c529b75cdbf0a054.webp",
    category: "TANO*C",
    releaseDate: "2022-04-12",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3061,
    title: "GENOCIDER (Kobaryo's FTN-Remix)",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20220421,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 294,
    imageName:
      "c4c090bfadfd0f5466d5792efc2d9f61d83151269c378aab5874337a4dd54eea.webp",
    category: "TANO*C",
    releaseDate: "2022-04-19",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3062,
    title: "Möbius",
    titleEnglish: null,
    artist: "USAO & Camellia",
    dateAdded: 20220428,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 230,
    imageName:
      "f66bc0febd20ef74724c9536ebbe49e2119690ba95f88f6d528b91ef70333245.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2022-04-26",
    sheets: [
      {
        difficulty: 8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 15.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3063,
    title: "You & DIE",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20220519,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 210,
    imageName:
      "43c5e74dc6566e6a75670b2e182ba09d6d000cf0d248dcb3c038ef4c17e4b809.webp",
    category: "TANO*C",
    releaseDate: "2022-05-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3032,
    title: "Reach My Voice",
    titleEnglish: null,
    artist: "TANO*C ALL STARS",
    dateAdded: 20220602,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 171,
    imageName:
      "8cc0ee2a847df260d8a54cb285f01cceb973bc82d0de9f05080d7e70dd98813d.webp",
    category: "TANO*C",
    releaseDate: "2022-05-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3087,
    title: "Ready Go feat. Yukacco",
    titleEnglish: null,
    artist: "DJ Genki",
    dateAdded: 20220624,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 170,
    imageName:
      "d3b5661ed6bdbf8a853abc501031963af3f0447694b138380b7280518b66ef67.webp",
    category: "TANO*C",
    releaseDate: "2022-06-22",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3071,
    title: "Big Daddy",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20220625,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 190,
    imageName:
      "5a04a672b3dcdedf0ff087a6af9f6529347ec78ab328973e1e0b93be6a2fec4d.webp",
    category: "TANO*C",
    releaseDate: "2022-06-23",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3078,
    title: "N3XTAGE",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 20220626,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "75033e90fabe125346487ffb9c020068eb777ff7e0f1e912a190e4359ae371bd.webp",
    category: "TANO*C",
    releaseDate: "2022-06-24",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "ROCHE LIMIT"
      }
    ]
  },
  {
    id: 3092,
    title: "NIGHTWAVE FRAGMENTS",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20220627,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 190,
    imageName:
      "4be7d138569ae06341edf21e7867f518a05c0004bade4a9bf17cf8817c820ca4.webp",
    category: "TANO*C",
    releaseDate: "2022-06-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3083,
    title: "GAKKY",
    titleEnglish: null,
    artist: "Getty",
    dateAdded: 20220628,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 300,
    imageName:
      "1e8d6071192528676916f710f00d3ac4fc3f810fec497b397c97502f57d1a98c.webp",
    category: "TANO*C",
    releaseDate: "2022-06-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3084,
    title: "SUPER EMULATOR",
    titleEnglish: null,
    artist: "Kobaryo feat. HiTNEX-X",
    dateAdded: 20220629,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 208,
    imageName:
      "53b8f53f7457b7906c0e22ef7270c13aacb46bb120a2e73fe8b80ddb828aa494.webp",
    category: "TANO*C",
    releaseDate: "2022-06-27",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3081,
    title: "Brand New World feat. Yukacco",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20220630,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 128,
    imageName:
      "4063a2de8ba30c0a521b3da82a5fb79e9f89e1b9703f4b98b3f6dc2ac59d895a.webp",
    category: "TANO*C",
    releaseDate: "2022-06-28",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3074,
    title: "T+ VS SHARK",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20220701,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "1f0eb902a3f0ecafccbbc41c990846779ae8bd1e593e475b7f010863e80e0007.webp",
    category: "TANO*C",
    releaseDate: "2022-06-29",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3090,
    title: "えくすとりーむ↑↑おんがくスクール feat. ななひら",
    titleEnglish: "Extreme Music School feat. Nanahira",
    artist: "Massive New Krew & RoughSketch",
    dateAdded: 20220702,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 210,
    imageName:
      "06de017ab06c6978dc0c4e4f6dd2946e699c9eec1785ba3cf1bedd664541a8b7.webp",
    category: "TANO*C",
    releaseDate: "2022-06-30",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3080,
    title: "Avenue",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20220703,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 128,
    imageName:
      "d45bdc62e85c448777a90118ebaa7db366c79303b8eabceb505be036c2c8e45d.webp",
    category: "TANO*C",
    releaseDate: "2022-07-01",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "狐憑き"
      }
    ]
  },
  {
    id: 3079,
    title: "Middle",
    titleEnglish: null,
    artist: "Srav3R",
    dateAdded: 20220704,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 126,
    imageName:
      "5ec702bd853d938f4f2d7cea547f21cdb0f7fffa36d1a00340e087eabfce269f.webp",
    category: "TANO*C",
    releaseDate: "2022-07-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 7.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3085,
    title: "Obtain An Unused Whale In The Abstract Sea",
    titleEnglish: null,
    artist: "Kobaryo",
    dateAdded: 20220705,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 108,
    imageName:
      "e063963ef48c6219138e3b09cf3d8a2c656ce2e83cc3379616db37b65bdf3e0c.webp",
    category: "TANO*C",
    releaseDate: "2022-07-03",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3077,
    title: "EXTRA HARD",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20220706,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 215,
    imageName:
      "43e99a4c0f732a587b31a715b64d2d80683677bed6e80368ecbb88e590a563a2.webp",
    category: "TANO*C",
    releaseDate: "2022-07-04",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3088,
    title: "Odin",
    titleEnglish: null,
    artist: "Gram",
    dateAdded: 20220707,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 200,
    imageName:
      "049f9ef5fa9c72034b0d13156ddb4d3f3af1d9d1f095fd049e867a186d88b501.webp",
    category: "TANO*C",
    releaseDate: "2022-07-05",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.7,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.6,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3086,
    title: "Viyella's Nightmare",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20220708,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 220,
    imageName:
      "bbf9cb183771a569bbfb95d96872a6c8f58787518754a425bb03403306995b92.webp",
    category: "TANO*C",
    releaseDate: "2022-07-06",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 11,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3076,
    title: "1BPM",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20220709,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 1,
    imageName:
      "6c5bb8a334eea44ab33714d1e3c40276eec1d9ba8b823dec6bb9fc90125000fa.webp",
    category: "TANO*C",
    releaseDate: "2022-07-07",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.7,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3072,
    title: "BPM=RT",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20220710,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 1962,
    imageName:
      "4838f8e3ed246cd9c5c083e75ebf8077f495b3e16a049976367f2b31ffc78466.webp",
    category: "TANO*C",
    releaseDate: "2022-07-08",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3075,
    title: "最先端坊将軍３",
    titleEnglish: "Top Shogun 3",
    artist: "SAISEN TURN",
    dateAdded: 20220711,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 174,
    imageName:
      "b6a41fd7689d40967cc57f9d2506bd44786d12e97ba429bcae085ee833da1843.webp",
    category: "TANO*C",
    releaseDate: "2022-07-09",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.8,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3089,
    title: "We are the Massive New Krew (2020Edit)",
    titleEnglish: null,
    artist: "Massive New Krew",
    dateAdded: 20220712,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 150,
    imageName:
      "8242e4e93dd621904dad91985d2595dc785fff604f6fe06d20db766285155266.webp",
    category: "TANO*C",
    releaseDate: "2022-07-10",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 14.1,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3091,
    title: "To the sky -wacca edit- feat.motoko",
    titleEnglish: null,
    artist: "源屋",
    dateAdded: 20220713,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "30e2e8134c41332e61f27904d12fca91cb62d545af765f9bdf65dc71d428b1c9.webp",
    category: "TANO*C",
    releaseDate: "2022-07-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 8.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3093,
    title: "Keep on Groovin' feat. mow*2",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 20220714,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "5a0f6f79be7e5e6ba4e2ff17a6e3c9393f526ecbc3fa45b57049b3a9634bd9e5.webp",
    category: "TANO*C",
    releaseDate: "2022-07-12",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.9,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.5,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3073,
    title: "Crush Out",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20220715,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 176,
    imageName:
      "7c84622b3f7af0672506b7f28c8a25894c1710a02079af0de66ae08a11177478.webp",
    category: "TANO*C",
    releaseDate: "2022-07-13",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 10.2,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.9,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3082,
    title: "Everybody Say HARDCORE TANO*C",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20220716,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 170,
    imageName:
      "8b2f3f2e272fe0903b31dab95cfcf6547a12500fdd51d55b45d060a060f1a6af.webp",
    category: "TANO*C",
    releaseDate: "2022-07-14",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.1,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.4,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3094,
    title: "Scramble TANO*C",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20220717,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 175,
    imageName:
      "f3b48f11be827f4048cb593db197d42c86c29ee579c38b93b0cf0f53e57664ff.webp",
    category: "TANO*C",
    releaseDate: "2022-07-15",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12.8,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 3064,
    title: "DIVE With Ü",
    titleEnglish: null,
    artist:
      "HARDCORE TANO*C & エリザベス（CV:大西沙織） & リリィ（CV:青木志貴） & ルーン（CV:河瀬茉希）",
    dateAdded: 20220718,
    dateRemoved: 0,
    gameVersion: 300,
    bpm: 180,
    imageName:
      "7f79cf957915d73bb5b80703a6e84204a4bf99c18fd50a4a11d1bfeb3a1ab5ef.webp",
    category: "オリジナル",
    releaseDate: "2022-07-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 9.6,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 13.3,
        gameVersion: 300,
        charter: "Marvelous"
      },
      {
        difficulty: 12,
        gameVersion: 300,
        charter: "Marvelous"
      }
    ]
  },
  {
    id: 4001,
    title: "ぼくの夢、メチャクソ無限湧き (ななひら ver.)",
    titleEnglish: "My dreams were totally crushed! (Nanahira ver.)",
    artist: "ARuFa & t+pazolite & かめりあ",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 205,
    imageName: "S04/uT_J_S04_001.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "ななひらハリケーン/やくさんす？"
      }
    ]
  },
  {
    id: 4002,
    title: "Blossom",
    titleEnglish: null,
    artist: "Synthion",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_002.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4003,
    title: "BULK UP (GAME EXCLUSIVE EDIT)",
    titleEnglish: null,
    artist: "USAO & Yuta Imai",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_003.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4008,
    title: "春を告げる",
    titleEnglish: "Haru wo tsugeru",
    artist: "yama",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 120,
    imageName: "S04/uT_J_S04_008.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Kursain"
      },
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Kursain"
      },
      {
        difficulty: 12.2,
        gameVersion: 400,
        charter: "Kursain"
      }
    ]
  },
  {
    id: 4019,
    title: "君のせい",
    titleEnglish: "Kimi no Sei",
    artist: "the peggies",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 174,
    imageName: "S04/uT_J_S04_019.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Kursain"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "Kursain"
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "Kursain"
      }
    ]
  },
  {
    id: 4020,
    title: "君のせい",
    titleEnglish: "Seisyun Complex",
    artist: "青春コンプレックス",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_020.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "あど・ざ・さみい！"
      },
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "あど・ざ・さみい！"
      },
      {
        difficulty: 11.5,
        gameVersion: 400,
        charter: "あど・ざ・さみい！"
      }
    ]
  },
  {
    id: 4021,
    title: "Chakra",
    titleEnglish: null,
    artist: "uma",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 165,
    imageName: "S04/uT_J_S04_021.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 9.3,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 13.1,
        gameVersion: 400,
        charter: "「YASU」"
      }
    ]
  },
  {
    id: 4035,
    title: "ÅMARA(大未来電脳)",
    titleEnglish: null,
    artist: "sasakure.UK 「プロジェクトセカイ」より",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 230,
    imageName: "S04/uT_J_S04_035.webp",
    category: "ボカロ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 12.1,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 14.0,
        gameVersion: 400,
        charter: "SNOWBÅLL(大未来雪玉)"
      }
    ]
  },
  {
    id: 4036,
    title: "caesura.",
    titleEnglish: null,
    artist: "nm-y feat. AKA",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_036.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Tairitsu"
      },
      {
        difficulty: 10.6,
        gameVersion: 400,
        charter: "Tairitsu ft. Irrena"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "靖"
      },
      {
        difficulty: 14.5,
        gameVersion: 400,
        charter: "CODE:Seraphina"
      }
    ]
  },
  {
    id: 4039,
    title: "ラグトレイン",
    titleEnglish: "Lagtrain",
    artist: "inabakumori",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 147,
    imageName: "S04/uT_J_S04_039.webp",
    category: "ボカロ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 11.8,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "やくさんす？"
      }
    ]
  },
  {
    id: 4028,
    title: "Hainuwele",
    titleEnglish: null,
    artist: "ETIA. 「CHUNITHM」より",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_028.webp",
    category: "バラエティ",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Tairitsu"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "Tairitsu"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "Tairitsu"
      }
    ]
  },
  {
    id: 4041,
    title: "Gestalt",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20240702,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 126,
    imageName: "S04/uT_J_S04_041.webp",
    category: "TANO*C",
    releaseDate: "2024-07-02",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 8.4,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "タノシストアカスタマ"
      }
    ]
  },
  {
    id: 4014,
    title: "Rebuff",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20250101,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: "160-256",
    imageName: "S04/uT_J_S04_014.webp",
    category: "TANO*C",
    releaseDate: "2025-01-01",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "「レイエズ」"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "「ヤス VS レイエズ」"
      }
    ]
  },
  {
    id: 4046,
    title: "Colors",
    titleEnglish: null,
    artist: "REDALiCE feat. Ayumi Nomiya",
    dateAdded: 20250101,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 160,
    imageName: "S04/uT_J_S04_046.webp",
    category: "東方アレンジ",
    releaseDate: "2025-01-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Gull vs. audi0"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "Gull vs. Vespera H.Q. & audi0"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "Gull vs. Vespera H.Q."
      }
    ]
  },
  {
    id: 4048,
    title: "Joe Fight",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20250101,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: "175 (dB)",
    imageName: "S04/uT_J_S04_048.webp",
    category: "TANO*C",
    releaseDate: "2025-01-01",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "「YASU」"
      },
      {
        difficulty: 14,
        gameVersion: 400,
        charter: "「TERRORIZE THE ARCADE」"
      }
    ]
  },
  {
    id: 4049,
    title: "ラビットホール",
    titleEnglish: "Rabbit Hole",
    artist: "DECO*27",
    dateAdded: 20250101,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_049.webp",
    category: "ボカロ",
    releaseDate: "2025-01-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "♥あどれいぬさみい♥ vs. Lightning Sword"
      },
      {
        difficulty: 9.4,
        gameVersion: 400,
        charter: "♥あどれいぬさみい♥ vs. Lightning Sword"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "♥あどれいぬさみい♥ vs. Lightning Sword"
      }
    ]
  },
  {
    id: 4052,
    title: "Make Up Your World feat. キョンシーのCiちゃん & らっぷびと",
    titleEnglish: null,
    artist: "t+pazolite and Srav3R",
    dateAdded: 20250101,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_052.webp",
    category: "TANO*C",
    releaseDate: "2025-01-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Tiiger 2023"
      },
      {
        difficulty: 9.9,
        gameVersion: 400,
        charter: "Tiiger 2023"
      },
      {
        difficulty: 12.6,
        gameVersion: 400,
        charter: "Tiiger vs. nb1rs 2023"
      }
    ]
  },
  {
    id: 4055,
    title: "Asteroid [feat. blaxervant]",
    titleEnglish: null,
    artist: "DJ NECOJITA",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_055.webp",
    category: "TANO*C",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "ngxbody."
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "DJ NGOBODY."
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4056,
    title: "B.B.K.K.B.K.K.",
    titleEnglish: null,
    artist: "nora2r",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_056.webp",
    category: "バラエティ",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "ヤ.ヤ.ス.ス.ヤ.ス.ス."
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "ヤ.ヤ.ス.ス.ヤ.ス.ス."
      },
      {
        difficulty: 13.1,
        gameVersion: 400,
        charter: "ヤ.ヤ.ス.ス.ヤ.ス.ス."
      },
      {
        difficulty: 0,
        gameVersion: 400,
        charter: ".ス.ス.ヤ.ス.ス.ヤ.ヤ [ 戻 ]"
      }
    ]
  },
  {
    id: 4004,
    title: "Caramelldansen (Speedycake Remix)",
    titleEnglish: null,
    artist: "Caramella Girls",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 165,
    imageName: "S04/uT_J_S04_004.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Kursain vs Oakleyman"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Kursain vs Oakleyman"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "Kursain vs Oakleyman"
      }
    ]
  },
  {
    id: 4058,
    title: "Cheatreal",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_058.webp",
    category: "TANO*C",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      }
    ]
  },
  {
    id: 4061,
    title: "IMPULSE // WEAVER",
    titleEnglish: null,
    artist: "onumi VS DossyX",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 172,
    imageName: "S04/uT_J_S04_061.webp",
    category: "オリジナル",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "BEAVER BELIEVER"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "BEAVER BELIEVER"
      },
      {
        difficulty: 12.3,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      }
    ]
  },
  {
    id: 4064,
    title: "INTERNET YAMERO",
    titleEnglish: null,
    artist: "Aiobahn feat. KOTOKO",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 185,
    imageName: "S04/uT_J_S04_064.webp",
    category: "バラエティ",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "SiameseDerp"
      },
      {
        difficulty: 9.9,
        gameVersion: 400,
        charter: "SiameseDerp"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "shinonome_atsushi vs. Vespera H.Q."
      }
    ]
  },
  {
    id: 4066,
    title: "唱",
    titleEnglish: "Show",
    artist: "Ado",
    dateAdded: 20250125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 132,
    imageName: "S04/uT_J_S04_066.webp",
    category: "バラエティ",
    releaseDate: "2025-01-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "Oakleyman"
      },
      {
        difficulty: 12.4,
        gameVersion: 400,
        charter: "Vespera H.Q."
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "深红鬼 vs Lightning 唱"
      }
    ]
  },
  {
    id: 4067,
    title: "Blows Up Everything",
    titleEnglish: null,
    artist: "USAO 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 215,
    imageName: "S04/uT_J_S04_067.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "saKe v.s. Vespera H.Q."
      }
    ]
  },
  {
    id: 4068,
    title: "Confessions of a Rotten Girl ft. Hatsune Miku",
    titleEnglish: null,
    artist: "SAWTOWNE",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_068.webp",
    category: "ボカロ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "レイエズ ft. Lightning Sword"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "レイエズ x Lightning Sword ft. Vespera H.Q.(R-18 edition)"
      }
    ]
  },
  {
    id: 4069,
    title: "Got It Bad",
    titleEnglish: null,
    artist: "USAO",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 205,
    imageName: "S04/uT_J_S04_069.webp",
    category: "TANO*C",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 10.5,
        gameVersion: 400,
        charter: "Vespera H.Q."
      },
      {
        difficulty: 14,
        gameVersion: 400,
        charter: "Vespera H.Q. vs Lightning Sword"
      }
    ]
  },
  {
    id: 4070,
    title: "強風オールバック (feat.歌愛ユキ)",
    titleEnglish: "Kyoufuu All Back (feat. Kaai Yuki)",
    artist: "Yukopi",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 135,
    imageName: "S04/uT_J_S04_070.webp",
    category: "ボカロ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "「ヤス」"
      },
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "Kursain & audi0c0aster1"
      },
      {
        difficulty: 11.9,
        gameVersion: 400,
        charter: "Kursain ft. Vespera. H. Q."
      },
      {
        difficulty: 13.1,
        gameVersion: 400,
        charter: "「ヤス」"
      }
    ]
  },
  {
    id: 4071,
    title: "my flow",
    titleEnglish: null,
    artist: "crayvxn 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 157,
    imageName: "S04/uT_J_S04_071.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Binary"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "Binary"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "Binary v.s. Lightning Sword"
      }
    ]
  },
  {
    id: 4072,
    title: "N3V3R G3T OV3R",
    titleEnglish: null,
    artist: "C-Show 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 128,
    imageName: "S04/uT_J_S04_072.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "III:THE EMPRESS/atomsk"
      }
    ]
  },
  {
    id: 4073,
    title: "POWER OF UNITY",
    titleEnglish: null,
    artist: "Zekk 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_073.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4074,
    title: "Straight into the lights",
    titleEnglish: null,
    artist: "Cosmograph 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 90,
    imageName: "S04/uT_J_S04_074.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Vespera H.Q."
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Oakleyman"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "lI1176 (ヤス remix)"
      },
      {
        difficulty: 14.2,
        gameVersion: 400,
        charter: "T Balls 2"
      }
    ]
  },
  {
    id: 4076,
    title: "Happy Synthesizer",
    titleEnglish: null,
    artist: "EasyPop",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 127,
    imageName: "S04/uT_J_S04_076.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "twis v.s. Vespera H.Q."
      },
      {
        difficulty: 12.3,
        gameVersion: 400,
        charter: "tiiger ft. Vespera H.Q."
      }
    ]
  },
  {
    id: 4010,
    title: "Latent Kingdom",
    titleEnglish: null,
    artist: "Laur vs 大国奏音 「maimai」より",
    dateAdded: 20250401,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 201,
    imageName: "S04/uT_J_S04_010.webp",
    category: "バラエティ",
    releaseDate: "2025-04-01",
    sheets: [
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 14.3,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4030,
    title: "�",
    titleEnglish: "Null",
    artist: "Schwank",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: "140-260",
    imageName: "S04/uT_J_S04_030.webp",
    category: "オリジナル",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "YUKIDAMA"
      },
      {
        difficulty: 11.6,
        gameVersion: 400,
        charter: "<ヤス>"
      },
      {
        difficulty: 14.3,
        gameVersion: 400,
        charter: "YUKIDAMA"
      },
      {
        difficulty: 15,
        gameVersion: 400,
        charter: "�"
      }
    ]
  },
  {
    id: 4087,
    title: "egoIST",
    titleEnglish: null,
    artist: "SubjectLoser",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_087.webp",
    category: "オリジナル",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "dandEGO"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "fraudulentEGO"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "dandEGO vs. fraudulentEGO"
      },
      {
        difficulty: 14.0,
        gameVersion: 400,
        charter: "WACCA PLUS FUMEN TEAM「小我」"
      }
    ]
  },
  {
    id: 4084,
    title: "ミラクルポップ☆アドベンチャー!!!!!",
    titleEnglish: "MIRACLE POP ADVENTURE!!!!!",
    artist: "DJ Genki",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_084.webp",
    category: "TANO*C",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      }
    ]
  },
  {
    id: 4083,
    title: "How To Make 音ゲ~曲!",
    titleEnglish: null,
    artist: "F. Rabbeat feat. マスタード",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 185,
    imageName: "S04/uT_J_S04_083.webp",
    category: "バラエティ",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4082,
    title: "Feels So Right feat. Renko",
    titleEnglish: null,
    artist: "Mysteka",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_082.webp",
    category: "バラエティ",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 8.8,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 10.6,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 13.1,
        gameVersion: 400,
        charter: "Panaman ft. Vespera H. Q."
      }
    ]
  },
  {
    id: 4040,
    title: "Distorted Fate",
    titleEnglish: null,
    artist: "Sakuzyo 「Phigros」より",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 150,
    imageName: "S04/uT_J_S04_040.webp",
    category: "バラエティ",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4085,
    title: "Rrhar'il",
    titleEnglish: null,
    artist: "Team Grimoire 「Phigros」より",
    dateAdded: 20250517,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_085.webp",
    category: "バラエティ",
    releaseDate: "2025-05-17",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 8.9,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "Rocket-Propelled Snowball"
      },
      {
        difficulty: 14.2,
        gameVersion: 400,
        charter: "ティンダロスより来たる風雪"
      }
    ]
  },
  {
    id: 4089,
    title: "Chronomia",
    titleEnglish: null,
    artist: "Lime",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 227,
    imageName: "S04/uT_J_S04_089.webp",
    category: "バラエティ",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "MaximumP"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "MaximumP"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "MaximumP"
      }
    ]
  },
  {
    id: 4091,
    title: "Get Your Wish",
    titleEnglish: null,
    artist: "Porter Robinson",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 95,
    imageName: "S04/uT_J_S04_091.webp",
    category: "バラエティ",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "unoriginaluno"
      },
      {
        difficulty: 6.8,
        gameVersion: 400,
        charter: "unoriginaluno"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "nurtured one"
      }
    ]
  },
  {
    id: 4092,
    title: "Mãos para cima! ~手を上げな~",
    titleEnglish: null,
    artist: "めろくる | Mellowcle",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 150,
    imageName: "S04/uT_J_S04_092.webp",
    category: "ボカロ",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Put your twis in the air!"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "Estenda a mão e dance em todo o mundo!"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "Uni duni tê!"
      }
    ]
  },
  {
    id: 4093,
    title: "Mujinku-Vacuum Track#ADD8E6-",
    titleEnglish: null,
    artist: "NoKANY",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 203,
    imageName: "S04/uT_J_S04_093.webp",
    category: "バラエティ",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "saKe"
      }
    ]
  },
  {
    id: 4094,
    title: "Twisted Drop Party",
    titleEnglish: null,
    artist: "t+pazolite & Getty",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_094.webp",
    category: "TANO*C",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Garum"
      },
      {
        difficulty: 10.1,
        gameVersion: 400,
        charter: "Garum"
      },
      {
        difficulty: 13.1,
        gameVersion: 400,
        charter: "Garum & Oakleyman"
      }
    ]
  },
  {
    id: 4095,
    title: "惑星ループ",
    titleEnglish: "Planet Loop",
    artist: "NayutalieN",
    dateAdded: 20250826,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_095.webp",
    category: "ボカロ",
    releaseDate: "2025-08-26",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Oakleyman"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "Lightning Sword"
      }
    ]
  },
  {
    id: 4096,
    title: "DAWNBREAKER",
    titleEnglish: null,
    artist: "DJ Noriken 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 150,
    imageName: "S04/uT_J_S04_096.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 12.3,
        gameVersion: 400,
        charter: "SNOWBREAKER"
      }
    ]
  },
  {
    id: 4097,
    title: "ICEBURN",
    titleEnglish: null,
    artist: "Srav3R 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_097.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "TiiG3R"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "ICEBALL"
      }
    ]
  },
  {
    id: 4098,
    title: "Random Access Emotions",
    titleEnglish: null,
    artist: "aran 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_098.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 12.0,
        gameVersion: 400,
        charter: "Twisumi Aoi"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "twis vs. Ice Money Twinks"
      }
    ]
  },
  {
    id: 4099,
    title: "STARTLINER",
    titleEnglish: null,
    artist: "kz(livetune)／歌：オンゲキシューターズ 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 135,
    imageName: "S04/uT_J_S04_099.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 11.6,
        gameVersion: 400,
        charter: "SNOWLINER"
      }
    ]
  },
  {
    id: 4100,
    title: "Stellar:Dream",
    titleEnglish: null,
    artist: "EmoCosine + Synthion 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 250,
    imageName: "S04/uT_J_S04_100.webp",
    category: "バラエティ",
    releaseDate: "2025-11-11",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "キラキラ猫！/vs/ ~レイ~ /vs/ ヤクサンス"
      },
      {
        difficulty: 14.2,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4101,
    title: "Titania",
    titleEnglish: null,
    artist: "xi 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 212,
    imageName: "S04/uT_J_S04_101.webp",
    category: "バラエティ",
    releaseDate: "2025-11-11",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 14.3,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ & 「小我」"
      }
    ]
  },
  {
    id: 4102,
    title: "Y.Y.Y.計画!!!!",
    titleEnglish: null,
    artist:
      "曲: 烏屋茶房 / 歌: R.B.P. [九條 楓(CV:佳村 はるか)、逢坂 茜(CV:大空 直美)、珠洲島 有栖(CV:長縄 まりあ)] 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 186,
    imageName: "S04/uT_J_S04_102.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 8.8,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "Panaman"
      }
    ]
  },
  {
    id: 4103,
    title: "WakeUP MakeUP FEVER!",
    titleEnglish: null,
    artist: "曲: アオワイファイ / 歌: オンゲキシューターズ 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 126,
    imageName: "S04/uT_J_S04_103.webp",
    category: "バラエティ",
    releaseDate: "2025-11-11",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "キラキラ猫！"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "やす"
      },
      {
        difficulty: 12.6,
        gameVersion: 400,
        charter: "やす & キラキラ猫！"
      }
    ]
  },
  {
    id: 4009,
    title: "Last Kingdom",
    titleEnglish: null,
    artist: "USAO 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 150,
    imageName: "S04/uT_J_S04_009.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10.5,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4007,
    title: "Good bye, Merry-Go-Round.",
    titleEnglish: null,
    artist: "Yooh 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 185,
    imageName: "S04/uT_J_S04_007.webp",
    category: "バラエティ",
    releaseDate: "2025-10-21",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 14,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4034,
    title: "Don't Fight The Music",
    titleEnglish: null,
    artist: "黒魔 「オンゲキ」より",
    dateAdded: 20251021,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_034.webp",
    category: "バラエティ",
    releaseDate: "2025-11-11",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 14.4,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4042,
    title: "Pop Sequence",
    titleEnglish: null,
    artist: "Hommarju",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 110,
    imageName: "S04/uT_J_S04_042.webp",
    category: "バラエティ",
    releaseDate: "2025-12-15",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 5.7,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 11.7,
        gameVersion: 400,
        charter: "Panaman"
      }
    ]
  },
  {
    id: 4104,
    title: "Crossing Delta",
    titleEnglish: null,
    artist: "t+pazolite x Hommarju x ginkiha (FLUCTON)",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_104.webp",
    category: "バラエティ",
    releaseDate: "2025-12-15",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Panaman"
      }
    ]
  },
  {
    id: 4108,
    title: "Paved Garden",
    titleEnglish: null,
    artist: "ginkiha",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 187,
    imageName: "S04/uT_J_S04_108.webp",
    category: "バラエティ",
    releaseDate: "2025-12-15",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 8.3,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 12.6,
        gameVersion: 400,
        charter: "Panaman"
      }
    ]
  },
  {
    id: 4110,
    title: "Slapstick Parfait",
    titleEnglish: null,
    artist: "t+pazolite",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_110.webp",
    category: "バラエティ",
    releaseDate: "2025-12-15",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 9.9,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "Panaman"
      }
    ]
  },
  {
    id: 4109,
    title: "Shadow Bang",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_109.webp",
    category: "TANO*C",
    releaseDate: "2025-12-15",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "yitiao16"
      },
      {
        difficulty: 10.0,
        gameVersion: 400,
        charter: "yitiao16"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "yitiao16"
      }
    ]
  },
  {
    id: 4113,
    title: "Kirakira Noel Story!!",
    titleEnglish: null,
    artist: "Reku Mochizuki",
    dateAdded: 20251225,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_113.webp",
    category: "バラエティ",
    releaseDate: "2025-12-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: '"Lost" Ember'
      },
      {
        difficulty: 8.9,
        gameVersion: 400,
        charter: '"Lost" Ember'
      },
      {
        difficulty: 12.9,
        gameVersion: 400,
        charter: '"Lost" Ember'
      }
    ]
  },
  {
    id: 4105,
    title: "GIGA FLARE VIP",
    titleEnglish: null,
    artist: "Blacklolita",
    dateAdded: 20260125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: "150-200",
    imageName: "S04/uT_J_S04_105.webp",
    category: "バラエティ",
    releaseDate: "2026-01-25",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "rw"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "rw"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "rw"
      }
    ]
  },
  {
    id: 4015,
    title: "SWAG!!",
    titleEnglish: null,
    artist: "P*Light 「CHRONO CIRCLE」より",
    dateAdded: 20260125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_015.webp",
    category: "バラエティ",
    releaseDate: "2026-01-25",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "Tiiger"
      }
    ]
  },
  {
    id: 4112,
    title: "ビビデバ | BIBBIDIBA",
    titleEnglish: null,
    artist: "星街すいせい",
    dateAdded: 20260125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 120,
    imageName: "S04/uT_J_S04_112.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-01-25",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 400,
        charter: "☆ngo☆"
      },
      {
        difficulty: 6.5,
        gameVersion: 400,
        charter: "☆REi☆"
      },
      {
        difficulty: 10.5,
        gameVersion: 400,
        charter: "☆REi☆ vs. ☆ngo☆"
      },
      {
        difficulty: 13.0,
        gameVersion: 400,
        charter: "ノノバデ"
      }
    ]
  },
  {
    id: 4106,
    title: "Maholova",
    titleEnglish: null,
    artist: "aran 「Rotaeno」より",
    dateAdded: 20260125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_106.webp",
    category: "バラエティ",
    releaseDate: "2026-01-25",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 10.4,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "Snowball"
      }
    ]
  },
  {
    id: 4107,
    title: "MVURBD",
    titleEnglish: null,
    artist: "ETIA. 「Rotaeno」より",
    dateAdded: 20260125,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_107.webp",
    category: "バラエティ",
    releaseDate: "2026-01-25",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "RFRAUD"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "SNWBLL"
      },
      {
        difficulty: 14.0,
        gameVersion: 400,
        charter: "HEY B*TCH!!"
      }
    ]
  },
  {
    id: 4116,
    title: "Burned Out",
    titleEnglish: null,
    artist: "Getty feat. DJ Noriken",
    dateAdded: 20260322,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_116.webp",
    category: "TANO*C",
    releaseDate: "2026-03-18",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "Burning the Rocket Fuel"
      }
    ]
  },
  {
    id: 4120,
    title: "MEGA TSKR",
    titleEnglish: null,
    artist: "かめりあ",
    dateAdded: 20260322,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 155,
    imageName: "S04/uT_J_S04_120.webp",
    category: "バラエティ",
    releaseDate: "2026-03-18",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "MEGA TiiSKR"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "Lightning Sword"
      }
    ]
  },
  {
    id: 4124,
    title: "The Rebellion of Phantom (feat. Valkyria)",
    titleEnglish: null,
    artist: "DJ Myosuke & Gram",
    dateAdded: 20260322,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 222,
    imageName: "S04/uT_J_S04_124.webp",
    category: "TANO*C",
    releaseDate: "2026-03-18",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Fatal eRor!"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "Fatal eRWor!"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "Fatal eR+RWor!"
      }
    ]
  },
  {
    id: 4127,
    title: "sys_dei/cide",
    titleEnglish: null,
    artist: "Lusumi",
    dateAdded: 20260322,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 220,
    imageName: "S04/uT_J_S04_127.webp",
    category: "オリジナル",
    releaseDate: "2026-03-18",
    sheets: [
      {
        difficulty: 7,
        gameVersion: 400,
        charter: "やす"
      },
      {
        difficulty: 11.7,
        gameVersion: 400,
        charter: "YUKIDAMA"
      },
      {
        difficulty: 14.3,
        gameVersion: 400,
        charter: "LUNAR SEPTA"
      },
      {
        difficulty: 14.8,
        gameVersion: 400,
        charter: "XX:JUDGEMENT/Dimensional Blade"
      }
    ]
  },
  {
    id: 4114,
    title: "B2GFM",
    titleEnglish: null,
    artist: "DJ Noriken",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_114.webp",
    category: "TANO*C",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "rw"
      },
      {
        difficulty: 8.9,
        gameVersion: 400,
        charter: "rw"
      },
      {
        difficulty: 12.4,
        gameVersion: 400,
        charter: "rw"
      }
    ]
  },
  {
    id: 4115,
    title: "BATTLE NO.1 (DJ Myosuke Remix)",
    titleEnglish: null,
    artist: "DJ Myosuke",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 205,
    imageName: "S04/uT_J_S04_115.webp",
    category: "TANO*C",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "ThugglesDI"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "ThugglesDI"
      },
      {
        difficulty: 14.2,
        gameVersion: 400,
        charter: "TDI PLUS FUMEN TEAM「悪魔」"
      }
    ]
  },
  {
    id: 4117,
    title: "Drive Thrust",
    titleEnglish: null,
    artist: "打打だいず Vs. Tanchiky",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_117.webp",
    category: "バラエティ",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 10.9,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      },
      {
        difficulty: 14.1,
        gameVersion: 400,
        charter: "ソーラー・ヘキサ"
      }
    ]
  },
  {
    id: 4119,
    title: "LUMIS:ETHER* feat.M1shamo & □□□□□□",
    titleEnglish: null,
    artist: "Laur",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_119.webp",
    category: "TANO*C",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Lightning Sword"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "YUKIDAMA"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "Lightning Sword vs ソーラー・ヘキサ"
      }
    ]
  },
  {
    id: 4126,
    title: "Super Rotation",
    titleEnglish: null,
    artist: "aran",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_126.webp",
    category: "TANO*C",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "360° Lizard"
      },
      {
        difficulty: 8.9,
        gameVersion: 400,
        charter: "720° Jukain"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "1080° Lightning"
      }
    ]
  },
  {
    id: 4125,
    title: "Super Abnormia",
    titleEnglish: null,
    artist: "coμl vs reallerr",
    dateAdded: 20260415,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 340,
    imageName: "S04/uT_J_S04_125.webp",
    category: "オリジナル",
    releaseDate: "2026-04-15",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "#GilGaveBirth"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "Dantdieon"
      },
      {
        difficulty: 14,
        gameVersion: 400,
        charter: "神様 HOLY THUNDEROUS WEAPON"
      },
      {
        difficulty: 14.8,
        gameVersion: 400,
        charter: "神様 HOLY THUNDEROUS WEAPON"
      }
    ]
  },
  {
    id: 4135,
    title: "Fragmentary Specter Blade",
    titleEnglish: null,
    artist: "Xyris",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_135.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "Tiiger and twis and jaio"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "Jaiouhou"
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "ll1176"
      }
    ]
  },
  {
    id: 4136,
    title: "Ghost Shout",
    titleEnglish: null,
    artist: "P*Light",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_136.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "fish"
      },
      {
        difficulty: 9.4,
        gameVersion: 400,
        charter: "Interdimensional Tiiger"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "Unsinkable Fishy Octiigon"
      }
    ]
  },
  {
    id: 4137,
    title: "Goddess Destroyed U",
    titleEnglish: null,
    artist: "EmoCosine & RiraN",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_137.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Thuggles"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Thuggles"
      },
      {
        difficulty: 12.4,
        gameVersion: 400,
        charter: "Thuggles Destroyed D"
      }
    ]
  },
  {
    id: 4138,
    title: "HELLOHELL",
    titleEnglish: null,
    artist: "暁Records",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 155,
    imageName: "S04/uT_J_S04_138.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "ゴルマス"
      },
      {
        difficulty: 9.3,
        gameVersion: 400,
        charter: "ゴルマス"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "ゴルマス 「地獄のノンイデアル弾幕」"
      }
    ]
  },
  {
    id: 4139,
    title: "Help me, ERINNNNNN!! たすけてえーりん!!",
    titleEnglish: null,
    artist: "beatMARIO",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 185,
    imageName: "S04/uT_J_S04_139.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "チルノ"
      },
      {
        difficulty: 10.8,
        gameVersion: 400,
        charter: "チルノ"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "チルノ"
      }
    ]
  },
  {
    id: 4142,
    title: "Necromantic",
    titleEnglish: null,
    artist: "暁Records",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 144,
    imageName: "S04/uT_J_S04_142.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "ゴルマス"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "ゴルマス"
      },
      {
        difficulty: 11.8,
        gameVersion: 400,
        charter: "ゴルマス 「死人タンキー」"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "ゴルマス 「トンリン芳香」"
      }
    ]
  },
  {
    id: 4144,
    title: "桜華月想 | Ouka Getsusou",
    titleEnglish: null,
    artist: "源屋 feat. 3L",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 138,
    imageName: "S04/uT_J_S04_144.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 9.4,
        gameVersion: 400,
        charter: "Tiiger the 源屋 Enjoyer"
      },
      {
        difficulty: 12.9,
        gameVersion: 400,
        charter: "Tiiger -ii-"
      }
    ]
  },
  {
    id: 4149,
    title: "Ultimate Taste",
    titleEnglish: null,
    artist: "ぱらどっと",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_149.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 10.9,
        gameVersion: 400,
        charter: "saKe"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "Ultimate sake"
      }
    ]
  },
  {
    id: 4150,
    title: "MERMAID",
    titleEnglish: null,
    artist: "Alicemetix",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 130,
    imageName: "S04/uT_J_S04_150.webp",
    category: "東方アレンジ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 11.9,
        gameVersion: 400,
        charter: "twis [fish edition]"
      }
    ]
  },
  {
    id: 4133,
    title: "Chatter Chatter",
    titleEnglish: null,
    artist: "宝鐘マリン × 星街すいせい",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 128,
    imageName: "S04/uT_J_S04_133.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "g♥rmous × ng★body."
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "g♥rmous × ng★body."
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "g♥rmous × ng★body."
      },
      {
        difficulty: 0,
        gameVersion: 400,
        charter: "at♥msk × st★rry bunny [協]"
      }
    ]
  },
  {
    id: 4145,
    title: "radio galaxy",
    titleEnglish: null,
    artist: "源屋",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 132,
    imageName: "S04/uT_J_S04_145.webp",
    category: "TANO*C（オリジナル）",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "1rrena"
      },
      {
        difficulty: 9.0,
        gameVersion: 400,
        charter: "1rrena"
      },
      {
        difficulty: 13.3,
        gameVersion: 400,
        charter: "アトムスク"
      }
    ]
  },
  {
    id: 4147,
    title: "Shelter",
    titleEnglish: null,
    artist: "Porter Robinson & Madeon",
    dateAdded: 20260731,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 100,
    imageName: "S04/uT_J_S04_147.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-07-31",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 6.2,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 11.0,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 12.0,
        gameVersion: 400,
        charter: "UnoriginalUno"
      }
    ]
  },

  {
    id: 4033,
    title: "SUPER☆HARAGURO☆POP",
    titleEnglish: null,
    artist: "Zekk",
    dateAdded: 20260831,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 160,
    imageName: "S04/uT_J_S04_033.webp",
    category: "バラエティ",
    releaseDate: "2026-08-31",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "SUPER☆TIIGER"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "MAGICAL♡BEAM"
      }
    ]
  },
  {
    id: 4134,
    title: "Eden",
    titleEnglish: null,
    artist: "cYsmix",
    dateAdded: 20260831,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 140,
    imageName: "S04/uT_J_S04_134.webp",
    category: "バラエティ",
    releaseDate: "2026-08-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Guardian of Lucidity"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "Guardian of Lucidity"
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "Guardian of Lucidity"
      }
    ]
  },
  {
    id: 4140,
    title: "Imperishable Night 2006 (2016 Refine)",
    titleEnglish: null,
    artist: "ゆうゆ / 篠螺悠那",
    dateAdded: 20260831,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 161,
    imageName: "S04/uT_J_S04_140.webp",
    category: "東方アレンジ",
    releaseDate: "2026-08-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "オオカミ"
      },
      {
        difficulty: 10.2,
        gameVersion: 400,
        charter: "オオカミ (2026 UnRefined)"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "yitiao16 (gormous2026 refine)"
      }
    ]
  },
  {
    id: 4146,
    title: "サドマミホリック | SadoMamiHolic",
    titleEnglish: null,
    artist: "ビートまりお(COOL&CREATE)",
    dateAdded: 20260831,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_146.webp",
    category: "東方アレンジ",
    releaseDate: "2026-08-31",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 10.6,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "霊夢だよ"
      }
    ]
  },
  {
    id: 4148,
    title: "つるぺったん | Tsurupettan",
    titleEnglish: null,
    artist: "Silver Forest",
    dateAdded: 20260831,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 180,
    imageName: "S04/uT_J_S04_148.webp",
    category: "東方アレンジ",
    releaseDate: "2026-08-31",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Tiiger"
      },
      {
        difficulty: 8.8,
        gameVersion: 400,
        charter: "Pettanger"
      },
      {
        difficulty: 12.7,
        gameVersion: 400,
        charter: "らおいや"
      }
    ]
  },
  {
    id: 4151,
    title: "AIZO",
    titleEnglish: null,
    artist: "King Gnu 『呪術廻戦』",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_151.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Dj"
      },
      {
        difficulty: 9.8,
        gameVersion: 400,
        charter: "Dj"
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "Dj",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4154,
    title: "春擬き | Harumodoki",
    titleEnglish: null,
    artist: "やなぎなぎ",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 174,
    imageName: "S04/uT_J_S04_154.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "ngobody."
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "ngobody."
      },
      {
        difficulty: 12.6,
        gameVersion: 400,
        charter: "ngobody.",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4156,
    title: "Hello",
    titleEnglish: null,
    artist: "やなぎなぎ",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 185,
    imageName: "S04/uT_J_S04_156.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "おはよう、xafnzeed"
      },
      {
        difficulty: 7.5,
        gameVersion: 400,
        charter: "你好，xafnzeed"
      },
      {
        difficulty: 13,
        gameVersion: 400,
        charter: "Greetings, xafnzeed",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4158,
    title: "君の知らない物語 | Kimi no Shiranai Monogatari",
    titleEnglish: null,
    artist: "supercell",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 165,
    imageName: "S04/uT_J_S04_158.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 2,
        gameVersion: 400,
        charter: "araragormous"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "araragormous"
      },
      {
        difficulty: 11.6,
        gameVersion: 400,
        charter: "araragormous",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4159,
    title: "Otonoke",
    titleEnglish: null,
    artist: "Creepy Nuts",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_159.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Rafraud"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "Rafrauda"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "Rafraudadan",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4161,
    title: "Sorairo Days",
    titleEnglish: null,
    artist: "空色デイズ",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 174,
    imageName: "S04/uT_J_S04_161.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 8.5,
        gameVersion: 400,
        charter: "twis"
      },
      {
        difficulty: 11,
        gameVersion: 400,
        charter: "twis",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4162,
    title: "Super Driver",
    titleEnglish: null,
    artist: "涼宮ハルヒ (CV.平野 綾)",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_162.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "plasmon [loop 19]"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "plasmon [loop 41]"
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "plasmon [loop 15,532]",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4164,
    title: "UNDEAD",
    titleEnglish: null,
    artist: "YOASOBI",
    dateAdded: 20261017,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_164.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-10-17",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "plasmougi"
      },
      {
        difficulty: 8,
        gameVersion: 400,
        charter: "plasmougi"
      },
      {
        difficulty: 11.9,
        gameVersion: 400,
        charter: "plasmougi",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "plasmougi",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4152,
    title: 'Don\'t say "lazy"',
    titleEnglish: null,
    artist: "桜高軽音部「けいおん！」",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 181,
    imageName: "S04/uT_J_S04_152.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "「紬」"
      },
      {
        difficulty: 7.8,
        gameVersion: 400,
        charter: "「唯」 feat. オオカミ"
      },
      {
        difficulty: 10.9,
        gameVersion: 400,
        charter: "「律」",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.4,
        gameVersion: 400,
        charter: "「澪」",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4153,
    title: "Fighting My Way",
    titleEnglish: null,
    artist:
      "歌：花海咲季 (CV. 長月あおい)　作詞作曲：HIROMI　編曲：Giga「学園アイドルマスター」",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 132,
    imageName: "S04/uT_J_S04_153.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "Charting My Way"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Charting My Way"
      },
      {
        difficulty: 12.4,
        gameVersion: 400,
        charter: "Charting My Way",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4155,
    title: "hectopascal",
    titleEnglish: null,
    artist:
      "小糸侑(CV：高田 憂希)＆七海燈子(CV：寿美菜子) 「やがて君になる」 より",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 130,
    imageName: "S04/uT_J_S04_155.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Mirzam"
      },
      {
        difficulty: 8.8,
        gameVersion: 400,
        charter: "Mirzam"
      },
      {
        difficulty: 11.5,
        gameVersion: 400,
        charter: "Mirzam",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4163,
    title: "TACTIC",
    titleEnglish: null,
    artist: "Daoko",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 174,
    imageName: "S04/uT_J_S04_163.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "ユキダマ"
      },
      {
        difficulty: 10.0,
        gameVersion: 400,
        charter: "ユキダマ"
      },
      {
        difficulty: 12.3,
        gameVersion: 400,
        charter: "転生したらユキダマだった件",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "悪いユキダマじゃないよ",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4165,
    title: "なんてカラフルな世界！ | What a colorful world!",
    titleEnglish: null,
    artist: "大石昌良",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 172,
    imageName: "S04/uT_J_S04_165.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "チルノ"
      },
      {
        difficulty: 9.9,
        gameVersion: 400,
        charter: "チルノ"
      },
      {
        difficulty: 12.0,
        gameVersion: 400,
        charter: "チルノ",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.6,
        gameVersion: 400,
        charter: "チルノ",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4157,
    title: "I believe what you said",
    titleEnglish: null,
    artist: "亜咲花 『ひぐらしのなく頃に 業』",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 138,
    imageName: "S04/uT_J_S04_157.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Amaru"
      },
      {
        difficulty: 8.7,
        gameVersion: 400,
        charter: "Rallapy."
      },
      {
        difficulty: 12.5,
        gameVersion: 400,
        charter: "Rallapy.",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4166,
    title:
      "再会系女子はどうすりゃいいですか? | What Should I Do for Reunion Girls?",
    titleEnglish: null,
    artist: "綾瀬理恵",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 178,
    imageName: "S04/uT_J_S04_166.webp",
    category: "アニメ／ＰＯＰ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "GomeZ"
      },
      {
        difficulty: 9.9,
        gameVersion: 400,
        charter: "GomeZ"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "青藍島男性　GomeZ",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4011,
    title: "LubedeR",
    titleEnglish: null,
    artist: "C-Show",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 256,
    imageName: "S04/uT_J_S04_011.webp",
    category: "バラエティ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 10.1,
        gameVersion: 400,
        charter: "RocketW"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "Left:RocketW | Right:Snowball",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4012,
    title: "マサカリブレイド | Masakari Blade",
    titleEnglish: null,
    artist: "REDALiCE",
    dateAdded: 20261106,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 194,
    imageName: "S04/uT_J_S04_012.webp",
    category: "バラエティ",
    releaseDate: "2026-11-06",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "ADELEiNESUMMY"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "ADELEiNESUMMY"
      },
      {
        difficulty: 12.6,
        gameVersion: 400,
        charter: "ADELEiNESUMMY",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4169,
    title: "Blessed",
    titleEnglish: null,
    artist: "Palme",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 165,
    imageName: "S04/uT_J_S04_169.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "Jaio"
      },
      {
        difficulty: 9,
        gameVersion: 400,
        charter: "Jaio"
      },
      {
        difficulty: 11.8,
        gameVersion: 400,
        charter: "Jaio loves you!",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4170,
    title: "C & B",
    titleEnglish: null,
    artist: "PSYQUI feat. Such",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 170,
    imageName: "S04/uT_J_S04_170.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "ngobody."
      },
      {
        difficulty: 10.3,
        gameVersion: 400,
        charter: "ngobody."
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "N & G",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4174,
    title: "folern",
    titleEnglish: null,
    artist: "ぬゆり",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 200,
    imageName: "S04/uT_J_S04_174.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 10.9,
        gameVersion: 400,
        charter: "Panaman"
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "Panaman",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4175,
    title: "Kattobi KEIKYU Rider",
    titleEnglish: null,
    artist: "Sampling Masters Mega 「CHUNITHM」 より",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 220,
    imageName: "S04/uT_J_S04_175.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 6,
        gameVersion: 400,
        charter: "Amaru"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "Amaru"
      },
      {
        difficulty: 11.5,
        gameVersion: 400,
        charter: "@: 特急ー羽田空港行きです。",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.9,
        gameVersion: 400,
        charter: "@: I like trains. (feat. Dj)",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4178,
    title: "Lover's Trick",
    titleEnglish: null,
    artist: "litmus*",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 130,
    imageName: "S04/uT_J_S04_178.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Mirzam"
      },
      {
        difficulty: 8.8,
        gameVersion: 400,
        charter: "Dj"
      },
      {
        difficulty: 13.5,
        gameVersion: 400,
        charter: "Dj + estoned",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4180,
    title: "Technopolis 2085",
    titleEnglish: null,
    artist: "PRASTIK DANCEFLOOR",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 134,
    imageName: "S04/uT_J_S04_180.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "Snowball"
      },
      {
        difficulty: 12.9,
        gameVersion: 400,
        charter: "rw",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 13.8,
        gameVersion: 400,
        charter: "Snowball",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4181,
    title: "Teriqma",
    titleEnglish: null,
    artist: "owl＊tree",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 128,
    imageName: "S04/uT_J_S04_181.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "yitiao16"
      },
      {
        difficulty: 7.7,
        gameVersion: 400,
        charter: "yitiao16"
      },
      {
        difficulty: 12,
        gameVersion: 400,
        charter: "yitiao16",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4182,
    title: "The ether",
    titleEnglish: null,
    artist: "浜渦 正志",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 196,
    imageName: "S04/uT_J_S04_182.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "やあああ"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "守護天使 // やあああ"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "XXXXXX = NO TOUCH! // やあああ！！！",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4185,
    title: "Trrricksters!!",
    titleEnglish: null,
    artist: "s-don",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 155,
    imageName: "S04/uT_J_S04_185.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "やああす！！"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "やああす！！"
      },
      {
        difficulty: 13.7,
        gameVersion: 400,
        charter: "THE TRICKSTERS:レイ /vs/ TECHNO LAB",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4188,
    title: "Yume no hajimari",
    titleEnglish: null,
    artist: "Virtual Cat「CHUNITHM」より",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 98,
    imageName: "S04/uT_J_S04_188.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 1,
        gameVersion: 400,
        charter: "xafnzeed no nemuri"
      },
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "xafnzeed no nemuri"
      },
      {
        difficulty: 10,
        gameVersion: 400,
        charter: "xafnzeed no nemuri",
        hideUntilAnyPlayed: true
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "Achroma",
        hideUntilOnePlayed: true
      }
    ]
  },
  {
    id: 4190,
    title: "ツクヨミステップ | Tsukuyomi Step",
    titleEnglish: null,
    artist: "ユリイ・カノン feat. nameless 「CHUNITHM」より",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 172,
    imageName: "S04/uT_J_S04_190.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 3,
        gameVersion: 400,
        charter: "ザフン・シード"
      },
      {
        difficulty: 9.4,
        gameVersion: 400,
        charter: "ザフン・シード"
      },
      {
        difficulty: 13.2,
        gameVersion: 400,
        charter: "ユリイ・ザフン feat. gormless",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4191,
    title: "光線チューニング | Ray Tuning",
    titleEnglish: null,
    artist: "NayutalieN 「CHUNITHM」より",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 190,
    imageName: "S04/uT_J_S04_191.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 4,
        gameVersion: 400,
        charter: "plasmalieN"
      },
      {
        difficulty: 9.7,
        gameVersion: 400,
        charter: "plasmalieN"
      },
      {
        difficulty: 12.8,
        gameVersion: 400,
        charter: "plasmalieN",
        hideUntilAnyPlayed: true
      }
    ]
  },
  {
    id: 4192,
    title: "宛城、炎上!! | Enjou, Enjou!!",
    titleEnglish: null,
    artist: "NayutalieN 「CHUNITHM」より",
    dateAdded: 20261202,
    dateRemoved: 0,
    gameVersion: 400,
    bpm: 175,
    imageName: "S04/uT_J_S04_192.webp",
    category: "バラエティ",
    releaseDate: "2026-12-02",
    sheets: [
      {
        difficulty: 5,
        gameVersion: 400,
        charter: "EnDjou"
      },
      {
        difficulty: 10.7,
        gameVersion: 400,
        charter: "EnDjou"
      },
      {
        difficulty: 14.1,
        gameVersion: 400,
        charter: "Dj",
        hideUntilAnyPlayed: true
      }
    ]
  }
];

export default waccaSongs;
