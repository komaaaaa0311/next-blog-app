import "server-only";
import type { Category } from "@/app/_types/Category";
import type { Post } from "@/app/_types/Post";

type ApiPost = Omit<Post, "categories" | "coverImage"> & {
  coverImageURL: string;
  categories: { category: Category }[];
};

export type PostRow = Pick<
  ApiPost,
  "id" | "title" | "createdAt" | "categories"
> & { updatedAt: string };
export type CategoryRow = Category & { _count: { posts: number } };

// Server Components から授業の API を呼ぶ。リクエストの Host は転送しない。
class ApiError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super("API " + status + " " + path);
  }
}

export async function readApi<T>(path: string): Promise<T> {
  const origin =
    process.env.BLOG_API_ORIGIN ||
    "http://127.0.0.1:" + (process.env.PORT || "3000");
  const response = await fetch(new URL(path, origin), {
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new ApiError(response.status, path);
  return response.json();
}

function toPost({ categories, coverImageURL, ...post }: ApiPost): Post {
  return {
    ...post,
    categories: categories.map(({ category }) => category),
    coverImage: { url: coverImageURL, width: 1440, height: 810 },
  };
}

export async function loadPosts() {
  return (await readApi<ApiPost[]>("/api/posts?view=blog")).map(toPost);
}

export async function loadPost(id: string) {
  const path = "/api/posts/" + encodeURIComponent(id) + "?view=blog";
  try {
    return [toPost(await readApi<ApiPost>(path))];
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return [];
    throw error;
  }
}
