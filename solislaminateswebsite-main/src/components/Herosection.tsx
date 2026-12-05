"use client";

import { useRef, useLayoutEffect } from "react";
import { useInView } from "framer-motion";
import SlideUp from "./SlideUp";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Herosection() {
  const ref = useRef(null);
  const clipRef = useRef(null);

  const isInView = useInView(ref, { once: true, margin: "-100px" });



  return (
    <>

      <section ref={ref} className="relative h-[calc(100vh-136px)]  overflow-hidden hero_section">



        <div className="container h-full flex items-center justify-center">
          <div className="hero_content flex justify-center items-center flex-col text-center">

            {/* <SlideUp isInView={isInView} delay={0.05}>
              <div className="hero_badge py-[10px] px-[20px] border border-[#000] rounded-[70px]">
                <p className="badge_text text-[#fff] text-[14px] md:text-[16px] leading-[17px] md:leading-[23px] font-sans font-[500] -tracking-[0.30px]">
                  Crafted for Modern Luxury
                </p>
              </div>
            </SlideUp> */}

            {/* <SlideUp isInView={isInView} delay={0.1}>
              <h1 className="hero_heading text-[42px] md:text-[85px] lg:text-[100px] xl:text-[130px]
                leading-[42px] md:leading-[85px] lg:leading-[97px] xl:leading-[130px]
                text-[#fff] font-serif -tracking-[2px] mt-[14px] md:mt-[5px]">
                The Luxury<br />Language of Interiors
              </h1>
            </SlideUp> */}

            {/* <SlideUp isInView={isInView} delay={0.15}>
              <p className="hero_detail text-[#fff] mt-[16px] md:mt-[30px] lg:mt-[40px]
                text-[16px] md:text-[18px] lg:text-[22px]
                leading-[18px] md:leading-[20px] lg:leading-[29px]
                font-[400] font-sans -tracking-[0.32px] lg:-tracking-[0.44px]">
                Hand-selected laminates that bring sophistication, warmth,<br />
                and lasting character to every interior space.
              </p>
            </SlideUp> */}
            {/* 
            <SlideUp isInView={isInView} delay={0.2}>
              <div className="hero_btn mt-[30px]">
                <a href="/luxury-collection">
                  <Button label="Browse Designs" classname="text-[#fff]" />
                </a>
              </div>
            </SlideUp> */}

          </div>
        </div>

      </section>
    </>
  );
}
