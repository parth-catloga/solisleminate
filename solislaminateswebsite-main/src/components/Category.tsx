"use client";

import Button from "./Button";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { FocusCardsHome } from "./ui/focus-cardhome";

export default function Category() {
  const cards = [
    { title: "Wolis Collection", src: "/images/col6.png", logo: "/images/wolis.png" },
    { title: "Morpinchh Collection", src: "/images/col5.png", logo: "/images/Morpinchh.png" },
    { title: "Fabolis Collection", src: "/images/col1.png", logo: "/images/fabolis.png" },
    { title: "Febris Collection", src: "/images/col2.png", logo: "" },
    { title: "Pastelium Collection", src: "/images/col3.png", logo: "/images/Pastelium.png" },
    { title: "Woodolis Collection", src: "/images/col4.png", logo: "/images/Woodolis.png" },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="category_section py-[100px]" ref={ref}>
      <div className="container">

        <div className="category_detail flex flex-col md:flex-row items-start md:items-center justify-between">

          <div className="category_heading lg:max-w-[625px] max-w-[431px] ">

            <SlideUp isInView={isInView} delay={0.05}>
              <h3 className="category_title text-[38px] md:text-[50px] lg:text-[70px] leading-[38px] md:leading-[50px] lg:leading-[74.36px] -tracking-[0.76px] md:-tracking-[1px] lg:-tracking-[1.4px] text-[#6B3E2C] font-serif">
                Discover Our <br />Signature Catalogues
              </h3>
            </SlideUp>

            <SlideUp isInView={isInView} delay={0.1}>
              <p className="category_description font-sans text-[18px] lg:text-[22px] -tracking-[0.36px] lg:-tracking-[0.44px] leading-[22px] lg:leading-[26px] mt-[16px] lg:mt-[28px]">
                Immerse yourself in a selection of premium surfaces designed for elevated living each finish blending artistry, material expression, and enduring craftsmanship.
              </p>
            </SlideUp>

          </div>

          <SlideUp isInView={isInView} delay={0.15}>
            <div className="category_btn mt-[10px] md:mt-[0px]">
              <a href="/luxury-collection">
                <Button label="View All Catalogues" />
              </a>
            </div>
          </SlideUp>
        </div>

        <div className="category_card pt-[30px] md:pt-[50px] lg:pt-[67px]">
          <FocusCardsHome cards={cards} />
        </div>

      </div>
    </section>
  );
}
