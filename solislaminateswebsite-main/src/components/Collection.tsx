"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import Button from "./Button";
import CollectionMarquee from "./Collectionmarquee";
import SlideUp from "./SlideUp";

export default function Collection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="collection_section bg-[#fff] py-[50px] md:py-[51.51px] lg:py-[100px]"
    >
      <div className="container">
        <div className="collection_heading">

          <SlideUp
            isInView={isInView}
            delay={0.1}
            >
            <h3 className="font-serif text-[38px] md:text-[50px] lg:text-[80px] leading-[38px] md:leading-[50px] lg:leading-[74.36px] -tracking-[0.76px] md:-tracking-[1.6px] text-center text-[#6B3E2C]">
            Signature Luxury<br /> Laminates
            </h3>
          </SlideUp>

          <SlideUp
            isInView={isInView}
            delay={0.2}
            >
            <p className="collection_description text-center font-sans text-[14px] md:text-[18px] lg:text-[22px] -tracking-[0.36px] lg:-tracking-[0.44px] leading-[17px] md:leading-[20px] lg:leading-[26px] mt-[10px] md:mt-[20px]">
            A curated selection of premium finishes, hand-chosen by designers
            <br />
            for modern luxury homes, hospitality, and commercial spaces.
            </p>
          </SlideUp>

          <SlideUp
            isInView={isInView}
            delay={0.3}
            className="collection_btn text-center mt-[16px] md:mt-[30px]"
          >
            <a href="/product">
            <Button label="Explore Collection" />
            </a>
          </SlideUp>

        </div>
      </div>

      <CollectionMarquee />
    </section>
  );
}
