import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGamepad,
  faFilm,
  faFutbol,
  faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import s from "./page.module.css";

const hobbies = [
  {
    title: "ゲーム",
    icon: faGamepad,
    text: "APEXやモンハンワイルズで遊んでいます。",
  },
  {
    title: "映画鑑賞",
    icon: faFilm,
    text: "ゲームと並んで好きなのが、映画を観ることです。",
  },
  {
    title: "サッカー",
    icon: faFutbol,
    text: "特技はサッカー。パソコンから離れて体を動かす時間も好きです。",
  },
];
function Panel({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: typeof faFilm;
}) {
  return (
    <section className={s.panel}>
      {icon && (
        <div className={s.art}>
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      <div className={s.copy}>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
export default function About() {
  return (
    <main className={"comic-page " + s.sheet}>
      <h1 className="sr-only">Komaについて</h1>
      <div className={s.intro}>
        <div className={s.art}>
          <Image
            src="/images/avatar.png"
            alt="Komaのアバター"
            width={300}
            height={350}
            preload
          />
        </div>
        <Panel title="自己紹介">
          <p>
            はじめまして、Komaです。高専の情報系の学科に通う学生です。現在はWebアプリケーションの開発を中心にプログラミングを勉強しています。
          </p>
        </Panel>
      </div>
      <div className={s.pair}>
        <Panel title="このブログについて">
          <p>
            Web開発の勉強で試したことや、つまずいたところを記事にまとめるブログです。気になるテーマがあれば、HOMEのカテゴリから探してみてください。
          </p>
        </Panel>
        <Panel title="プロフィール">
          <ul>
            <li>ニックネーム：Koma</li>
            <li>専攻：情報系</li>
            <li>趣味：ゲーム・映画鑑賞</li>
            <li>特技：サッカー</li>
          </ul>
        </Panel>
      </div>
      <div className={s.hobbies}>
        {hobbies.map((h) => (
          <Panel key={h.title} title={h.title} icon={h.icon}>
            <p>{h.text}</p>
          </Panel>
        ))}
      </div>
      <div className={s.pair}>
        <Panel title="プログラミング">
          <p>
            画面のレイアウトを考えたり、データを取得して表示したり。このブログを作りながら、Webアプリの仕組みを学んでいます。
          </p>
        </Panel>
        <Panel title="学習中の技術">
          <ul className={s.tags}>
            {["Next.js", "TypeScript", "CSS", "Prisma"].map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p>フロントエンドからデータベースまで、少しずつ学習中です。</p>
        </Panel>
      </div>
      <div className={s.work}>
        <Panel title="制作物">
          <p>
            このブログも制作物のひとつです。記事を探せるトップページや、漫画のコマ割りを取り入れた自己紹介ページを作りました。
          </p>
        </Panel>
        <div className={s.art}>
          <FontAwesomeIcon icon={faLaptopCode} />
        </div>
      </div>
      <div className={s.goal}>
        <Panel title="今後の目標">
          <p>
            パソコンでもスマホでも、読みやすく使いやすいWebアプリを作れるようになることです。
          </p>
        </Panel>
        <a
          className="amecomi-button"
          href="https://komaaaaa0311.github.io/koma-portfolio/"
          target="_blank"
          rel="noreferrer"
        >
          Portfolioを見る
        </a>
      </div>
    </main>
  );
}
