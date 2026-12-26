import { prisma } from "@/lib/prisma";

type Context = RouteContext<"/api/admin/posts/[id]">;

export async function DELETE(_: Request, { params }: Context) {
  const { id } = await params;
  try {
    const post = await prisma.post.delete({ where: { id } });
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
  const { id } = await params;
  try {
    const { title, content, coverImageURL, categoryIds } = await req.json();
    if (
      ![title, content, coverImageURL].every((v) => typeof v === "string") ||
      !Array.isArray(categoryIds) ||
      !categoryIds.every((v) => typeof v === "string") ||
      new Set(categoryIds).size !== categoryIds.length
    ) {
      return Response.json(
        { error: "投稿データの形式が不正です" },
        { status: 400 },
      );
    }
    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        coverImageURL,
        categories: {
          deleteMany: {},
          create: categoryIds.map((categoryId) => ({ categoryId })),
        },
      },
    });
    return Response.json(post);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "投稿記事の変更に失敗しました" },
      { status: 500 },
    );
  }
}
