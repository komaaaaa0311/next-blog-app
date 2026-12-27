import { connection } from "next/server";
import { Suspense } from "react";
import { readApi, type PostRow } from "@/lib/blogApi";
import AdminList from "../AdminList";

async function LocalList() {
  const posts = await readApi<PostRow[]>("/api/posts?view=admin");
  return (
    <AdminList
      kind="posts"
      items={posts.map((p) => ({
        id: p.id,
        title: p.title,
        postedAt: p.createdAt,
        description:
          "更新日 " +
          new Date(p.updatedAt).toLocaleDateString("ja-JP", {
            timeZone: "Asia/Tokyo",
          }),
        tags: p.categories.map((c) => c.category.name),
      }))}
    />
  );
}
export default async function Posts() {
  await connection();
  return (
    <main className="comic-panel">
      <h1>投稿記事一覧</h1>
      <Suspense fallback={<p>投稿を読み込み中…</p>}>
        <LocalList />
      </Suspense>
    </main>
  );
}
