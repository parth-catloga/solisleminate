"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export default function StoryDetail() {

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="StoryDetail_section pt-[100px]">
      <div className="container">

        {/* ---------------------- HEADING ---------------------- */}
        <SlideUp isInView={isInView} delay={0.4}>
          <h3 className="story_heading text-[38px] md:text-[70px] lg:text-[100px] xl:text-[110px]
              leading-[38px] md:leading-[75px] lg:leading-[97px] xl:leading-[120px]
              text-[#6B3E2C] font-serif -tracking-[0.76px] md:-tracking-[1.5px] lg:-tracking-[2px]
              mb-[40px] lg:mb-[00px] md:max-w-[473px] lg:max-w-[550px] xl:max-w-[745px]">
            A Legacy of Fine Surface Design
          </h3>
        </SlideUp>

        <div className="flex justify-between items-end flex-col-reverse md:flex-row gap-[50px] md:gap-[0px]">

          {/* ---------------------- LEFT CONTENT ---------------------- */}
          <div className="StoryDetail_section_left flex justify-between flex-col">
            <div className="story_description">

              <SlideUp isInView={isInView} delay={0.6}>
                <p className="story_detail text-[#000] 
                  text-[18px] lg:text-[22px]
                  leading-[20px] lg:leading-[29px]
                  font-[400] font-sans -tracking-[0.36px] lg:-tracking-[0.44px]
                  max-w-[367px] lg:max-w-[610px]">
                  What began as a passion for material beauty is now a trusted global design voice — shaping residential, commercial, and hospitality spaces with artistic finesse.
                </p>
              </SlideUp>

              <SlideUp isInView={isInView} delay={0.7}>
                <p className="story_detail text-[#000] mt-[20px] md:mt-[24px]
                  text-[18px] lg:text-[22px]
                  leading-[20px] lg:leading-[29px]
                  font-[400] font-sans -tracking-[0.36px] lg:-tracking-[0.44px]
                  max-w-[367px] lg:max-w-[610px]">
                  Our journey is rooted in understanding how people live, interact, and feel within the environments around them. Every collection is a reflection of this belief: thoughtfully designed, expertly produced, and beautifully lived.
                </p>
              </SlideUp>

            </div>
          </div>

          {/* ---------------------- RIGHT IMAGE + TEXT ---------------------- */}
          <div>
            <SlideUp isInView={isInView} delay={0.8}>
              <Image
                src="/images/solis12.webp"
                alt="img"
                width={400}
                height={405}
                className="h-[273px] lg:h-[405px] w-[269px] lg:w-[400px]
                rounded-[10px] ml-auto lg:ml-[0px]"
              />
            </SlideUp>

            <SlideUp isInView={isInView} delay={0.9}>
              <p className="story_detail text-[#000] mt-[24px]
                text-[16px] md:text-[18px] lg:text-[22px]
                leading-[18px] md:leading-[20px] lg:leading-[29px]
                font-[400] font-sans -tracking-[0.32px] lg:-tracking-[0.44px]
                max-w-[303px] lg:max-w-[400px]">
                Born from a vision to elevate everyday environments, Solis has spent years perfecting the craft of luxury laminates.
              </p>
            </SlideUp>
          </div>
        </div>

        {/* ---------------------- BOTTOM IMAGE ---------------------- */}
        <div className="image_section pt-[40px] lg:pt-[50px]">
          <SlideUp isInView={isInView} delay={1}>
            <Image
              src="/images/solis34.webp"
              alt="img"
              width={715}
              height={440}
              className="w-[754px] lg:w-[715px] max-h-[439px] lg:max-h-[440px] rounded-[10px]"
            />
          </SlideUp>
        </div>

      </div>
    </section>
  );
}
