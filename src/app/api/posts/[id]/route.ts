import { getArticles, toApiPost } from "@/lib/articles";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: RouteContext<"/api/posts/[id]">,
) {
  const { id } = await params;
  try {
    const blog = new URL(request.url).searchParams.get("view") === "blog";
    const post = blog
      ? (await getArticles(id)).map(toApiPost)[0]
      : await prisma.post.findUnique({
          where: { id },
          select: {
            id: true,
            title: true,
            content: true,
            createdAt: true,
            updatedAt: true,
            coverImageURL:
              new URL(request.url).searchParams.get("editor") !== "1",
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
