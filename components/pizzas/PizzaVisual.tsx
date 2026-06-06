import { ProductImage } from "@/components/ui/ProductImage";
import { getPizzaImage } from "@/lib/images";
import type { PizzaVisual as VisualType } from "@/types/pizza";

interface PizzaVisualProps {
  visual: VisualType;
  className?: string;
  alt?: string;
}

export function PizzaVisual({ visual, className = "", alt }: PizzaVisualProps) {
  return (
    <ProductImage
      src={getPizzaImage(visual)}
      alt={alt ?? `${visual} pizza`}
      className={className}
      rounded="full"
    />
  );
}
