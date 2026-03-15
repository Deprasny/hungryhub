export interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
}

export const featuredMenu: MenuItem[] = [
  {
    id: 1,
    name: "Truffle Ribeye Steak",
    price: "$45",
    description:
      "Premium cut beef with truffle butter, roasted garlic, and seasonal root vegetables.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    tag: "Signature",
  },
  {
    id: 2,
    name: "Artisan Margherita",
    price: "$24",
    description:
      "Wood-fired sourdough crust, San Marzano tomatoes, fresh mozzarella, and sweet basil.",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Pan-Seared Scallops",
    price: "$32",
    description:
      "Served over creamy wild mushroom risotto with a delicate lemon-herb butter glaze.",
    image:
      "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800",
    tag: "Popular",
  },
  {
    id: 4,
    name: "Roasted Glazed Salmon",
    price: "$28",
    description:
      "Atlantic salmon with a honey-soy glaze, served alongside garlic asparagus.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800",
  },
];
