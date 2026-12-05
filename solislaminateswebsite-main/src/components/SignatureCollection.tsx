"use client";

import Image from "next/image";
import { signatureCollections } from "@/data/signatureCollections";
import SlideUp from "./SlideUp";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import CataloguePopup from "./CataloguePopup";

export default function SignatureCollection() {
  const paraRef = useRef(null);
  const isParaInView = useInView(paraRef, { once: true, margin: "-100px" });

  const imgRef = useRef(null);
  const isImgInView = useInView(imgRef, { once: true, margin: "-100px" });

  // ⭐ NEW — store selected item
  const [selectedItem, setSelectedItem] = useState<(typeof signatureCollections)[number] | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full pt-[50px] md:pt-[87px] lg:pt-[100px] pb-[100px]">
      <div className="container">

        {/* Heading Section */}
        <div className="flex flex-col md:flex-row md:justify-between gap-[25px] md:gap-0 items-center pb-[40px] md:pb-[55px] lg:pb-[80px]">

          {/* SlideUp Title */}
          <SlideUp isInView={true} delay={0.2}>
            <h1 className="text-[60px] lg:text-[80px] -tracking-[1.6px] lg:-tracking-[1.6px] font-serif text-[#6B3E2C] leading-[60px] lg:leading-[80px] m-0 text-center md:text-start">
              Solis Signature<br />Collection
            </h1>
          </SlideUp>

          {/* SlideUp paragraph */}
          <SlideUp isInView={isParaInView} delay={0.2}>
            <p
              ref={paraRef}
              className="font-[500] font-sans max-w-[303px] lg:max-w-[398px] text-[16px] md:text-[18px] lg:text-[22px] leading-[16px] md:leading-[18px] lg:leading-[22px] text-[#000] -tracking-[0.32px] md:-tracking-[.36px] lg:-tracking-[.44px] text-center md:text-end"
            >
              A curated expression of refined textures, timeless tones, and
              surfaces crafted to elevate modern interiors.
            </p>
          </SlideUp>

        </div>

        {/* Grid */}
        <div
          ref={imgRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[20px] gap-y-[40px] lg:gap-y-[80px]"
        >
          {signatureCollections.map((item, index) => (
            <SlideUp
              key={index}
              isInView={isImgInView}
              delay={0.4 + index * 0.2}
              className="flex flex-col"
            >
              <div className="relative w-full h-[343px] md:h-[367px] lg:h-[400px] rounded-[18px] overflow-hidden">
                <a href="#" className="block w-full h-full">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-110 hover:-rotate-1"
                  />
                </a>
              </div>

              <div className="flex justify-between items-center pt-[20px]">
                <a href="#">
                  <p className="font-sans text-[19px] md:text-[22px] lg:text-[28px] font-[500] leading-[23px] md:leading-[22px] lg:leading-[34px] -tracking-[0.38px] md:-tracking-[0.44px] lg:-tracking-[1.2px] m-0">
                    {item.title}
                  </p>
                </a>

                <div className="flex items-center gap-3 mt-0">
                  <button
                    onClick={() => {
                      setSelectedItem(item);
                      setOpen(true);
                    }}
                    className="px-[16px] py-[8px] border border-black rounded-[50px] hover:bg-black/5 transition cursor-pointer"
                  >
                    <Image src="/images/receive-square.svg" alt="Expand" width={20} height={20} />
                  </button>
                </div>
              </div>
            </SlideUp>
          ))}
        </div>

        <CataloguePopup open={open} onClose={() => setOpen(false)} item={selectedItem} />
      </div>
    </section>
  );
}
