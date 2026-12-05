"use client";

import SlideUp from "./SlideUp";
import PanoramaViewer from "@/components/PanoramaViewer";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function View() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="360view" ref={ref}>
      <div className="container">
        <div className="view_heading text-center">

          <SlideUp isInView={isInView} delay={0.05}>
            <p className="subtitle font-sans text-[22px] leading-[26px] -tracking-[0.44px] text-[#1a1a1a]">
              360° Collection
            </p>
          </SlideUp>

          <SlideUp isInView={isInView} delay={0.1}>
            <h2 className="view_title text-[38px] md:text-[50px] lg:text-[70px] 
              leading-[38px] md:leading-[50px] lg:leading-[74.36px] 
              -tracking-[0.76px] md:-tracking-[1px] lg:-tracking-[1.4px] 
              text-[#6B3E2C] font-serif mt-[10px]">
              Experience Surfaces In <br className="hidden md:block"/>360° Luxury
            </h2>
          </SlideUp>
        </div>

        <div className="pt-[30px] md:pt-[40px] lg:pt-[50px] pb-[100px] md:pb-[120px] lg:pb-[200px]">
          <SlideUp isInView={isInView} delay={0.15}>
           <PanoramaViewer 
  src="/images/360img.webp"
  borderRadius="14px"
    height="482px"
/>

          </SlideUp>
        </div>
      </div>
    </section>
  );
}
