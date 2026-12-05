"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import ImageArc from "@/components/ImageArc";
import SlideUp from "@/components/SlideUp";

export default function JounralHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="jounralhero_section pb-[100px] md:pb-[150px] lg:pb-[200px]">

      <ImageArc />
      <div className="container text-center">
        <div className="main_heading -mt-[20px] md:-mt-[100px] lg:-mt-[120px]">

        <SlideUp isInView={isInView} delay={0.1}>
          <h1 className="heading_hero text-[40px] md:text-[60px] lg:text-[100px] leading-[40px] md:leading-[70px] lg:leading-[110px] font-serif text-[#6B3E2C] -tracking-[0.8px] md:-tracking-[1.3px] lg:-tracking-[2px]">
            Premium laminate<br /> designed for <br className="block md:hidden" /> modern living.
          </h1>
        </SlideUp>

        <SlideUp isInView={isInView} delay={0.25}>
          <p className="max-w-[343px] md:max-w-[675px] lg:max-w-[854px] font-sans text-[16px] md:text-[20px] lg:text-[22px] -tracking-[0.32px] md:-tracking-[0.4px] lg:-tracking-[0.44px] 
            leading-[20px] md:leading-[25px] lg:leading-[30px] text-[#1a1a1a] mt-[10px] md:mt-[24px] lg:mt-[30px] mx-auto">
            From surface texture to structural strength, every layer of this Solis laminate
            is engineered to elevate interiors with subtle elegance and enduring quality.
          </p>
        </SlideUp>
</div>
      </div>
    </section>
  );
}
