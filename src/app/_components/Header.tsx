"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faSpider } from "@fortawesome/free-solid-svg-icons";
import { supabase } from "@/utils/supabase";
import { useAuth } from "@/app/_hooks/useAuth";
import styles from "./Header.module.css";

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { session, isLoading } = useAuth();
  async function logout() {
    await supabase?.auth.signOut();
    router.replace("/");
  }
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <FontAwesomeIcon icon={faSpider} /> KOMA’S BLOG
      </Link>
      <nav aria-label="メインメニュー">
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>
          HOME
        </Link>
        <Link
          href="/about"
          aria-current={path === "/about" ? "page" : undefined}
        >
          ABOUT
        </Link>
        <Link href="/#search" aria-label="記事を検索">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </Link>

        {!isLoading &&
          (session ? (
            <>
              <Link href="/admin">Admin</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link href="/login">Login</Link>
          ))}
      </nav>
    </header>
  );
}
