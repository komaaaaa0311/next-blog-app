import { connection } from "next/server";
import { getArticles } from "@/lib/articles";
import ArticleIndex from "./_components/ArticleIndex";

export default async function Home() {
  await connection();
  const posts = await getArticles().catch(() => null);
  if (!posts)
    return (
      <main className="comic-panel" role="alert">
        記事を読み込めませんでした。<a href="/">再読み込み</a>
      </main>
    );
  return (
    <ArticleIndex
      posts={posts.map(({ id, title, createdAt, categories, coverImage }) => ({
        id,
        title,
        createdAt,
        categories,
        coverImage,
      }))}
    />
  );
}
