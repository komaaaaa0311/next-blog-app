import { useState, useEffect } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/utils/supabase";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!supabase) return;
    // INITIAL_SESSION で初期状態を受け取り、その後もログイン・ログアウトを反映する。
    const { data } = supabase.auth.onAuthStateChange((_, current) => {
      setSession(current);
      setIsLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return { isLoading, session, token: session?.access_token ?? null };
};
