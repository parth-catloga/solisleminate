"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import ProductTabsGrid from "@/components/ImageTab";

export default function ExploreCollection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="explore_collection_section py-[75px] md:py-[150px]">
      <div className="container !max-w-[1031px] mx-auto">

        <div className="explore_collection_detail text-center">

          <SlideUp isInView={isInView} delay={0.1}>
            <h3 className="explore_collection_heading max-w-[543px] lg:max-w-[650px] 
             text-[38px] md:text-[60px] lg:text-[70px] leading-[42px] md:leading-[74.36px] 
              -tracking-[0.76px] md:-tracking-[1.2px] lg:-tracking-[1.4px] 
              text-[#6B3E2C] mx-auto font-serif">
              Explore Our Signature Collections
            </h3>
          </SlideUp>

          <SlideUp isInView={isInView} delay={0.25}>
            <p className="explore_collection_descrption text-[16px] md:text-[20px] leading-[20px] md:leading-[26px] 
              -tracking-[0.32px] md:-tracking-[0.40px] text-center mt-[16px] md:mt-[20px] max-w-[343px] md:max-w-[630px] 
              font-sans text-[#1a1a1a] mx-auto">
              From warm wooden grains to elegant contemporary finishes, each Solis
              collection offers a curated palette for elevated design.
            </p>
          </SlideUp>

        </div>

        <SlideUp isInView={isInView} delay={0.4}>
          <ProductTabsGrid />
        </SlideUp>

      </div>
    </section>
  );
}
