import { requireLogin } from "@/lib/requireLogin";
import { revalidateTag } from "next/cache";
import { InvalidPost, readPost } from "@/lib/postInput";
import { prisma } from "@/lib/prisma";

type Context = RouteContext<"/api/admin/posts/[id]">;

export async function DELETE(req: Request, { params }: Context) {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  const { id } = await params;
  try {
    const post = await prisma.post.delete({ where: { id } });
    revalidateTag("blog-index", { expire: 0 });
    return Response.json({ msg: `「${post.title}」を削除しました。` });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "投稿記事の削除に失敗しました" },
      { status: 500 },
    );
  }
}

export async function PUT(req: Request, { params }: Context) {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  const { id } = await params;
  try {
    const { title, content, categoryIds, coverImageURL, keepCover } =
      await readPost(req);
    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        coverImageURL: keepCover ? undefined : coverImageURL,
        categories: {
          deleteMany: {},
          create: categoryIds.map((categoryId) => ({ categoryId })),
        },
      },
    });
    revalidateTag("blog-index", { expire: 0 });
    return Response.json(
      req.headers.get("content-type")?.startsWith("multipart/")
        ? { id: post.id }
        : post,
    );
  } catch (error) {
    if (error instanceof InvalidPost)
      return Response.json({ error: error.message }, { status: 400 });
    console.error(error);
    return Response.json(
      { error: "投稿記事の変更に失敗しました" },
      { status: 500 },
    );
  }
}
