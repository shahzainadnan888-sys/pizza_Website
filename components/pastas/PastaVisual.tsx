import { ProductImage } from "@/components/ui/ProductImage";
import { getPastaImage } from "@/lib/images";
import type { PastaVisual as VisualType } from "@/types/pasta";

interface PastaVisualProps {
  visual: VisualType;
  className?: string;
  alt?: string;
}

export function PastaVisual({ visual, className = "", alt }: PastaVisualProps) {
  return (
    <ProductImage
      src={getPastaImage(visual)}
      alt={alt ?? `${visual} pasta`}
      className={className}
      rounded="2xl"
    />
  );
}
