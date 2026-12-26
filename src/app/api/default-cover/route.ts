import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";
import sharp from "sharp";
import path from "node:path";

const getCover = unstable_cache(
  async () => {
    const row = await prisma.blogSetting.findUnique({
      where: { key: "default-cover" },
    });
    if (row?.value) return row.value;
    const photo = await sharp(
      path.join(process.cwd(), "public", "images", "default-cover.jpg"),
    )
      .rotate()
      .resize({ width: 1440, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    return photo.toString("base64");
  },
  ["default-cover-v1"],
  { tags: ["default-cover"], revalidate: 60 },
);

export async function GET() {
  const data = await getCover();
  return new Response(Buffer.from(data, "base64"), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
