"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { locations } from "@/data/locations";
import FadeIn from "@/components/motion/FadeIn";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Locations() {
  return (
    <section className="py-24 bg-gray-50" id="locations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
              Find Us
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Our Locations
            </h2>
          </div>
        </FadeIn>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.15 }}
        >
          {locations.map((location) => (
            <motion.div
              key={location.name}
              variants={cardVariants}
              className="bg-white rounded-3xl p-5 md:p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="h-12 w-12 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {location.name}
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3 text-gray-600">
                  <MapPin className="h-4 w-4 text-orange-500 mt-1 flex-shrink-0" />
                  <span>
                    {location.address}
                    <br />
                    {location.city}
                  </span>
                </li>
                <li className="flex items-center space-x-3 text-gray-600">
                  <Phone className="h-4 w-4 text-orange-500 flex-shrink-0" />
                  <span>{location.phone}</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-600">
                  <Clock className="h-4 w-4 text-orange-500 flex-shrink-0" />
                  <span>{location.hours}</span>
                </li>
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
