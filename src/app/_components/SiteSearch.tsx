"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import styles from "./SiteSearch.module.css";

type Entry = { href: string; title: string; text: string };
const normalize = (s: string) => s.normalize("NFKC").toLowerCase();

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<Entry[]>();
  const [error, setError] = useState(false);
  const pinned = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const active = open && terms.length > 0;

  useEffect(() => {
    if (!open) {
      pinned.current = false;
      return;
    }
    function dismiss(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (!active || entries) return;
    const controller = new AbortController();
    fetch("/api/search", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw Error();
        return res.json();
      })
      .then(setEntries)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [active, entries]);

  const results = active
    ? entries?.filter((item) => {
        const value = normalize(item.title + " " + item.text);
        return terms.every((t) => value.includes(t));
      })
    : undefined;

  function show() {
    setOpen(true);
    setError(false);
  }
  return (
    <div
      className={styles.search}
      ref={root}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show();
      }}
      onPointerLeave={() => {
        if (!root.current?.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-label="サイト全体を検索"
        aria-expanded={open}
        aria-controls="site-search"
        ref={trigger}
        onClick={() => {
          if (open && pinned.current) {
            setOpen(false);
            return;
          }
          pinned.current = true;
          show();
          requestAnimationFrame(() => input.current?.focus());
        }}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>
      <div
        id="site-search"
        className={styles.panel}
        hidden={!open}
        role="search"
        aria-label="サイト内検索"
      >
        <input
          type="search"
          ref={input}
          onFocus={() => {
            pinned.current = true;
          }}
          aria-label="サイト全体を検索"
          placeholder="サイト全体を検索"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing)
              root.current?.querySelector("a")?.click();
          }}
        />
        <p role="status">
          {!active
            ? "記事・カテゴリ・ABOUTから検索"
            : error
              ? "検索できませんでした"
              : results
                ? results.length + "件の検索結果"
                : "検索中…"}
        </p>
        <div className={styles.results}>
          {results?.map(({ href, title }) => (
            <Link
              href={href}
              key={href}
              prefetch={false}
              onClick={() => setOpen(false)}
            >
              <small>
                {href.startsWith("/posts/")
                  ? "記事"
                  : href.includes("#")
                    ? "ABOUT"
                    : "ページ"}
              </small>
              {title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
