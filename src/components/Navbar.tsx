"use client";

import { useState, useEffect } from "react";
import { ShoppingBag, Menu as MenuIcon, X, ChefHat } from "lucide-react";

const navLinks = ["Menu", "Story", "Locations", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="bg-orange-500 p-2 rounded-lg">
              <ChefHat className="h-6 w-6 text-white" />
            </div>
            <span
              className={`text-2xl font-bold tracking-tight ${
                scrolled
                  ? "text-gray-900"
                  : "text-white"
              }`}
            >
              HungryHub<span className="text-orange-500">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium hover:text-orange-500 transition-colors ${
                  scrolled ? "text-gray-600" : "text-white/90"
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-orange-500/30 flex items-center space-x-2">
              <ShoppingBag className="h-4 w-4" />
              <span>Order Now</span>
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? "text-gray-900" : "text-white"}`}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-4 text-base font-medium text-gray-900 hover:bg-orange-50 hover:text-orange-500 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-4 px-3">
              <button className="w-full bg-orange-500 text-white px-6 py-3 rounded-xl font-medium flex justify-center items-center space-x-2">
                <ShoppingBag className="h-5 w-5" />
                <span>Order Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
