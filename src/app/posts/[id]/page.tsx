import { getArticles } from "@/lib/articles";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;
  const posts = await getArticles(id).catch(() => null);
  if (!posts)
    return (
      <main className="comic-panel">
        記事を取得できませんでした。
        <Link className="underline" href="/">
          一覧に戻る
        </Link>
      </main>
    );
  const [post] = posts;
  if (!post) notFound();
  const image = post.coverImage;
  const html = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: [
      "b",
      "strong",
      "i",
      "em",
      "u",
      "br",
      "p",
      "h2",
      "h3",
      "ul",
      "li",
      "ol",
    ],
  });
  return (
    <main className="comic-panel">
      <Link className="text-sm text-sky-800 hover:underline" href="/">
        ← 記事一覧
      </Link>
      <article className="mt-5 space-y-6">
        <header className="space-y-3 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <time dateTime={post.createdAt} className="mr-2 text-slate-600">
              {new Date(post.createdAt).toLocaleDateString("ja-JP", {
                dateStyle: "long",
                timeZone: "Asia/Tokyo",
              })}
            </time>
            {post.categories.map((category) => (
              <span
                key={category.id}
                className="rounded-full bg-sky-50 px-3 py-1 text-sky-900"
              >
                {category.name}
              </span>
            ))}
          </div>
        </header>
        {image?.url && (
          <Image
            src={image.url}
            unoptimized
            alt=""
            width={image.width}
            height={image.height}
            preload
            className="h-auto w-full rounded-xl"
          />
        )}
        <div
          className="space-y-4 leading-8 wrap-anywhere [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-inside [&_ul]:list-disc"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </main>
  );
}
