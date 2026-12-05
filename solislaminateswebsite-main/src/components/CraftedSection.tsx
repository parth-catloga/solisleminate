"use client";

import CraftedSlider from "@/components/CraftedSlider";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function CraftedSection() {

  const headingRef = useRef(null);
  const isInView = useInView(headingRef, { once: true, margin: "-100px" });

  return (
    <section className="w-full bg-[#3B373D] pt-[56px] md:pt-[100px] lg:pt-[117px] pb-[56px] md:pb-[100px] lg:pb-[155px] text-center crafted_section">

      <div ref={headingRef}>
        <SlideUp isInView={isInView} delay={0.1}>
          <h3 className="text-[38px] md:text-[70px] lg:text-[100px] leading-[45px] md:leading-[75px] lg:leading-[100px] font-serif -tracking-[0.76px] md:-tracking-[1.4px] lg:-tracking-[2px] text-[#D5B8A4]">
            Crafted in Every Layer
          </h3>
        </SlideUp>
      </div>

      <CraftedSlider />
    </section>
  );
}
