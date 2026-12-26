import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireLogin } from "@/lib/requireLogin";
import { encodePhoto, InvalidPost } from "@/lib/postInput";

export async function PUT(req: Request) {
  const unauthorized = await requireLogin(req);
  if (unauthorized) return unauthorized;
  try {
    const form = await req.formData();
    const photo = form.get("photo");
    let value = "";
    if (form.get("reset") !== "1") {
      if (!(photo instanceof File) || !photo.size)
        throw new InvalidPost("写真を選択してください。");
      value = (await encodePhoto(photo)).split(",")[1];
    }
    const key = "default-cover";
    await prisma.blogSetting.upsert({
      where: { key },
      create: { key, value },
      update: { value },
      select: { key: true },
    });
    revalidateTag("default-cover", { expire: 0 });
    return Response.json({ saved: true });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof InvalidPost
            ? error.message
            : "カバー画像を保存できませんでした。",
      },
      { status: error instanceof InvalidPost ? 400 : 500 },
    );
  }
}
