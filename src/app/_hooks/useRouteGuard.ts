"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./useAuth";

export function useRouteGuard() {
  const { session, isLoading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isLoading && !session) router.replace("/login");
  }, [isLoading, session, router]);
  return !isLoading && Boolean(session);
}
