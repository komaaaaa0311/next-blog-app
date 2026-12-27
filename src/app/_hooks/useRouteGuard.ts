"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./useAuth";

export function useRouteGuard() {
  const { session, isLoading, signedOut } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isLoading && !session) router.replace(signedOut ? "/" : "/login");
  }, [isLoading, session, signedOut, router]);
  return !isLoading && Boolean(session);
}
