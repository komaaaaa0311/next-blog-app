import Link from "next/link";
export default function NotFound() {
  return (
    <main className="comic-panel">
      <h1>404 — OOPS!</h1>
      <p>ページが見つかりませんでした。</p>
      <Link href="/">← HOME に戻る</Link>
    </main>
  );
}
