"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { featuredMenu } from "@/data/menu";
import FadeIn from "@/components/motion/FadeIn";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function MenuSection() {
  return (
    <section className="py-24 bg-gray-50" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
                Our Specials
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Featured Delicacies
              </h2>
            </div>
            <button className="mt-6 md:mt-0 flex items-center text-orange-500 font-semibold hover:text-orange-600 transition-colors group">
              See entire menu
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeIn>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.12 }}
        >
          {featuredMenu.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                {item.tag && (
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                    {item.tag}
                  </div>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-4 md:p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight pr-4">
                    {item.name}
                  </h3>
                  <span className="text-xl font-extrabold text-orange-500">
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                  {item.description}
                </p>
                <button className="w-full bg-gray-50 hover:bg-orange-500 hover:text-white text-gray-900 font-semibold py-3 rounded-xl transition-colors duration-300 flex items-center justify-center space-x-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Order</span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
