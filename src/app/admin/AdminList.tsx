"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./AdminList.module.css";

type Item = { id: string; title: string; description: string; tags?: string[] };

export default function AdminList({
  kind,
  items,
}: {
  kind: "posts" | "categories";
  items: Item[];
}) {
  const [query, setQuery] = useState("");
  const base = "/admin/" + kind;
  const label = kind === "posts" ? "投稿記事" : "カテゴリ";
  const term = query.trim().toLowerCase();
  const rows = items.filter((item) =>
    [item.title, ...(item.tags ?? [])].some((value) =>
      value.toLowerCase().includes(term),
    ),
  );
  return (
    <main className="comic-panel">
      <h1>{label}一覧</h1>
      <div className={styles.tools}>
        <Link href="/admin">← 管理メニュー</Link>
        <Link className={styles.add} href={base + "/new"}>
          ＋ 新規作成
        </Link>
      </div>
      <input
        type="search"
        className="w-full"
        placeholder={
          kind === "posts" ? "タイトルやカテゴリで検索" : "カテゴリ名で検索"
        }
        aria-label={label + "を検索"}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p className={styles.count} aria-live="polite">
        {term ? rows.length + " 件を表示 ／ " : ""}全 {items.length} 件
      </p>
      {!rows.length && (
        <p>
          {term ? "該当する項目はありません。" : "まだ登録されていません。"}
        </p>
      )}
      <ul className={styles.list}>
        {rows.map((row) => (
          <li key={row.id}>
            <Link href={base + "/" + row.id} prefetch={false}>
              <div>
                <strong>{row.title}</strong>
                <p>{row.description}</p>
                {row.tags?.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <b>編集 →</b>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
