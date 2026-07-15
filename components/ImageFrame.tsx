"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImageFrame({ src, alt, className, imageClassName, sizes, priority }: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden rounded-[8px] bg-white/[0.04]", className)}>
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          className={cn("object-cover transition duration-700 hover:scale-[1.025]", imageClassName)}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="grid h-full min-h-72 place-items-center px-6 text-center text-sm text-white/58">
          Image placeholder unavailable. Add a replacement in public/images.
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/12" />
    </div>
  );
}
