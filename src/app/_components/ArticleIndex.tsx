"use client";
import { coverUrl } from "@/lib/cover";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Post } from "../_types/Post";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faSpider } from "@fortawesome/free-solid-svg-icons";
import s from "./ArticleIndex.module.css";

type Article = Omit<Post, "content"> & { excerpt: string };
const PAGE_SIZE = 6;
const dateFormat = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tokyo",
});
function Cover({
  post,
  featured = false,
}: {
  post: Article;
  featured?: boolean;
}) {
  return (
    <div className={s.cover}>
      <Image
        unoptimized
        fill
        fetchPriority={featured ? "high" : "auto"}
        loading={featured ? "eager" : "lazy"}
        src={coverUrl(post.coverImage?.url)}
        alt=""
      />
    </div>
  );
}
function ArticleDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}
export default function ArticleIndex({ posts }: { posts: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const latest = posts[0];
  const categories = useMemo(
    () => [...new Set(posts.flatMap((p) => p.categories.map((c) => c.name)))],
    [posts],
  );
  const term = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (!category || p.categories.some((c) => c.name === category)) &&
          p.title.toLowerCase().includes(term),
      ),
    [posts, term, category],
  );
  const count = Math.ceil(filtered.length / PAGE_SIZE);
  return (
    <main className="comic-page">
      {latest && (
        <section className={s.hero}>
          <Cover post={latest} featured />
          <span className={s.spider} aria-hidden="true">
            <FontAwesomeIcon icon={faSpider} />
          </span>
          <div className={s.intro}>
            <div className={s.kicker}>
              <strong>最新記事</strong>
              <ArticleDate date={latest.createdAt} />
            </div>
            <h2>{latest.title}</h2>
            {latest.categories.length > 0 && (
              <ul className={s.topics}>
                {latest.categories.map((c) => (
                  <li key={c.id}>{c.name}</li>
                ))}
              </ul>
            )}
            <Link className="amecomi-button" href={"/posts/" + latest.id}>
              記事を読む <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
      <section className={s.archive}>
        <div className={s.toolbar}>
          <h1>記事一覧</h1>
          <span aria-live="polite">全 {filtered.length} 件</span>
          <label>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <input
              id="search"
              type="search"
              aria-label="記事を検索"
              placeholder="記事を検索"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </label>
        </div>
        <div className={s.filters}>
          {["", ...categories].map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setPage(1);
              }}
            >
              {name || "すべて"}
            </button>
          ))}
        </div>
        {!filtered.length && (
          <p>
            {posts.length
              ? "条件に一致する記事はありません。"
              : "まだ記事がありません。"}
          </p>
        )}
        <div className={s.grid}>
          {filtered
            .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
            .map((post) => (
              <Link
                prefetch={false}
                key={post.id}
                className={s.card}
                href={"/posts/" + post.id}
              >
                <Cover post={post} />
                <div className={s.meta}>
                  <ArticleDate date={post.createdAt} />
                  {post.categories.map((c) => (
                    <span key={c.id}>{c.name}</span>
                  ))}
                </div>
                <h2>{post.title}</h2>
                {post.excerpt && <p className={s.excerpt}>{post.excerpt}</p>}
              </Link>
            ))}
        </div>
        {count > 1 && (
          <nav aria-label="ページ選択" className={s.pages}>
            {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                aria-current={n === page ? "page" : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            {page < count && (
              <button aria-label="次のページ" onClick={() => setPage(page + 1)}>
                →
              </button>
            )}
          </nav>
        )}
      </section>
    </main>
  );
}
