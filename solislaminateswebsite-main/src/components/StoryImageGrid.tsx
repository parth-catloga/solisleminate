"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";

type GalleryItem = {
  src: string;
};

export default function StoryImageGrid() {
  const items: GalleryItem[] = [
    { src: "/images/solis2.webp" },
    { src: "/images/solis3.webp" },
    { src: "/images/solis4.webp" },
    { src: "/images/solis5.webp" },
    { src: "/images/solis6.webp" },
    { src: "/images/solis7.webp" },
    { src: "/images/solis8.webp" },
    { src: "/images/solis9.webp" },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const itemsPerRow = 4;
  const rows = [];
  for (let i = 0; i < items.length; i += itemsPerRow) {
    rows.push(items.slice(i, i + itemsPerRow));
  }

  return (
    <section className="Image_grid_section w-full -mt-[18px] md:-mt-[28px] relative mb-[100px]">
      <div className="container" ref={ref}>
        {rows.map((rowItems, rowIndex) => (
          <div
            key={rowIndex}
            className={`flex gap-[10px] lg:gap-[15px] mb-[12px] lg:mb-[20px] ${
              rowIndex % 2 === 0 ? "items-end" : "items-start"
            }`}
          >
            {rowItems.map((item, i) => {
              const globalIndex = rowIndex * itemsPerRow + i;

              let imgHeight = "";
              switch (globalIndex) {
                case 0:
                  imgHeight = "h-[86px] md:h-[194px] lg:h-[320px]";
                  break;
                case 1:
                  imgHeight = "h-[122px] md:h-[275px] lg:h-[452px]";
                  break;
                case 2:
                  imgHeight = "h-[81px] md:h-[182px] lg:h-[299px]";
                  break;
                case 3:
                  imgHeight = "h-[65px] md:h-[146px] lg:h-[241px]";
                  break;
                case 4:
                  imgHeight = "h-[87px] md:h-[196px] lg:h-[320px]";
                  break;
                case 5:
                  imgHeight = "h-[97px] md:h-[216px] lg:h-[355px]";
                  break;
                case 6:
                  imgHeight = "h-[111px] md:h-[249px] lg:h-[408px]";
                  break;
                case 7:
                  imgHeight = "h-[86px] md:h-[147px] lg:h-[241px]";
                  break;
                default:
                  imgHeight = "h-[66px] md:h-[250px]";
              }

              return (
                <SlideUp
                  key={i}
                  isInView={isInView}
                  delay={globalIndex * 0.12}
                >
                  <img
                    src={item.src}
                    alt=""
                    className={`rounded-[10px] object-cover  ${imgHeight}`}
                  />
                </SlideUp>
              );
            })}
          </div>
        ))}

        {/* Circle animation */}
        
          <div className="w-full flex justify-center -mt-[80px] md:-mt-[140px] lg:-mt-[230px]">
            <div
              className="w-[189px] md:w-[348px] h-[189px] md:h-[348px] rounded-full 
                bg-[#e5e5e5] border-[2px] border-[#A35F45] 
                flex flex-col justify-center items-center text-center"
            >
              <h2 className="text-[54px] md:text-[100px] leading-[60px] md:leading-[125px] font-serif text-[#6B3E2C]">
                100+
              </h2>
              <p className="font-sans text-[12px] md:text-[22px] text-[#1a1a1a] leading-[14px] md:leading-[26px] max-w-[122px] md:max-w-[225px]">
                Signature Texture Stories Crafted for Luxury
              </p>
            </div>
          </div>
       
      </div>
    </section>
  );
}
