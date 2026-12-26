import { createClient } from "@supabase/supabase-js";

// The blog uses Supabase accounts registered by its owner.
export async function requireLogin(req: Request) {
  const token = req.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (token) {
    const auth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const { data, error } = await auth.auth.getUser(token);
    if (!error && data.user && !data.user.is_anonymous) return null;
  }
  return Response.json({ error: "再ログインしてください。" }, { status: 401 });
}
