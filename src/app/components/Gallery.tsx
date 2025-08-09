"use client";

import HoverExpand from "@/components/ui/hover-expand";
import React from "react";

const images = [
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://assets.lummi.ai/assets/Qmb2P6tF2qUaFXnXpnnp2sk9HdVHNYXUv6MtoiSq7jjVhQ?auto=format&w=1500",
  "https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?q=80&w=1200&auto=format",
];

const GalleryHighlights = () => {
  return (
    <section className="py-16 px-4 sm:px-8 lg:px-20 bg-white">
      <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-10 text-center">
        Gallery Highlights
      </h2>

      <div className="w-full max-w-7xl mx-auto">
        <HoverExpand
          images={images}
          initialSelectedIndex={0}
          thumbnailHeight={160} // Slightly smaller for mobile comfort
          modalImageSize={600}  // Modal will scale on large screens
          maxThumbnails={10}
        />
      </div>
    </section>
  );
};

export default GalleryHighlights;
