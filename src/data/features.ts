import type { LucideIcon } from "lucide-react";
import { Leaf, ChefHat, Truck } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const features: Feature[] = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "We source from local farmers daily to ensure the highest quality and taste.",
  },
  {
    icon: ChefHat,
    title: "Master Chefs",
    desc: "Our culinary team brings decades of experience from Michelin-starred kitchens.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Enjoy our signature dishes from the comfort of your home, delivered fresh and hot.",
  },
];
