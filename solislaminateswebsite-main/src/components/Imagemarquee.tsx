"use client";

import React, { useEffect, useState, useRef } from "react";
import SlideUp from "./SlideUp"; 
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function ImageMarquee() {
  const images = [
    "/images/solis1.webp",
    "/images/solis2.webp",
    "/images/solis3.webp",
    "/images/solis4.webp",
    "/images/solis5.webp",
    "/images/solis6.webp",
    "/images/solis7.webp",
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  // Handle marquee duplication
  useEffect(() => {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicate = item.cloneNode(true);
        scrollerRef.current?.appendChild(duplicate);
      });

      containerRef.current.style.setProperty("--animation-direction", "reverse");
      containerRef.current.style.setProperty("--animation-duration", "40s");

      setStart(true);
    }
  }, []);

  return (
    <section className="image_marquee_section">
    <SlideUp isInView={true} delay={1.1}>   
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden pt-[50px] md:pt-[72px] lg:pt-[110px]"
        )}
      >
        <ul
          ref={scrollerRef}
          className={cn(
            "flex w-max min-w-full shrink-0 flex-nowrap gap-6",
            start && "animate-scroll"
          )}
        >
          {images.map((src, idx) => (
            <li
              key={idx}
              className="relative shrink-0 rounded-[18px] overflow-hidden w-[192px] lg:w-[321px] h-[250px] lg:h-[417px] bg-white flex items-center justify-center"
            >
              <Image
                src={src}
                alt={`slide-${idx}`}
               priority
  fetchPriority="high"
               width={417}
               height={321}
                className="w-full h-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </SlideUp>
    </section>
  );
}
