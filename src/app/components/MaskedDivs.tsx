"use client";
import MaskedDiv from "@/components/ui/masked-div";
import React from "react";

const MaskedVideo = () => {
  return (
    <div className="px-4 py-10 bg-gray-100">
      <div className="mx-auto w-full max-w-2xl">
        <MaskedDiv
          maskType="type-3"
          backgroundColor="#f3f4f6"
          className="w-full"
        >
          <video
            ref={(el) => {
              if (el) el.setAttribute("playsInline", "");
            }}
            src="/mask.mp4"
            autoPlay
            loop
            muted
            className="object-cover w-full rounded-md" // 👈 h-full hata di, rounding optional
          />
        </MaskedDiv>
      </div>
    </div>
  );
};

export default MaskedVideo;
