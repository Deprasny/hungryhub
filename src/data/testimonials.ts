export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Food Critic",
    content:
      "An absolute revelation. The flavors are balanced perfectly, and the presentation is pure art. The Truffle Ribeye is a must-try.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "David Chen",
    role: "Local Resident",
    content:
      "Our go-to spot for anniversary dinners. The staff makes you feel like family, and the ambiance is unmatched in the city.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
];
