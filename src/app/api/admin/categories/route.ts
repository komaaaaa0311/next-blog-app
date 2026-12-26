import { requireLogin } from "@/lib/requireLogin";
import { deleteItems } from "@/lib/deleteItems";
import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import { Category } from "@/generated/prisma/client";

type RequestBody = {
  name: string;
};

export const POST = async (req: NextRequest) => {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  try {
    const { name }: RequestBody = await req.json();
    const category: Category = await prisma.category.create({
      data: {
        name,
      },
    });
    return NextResponse.json(category);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "カテゴリの作成に失敗しました" },
      { status: 500 },
    );
  }
};

export const DELETE = (req: Request) => deleteItems(req, "categories");
