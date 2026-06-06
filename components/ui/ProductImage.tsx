"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  rounded?: "full" | "2xl" | "3xl" | "none";
  priority?: boolean;
  sizes?: string;
}

const roundedStyles = {
  full: "rounded-full",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  none: "",
};

export function ProductImage({
  src,
  alt,
  className,
  imageClassName,
  rounded = "full",
  priority = false,
  sizes = "(max-width: 768px) 50vw, 25vw",
}: ProductImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        roundedStyles[rounded],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
}
