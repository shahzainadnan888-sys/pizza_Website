import { ProductImage } from "@/components/ui/ProductImage";
import { getDrinkImage } from "@/lib/images";
import type { DrinkVisual as VisualType } from "@/types/drink";

interface DrinkVisualProps {
  visual: VisualType;
  className?: string;
  alt?: string;
}

export function DrinkVisual({ visual, className = "", alt }: DrinkVisualProps) {
  return (
    <ProductImage
      src={getDrinkImage(visual)}
      alt={alt ?? `${visual} drink`}
      className={className}
      rounded="2xl"
    />
  );
}
