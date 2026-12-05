"use client";

import SlideUp from "./SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

export default function OurBrand() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

  const imgRef = useRef(null);
  const isImgInView = useInView(imgRef, { once: true, margin: "-100px" });

  const brandImages = [
    { src: "/images/solis_brand.webp", alt: "Brand 2" },
  ];

  return (
    <section className="our_brand_section pb-[100px] lg:pb-[150px]">
      <div className="container">

        {/* Heading + Paragraph */}
        <div
          ref={titleRef}
          className="flex flex-col md:flex-row md:justify-between gap-[10px] md:items-center pb-[40px] lg:pb-[50px]"
        >
          {/* Heading */}
          <SlideUp isInView={isTitleInView} delay={0}>
            <h3 className="text-start text-[60px] lg:text-[80px] -tracking-[1.2px] lg:-tracking-[1.6px] font-serif text-[#6B3E2C] leading-[60px] lg:leading-[80px] m-0 relative">
              Our Brands
            </h3>
          </SlideUp>

          {/* Paragraph */}
          <SlideUp isInView={isTitleInView} delay={0.1}>
            <p className="max-w-[358px] lg:max-w-[401px] font-[500] font-sans text-[16px] md:text-[18px] lg:text-[22px] leading-[16px] md:leading-[18px] lg:leading-[22px] text-[#000] -tracking-[0.32px] md:-tracking-[0.36px] lg:-tracking-[.44px] md:text-start">
              At the heart of our design story stand Solis and Fabolis brands crafted by a shared devotion to elegance, material expression, and thoughtful creation.
            </p>
          </SlideUp>
        </div>

        {/* Brand Images */}
        <div
          ref={imgRef}
          className="brand_section "
        >
{brandImages.map((brand, index) => (
  <SlideUp
    key={index} // ✅ REQUIRED
    isInView={isImgInView}
    delay={0.05}
    className="rounded-[30px] transform transition-transform duration-500 hover:scale-105"
  >
    <a href="#" className="overflow-hidden">
      <Image
        src={brand.src}
        alt={brand.alt}
        width={610}
        height={400}
        className="w-full object-contain rounded-[30px]"
      />
    </a>
  </SlideUp>
))}

        </div>

      </div>
    </section>
  );
}
