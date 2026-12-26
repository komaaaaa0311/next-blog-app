import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// [GET] /api/categories カテゴリ一覧の取得
export const GET = async () => {
  try {
    const categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            posts: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    console.log("カテゴリ取得件数", categories.length);
    return NextResponse.json(categories);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "カテゴリの取得に失敗しました" },
      { status: 500 }, // 500: Internal Server Error
    );
  }
};
