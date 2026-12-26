import { prisma } from "@/lib/prisma";

export async function GET(
  _: Request,
  { params }: RouteContext<"/api/posts/[id]">,
) {
  const { id } = await params;
  try {
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        categories: {
          select: { category: { select: { id: true, name: true } } },
        },
      },
    });
    if (!post)
      return Response.json(
        { error: `id='${id}'の投稿記事は見つかりませんでした` },
        { status: 404 },
      );
    return Response.json(post);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "投稿記事の取得に失敗しました" },
      { status: 500 },
    );
  }
}
