"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "./SlideUp";

export default function Legacy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="about_hero_section pt-[50px] md:pt-[87px] lg:pt-[110px]"
    >
      <div className="container">
        <div className="about_hero_content flex justify-center items-center flex-col text-center">


          {/* Heading */}
          <SlideUp isInView={isInView} delay={0.1}>
            <h1 className={"hero_heading text-[64px] md:text-[82px] lg:text-[100px] xl:text-[130px]  leading-[64px] md:leading-[85px] lg:leading-[97px] xl:leading-[132px]   text-[#6B3E2C] font-serif md:-tracking-[1.7px] lg:-tracking-[2px]"}>
             The Art of Premium<br />Surfaces
            </h1>
          </SlideUp>

          {/* Paragraph */}
          <SlideUp isInView={isInView} delay={0.15}>
            <p
              className="hero_detail text-[#000] mt-[22px] md:mt-[30px] lg:mt-[45px] text-[16px] md:text-[18px] lg:text-[22px] leading-[18px] md:leading-[20px] lg:leading-[29px]  font-[400] font-sans -tracking-[0.32px] lg:-tracking-[0.44px] max-w-[569px] lg:max-w-[694px]"
            >
             Solis creates surfaces that enrich life blending refined textures, elegant tones, and enduring performance for spaces that speak sophistication.
            </p>
          </SlideUp>
        </div>
      </div>
    </section>
  );
}
