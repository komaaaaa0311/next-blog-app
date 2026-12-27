import { unstable_cache } from "next/cache";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "./prisma";
import { coverUrl } from "./cover";
import type { Post } from "@/app/_types/Post";

type Row = Omit<Post, "createdAt" | "coverImage"> & {
  createdAt: Date;
  updatedAt: Date;
  src: string | null;
};

// Keep embedded WebP data and full article bodies out of the index query.
// A single join also avoids extra database round trips for category labels.
async function databaseArticles(
  id?: string,
  includeBody = false,
): Promise<Post[]> {
  const rows = await prisma.$queryRaw<Row[]>`
 SELECT p.id, p.title, p."createdAt", p."updatedAt",
 ${id || includeBody ? Prisma.sql`p.content` : Prisma.sql`''`} AS content,
 CASE WHEN p."coverImageURL" LIKE 'data:%' THEN NULL ELSE p."coverImageURL" END AS src,
 COALESCE(json_agg(json_build_object('id',c.id,'name',c.name) ORDER BY c.name)
 FILTER (WHERE c.id IS NOT NULL),'[]') AS categories
 FROM "Post" p
 LEFT JOIN "PostCategory" pc ON pc."postId"=p.id
 LEFT JOIN "Category" c ON c.id=pc."categoryId"
 ${id ? Prisma.sql`WHERE p.id=${id}` : Prisma.empty}
 GROUP BY p.id`;
  return rows.map(({ src, updatedAt, createdAt, ...post }) => {
    const url =
      src === null
        ? "/api/posts/" + post.id + "/cover?v=" + updatedAt.getTime()
        : coverUrl(src);
    return {
      ...post,
      createdAt: createdAt.toISOString(),
      coverImage: { url, width: 1440, height: 810 },
    };
  });
}

const listDatabaseArticles = unstable_cache(
  () => databaseArticles(),
  ["blog-index-v2"],
  { revalidate: 60, tags: ["blog-index"] },
);

const searchableArticles = unstable_cache(
  () => databaseArticles(undefined, true),
  ["blog-search"],
  { revalidate: 60, tags: ["blog-index"] },
);

export async function getArticles(id?: string, includeBody = false) {
  if (id) return databaseArticles(id);
  const posts = await (includeBody ? searchableArticles() : listDatabaseArticles());
  return posts.sort(
    (a, b) =>
      Date.parse(b.publishedAt ?? b.createdAt) -
      Date.parse(a.publishedAt ?? a.createdAt),
  );
}

export function toApiPost({ coverImage, categories, ...post }: Post) {
  return {
    ...post,
    coverImageURL: coverUrl(coverImage?.url),
    categories: (categories ?? []).map((category) => ({ category })),
  };
}
