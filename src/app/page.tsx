import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import MenuSection from "@/components/MenuSection";
import TestimonialSection from "@/components/TestimonialSection";
import Locations from "@/components/Locations";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <Hero />
      <Features />
      <MenuSection />
      <TestimonialSection />
      <Locations />
      <CTASection />
      <Footer />
    </div>
  );
}
