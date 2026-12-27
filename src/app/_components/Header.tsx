"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import SiteSearch from "./SiteSearch";
import styles from "./Header.module.css";

const AccountLinks = dynamic(() => import("./AccountLinks"), { ssr: false });

export default function Header() {
  const path = usePathname();
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <svg
          viewBox="0 0 80 80"
          aria-hidden="true"
          stroke="#14253a"
          strokeWidth="3"
          strokeLinejoin="round"
        >
          <path
            fill="#7365df"
            d="M46 18Q22 7 6 30L19 28 3 48 18 44 7 63 29 57 39 72 52 40Z"
          />
          <path fill="#56dff7" d="M39 21Q20 20 9 43L25 37 14 56 34 45Z" />
          <path fill="#ffcf52" d="M46 26 75 3 56 34Z" />
          <path
            fill="#fffdf8"
            d="M26 69Q17 46 38 30L32 9Q44 12 48 23L58 28 62 40 75 53Q74 65 62 65L44 51 52 69Z"
          />
          <path
            fill="#c1dfff"
            stroke="none"
            d="M27 67Q22 46 39 34L33 55 43 49 50 67Z"
          />
          <path fill="#14253a" stroke="none" d="M46 35 57 38Q54 48 46 35Z" />
          <circle cx="68" cy="55" r="2.3" fill="#14253a" stroke="none" />
        </svg>{" "}
        KOMA’S BLOG
      </Link>
      <nav aria-label="メインメニュー">
        <SiteSearch key={path} />
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>
          HOME
        </Link>
        <Link
          href="/about"
          aria-current={path === "/about" ? "page" : undefined}
        >
          ABOUT
        </Link>

        <AccountLinks />
      </nav>
    </header>
  );
}
