import { ProductImage } from "@/components/ui/ProductImage";
import { getDessertImage } from "@/lib/images";
import type { DessertVisual as VisualType } from "@/types/dessert";

interface DessertVisualProps {
  visual: VisualType;
  className?: string;
  alt?: string;
  floating?: boolean;
}

export function DessertVisual({
  visual,
  className = "",
  alt,
}: DessertVisualProps) {
  return (
    <ProductImage
      src={getDessertImage(visual)}
      alt={alt ?? `${visual} dessert`}
      className={className}
      rounded="2xl"
    />
  );
}
