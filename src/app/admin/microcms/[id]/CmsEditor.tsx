"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminRequest } from "@/lib/adminRequest";

export default function CmsEditor({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main className="comic-panel">
      <h1>microCMS 記事の編集</h1>
      <p>公開中の記事を更新します。カバー画像とカテゴリはそのまま残ります。</p>
      <form
        className="mt-5 space-y-5"
        onSubmit={async (e) => {
          e.preventDefault();
          const fields = new FormData(e.currentTarget);
          setBusy(true);
          setError("");
          try {
            const r = await adminRequest("/api/admin/microcms", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id, ...Object.fromEntries(fields) }),
            });
            if (!r.ok) throw Error((await r.json()).error);
            router.replace("/admin/posts");
            router.refresh();
          } catch (err) {
            setError(
              err instanceof Error ? err.message : "保存できませんでした。",
            );
            setBusy(false);
          }
        }}
      >
        <label className="block">
          タイトル
          <input
            required
            className="mt-1 w-full"
            name="title"
            defaultValue={title}
          />
        </label>
        <label className="block">
          本文（HTML）
          <textarea
            required
            className="mt-1 h-64 w-full font-normal"
            name="content"
            defaultValue={content}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={busy}>
          {busy ? "保存中…" : "変更を保存"}
        </button>
      </form>
    </main>
  );
}
