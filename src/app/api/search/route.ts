import { getArticles } from "@/lib/articles";
import { about, hobbies } from "@/app/about/content";

export async function GET() {
  const posts = await getArticles(undefined, true);
  const sections = [
    ...Object.values(about).map(({ title, content, tags }) => ({
      title,
      text: [...content, ...tags].join(" "),
    })),
    ...hobbies,
  ];
  return Response.json([
    {
      title: "HOME",
      href: "/",
      text: "ホーム 最新記事 記事一覧 カテゴリ 検索",
    },
    {
      title: "ABOUT",
      href: "/about",
      text: "Komaについて アバター Portfolio ポートフォリオ",
    },
    { title: "ログイン", href: "/login", text: "Login 管理画面" },
    ...sections.map(({ title, text }) => ({
      title,
      href: "/about#" + encodeURIComponent(title),
      text,
    })),
    ...posts.map(({ id, title, categories, content }) => ({
      title,
      href: "/posts/" + encodeURIComponent(id),
      text: [
        ...categories.map((c) => c.name),
        content.replace(/<[^>]*>/g, " "),
      ].join(" "),
    })),
  ]);
}
