export const DEFAULT_COVER = "/api/default-cover";
export const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function coverUrl(src?: string | null) {
  return !src ||
    src === "/images/default-cover.png" ||
    src === "/images/default-cover.jpg"
    ? DEFAULT_COVER
    : src;
}
