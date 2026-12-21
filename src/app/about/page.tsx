"use client";
import Image from "next/image";
import { cn } from "cn";

const AboutPage: React.FC = () => {
  return (
    <main className="about">
      <div className="mb-5 text-2xl font-bold">About</div>
      <div
        className={cn("mx-auto mb-5 w-full md:w-2/3", "flex justify-center")}
      >
        <Image
          src="/images/avatar.png"
          alt="ブログ運営者のアバター"
          width={350}
          height={350}
          preload
          className="h-auto max-w-full rounded-full border-4 border-slate-500 p-1.5"
        />
      </div>
      <h1 className="text-2xl font-bold text-black underline">自己紹介</h1>
      <ul className="mt-2 text-left text-base leading-[1.8] font-normal text-black">
        <li>ニックネーム：Koma</li>
        <li>趣味：ゲーム(APEX、モンハンワイルズ)、映画鑑賞</li>
        <li>特技：サッカー</li>
      </ul>
    </main>
  );
};

export default AboutPage;
