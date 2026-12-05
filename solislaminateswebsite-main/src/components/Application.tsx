"use client";

import CraftedSlider from "@/components/CraftedSlider";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

export default function Application() {

  const headingRef = useRef(null);
  const isInView = useInView(headingRef, { once: true, margin: "-100px" });

  const items = [
    { title: "Airports", icon: "/images/airplane-square.svg" },
    { title: "Restaurants", icon: "/images/reserve.svg" },
    { title: "Offices", icon: "/images/briefcase.svg" },
    { title: "Building", icon: "/images/buliding.svg" },
    { title: "Hospital", icon: "/images/hospital.svg" },
    { title: "Shopping", icon: "/images/shop.svg" },
    { title: "School", icon: "/images/book.svg" },
    { title: "Domestic", icon: "/images/house.svg" },
    { title: "Hotels", icon: "/images/building-4.svg" },
    { title: "Religious Places", icon: "/images/gemini-2.svg" },
  ];

  return (
    <section ref={headingRef} className="w-full bg-[#3B373D] pt-[60px] lg:pt-[117px] pb-[60px] text-center crafted_section">

      <div className="layer pb-[36px] md:-[55px] lg:pb-[150px]">

        {/* Heading */}

        <SlideUp isInView={isInView} delay={0.1}>
          <h3 className="text-[38px] md:text-[70px] lg:text-[100px] leading-[45px] md:leading-[75px] lg:leading-[100px] font-serif -tracking-[0.76px] md:-tracking-[1.4px] lg:-tracking-[2px] text-[#D5B8A4]">
            Crafted in Every Layer
          </h3>
        </SlideUp>

        {/* Slider */}
        <CraftedSlider />
      </div>
      {/* --- APPLICATION AREAS --- */}
      <div className="w-full container mx-auto">
        <div className="flex flex-col md:flex-row gap-[30px]  md:gap-[20px] lg:gap-[40px]">
          <SlideUp isInView={isInView} delay={0.1}>
            <h4 className="text-[22px] md:text-[32px] lg:text-[42px] leading-[26px] md:leading-[38px] lg:leading-[50px] text-left text-[#fff]  font-sans max-w-[225px]">
              Application Areas
            </h4>
          </SlideUp>
          <div className="flex flex-wrap gap-[20px] md:gap-[24px] justify-items-center">
            {items.map((item, i) => (
              <SlideUp key={i} isInView={true} delay={0.05 * i}>
                <div key={i} className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <Image
                    src={item.icon}
                    width={40}
                    height={40}
                    alt={item.title}
                    className="mb-[4px] w-[30px] lg:w-[40px] h-[30px] lg:h-[40px]"
                  />
                  {/* Title */}
                  <p className="text-[#fff] text-[16px] md:text-[18px] leading-[20px] md:leading-[24px] tracking-[0] font-sans font-medium">
                    {item.title}
                  </p>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
