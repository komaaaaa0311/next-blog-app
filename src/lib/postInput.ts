import sharp from "sharp";
import { DEFAULT_COVER, MAX_PHOTO_BYTES, PHOTO_TYPES } from "./cover";

export class InvalidPost extends Error {}

export async function encodePhoto(file: File) {
  if (!PHOTO_TYPES.includes(file.type) || file.size > MAX_PHOTO_BYTES)
    throw new InvalidPost("8MB以内のJPEG、PNG、WebPを選んでください。");
  try {
    const photo = sharp(Buffer.from(await file.arrayBuffer()), {
      limitInputPixels: 50000000,
    });
    const { format } = await photo.metadata();
    if (!["jpeg", "png", "webp"].includes(format)) throw Error();
    const bytes = await photo
      .rotate()
      .resize({
        width: 1440,
        height: 1440,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toBuffer();
    return "data:image/webp;base64," + bytes.toString("base64");
  } catch {
    throw new InvalidPost("写真を読み込めません。別の画像を選んでください。");
  }
}

// Keep URL-based API clients working alongside the new file picker.
export async function readPost(req: Request) {
  const form = req.headers
    .get("content-type")
    ?.startsWith("multipart/form-data")
    ? await req.formData()
    : null;
  const body = form
    ? { ...Object.fromEntries(form), categoryIds: form.getAll("categoryIds") }
    : await req.json();
  const { title, content, categoryIds = [] } = body;
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim() ||
    !Array.isArray(categoryIds) ||
    !categoryIds.every((id) => typeof id === "string") ||
    new Set(categoryIds).size !== categoryIds.length
  )
    throw new InvalidPost("タイトル、本文、カテゴリを確認してください。");
  const file = form?.get("photo");
  let coverImageURL = DEFAULT_COVER;
  if (file instanceof File && file.size)
    coverImageURL = await encodePhoto(file);
  else if (body.coverImageURL) {
    if (
      typeof body.coverImageURL !== "string" ||
      !/^(https?:\/\/|\/images\/)/.test(body.coverImageURL)
    )
      throw new InvalidPost("画像のURLを確認してください。");
    coverImageURL = body.coverImageURL;
  }
  return {
    keepCover:
      form?.get("keepCover") === "1" && !(file instanceof File && file.size),
    title: title.trim(),
    content,
    coverImageURL,
    categoryIds: categoryIds as string[],
  };
}
