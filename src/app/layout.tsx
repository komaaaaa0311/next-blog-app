import type { Metadata } from "next";

import "@fontsource/zen-kaku-gothic-new/700.css";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import "./globals.css";
import "./inside.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;
import Header from "@/app/_components/Header";
import BackButton from "@/app/_components/BackButton";
import ComicBackdrop from "@/app/_components/ComicBackdrop";

export const metadata: Metadata = {
  title: "KOMA’S BLOG",
  description: "KomaのWeb開発ブログ",
};

type Props = {
  children: React.ReactNode;
};

const RootLayout: React.FC<Props> = (props) => {
  const { children } = props;
  return (
    <html lang="ja">
      <body>
        <ComicBackdrop />
        <Header />
        <div className="site-content">
          <BackButton />
          {children}
        </div>
      </body>
    </html>
  );
};

export default RootLayout;
