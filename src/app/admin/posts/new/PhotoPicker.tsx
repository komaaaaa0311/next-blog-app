import { useEffect, useState } from "react";
import Image from "next/image";
import { DEFAULT_COVER, MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/cover";
import s from "./PhotoPicker.module.css";

export default function PhotoPicker({
  initial,
  restoredPhoto,
  onPhotoChange,
  setting = false,
}: {
  initial?: string;
  restoredPhoto?: File;
  onPhotoChange?: (file?: File) => void;
  setting?: boolean;
}) {
  const [removed, setRemoved] = useState(false);
  const existing = removed ? undefined : initial;
  const [file, setFile] = useState(restoredPhoto);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const url = file ? URL.createObjectURL(file) : "";
    setPreview(url);
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);
  function select(photo?: File) {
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
        src={preview || existing || DEFAULT_COVER}
        alt={
          preview || existing
            ? "カバー写真のプレビュー"
            : "写真を選ばない場合のカバー"
        }
      />
      <div className={s.actions}>
        <label className={s.select}>
          {preview || existing ? "写真を変更" : "写真を選ぶ"}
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
        {(preview || (existing && !setting)) && (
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
      <p>JPEG・PNG・WebP（8MBまで）</p>
      {initial && !removed && (
        <input type="hidden" name="keepCover" value="1" />
      )}
      {!setting && !preview && !existing && (
        <p>選択しない場合は、上の画像が入ります。</p>
      )}
    </fieldset>
  );
}
