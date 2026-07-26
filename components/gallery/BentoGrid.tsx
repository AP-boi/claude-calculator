"use client";

import React from "react";
import { GalleryItem } from "@/lib/types";
import { GalleryTile } from "./GalleryTile";
import { motion, AnimatePresence } from "framer-motion";

interface BentoGridProps {
  items: GalleryItem[];
  onOpenLightbox: (item: GalleryItem) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ items, onOpenLightbox }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-6 auto-rows-[220px] gap-6">
      <AnimatePresence mode="popLayout">
        {items.map((item, idx) => {
          let spanClass = "sm:col-span-2 sm:row-span-1";
          if (item.size === "lg") {
            spanClass = "sm:col-span-4 lg:col-span-4 sm:row-span-2";
          } else if (item.size === "md") {
            spanClass = "sm:col-span-2 lg:col-span-2 sm:row-span-2";
          } else if (item.size === "sm") {
            spanClass = "sm:col-span-2 lg:col-span-2 sm:row-span-1";
          }

          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`${spanClass} h-full`}
            >
              <GalleryTile item={item} onOpenLightbox={onOpenLightbox} priority={idx < 4} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
