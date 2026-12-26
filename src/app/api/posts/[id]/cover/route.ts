import { prisma } from "@/lib/prisma";
import { DEFAULT_COVER, coverUrl } from "@/lib/cover";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id },
    select: { coverImageURL: true },
  });
  const src = coverUrl(post?.coverImageURL);
  const prefix = "data:image/webp;base64,";
  if (src.startsWith(prefix)) {
    return new Response(Buffer.from(src.slice(prefix.length), "base64"), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=300",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  const url = new URL(src, req.url);
  const allowed =
    (url.origin === new URL(req.url).origin &&
      url.pathname.startsWith("/images/")) ||
    (url.protocol === "https:" &&
      [
        "w1980.blob.core.windows.net",
        "images.microcms-assets.io",
        "placehold.jp",
        "avataaars.io",
      ].includes(url.hostname));
  return Response.redirect(allowed ? url : new URL(DEFAULT_COVER, req.url));
}
