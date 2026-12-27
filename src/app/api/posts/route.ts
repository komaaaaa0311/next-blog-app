import { getArticles, toApiPost } from "@/lib/articles";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export const GET = async (req: Request) => {
  try {
    const view = new URL(req.url).searchParams.get("view");
    if (view === "blog")
      return NextResponse.json(
        (await getArticles(undefined, true)).map(toApiPost),
      );
    const posts = await prisma.post.findMany({
      // ◀ 推論を利用して posts の型を決定
      select: {
        id: true,
        title: true,
        content: view !== "admin",
        updatedAt: true,
        createdAt: true,
        categories: {
          select: {
            category: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(posts);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "投稿記事の一覧の取得に失敗しました" },
      { status: 500 },
    );
  }
};
