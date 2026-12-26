import { requireLogin } from "@/lib/requireLogin";
import { deleteItems } from "@/lib/deleteItems";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { InvalidPost, readPost } from "@/lib/postInput";

export async function POST(req: Request) {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  try {
    const { categoryIds, title, content, coverImageURL } = await readPost(req);
    const categories = await prisma.category.count({
      where: { id: { in: categoryIds } },
    });
    if (categories !== categoryIds.length)
      throw new InvalidPost("指定されたカテゴリが存在しません。");
    const created = await prisma.post.create({
      data: {
        title,
        content,
        coverImageURL,
        categories: {
          create: categoryIds.map((categoryId) => ({ categoryId })),
        },
      },
    });
    revalidateTag("blog-index", { expire: 0 });
    return Response.json(
      req.headers.get("content-type")?.startsWith("multipart/")
        ? { id: created.id }
        : created,
    );
  } catch (error) {
    if (error instanceof InvalidPost)
      return Response.json({ error: error.message }, { status: 400 });
    console.error(error);
    return Response.json(
      { error: "投稿記事の作成に失敗しました" },
      { status: 500 },
    );
  }
}

export const DELETE = (req: Request) => deleteItems(req, "posts");
