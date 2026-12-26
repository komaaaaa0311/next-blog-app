"use client";

import { useRouteGuard } from "@/app/_hooks/useRouteGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allowed = useRouteGuard();
  return allowed ? children : null;
}
