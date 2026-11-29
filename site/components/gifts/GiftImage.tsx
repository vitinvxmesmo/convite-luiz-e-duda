"use client";

import { useState } from "react";
import { GIFT_IMAGE_PLACEHOLDER, getSafeGiftImageSrc } from "@/lib/gift-image";

type GiftImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
};

export default function GiftImage({ src, alt, className, loading = "lazy" }: GiftImageProps) {
  const safeSrc = getSafeGiftImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = safeSrc && failedSrc !== safeSrc ? safeSrc : GIFT_IMAGE_PLACEHOLDER;

  return <img src={imageSrc} alt={alt} className={className} loading={loading} decoding="async" onError={() => {
    if (imageSrc !== GIFT_IMAGE_PLACEHOLDER) setFailedSrc(imageSrc);
  }} />;
}
