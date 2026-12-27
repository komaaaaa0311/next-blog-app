"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const FALLBACK_IMAGE = "/images/default-cover.jpg";

export default function FallbackImage(props: ImageProps) {
  return <ImageWithFallback key={String(props.src)} {...props} />;
}

function ImageWithFallback(props: ImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <Image
      {...props}
      unoptimized
      src={failed ? FALLBACK_IMAGE : props.src}
      onError={() => {
        setFailed(true);
      }}
    />
  );
}
