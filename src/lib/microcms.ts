import type { Post } from "@/app/_types/Post";

function optimizeCover(post: Post): Post {
  const image = post.coverImage;
  if (!image?.url?.startsWith("https://images.microcms-assets.io/"))
    return post;
  const url = new URL(image.url);
  const width = Math.min(image.width || 1200, 1200);
  url.searchParams.set("w", String(width));
  url.searchParams.set("fm", "webp");
  url.searchParams.set("q", "78");
  return { ...post, coverImage: { ...image, url: url.href } };
}

export async function fetchPosts(
  id?: string,
  summary = false,
): Promise<Post[]> {
  const endpoint =
    process.env.MICROCMS_BASE_EP || process.env.NEXT_PUBLIC_MICROCMS_BASE_EP;
  const key =
    process.env.MICROCMS_API_KEY || process.env.NEXT_PUBLIC_MICROCMS_API_KEY;
  if (Boolean(endpoint) !== Boolean(key))
    throw new Error("microCMS の設定が不足しています");
  const url = new URL(
    endpoint
      ? endpoint + "/posts" + (id ? "/" + encodeURIComponent(id) : "")
      : "https://w1980.blob.core.windows.net/pg3/posts.json",
  );
  const posts: Post[] = [];
  if (endpoint && !id) {
    url.searchParams.set("limit", "100");
    url.searchParams.set("orders", "-publishedAt");
    if (summary)
      url.searchParams.set(
        "fields",
        "id,title,createdAt,publishedAt,categories,coverImage",
      );
  }
  while (true) {
    const response = await fetch(url, {
      next: { revalidate: 60, tags: ["microcms-posts"] },
      headers: key ? { "X-MICROCMS-API-KEY": key } : {},
    });
    if (id && response.status === 404) return [];
    if (!response.ok) throw Error("記事を取得できませんでした");
    const data = await response.json();
    const page: Post[] = endpoint ? (id ? [data] : data.contents) : data;
    if (!Array.isArray(page)) throw Error("記事の形式が不正です");
    posts.push(...page.map(optimizeCover));
    if (id) return posts.filter((post) => post.id === id);
    if (!endpoint || !page.length || posts.length >= data.totalCount)
      return posts;
    url.searchParams.set("offset", String(posts.length));
  }
}
