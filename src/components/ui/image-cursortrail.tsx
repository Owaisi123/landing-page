"use client";

import { createRef, useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface ImageCursorTrailProps {
  items: string[]; // array of image URLs
  children?: ReactNode;
  className?: string;
  imgClass?: string;
  distance?: number; // pixels before next image activates
  maxNumberOfImages?: number;
  fadeAnimation?: boolean;
  width?: number;
  height?: number;
}

export default function ImageCursorTrail({
  items,
  children,
  className,
  maxNumberOfImages = 5,
  imgClass = "w-40 h-48",
  distance = 20,
  fadeAnimation = false,
  width = 160,
  height = 192,
}: ImageCursorTrailProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const refs = useRef(items.map(() => createRef<HTMLDivElement>()));
  const currentZIndexRef = useRef(1);

  let globalIndex = 0;
  let last = { x: 0, y: 0 };

  const activate = (image: HTMLDivElement, x: number, y: number) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    const relativeX = x - containerRect.left;
    const relativeY = y - containerRect.top;

    image.style.left = `${relativeX}px`;
    image.style.top = `${relativeY}px`;

    if (currentZIndexRef.current > refs.current.length * 2) {
      currentZIndexRef.current = 1;
    }
    image.style.zIndex = String(currentZIndexRef.current++);
    image.dataset.status = "active";

    if (fadeAnimation) {
      setTimeout(() => {
        image.dataset.status = "inactive";
      }, 1500);
    }

    last = { x, y };
  };

  const distanceFromLast = (x: number, y: number) =>
    Math.hypot(x - last.x, y - last.y);

  const deactivate = (image: HTMLDivElement) => {
    image.dataset.status = "inactive";
  };

  const handleOnMove = (e: { clientX: number; clientY: number }) => {
    if (distanceFromLast(e.clientX, e.clientY) > distance) {
      const lead = refs.current[globalIndex % refs.current.length].current;
      const tail =
        refs.current[
          (globalIndex - maxNumberOfImages) % refs.current.length
        ]?.current;

      if (lead) activate(lead, e.clientX, e.clientY);
      if (tail) deactivate(tail);

      globalIndex++;
    }
  };

  return (
    <section
      onMouseMove={handleOnMove}
      onTouchMove={(e) => handleOnMove(e.touches[0])}
      ref={containerRef}
      className={cn(
        "relative grid h-[600px] w-full place-content-center overflow-hidden rounded-lg",
        className
      )}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "opacity-0 data-[status='active']:ease-out-expo absolute -translate-x-1/2 -translate-y-1/2 scale-0 overflow-hidden rounded-3xl transition-transform duration-300 data-[status='active']:scale-100 data-[status='active']:opacity-100 data-[status='active']:duration-500",
            imgClass
          )}
          data-index={index}
          data-status="inactive"
          ref={refs.current[index]}
        >
          <Image
            src={item}
            alt={`image-${index}`}
            width={width}
            height={height}
            className="h-full w-full object-cover"
            priority={index === 0}
          />
        </div>
      ))}
      {children}
    </section>
  );
}
