const sampleUrl = "https://w1980.blob.core.windows.net/pg3/posts.json";

export async function GET() {
  const endpoint = process.env.MICROCMS_BASE_EP;
  const apiKey = process.env.MICROCMS_API_KEY;
  if (Boolean(endpoint) !== Boolean(apiKey)) {
    return Response.json(
      { error: "microCMS の設定が不足しています" },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(endpoint ? `${endpoint}/posts` : sampleUrl, {
      cache: "no-store",
      headers: apiKey ? { "X-MICROCMS-API-KEY": apiKey } : {},
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    const contents = endpoint ? data.contents : data;
    if (!Array.isArray(contents)) throw new Error();
    return Response.json({ contents });
  } catch {
    return Response.json(
      { error: "記事一覧を取得できませんでした" },
      { status: 502 },
    );
  }
}
