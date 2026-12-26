import { fetchPosts } from "@/lib/microcms";

export async function GET() {
  try {
    return Response.json({ contents: await fetchPosts() });
  } catch {
    return Response.json(
      { error: "記事一覧を取得できませんでした" },
      { status: 502 },
    );
  }
}
