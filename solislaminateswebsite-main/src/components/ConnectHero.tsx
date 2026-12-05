"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";


export default function ConnectHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="connect_hero_section pt-[60px] md:pt-[100px] lg:pt-[160px] pb-[50px] md:pb-[100px] lg:pb-[150px]">
      <div className="container" ref={ref}>
        <div className="flex justify-between items-center flex-col md:flex-row gap-[30px] md:gap-0 ">
          
          {/* LEFT SIDE */}
          <div className="details">
            
            {/* Heading */}
            <SlideUp isInView={isInView} delay={0.1}>
              <div className="connect_heeading">
                <h1 className="font-serif text-[50px] lg:text-[70px] xl:text-[100px] leading-[60px] lg:leading-[80px] xl:leading-[105px] -tracking-[2px] max-w-[304px] lg:max-w-[610px] text-[#6B3E2C]">
                  Let’s Begin the Conversation
                </h1>
                <p className="font-sans text-[16px] lg:text-[22px] leading-[20px] lg:leading-[26px] -tracking-[0.32px] lg:-tracking-[0.44px] text-[#000] mt-[8px] lg:mt-[22px] max-w-[367px] lg:max-w-full">
                  Share your ideas. Ask your questions.<br />
                  We’re here to help shape spaces with clarity, detail, and quiet elegance.
                </p>
              </div>
            </SlideUp>

            {/* Address Block */}
            <SlideUp isInView={isInView} delay={0.3}>
              <div className="connect_address mt-[26px] lg:mt-[70px]">
                <div className="flex items-start md:items-center flex-col md:flex-row gap-[20px] lg:gap-[40px] py-[16px] md:py-0 border-t border-b border-[#C7C7C7] ">
                  <div className="address_icon h-[64px] w-[64px] rounded-[50px] bg-[#6B3E2C] flex justify-center items-center">
                    <Image src="/images/location.svg" alt="location" width={24} height={24} />
                  </div>

                  <div className="address_detail pt-0 md:py-[16px] lg:py-[30px]">
                    <p className="font-sans text-[22px] leading-[26px] -tracking-[0.44px] text-[#1a1a1a]">
                      Our Address
                    </p>

                    <p className="font-sans text-[30px] lg:text-[40px] leading-[35px] lg:leading-[50px] -tracking-[0.6px] lg:-tracking-[1px] max-w-[297px] lg:max-w-[531px] mt-[10px]">
                      Opp KEO Global, Haripar - Kerala, Road, Morbi, Gujarat 363642.
                    </p>
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>

          <SlideUp isInView={isInView} delay={0.5}>
            <div className="image_connect">
              <Image
                src="/images/solis18.webp"
                alt="Connect"
                width={270}
                height={609}
                className=" w-full md:w-[270px] lg:w-[505px] h-[325px] lg:h-[609px] rounded-[30px]"
              />
            </div>
          </SlideUp>

        </div>
      </div>
    </section>
  );
}
