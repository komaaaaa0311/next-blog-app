import { connection } from "next/server";
import { readApi, type CategoryRow } from "@/lib/blogApi";
import AdminList from "../AdminList";
export default async function Categories() {
  await connection();
  const categories = await readApi<CategoryRow[]>("/api/categories");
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
