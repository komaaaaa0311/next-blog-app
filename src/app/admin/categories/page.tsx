import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import AdminList from "../AdminList";
export default async function Categories() {
  await connection();
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, _count: { select: { posts: true } } },
  });
  return (
    <AdminList
      kind="categories"
      items={categories.map((c) => ({
        id: c.id,
        title: c.name,
        description: "記事 " + c._count.posts + " 件",
      }))}
    />
  );
}
