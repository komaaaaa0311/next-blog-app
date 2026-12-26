"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/app/_hooks/useAuth";
import { supabase } from "@/utils/supabase";

export default function AccountLinks() {
  const { session, isLoading } = useAuth();
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await supabase.auth.signOut();
    router.replace("/");
  }
  if (isLoading) return null;
  if (!session)
    return (
      <Link
        href="/login"
        aria-current={path === "/login" ? "page" : undefined}
        prefetch={false}
      >
        Login
      </Link>
    );
  return (
    <>
      <Link
        href="/admin"
        aria-current={path.startsWith("/admin") ? "page" : undefined}
      >
        Admin
      </Link>
      <button onClick={logout}>Logout</button>
    </>
  );
}
