"use client";
import ArticleDate from "@/app/_components/ArticleDate";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { adminRequest } from "@/lib/adminRequest";
import styles from "./AdminList.module.css";

type Item = {
  postedAt?: string;
  id: string;
  title: string;
  description: string;
  tags?: string[];
};

export default function AdminList({
  kind,
  items,
}: {
  kind: "posts" | "categories" | "microcms";
  items: Item[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [busy, startTransition] = useTransition();
  const base = "/admin/" + kind;
  const label =
    kind === "posts"
      ? "投稿記事"
      : kind === "microcms"
        ? "microCMS の記事"
        : "カテゴリ";
  const Wrapper = kind === "categories" ? "main" : "div";
  const term = query.trim().toLowerCase();
  const rows = items.filter((item) =>
    [item.title, ...(item.tags ?? [])].some((value) =>
      value.toLowerCase().includes(term),
    ),
  );
  const selected = rows.filter((row) => checked.includes(row.id));
  const all = rows.length > 0 && selected.length === rows.length;

  function remove(targets: Item[]) {
    if (!targets.length || busy) return;
    const names = targets
      .slice(0, 6)
      .map((t) => "・" + t.title)
      .join("\n");
    const rest =
      targets.length > 6 ? "\nほか " + (targets.length - 6) + " 件" : "";
    const note =
      kind === "categories"
        ? "記事は残り、カテゴリとの関連付けが外れます。\n"
        : "";
    if (
      !window.confirm(
        label +
          "を " +
          targets.length +
          " 件削除しますか？\n" +
          names +
          rest +
          "\n\n" +
          note +
          "この操作は元に戻せません。",
      )
    )
      return;
    startTransition(async () => {
      try {
        const response = await adminRequest("/api" + base, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids: targets.map((row) => row.id) }),
        });
        const result = await response.json();
        if (!response.ok) throw Error(result.error);
        setChecked(
          result.message
            ? targets
                .filter((t) => !result.done.includes(t.id))
                .map((t) => t.id)
            : [],
        );
        setMessage(result.count + " 件削除しました。" + (result.message || ""));
        router.refresh();
      } catch (e) {
        setMessage(e instanceof Error ? e.message : "削除できませんでした。");
      }
    });
  }
  return (
    <Wrapper className={kind === "categories" ? "comic-panel" : undefined}>
      {kind === "categories" && <h1>{label}一覧</h1>}
      {kind !== "microcms" && (
        <div className={styles.tools}>
          {kind === "posts" && <h2>Supabase の記事</h2>}
          <Link className={styles.add} href={base + "/new"}>
            ＋ 新規作成
          </Link>
        </div>
      )}
      <input
        type="search"
        disabled={busy}
        className="w-full"
        placeholder={
          kind !== "categories"
            ? "タイトルやカテゴリで検索"
            : "カテゴリ名で検索"
        }
        aria-label={label + "を検索"}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setChecked([]);
          setMessage("");
        }}
      />
      <div className={styles.selection}>
        <label>
          <input
            type="checkbox"
            checked={all}
            disabled={!rows.length || busy}
            ref={(node) => {
              if (node) node.indeterminate = selected.length > 0 && !all;
            }}
            onChange={() => setChecked(all ? [] : rows.map((row) => row.id))}
          />{" "}
          表示中の全{rows.length}件を選択
        </label>
        <button
          type="button"
          disabled={busy || !selected.length}
          onClick={() => remove(selected)}
        >
          選択した{selected.length}件を削除
        </button>
      </div>
      <p role="status">{busy ? "削除中…" : message}</p>
      {!rows.length && (
        <p>
          {term ? "該当する項目はありません。" : "まだ登録されていません。"}
        </p>
      )}
      <ul className={styles.list}>
        {rows.map((row) => (
          <li key={row.id}>
            <label>
              <input
                type="checkbox"
                aria-label={row.title + "を選択"}
                disabled={busy}
                checked={checked.includes(row.id)}
                onChange={(e) =>
                  setChecked(
                    e.target.checked
                      ? [...checked, row.id]
                      : checked.filter((id) => id !== row.id),
                  )
                }
              />
              <div>
                <strong>{row.title}</strong>
                {row.postedAt && (
                  <div>
                    <ArticleDate date={row.postedAt} />
                  </div>
                )}
                <p>{row.description}</p>
                {row.tags?.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </label>
            <div className={styles.actions}>
              <Link
                href={base + "/" + row.id}
                prefetch={false}
                aria-label={row.title + "を編集"}
              >
                編集
              </Link>
              <button
                type="button"
                disabled={busy}
                aria-label={row.title + "を削除"}
                onClick={() => remove([row])}
              >
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}
