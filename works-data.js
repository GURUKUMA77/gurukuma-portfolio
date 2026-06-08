const works = [
  {
    id: "pilates-ad",
    title: "ピラティス広告",
    name: "マンツーマンピラティス教室「un/bound」イメージビジュアル",
    category: "Advertising",
    image: "assets/pilates-ad.png",
    summary:
      "架空のマンツーマン専門マシンピラティス教室「un/bound」の広告・Webサイト掲載用メインビジュアル。",
    target:
      "20〜40代女性、運動初心者、姿勢改善に興味がある方、健康的で自然体なライフスタイルを目指す方。",
    points:
      "自然光が差し込む明るい空間とナチュラルなインテリアで、教室のコンセプトである「自分らしく、軽やかに動ける身体づくり」を表現。オレンジやクリームカラーを基調に、温かみと清潔感が感じられるビジュアルに仕上げました。",
    tools: "ChatGPT"
  },
  {
    id: "pilates-lp",
    title: "ピラティスLP",
    name: "ピラティス教室LPデザイン「un/bound」",
    category: "Landing Page",
    image: "lp-unbound/assets/studio-room.png",
    summary:
      "架空のマンツーマン専門マシンピラティス教室「un/bound」のランディングページデザイン。",
    target:
      "20〜40代女性、運動初心者、姿勢改善や身体の不調を改善したい方、ジムやグループレッスンが続かなかった方。",
    points:
      "広告ビジュアルからブランドイメージを展開し、オレンジ・クリーム・グレーを基調にした温かみのある配色を採用。自然光が差し込むスタジオ写真やマンツーマン指導の様子を掲載し、初めての方にも安心感が伝わる構成にしました。",
    tools: "ChatGPT, Codex",
    link: "lp-unbound/index.html"
  },
  {
    id: "sns-travel",
    title: "SNS投稿デザイン",
    name: "トラベルグッズ 神アイテム10選",
    category: "Social Media",
    image: "assets/sns-travel.png",
    summary:
      "100円ショップで購入できる便利なトラベルグッズを紹介するSNS投稿用デザイン。",
    target: "20代後半〜30代女性。",
    points:
      "旅行準備中のシーンを背景に、スーツケースを主役として配置し「旅行前のワクワク感」を表現。くすみカラーで統一し、ナチュラルでおしゃれな雰囲気に仕上げました。「神アイテム10選」と「ALL100円」を目立たせ、視認性とお得感を両立しています。",
    tools: "ChatGPT"
  },
  {
    id: "photochromic-glasses",
    title: "調光メガネ広告",
    name: "調光メガネ広告「Lueur」",
    category: "Advertising",
    image: "assets/photochromic-glasses.png",
    summary:
      "架空のメガネブランド「Lueur」の2026年夏の新商品である調光メガネの広告ポスター。",
    target: "20〜40代の男女、機能性とデザイン性を重視する層。",
    points:
      "太陽光によってレンズの色が変化する調光機能を、レンズ濃度の変化で一目で理解できる構成にしました。高級感のある配色と余白を活かしたミニマルなデザインで、ブランドの上質な世界観を表現しています。",
    tools: "ChatGPT"
  },
  {
    id: "handy-fan-comic",
    title: "ハンディファン広告漫画",
    name: "冷却プレート付きハンディファン広告漫画",
    category: "Comic Ad",
    image: "assets/handy-fan-comic.png",
    summary:
      "冷却プレート付きハンディファンの魅力を、夏の通勤に悩む女性の日常を通して伝える広告漫画。",
    target: "20〜30代の通勤・通学をする女性。",
    points:
      "「夏の通勤がつらい」という共感しやすいシチュエーションを採用。友人からの自然な紹介という流れで広告感を軽減し、使用前後の変化と爽快感が直感的に伝わる構成にしました。",
    tools: "ChatGPT"
  },
  {
    id: "epi-logo",
    title: "ベーカリーカフェロゴ",
    name: "ベーカリーカフェ「épi」ブランドロゴ＆バリエーション",
    category: "Logo Design",
    image: "assets/epi-logo.png",
    summary:
      "架空のオーガニックベーカリーカフェ「épi」のブランディング用ロゴデザイン。",
    target:
      "20〜30代のトレンドに敏感な女性、ナチュラル・ミニマルなライフスタイルや韓国風の洗練されたカフェカルチャーを好む層。",
    points:
      "店名の由来である麦の穂とコーヒー豆を、ミニマルでモダンなモチーフに展開。モノクロ版、横並び版、SNSアイコン版を用意し、看板・Web・SNS・印刷物まで使いやすいロゴバリエーションにしました。",
    tools: "ChatGPT, Gemini"
  },
  {
    id: "line-stamp",
    title: "LINEスタンプ",
    name: "ふわもこサモエド LINEスタンプ",
    category: "Character",
    image: "assets/line-stamp.png",
    summary:
      "ふわふわでもこもこなサモエドをモチーフにした、日常会話で使いやすいLINEスタンプデザイン。",
    target: "10〜30代の女性、犬好きの方、かわいいスタンプを好むLINEユーザー。",
    points:
      "定番フレーズを採用し、感情がひと目で伝わる表情やポーズを意識。サモエドらしいふわふわ感を残しつつ、丸いシルエットとシンプルな線で親しみやすく仕上げました。",
    tools: "ChatGPT"
  },
  {
    id: "ideco-slides",
    title: "iDeCoスライド",
    name: "iDeCo入門スライド",
    category: "Slide Design",
    image: "assets/ideco-slides.jpg",
    summary:
      "架空の高校生向け金融教育授業を想定した、iDeCoの解説スライド。",
    target: "高校生・金融知識ゼロの10〜20代。",
    points:
      "自作のシロクマキャラクターを全編に登場させ、親しみやすさと統一感を演出。会社員・公務員・フリーランスを異なるキャラクターで表現し、制度や数字の説明はカード型レイアウトと図解で直感的に伝わるようにしました。",
    tools: "ChatGPT, Claude"
  }
];
