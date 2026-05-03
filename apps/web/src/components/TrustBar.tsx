"use client";

import { motion } from "framer-motion";
import { Shield, Mountain, Award, HeartPulse, Headset } from "lucide-react";

const trustItems = [
  { text: "500+ Expeditions", icon: Mountain },
  { text: "15 Years Experience", icon: Award },
  { text: "Certified Guides", icon: Shield },
  { text: "98% Satisfaction", icon: HeartPulse },
  { text: "24/7 Emergency Support", icon: Headset },
];

export default function TrustBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-secondary py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Mobile: 2x2 grid for first 4, 5th centered below */}
        <div className="grid grid-cols-2 gap-4 sm:hidden">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex items-center justify-center gap-2 text-sm ${index === 4 ? "col-span-2" : ""}`}
              >
                <Icon className="h-4 w-4 text-brand-orange flex-shrink-0" />
                <span className="text-muted-foreground">{item.text}</span>
              </div>
            );
          })}
        </div>
        {/* Desktop: horizontal row */}
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-brand-orange" />
                <span className="text-muted-foreground">{item.text}</span>
                {index < trustItems.length - 1 && (
                  <div className="hidden md:block w-px h-4 bg-border ml-4" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
