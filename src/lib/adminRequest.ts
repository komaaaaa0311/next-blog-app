import { supabase } from "@/utils/supabase";

export async function adminRequest(url: string, options: RequestInit) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("再ログインしてください。");
  const headers = new Headers(options.headers);
  headers.set("Authorization", "Bearer " + session.access_token);
  return fetch(url, { ...options, headers });
}
