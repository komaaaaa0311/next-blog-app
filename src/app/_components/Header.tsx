"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpider } from "@fortawesome/free-solid-svg-icons";
import SiteSearch from "./SiteSearch";
import styles from "./Header.module.css";

const AccountLinks = dynamic(() => import("./AccountLinks"), { ssr: false });

export default function Header() {
  const path = usePathname();
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <FontAwesomeIcon icon={faSpider} /> KOMA’S BLOG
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
