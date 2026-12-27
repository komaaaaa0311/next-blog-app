import { useState, useEffect } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/utils/supabase";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [signedOut, setSignedOut] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!supabase) return;
    // INITIAL_SESSION で初期状態を受け取り、その後もログイン・ログアウトを反映する。
    const { data } = supabase.auth.onAuthStateChange((event, current) => {
      setSignedOut(event === "SIGNED_OUT");
      setSession(current);
      setIsLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return {
    isLoading,
    signedOut,
    session,
    token: session?.access_token ?? null,
  };
};
