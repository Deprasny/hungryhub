"use client";

import { motion } from "framer-motion";
import {
  ChefHat,
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
} from "lucide-react";

const columnVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div variants={columnVariants} className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-500 p-2 rounded-lg">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                HungryHub<span className="text-orange-500">.</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed">
              Crafting unforgettable culinary experiences with passion,
              precision, and the finest ingredients.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-orange-500 hover:shadow-md transition-all shadow-sm border border-gray-100"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-orange-500 hover:shadow-md transition-all shadow-sm border border-gray-100"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-orange-500 hover:shadow-md transition-all shadow-sm border border-gray-100"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">
              Explore
            </h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Menu", "Reservations", "Private Events"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-orange-500 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-500">
                <MapPin className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>
                  123 Culinary Avenue, Food District
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3 text-gray-500">
                <Phone className="h-5 w-5 text-orange-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">
              Hours
            </h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-gray-500 border-b border-gray-200 pb-2">
                <span>Mon - Thu:</span>
                <span className="font-medium text-gray-900">
                  11:00 AM - 10:00 PM
                </span>
              </li>
              <li className="flex justify-between text-gray-500 border-b border-gray-200 pb-2">
                <span>Fri - Sat:</span>
                <span className="font-medium text-gray-900">
                  11:00 AM - 11:00 PM
                </span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Sunday:</span>
                <span className="font-medium text-gray-900">
                  10:00 AM - 9:00 PM
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500"
        >
          <p>
            &copy; {new Date().getFullYear()} HungryHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
