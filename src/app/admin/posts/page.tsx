import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import AdminList from "../AdminList";
export default async function Posts() {
  await connection();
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
