"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DEFAULT_COVER, MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/cover";
import s from "./PhotoPicker.module.css";

const FALLBACK_IMAGE = "/images/default-cover.jpg";

export default function PhotoPicker({
  initial,
  restoredPhoto,
  restoredUrl = "",
  onPhotoChange,
  setting = false,
}: {
  initial?: string;
  restoredPhoto?: File;
  restoredUrl?: string;
  onPhotoChange?: (file?: File) => void;
  setting?: boolean;
}) {
  const [removed, setRemoved] = useState(false);
  const existing = removed ? undefined : initial;

  const [file, setFile] = useState(restoredPhoto);
  const [url, setUrl] = useState(restoredUrl);
  const [error, setError] = useState("");

  const preview = useRef<HTMLImageElement>(null);

  // 入力された画像URLの形式を確認
  const validUrl = /^https?:\/\/\S+$/i.test(url.trim());

  // URLが入力されている場合は指定画像を優先
  const previewSrc = validUrl ? url.trim() : existing || DEFAULT_COVER;

  // アップロードされた画像のプレビュー
  useEffect(() => {
    if (!file || !preview.current) return;

    const src = URL.createObjectURL(file);
    preview.current.src = src;

    return () => URL.revokeObjectURL(src);
  }, [file]);

  function select(photo?: File) {
    if (photo) setUrl("");

    setFile(photo);
    onPhotoChange?.(photo);
  }

  return (
    <fieldset className={s.picker}>
      <legend>カバー写真 {!setting && <span>任意</span>}</legend>

      <Image
        unoptimized
        width={720}
        height={360}
        key={file ? "file" : previewSrc}
        ref={preview}
        src={file ? DEFAULT_COVER : previewSrc}
        alt="カバー写真のプレビュー"
        onError={(e) => {
          const img = e.currentTarget;

          // 画像が取得できない場合は代替画像を表示
          if (!img.src.endsWith(FALLBACK_IMAGE)) {
            img.src = FALLBACK_IMAGE;
          }
        }}
      />

      <div className={s.actions}>
        <label className={s.select}>
          {file || existing || url ? "写真を変更" : "写真を選ぶ"}

          <input
            type="file"
            required={setting}
            name="photo"
            accept={PHOTO_TYPES.join(",")}
            onChange={(e) => {
              const file = e.target.files?.[0];
              setError("");

              if (
                file &&
                (!PHOTO_TYPES.includes(file.type) ||
                  file.size > MAX_PHOTO_BYTES)
              ) {
                e.target.value = "";
                select();

                setError("8MB以内のJPEG、PNG、WebPを選んでください。");

                return;
              }

              select(file);
            }}
          />
        </label>

        {(file || ((existing || url) && !setting)) && (
          <button
            type="button"
            onClick={(e) => {
              const input = e.currentTarget.form?.elements.namedItem("photo");

              if (input instanceof HTMLInputElement) {
                input.value = "";
              }

              setRemoved(!setting);
              setUrl("");
              setError("");
              select();
            }}
          >
            写真を外す
          </button>
        )}
      </div>

      {error && <p role="alert">{error}</p>}

      {!setting && !file && (
        <details open={restoredUrl ? true : undefined}>
          <summary className="cursor-pointer font-bold">
            画像URLを指定する
          </summary>

          <label className="mt-2 block">
            カバー画像のURL
            <input
              type="url"
              className="w-full"
              name="coverImageURL"
              placeholder="https://example.com/cover.jpg"
              pattern="https?://.+"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                setError("");
              }}
            />
          </label>

          {url && !validUrl && (
            <p role="alert" className="text-sm text-red-600">
              正しい画像URLを入力してください。
            </p>
          )}
        </details>
      )}

      <p>JPEG・PNG・WebP（8MBまで）</p>

      {initial && !removed && !url && (
        <input type="hidden" name="keepCover" value="1" />
      )}

      {!setting && !file && !existing && !url && (
        <p>選択しない場合は、上の画像が入ります。</p>
      )}
    </fieldset>
  );
}
