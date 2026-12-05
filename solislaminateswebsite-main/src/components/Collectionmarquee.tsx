"use client";

import React, { useEffect, useState } from "react";
import SlideUp from "./SlideUp"; 
import Image from "next/image";


export default function CollectionMarquee() {
  const images = [
    "/images/collection.webp",
    "/images/collection1.webp",
    "/images/collection2.webp",
    "/images/collection3.webp",
    "/images/collection4.webp",
    "/images/collection5.webp",
    "/images/collection6.webp",
  ];

  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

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
      <SlideUp isInView={true} delay={0.2}>  
    <div
      ref={containerRef}
      className="relative overflow-hidden mt-[71px]"
    >
      <ul
        ref={scrollerRef}
        className={`flex w-max shrink-0 flex-nowrap gap-[5px] md:gap-[30px] lg:gap-[20px] ${
          start ? "animate-scroll" : ""
        }`}
      >
        {images.map((src, idx) => (
          <li
            key={idx}
            className="relative shrink-0 w-[138px] md:w-[239px] lg:w-[309px] h-[138px] md:h-[239px] lg:h-[309px] rounded-full flex items-center justify-center bg-white"
          >
            {/* Outer decorative border ring */}
            <div className="absolute inset-0 rounded-full border-[1px] border-[#6B3E2C] border-dashed"></div>


           
            <div className="relative w-[107px] md:w-[185px] lg:w-[239px] h-[107px] md:h-[185px] lg:h-[239px] rounded-full overflow-hidden">
              <Image
              src={src}
                alt={`collection-${idx}`}
                width={239}
                height={239}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
     </SlideUp>
  );
}
