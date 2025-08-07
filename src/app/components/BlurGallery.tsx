"use client";

import BlurVignette from "@/components/ui/blur-vignette";
import Image from "next/image";
import React from "react";

const BlurGallery = () => {
  return (
    <div className="p-6 bg-gray-100">
      <BlurVignette className="rounded-[2.5rem] max-w-5xl mx-auto" switchView={true}>
        {(isBlurred) => (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
            {[
              "https://images.unsplash.com/photo-1692606743169-e1ae2f0a960f?q=80&w=1200&auto=format",
              "https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?q=80&w=1200&auto=format",
              "https://images.unsplash.com/photo-1706049379414-437ec3a54e93?q=80&w=1200&auto=format",
            ].map((src, index) => (
              <div key={index} className="relative w-full aspect-video overflow-hidden rounded-xl">
                <Image
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  fill
                  className={`object-cover transition-all duration-300 ${
                    isBlurred ? "blur-md" : "blur-0"
                  }`}
                />
              </div>
            ))}
          </div>
        )}
      </BlurVignette>
    </div>
  );
};

export default BlurGallery;

