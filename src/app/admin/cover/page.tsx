"use client";
import { useState } from "react";
import PhotoPicker from "../posts/new/PhotoPicker";
import { adminRequest } from "@/lib/adminRequest";
import { DEFAULT_COVER } from "@/lib/cover";

export default function CoverSettings() {
  const [version, setVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function save(form?: FormData) {
    if (busy) return;
    const body = form ?? new FormData();
    if (!form) {
      if (!window.confirm("デフォルト画像を初期画像に戻しますか？")) return;
      body.set("reset", "1");
    }
    setBusy(true);
    setMessage("");
    try {
      const response = await adminRequest("/api/admin/cover", {
        method: "PUT",
        body,
      });
      if (!response.ok) throw Error((await response.json()).error);
      setVersion((n) => n + 1);
      setMessage(
        form ? "デフォルト画像を変更しました。" : "初期画像に戻しました。",
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "保存できませんでした。",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="comic-panel">
      <h1>デフォルト画像</h1>
      <p className="my-5">
        カバーを指定していない記事に共通で表示されます。個別に設定した写真は変わりません。
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save(new FormData(e.currentTarget));
        }}
      >
        <fieldset disabled={busy}>
          <PhotoPicker
            key={version}
            setting
            initial={DEFAULT_COVER + "?v=" + version}
          />
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <button type="button" onClick={() => save()}>
              初期画像に戻す
            </button>
            <button type="submit">変更を保存</button>
          </div>
        </fieldset>
      </form>
      <p className="mt-4" role="status">
        {busy ? "保存中…" : message}
      </p>
    </main>
  );
}
