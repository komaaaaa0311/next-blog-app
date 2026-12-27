export const about = {
  intro: {
    title: "自己紹介",
    content: [
      "はじめまして、Komaです。高専の情報系の学科に通う学生です。現在はWebアプリケーションの開発を中心にプログラミングを勉強しています。",
    ],
    tags: [],
  },
  blog: {
    title: "このブログについて",
    content: [
      "日常生活やプログラミングをやっていて思ったことなどを記事にしたブログです。気になるテーマがあれば、HOMEのカテゴリから探してみてください。",
    ],
    tags: [],
  },
  profile: {
    title: "プロフィール",
    content: [
      "ニックネーム：Koma",
      "専攻：情報系",
      "趣味：ゲーム・映画鑑賞",
      "特技：サッカー",
    ],
    tags: [],
  },
  coding: {
    title: "プログラミング",
    content: [
      "画面のレイアウトを考えたり、データを取得して表示したり。このブログを作りながら、Webアプリの仕組みを学んでいます。他にもTODOアプリを作成したりして学習しています。",
    ],
    tags: [],
  },
  skills: {
    title: "学習中の技術",
    content: [
      "フロントエンドからデータベース、バックエンドを少しずつ学習中です。",
    ],
    tags: ["Next.js", "TypeScript", "CSS", "Prisma", "HTML", "C", "Python"],
  },
  work: {
    title: "制作物",
    content: [
      "このブログも制作物のひとつです。記事を探せるトップページや、漫画のコマ割りを取り入れた自己紹介ページを作りました。",
    ],
    tags: [],
  },
  goal: {
    title: "今後の目標",
    content: ["AIとともに誰もが使いやすいアプリを作成することです。"],
    tags: [],
  },
};
export const hobbies = [
  {
    title: "ゲーム",
    image: "game",
    text: "最近は、APEXやモンハンワイルズにはまっています。学校などでは友達とブロスタをして楽しんでいます。",
  },
  {
    title: "映画鑑賞",
    image: "movie",
    text: "ゲームと並んで好きなのが、映画を観ることです。",
  },
  {
    title: "サッカー",
    image: "soccer",
    text: "特技はサッカー。パソコンから離れて体を動かす時間も好きです。",
  },
] as const;
