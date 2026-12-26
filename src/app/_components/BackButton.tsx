"use client";
import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  if (pathname === "/") return null;
  function goBack() {
    if (history.length > 1) router.back();
    else router.replace("/");
  }
  return (
    <button className="back-button" type="button" onClick={goBack}>
      <span aria-hidden="true">←</span> 前に戻る
    </button>
  );
}
