"use client";
import ArticleDate from "@/app/_components/ArticleDate";
import type { Post } from "@/app/_types/Post";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;
  const getcategory = post.categories;
  const safeHTML = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "br"],
  });
  return (
    <div className="space-y-2 border border-slate-400 p-3">
      <div className="flex justify-between">
        <ArticleDate date={post.publishedAt ?? post.createdAt} />
        <div className="flex gap-1">
          {getcategory.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-gray-500"
            >
              {category.name}
            </div>
          ))}
        </div>
      </div>
      <Link href={`/posts/${post.id}`}>
        <div className="mb-1 text-lg font-semibold">{post.title}</div>
        <div
          className="line-clamp-3"
          dangerouslySetInnerHTML={{ __html: safeHTML }}
        />
      </Link>
    </div>
  );
};

export default PostSummary;
