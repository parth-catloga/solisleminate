"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import SlideUp from "@/components/SlideUp";
import Button from "./Button";

export default function Story() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="story_section pt-[100px] lg:pt-[108px] pb-[100px] lg:pb-[102px]"
      ref={ref}
    >
      <div className="container">

        {/* FIRST TEXT */}
        <SlideUp isInView={isInView} delay={0.1}>
          <div className="story_heading max-w-full md:max-w-[900px] mx-auto pb-[40px] md:pb-[45px] lg:pb-[60px]">
            <p className="story_heading text-[28px] md:text-[40px] lg:text-[56px] leading-[36px] md:leading-[50px] lg:leading-[64px] -tracking-[0.56px] md:-tracking-[0.80px] lg:-tracking-[1.12px] font-sans font-[400] text-left md:text-center text-[#1a1a1a]">
              We craft premium laminates to elevate modern residential, commercial & hospitality spaces.
            </p>
          </div>
        </SlideUp>


        <div className="story_section_detail flex flex-col md:flex-row justify-between gap-[20px] lg:gap-[90px] xl:gap-[196px] items-center">

          {/* IMAGE */}
          <SlideUp isInView={isInView} delay={0.4}>
            <div className="story_image">
              <Image
                src="/images/solis30.webp"
                alt="story-image"
                loading="lazy"
                width={505}
                height={417}
                className="w-[367px] lg:w-[505px] h-[303px] lg:h-[417px] rounded-[10px]"
              />
            </div>
          </SlideUp>

          <div className="story_tex">
            <div className="story_detail max-w-[367px] lg:max-w-[539px]">

              <SlideUp isInView={isInView} delay={0.5}>
                <p className="text-[#1a1a1a] text-[16px] lg:text-[22px] leading-[19.2px] lg:leading-[23px] font-sans">
                  Solis Laminates blends refined aesthetics with advanced manufacturing
                  to create surfaces that look beautiful and perform for years. Our
                  collections are designed to enrich every corner from warm homes to
                  expressive retail, workspaces, and luxury hospitality interiors.
                </p>
              </SlideUp>

              <SlideUp isInView={isInView} delay={0.6}>
                <p className="text-[#1a1a1a] text-[16px] lg:text-[22px] leading-[19.2px] lg:leading-[23px] font-sans pt-[20px]">
                  With cutting-edge technology, superior raw materials, and
                  rigorous quality checks, we ensure every sheet delivers durability,
                  harmony, and timeless design.
                </p>
              </SlideUp>
            </div>

            <SlideUp isInView={isInView} delay={0.7}>
              <div className="story_btn mt-[30px] lg:mt-[40px]">
                <a href="/story-of-solis">
                  <Button label="Story of Solis" />
                </a>
              </div>
            </SlideUp>

          </div>
        </div>
      </div>
    </section>
  );
}
