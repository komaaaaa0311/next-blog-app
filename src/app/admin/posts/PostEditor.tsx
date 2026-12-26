"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/app/_types/Category";
import PhotoPicker from "./new/PhotoPicker";

type Draft = {
  title: string;
  content: string;
  categories: { category: Category }[];
  updatedAt: string;
};
async function load<T>(url: string, signal: AbortSignal): Promise<T> {
  const result = await fetch(url, { signal, cache: "no-store" });
  if (!result.ok)
    throw Error(
      result.status === 404
        ? "記事が見つかりません。"
        : "データを取得できませんでした。",
    );
  return result.json();
}

export default function PostEditor({ id }: { id?: string }) {
  const router = useRouter();
  const [data, setData] = useState<{ options: Category[]; post?: Draft }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      load<Category[]>("/api/categories", controller.signal),
      id
        ? load<Draft>("/api/posts/" + id + "?editor=1", controller.signal)
        : undefined,
    ])
      .then(([options, post]) => setData({ options, post }))
      .catch((e) => {
        if (!controller.signal.aborted) setError(e.message);
      });
    return () => controller.abort();
  }, [id]);
  async function save(body?: FormData) {
    if (busy) return;
    if (
      !body &&
      (!id ||
        !window.confirm(
          "「" + data?.post?.title + "」を削除しますか？ 元に戻せません。",
        ))
    )
      return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/posts" + (id ? "/" + id : ""), {
        method: !body ? "DELETE" : id ? "PUT" : "POST",
        body,
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      router.replace(id ? "/admin/posts" : "/posts/" + result.id);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "処理に失敗しました。");
      setBusy(false);
    }
  }
  return (
    <main className="comic-panel">
      <h1>{id ? "投稿記事の編集" : "投稿記事の新規作成"}</h1>
      <Link href="/admin/posts">← 投稿記事一覧</Link>
      {!data && !error && <p role="status">読み込み中…</p>}
      {data && (
        <form
          className="mt-5 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            save(new FormData(e.currentTarget));
          }}
        >
          <label className="block">
            タイトル
            <input
              className="mt-1 w-full"
              name="title"
              required
              defaultValue={data.post?.title}
              placeholder="タイトルを記入してください"
            />
          </label>
          <label className="block">
            本文
            <textarea
              className="mt-1 h-48 w-full font-normal"
              name="content"
              required
              defaultValue={data.post?.content}
              placeholder="本文を記入してください"
            />
          </label>
          <PhotoPicker
            initial={
              id
                ? "/api/posts/" + id + "/cover?v=" + data.post?.updatedAt
                : undefined
            }
          />
          <fieldset>
            <legend className="font-bold">カテゴリ</legend>
            <div className="flex flex-wrap gap-2">
              {data.options.map((option) => (
                <label key={option.id} className="flex gap-2">
                  <input
                    name="categoryIds"
                    type="checkbox"
                    value={option.id}
                    defaultChecked={data.post?.categories.some(
                      (c) => c.category.id === option.id,
                    )}
                  />
                  {option.name}
                </label>
              ))}
              {!data.options.length && <p>登録されたカテゴリはありません。</p>}
            </div>
          </fieldset>
          <div className="flex flex-wrap justify-end gap-4">
            {id && (
              <button
                type="button"
                disabled={busy}
                className="danger"
                onClick={() => save()}
              >
                削除
              </button>
            )}
            <button type="submit" disabled={busy}>
              {busy ? "処理中…" : id ? "変更を保存" : "記事を投稿"}
            </button>
          </div>
        </form>
      )}
      {error && (
        <p role="alert" className="mt-4 text-red-800">
          {error}
        </p>
      )}
    </main>
  );
}
