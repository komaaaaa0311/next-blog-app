"use client";

import { useSyncExternalStore } from "react";

const calendar = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tokyo",
});

// 一覧の全記事でタイマーを共有し、タブに戻ったときにも更新する。
const listeners = new Set<() => void>();
let now = 0;
let timer: number;
function tick() {
  now = Date.now();
  listeners.forEach((notify) => notify());
}
function subscribe(notify: () => void) {
  if (!listeners.size) {
    now = Date.now();
    timer = window.setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
  }
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    }
  };
}

function elapsed(ms: number) {
  const minutes = Math.floor(ms / 60000);
  if (minutes < 1) return "たった今";
  if (minutes < 60) return minutes + "分前";
  if (minutes < 1440) return Math.floor(minutes / 60) + "時間前";
  return Math.floor(minutes / 1440) + "日前";
}

export default function ArticleDate({ date }: { date: string }) {
  const current = useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp)) return null;
  return (
    <time
      dateTime={date}
      className="inline-flex flex-wrap items-center gap-x-2"
    >
      {calendar.format(timestamp)}
      {current >= timestamp && (
        <small className="font-sans text-sm font-semibold text-blue-800">
          {elapsed(current - timestamp)}
        </small>
      )}
    </time>
  );
}
