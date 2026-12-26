import type { Post } from "@/app/_types/Post";

export async function fetchPosts(id?: string): Promise<Post[]> {
  const endpoint = process.env.MICROCMS_BASE_EP;
  const key = process.env.MICROCMS_API_KEY;
  if (Boolean(endpoint) !== Boolean(key))
    throw new Error("microCMS の設定が不足しています");
  const url = endpoint
    ? `${endpoint}/posts${id ? "/" + encodeURIComponent(id) : ""}`
    : "https://w1980.blob.core.windows.net/pg3/posts.json";
  const response = await fetch(url, {
    cache: "no-store",
    headers: key ? { "X-MICROCMS-API-KEY": key } : {},
  });
  if (id && response.status === 404) return [];
  if (!response.ok) throw new Error("記事を取得できませんでした");
  const data = await response.json();
  const posts: Post[] = endpoint ? (id ? [data] : data.contents) : data;
  if (!Array.isArray(posts)) throw new Error("記事の形式が不正です");
  return id ? posts.filter((post) => post.id === id) : posts;
}
