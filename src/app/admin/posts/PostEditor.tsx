"use client";
import { adminRequest } from "@/lib/adminRequest";
import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import type { Category } from "@/app/_types/Category";
import PhotoPicker from "./new/PhotoPicker";
import { usePostDraft } from "./new/usePostDraft";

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

export default function PostEditor({
  id,
  userId,
}: {
  id?: string;
  userId?: string;
}) {
  const draft = usePostDraft(userId);
  const router = useRouter();
  const [data, setData] = useState<{ options: Category[]; post?: Draft }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [adding, setAdding] = useState(false);
  const [categoryError, setCategoryError] = useState("");
  const [addedIds, setAddedIds] = useState<string[]>([]);

  async function addCategory(form: HTMLFormElement) {
    if (!data || adding || busy) return;
    const name = categoryName.trim();
    if (name.length < 2 || name.length > 16) {
      setCategoryError("カテゴリ名は2〜16文字で入力してください。");
      return;
    }
    if (data.options.some((option) => option.name === name)) {
      setCategoryError(
        "同じ名前のカテゴリがあります。一覧から選択してください。",
      );
      return;
    }
    setAdding(true);
    setCategoryError("");
    try {
      const response = await adminRequest("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const option = await response.json();
      if (!response.ok) throw Error(option.error);
      if (!form.isConnected) return;
      // 下書きの読み取り前に、新しいチェックボックスをフォームに反映する。
      flushSync(() => {
        setAddedIds((ids) => [...ids, option.id]);
        setData({ ...data, options: [...data.options, option] });
        setCategoryName("");
      });
      if (userId) draft.saveFields(form);
    } catch (e) {
      setCategoryError(
        e instanceof Error ? e.message : "カテゴリを作成できませんでした。",
      );
    } finally {
      setAdding(false);
    }
  }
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
    if (busy || adding) return;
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
      const response = await adminRequest(
        "/api/admin/posts" + (id ? "/" + id : ""),
        {
          method: !body ? "DELETE" : id ? "PUT" : "POST",
          body,
        },
      );
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      if (userId && !(await draft.clear()))
        window.alert(
          "投稿は完了しましたが、ブラウザに下書きが残っている可能性があります。",
        );
      router.replace(id ? "/admin/posts" : "/posts/" + result.id + "?posted=1");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "処理に失敗しました。");
      setBusy(false);
    }
  }
  return (
    <main className="comic-panel">
      <h1>{id ? "投稿記事の編集" : "投稿記事の新規作成"}</h1>
      {(!data || (userId && !draft.initial)) && !error && (
        <p role="status">読み込み中…</p>
      )}
      {data && (!userId || draft.initial) && (
        <form
          className="mt-5 space-y-5"
          inert={busy}
          onChange={(e) => {
            if (userId && e.target.id !== "category-name")
              draft.saveFields(e.currentTarget);
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const body = new FormData(e.currentTarget);
            if (draft.photo.current) body.set("photo", draft.photo.current);
            save(body);
          }}
        >
          {userId && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span role="status">{draft.message}</span>
              <button
                type="button"
                disabled={adding}
                onClick={async () => {
                  if (
                    !window.confirm("入力内容と保存した下書きを破棄しますか？")
                  )
                    return;
                  if (await draft.clear()) window.location.reload();
                  else setError("下書きを破棄できませんでした。");
                }}
              >
                下書きを破棄
              </button>
            </div>
          )}
          <label className="block">
            タイトル
            <input
              className="mt-1 w-full"
              name="title"
              required
              defaultValue={data.post?.title ?? draft.initial?.title}
              placeholder="タイトルを記入してください"
            />
          </label>
          <label className="block">
            本文
            <textarea
              className="mt-1 h-48 w-full font-normal"
              name="content"
              required
              defaultValue={data.post?.content ?? draft.initial?.content}
              placeholder="本文を記入してください"
            />
          </label>
          <PhotoPicker
            restoredPhoto={draft.initial?.photo}
            restoredUrl={draft.initial?.coverImageURL}
            onPhotoChange={userId ? draft.savePhoto : undefined}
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
                    defaultChecked={
                      addedIds.includes(option.id) ||
                      (data.post?.categories.some(
                        (c) => c.category.id === option.id,
                      ) ??
                        draft.initial?.categoryIds?.includes(option.id))
                    }
                  />
                  {option.name}
                </label>
              ))}
              {!data.options.length && <p>登録されたカテゴリはありません。</p>}
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <input
                id="category-name"
                className="min-w-0 flex-1 basis-48"
                aria-label="新しいカテゴリ名"
                placeholder="新しいカテゴリ名（2〜16文字）"
                disabled={adding}
                value={categoryName}
                onChange={(e) => {
                  setCategoryName(e.target.value);
                  setCategoryError("");
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
                  e.preventDefault();
                  if (e.currentTarget.form) addCategory(e.currentTarget.form);
                }}
              />
              <button
                type="button"
                disabled={adding || !categoryName.trim()}
                onClick={(e) => {
                  if (e.currentTarget.form) addCategory(e.currentTarget.form);
                }}
              >
                {adding ? "作成中…" : "＋ カテゴリを作成"}
              </button>
            </div>
            {categoryError && (
              <p role="alert" className="text-red-800">
                {categoryError}
              </p>
            )}
          </fieldset>
          <div className="flex flex-wrap justify-end gap-4">
            {id && (
              <button
                type="button"
                disabled={busy || adding}
                className="danger"
                onClick={() => save()}
              >
                削除
              </button>
            )}
            <button type="submit" disabled={busy || adding}>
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
