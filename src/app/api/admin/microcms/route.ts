import { revalidateTag } from "next/cache";
import { requireLogin } from "@/lib/requireLogin";

const validId = (id: unknown): id is string =>
  typeof id === "string" && /^[a-zA-Z0-9_-]+$/.test(id);
const failure = (error: string, status = 400) =>
  Response.json({ error }, { status });

async function modify(req: Request) {
  const denied = await requireLogin(req);
  if (denied) return denied;
  const endpoint =
    process.env.MICROCMS_BASE_EP || process.env.NEXT_PUBLIC_MICROCMS_BASE_EP;
  const key = process.env.MICROCMS_WRITE_API_KEY;
  if (!key || !endpoint)
    return failure(
      "サーバーの MICROCMS_WRITE_API_KEY を設定してください。",
      503,
    );
  const root = new URL(endpoint);
  if (root.protocol !== "https:" || !root.hostname.endsWith(".microcms.io"))
    return failure("microCMS の接続先を確認してください。", 503);
  const body = await req.json().catch(() => null);
  const editing = req.method === "PATCH";
  const ids = editing ? [body?.id] : body?.ids;
  if (
    !Array.isArray(ids) ||
    !ids.length ||
    !ids.every(validId) ||
    new Set(ids).size !== ids.length
  )
    return failure("対象の記事を確認してください。");
  if (
    editing &&
    ![body.title, body.content].every((v) => typeof v === "string" && v.trim())
  )
    return failure("タイトルと本文を入力してください。");
  const done: string[] = [];
  let message = "";
  for (const id of ids) {
    try {
      const response = await fetch(new URL("/api/v1/posts/" + id, root), {
        method: req.method,
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
        headers: {
          "X-MICROCMS-API-KEY": key,
          "Content-Type": "application/json",
        },
        body: editing
          ? JSON.stringify({ title: body.title.trim(), content: body.content })
          : undefined,
      });
      if (!response.ok) {
        message = [401, 403].includes(response.status)
          ? "microCMS のAPIキーと " + req.method + " 権限を確認してください。"
          : "microCMS が処理を受け付けませんでした（" +
            response.status +
            "）。";
        break;
      }
      done.push(id);
    } catch {
      message =
        "通信に失敗しました。再操作の前にmicroCMSの状態を確認してください。";
      break;
    }
  }
  if (done.length) revalidateTag("microcms-posts", { expire: 0 });
  if (message && !done.length) return failure(message, 502);
  return Response.json({ count: done.length, done, message });
}
export const PATCH = modify;
export const DELETE = modify;
