import { connection } from "next/server";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import AdminList from "../AdminList";
import { fetchPosts } from "@/lib/microcms";
import styles from "../AdminList.module.css";

async function CmsList() {
  const remote = await fetchPosts(undefined, true).catch(() => null);
  if (!remote) return <p>microCMS の記事を取得できませんでした。</p>;
  return (
    <section className={styles.external}>
      <h2 className="font-bold">microCMS の記事</h2>
      {!process.env.MICROCMS_WRITE_API_KEY && (
        <p>
          保存・削除には、posts の PATCH・DELETE 権限がある専用キーを .env の
          MICROCMS_WRITE_API_KEY に設定してください。
        </p>
      )}
      <AdminList
        kind="microcms"
        items={remote.map((p) => ({
          id: p.id,
          title: p.title,
          description: "microCMS",
          tags: p.categories?.map((c) => c.name),
        }))}
      />
    </section>
  );
}
async function LocalList() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      updatedAt: true,
      categories: { select: { category: { select: { name: true } } } },
    },
  });
  return (
    <AdminList
      kind="posts"
      items={posts.map((p) => ({
        id: p.id,
        title: p.title,
        description:
          "更新日 " +
          p.updatedAt.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }),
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
      <Suspense fallback={<p>microCMS を読み込み中…</p>}>
        <CmsList />
      </Suspense>
    </main>
  );
}
