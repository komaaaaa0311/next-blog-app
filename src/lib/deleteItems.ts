import { revalidateTag } from "next/cache";
import { prisma } from "./prisma";
import { requireLogin } from "./requireLogin";

export async function deleteItems(req: Request, kind: "posts" | "categories") {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  const body = await req.json().catch(() => null);
  const ids: unknown = body?.ids;
  if (
    !Array.isArray(ids) ||
    !ids.length ||
    ids.some((id) => typeof id !== "string" || !id.trim()) ||
    new Set(ids).size !== ids.length
  )
    return Response.json(
      { error: "削除対象を確認してください。" },
      { status: 400 },
    );
  try {
    // The foreign keys remove only the links belonging to deleted rows.
    const where = { id: { in: ids } };
    const { count } =
      kind === "posts"
        ? await prisma.post.deleteMany({ where })
        : await prisma.category.deleteMany({ where });
    revalidateTag("blog-index", { expire: 0 });
    return Response.json({ count });
  } catch {
    return Response.json(
      { error: "削除できませんでした。もう一度お試しください。" },
      { status: 500 },
    );
  }
}
