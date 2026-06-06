export type CartCategory = "pizza" | "pasta" | "drink" | "dessert" | "deal";

export interface CartItem {
  cartKey: string;
  id: string;
  category: CartCategory;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  meta?: string;
}

export const DELIVERY_FEE = 3.99;
export const FREE_DELIVERY_THRESHOLD = 25;
