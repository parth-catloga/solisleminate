"use client";

import Button from "./Button";
import { FocusCards } from "@/components/ui/focus-cards";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function JounralCategory() {
const cards = [
    { title: "Woodgrain Laminates", src: "/images/solis15.webp" },
    { title: "Matte Finishes", src: "/images/solis16.webp" },
    { title: "Glossy Surfaces", src: "/images/solis17.webp" },
    { title: "Glossy Surfaces", src: "/images/solis18.webp" }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="jounral_category_section" ref={ref}>
      <div className="container">

        <div className="jounral_category_detail flex flex-col md:flex-row items-start md:items-center justify-between">

          <div className="jounral_category_heading">

            <SlideUp isInView={isInView} delay={0.05}>
              <h2 className="category_title text-[38px] md:text-[60px] lg:text-[70px] leading-[38px] md:leading-[74.36px] -tracking-[0.76px] md:-tracking-[1.2px] lg:-tracking-[1.4px] text-[#6B3E2C] font-serif">
                Made for Modern Interiors
              </h2>
            </SlideUp>

            <SlideUp isInView={isInView} delay={0.1}>
              <p className="category_description font-sans text-[16px] md:text-[20px] lg:text-[22px] -tracking-[.32px] md:-tracking-[0.44px] leading-[20px] md:leading-[24px] lg:leading-[28px] mt-[10px] md:mt-[12px] lg:mt-[20px] max-w-[640px] lg:max-w-[630px]">
                Designed to suit homes, workspaces, and<br className="block md:hidden" /> hospitality projects, this laminate brings a soft<br className="block md:hidden" /> luxury feel with long-lasting performance.              </p>
            </SlideUp>

          </div>
        </div>

        <div className="category_card pt-[30px] md:pt-[40px] lg:pt-[50px]">
          <FocusCards cards={cards} />
        </div>

      </div>
    </section>
  );
}
