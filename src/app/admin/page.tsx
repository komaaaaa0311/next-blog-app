import Link from "next/link";

const menu = [
  ["/admin/posts", "投稿記事一覧"],
  ["/admin/posts/new", "記事を投稿"],
  ["/admin/categories", "カテゴリ一覧"],
  ["/admin/categories/new", "カテゴリを作成"],
  ["/admin/cover", "デフォルト画像を変更"],
];

export default function Admin() {
  return (
    <main className="comic-panel">
      <h1>管理者用メニュー</h1>
      <ul className="menu-grid">
        {menu.map(([href, title]) => (
          <li key={href}>
            <Link href={href}>
              {title}
              <span aria-hidden="true">➜</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
