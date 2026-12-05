"use client";

import Button from "./Button";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";


export default function Catalogue() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="catalogue_section py-[100px] md:py-[120px] lg:py-[200px]" ref={ref}>
      <div className="container">

        <div className="catalouge_heading pb-[30px] md:pb-[90px] lg:pb-[114px]">

          <SlideUp isInView={isInView} delay={0.2}>
            <p className="subtitle font-sans text-[22px] leading-[26px] -tracking-[0.44px] text-[#1a1a1a] mb-[20px]">
              Download Catalogue
            </p>
          </SlideUp>

          <SlideUp isInView={isInView} delay={0.4}>
            <h3 className="catalouge_title font-serif text-[38px] md:text-[50px] lg:text-[80px] 
            leading-[38px] md:leading-[50px] lg:leading-[74.36px]
            -tracking-[0.76px] md:-tracking-[1px] lg:-tracking-[1.6px] 
            text-start text-[#6B3E2C]">
              Exclusive Luxury<br /> Collections
            </h3>
          </SlideUp>
        </div>

        <div className="catalouge_detali flex flex-col-reverse md:flex-row justify-between lg:items-center gap-[30px] md:gap-[25px]">

          <div className="catalouge_description max-w-[408px] lg:max-w-[514px]">

            <SlideUp isInView={isInView} delay={0.6}>
              <h4 className="text-[28px] md:text-[32px] lg:text-[39px] leading-[28px] md:leading-[32px] lg:leading-[39px]
              -tracking-[0.56px] md:-tracking-[0.64px] lg:-tracking-[0.39px] 
              font-sans text-[#1A1A1A] font-[400] mb-[20px] md:mb-[28px] lg:mb-[20px]">
                Made for Modern Living
              </h4>
            </SlideUp>

            <SlideUp isInView={isInView} delay={0.8}>
              <p className="font-sans text-[#1A1A1A] text-[16px] md:text-[22px]
              leading-[18px] md:leading-[26px]
              -tracking-[0.32px] md:-tracking-[0.44px] mb-[18px] lg:mb-[20px]">
                Each Solis catalogue reveals a curated selection of luxury laminates where
                refined textures, rich tones, and crafted detail elevate modern interiors.
              </p>
            </SlideUp>

            <SlideUp isInView={isInView} delay={1}>
              <p className="font-sans text-[#1A1A1A] text-[16px] md:text-[22px]
              leading-[18px] md:leading-[26px]
              -tracking-[0.32px] md:-tracking-[0.44px] mb-[30px] lg:mb-[40px]">
                From warm wood grains to contemporary palettes, these collections help you
                visualize and choose surfaces that bring depth, harmony, and sophistication
                to every space.
              </p>
            </SlideUp>

            <SlideUp isInView={isInView} delay={1.2}>
              <a href="/luxury-collection">
                <Button label="Luxury Collection" />
              </a>
            </SlideUp>
          </div>

          <SlideUp isInView={isInView} delay={1.4}>
            <div className="catalouge_img">
              <Image
                src="/images/catalouge.webp"
                alt="catalouge"
                width={505}
                height={558}
                className="w-full md:w-[321px] lg:w-[505px] h-[355px] lg:h-[558px]
                object-cover rounded-[10px]"
              />
            </div>
          </SlideUp>

        </div>
      </div>
    </section>
  );
}
