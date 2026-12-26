import Link from "next/link";
import { connection } from "next/server";
import { getArticles } from "@/lib/articles";
import ArticleIndex from "./_components/ArticleIndex";
import { excerpt } from "@/lib/excerpt";

export default async function Home() {
  await connection();
  const posts = await getArticles(undefined, true).catch(() => null);
  if (!posts)
    return (
      <main className="comic-panel" role="alert">
        記事を読み込めませんでした。<Link href="/">再読み込み</Link>
      </main>
    );
  return (
    <ArticleIndex
      posts={posts.map(({ content, ...post }) => ({
        ...post,
        excerpt: excerpt(content),
      }))}
    />
  );
}
