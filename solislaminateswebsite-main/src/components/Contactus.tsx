"use client";

import Button from "./Button";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import Image from "next/image";

export default function Contactus() {
  return (
    <section className="relative w-full overflow-hidden mb-[120px] lg:mb-[142px] contact_us_section">
      <ParallaxComponent layers={[{ selector: "[data-layer='bg']", yPercent: 25 }]}>
        <div data-layer="bg" className="overflow-hidden">
          <Image
            src="/images/category.webp"
            alt="Background"
            width={1905}
            height={609}
            className="w-full h-[337px] md:h-[446px] lg:h-[609px] object-cover object-right"
          />
        </div>
      </ParallaxComponent>

      {/* Transparent Card */}
      <div className="relative max-w-[343px] md:max-w-[600px] mx-auto -mt-[235px] md:-mt-[347px] lg:-mt-[433px] border-[22.9px] md:border-[40px] border-white shadow-md text-center">
        {/* Transparent Window (cut-out area) */}
        <div className="w-full h-[137px] md:h-[241px]"></div>

        <div className="bg-white pt-[40.25px] md:pt-[90px] pb-[25px] md:pb-[60px]">
          {/* Title */}
          <h3 className="text-[30px] md:text-[50px] font-[400] font-serif text-[#6B3E2C] leading-[30px] md:leading-[50px] -tracking-[0.6px] md:-tracking-[2px]">
            Let’s Create Something <br /> Extraordinary
          </h3>

          {/* Description */}
          <p className="text-[14px] md:text-[18px] font-[400] text-[#1A1A1A] mt-[10px] md:mt-[20px] leading-[17px] md:leading-[22px] font-sans">
            Connect with Solis to explore premium surfaces crafted for refined residential, commercial, and hospitality spaces.
          </p>

          {/* Button */}
          <div className="contact_btn mt-[15px] md:mt-[40px]">
            
            <a href="/connect">
            <Button label="Contact Us" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
