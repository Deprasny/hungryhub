# HungryHub

A marketing landing page for a food delivery service, built with Next.js 15, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library
- **Package Manager:** Bun

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+)

### Installation

```bash
bun install
```

### Development

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
bun run build
```

### Run Tests

```bash
bunx vitest run
```

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout with metadata
    page.tsx            # Landing page
    globals.css         # Tailwind imports
  components/
    Navbar.tsx           # Responsive navbar with scroll detection
    Hero.tsx             # Animated hero section with CTA
    Features.tsx         # Staggered feature highlights
    MenuSection.tsx      # Animated featured menu items
    TestimonialSection.tsx # Animated customer testimonials
    Locations.tsx        # Staggered restaurant locations
    CTASection.tsx       # Animated newsletter signup
    Footer.tsx           # Staggered footer columns
    motion/
      FadeIn.tsx         # Reusable scroll-triggered fade-in wrapper
      StaggerChildren.tsx # Reusable stagger animation wrapper
  data/
    menu.ts              # Menu item data and types
    testimonials.ts      # Testimonial data and types
    features.ts          # Feature data and types
    locations.ts         # Location data and types
  __tests__/
    Navbar.test.tsx
    Features.test.tsx
    MenuSection.test.tsx
    CTASection.test.tsx
    Locations.test.tsx
```

## Live Demo

[https://hungryhub-delta.vercel.app](https://hungryhub-delta.vercel.app)
