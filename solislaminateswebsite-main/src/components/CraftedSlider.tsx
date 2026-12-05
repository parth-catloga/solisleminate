"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";


const items = [
  {
    image: "/images/knife.png",
    title: "Protective Layer",
    description:
      "Preserves surface beauty with enhanced durability, resisting everyday wear while maintaining a flawless premium finish.",
  },
  {
    image: "/images/layer.png",
    title: "Design Paper",
    description:
      "Carries refined textures and tones, adding depth and signature Solis elegance to every surface.",
  },
  {
    image: "/images/hammer.png",
    title: "Craft Core",
    description:
      "Provides structural strength and balance, ensuring precision, stability, and lasting performance.",
  },
  {
    image: "/images/link.png",
    title: "Saturated Base",
    description:
      "Ensures rich, uniform colour and texture for seamless harmony across every Solis laminate.",
  },
];

export default function CraftedSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!scrollerRef.current) return;

    const children = Array.from(scrollerRef.current.children);

    children.forEach((child) => {
      scrollerRef.current?.appendChild(child.cloneNode(true));
    });

    containerRef.current?.style.setProperty("--animation-direction", "reverse");
    containerRef.current?.style.setProperty("--animation-duration", "40s");

    setStart(true);
  }, []);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden w-full scroller -mt-[15px] lg:-mt-[20px]"
    >
      <div
        ref={scrollerRef}
        className={`flex w-max min-w-full shrink-0 flex-nowrap ${
          start ? "animate-scroll" : ""
        }`}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center"
          >
            <div className="w-[160px] md:w-[297px] lg:w-[446px] h-[160px] md:h-[297px] lg:h-[446px] border border-[#D5B8A44D] rounded-full flex items-center flex-col justify-center">
              <div className="w-[39px] md:w-[73px] lg:w-[110px] h-[39px] md:h-[73px] lg:h-[110px] border border-[#D5B8A44D] rounded-full flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={50}
                  height={50}
                  className="w-[17px] md:w-[33px]  lg:w-[50px] h-[17px] md:h-[33px] lg:h-[50px] object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-white text-[9px] md:text-[16px] lg:text-[22px] font-[400] mt-[8px] md:mt-[14px] lg:mt-[20px] font-sans -tracking-[0.18px] md:-tracking-[0.44px] leading-[10px] md:leading-[19px] lg:leading-[26px]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[#fff] text-[7px] md:text-[14px] -tracking-[0.14px] md:-tracking-[0.28px] leading-[8px] md:leading-[17px] max-w-[105px] md:max-w-[194px] lg:max-w-[291px] mt-[4px] text-center font-sans">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
