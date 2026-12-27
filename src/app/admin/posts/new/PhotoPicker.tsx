import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DEFAULT_COVER, MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/cover";
import s from "./PhotoPicker.module.css";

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
  const preview = useRef<HTMLImageElement>(null);
  const [error, setError] = useState("");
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
        key={file ? "file" : "cover"}
        ref={preview}
        src={url || existing || DEFAULT_COVER}
        onError={(e) => {
          const img = e.currentTarget;

          if (!img.src.endsWith("/images/default-cover.jpg")) {
            img.src = "/images/default-cover.jpg";
          }
        }}
        alt={
          file || existing
            ? "カバー写真のプレビュー"
            : "写真を選ばない場合のカバー"
        }
      />
      <div className={s.actions}>
        <label className={s.select}>
          {file || existing ? "写真を変更" : "写真を選ぶ"}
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
        {(file || (existing && !setting)) && (
          <button
            type="button"
            onClick={(e) => {
              const input = e.currentTarget.form?.elements.namedItem("photo");
              if (input instanceof HTMLInputElement) input.value = "";
              setRemoved(!setting);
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
              onChange={(event) => setUrl(event.target.value)}
            />
          </label>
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
