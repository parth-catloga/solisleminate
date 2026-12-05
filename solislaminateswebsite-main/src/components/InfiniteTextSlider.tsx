"use client";

import { cn } from "@/lib/utils";
import  { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";

export default function DoubleTextSliderSection({
  speed = "slow",
  className,
}: {
  speed?: "slow" | "normal" | "fast";
  className?: string;
}) {
  const words = [
    "Stability",
    "Smartness",
    "Smoothness",
    "Structure",
    "Sophistication",
    "Superiority",
  ];

  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className={cn("w-full pt-[80px] md:pt-[110px] lg:pt-[130px]", className)}
    >
      <SlideUp isInView={isInView} delay={0.1}>
        <InfiniteTextSlider items={words} speed={speed} direction="left" />
      </SlideUp>

      <SlideUp isInView={isInView} delay={0.25}>
        <InfiniteTextSlider items={words} speed={speed} direction="right" />
      </SlideUp>
    </section>
  );
}

/* ------------------------------------------------------------- */
/* ---------------------- INTERNAL SLIDER ----------------------- */
/* ------------------------------------------------------------- */

function InfiniteTextSlider({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: "slow" | "normal" | "fast";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (scrollerRef.current) {
      const children = Array.from(scrollerRef.current.children);
      children.forEach((child) => {
        scrollerRef.current?.appendChild(child.cloneNode(true));
      });
    }

    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "right" ? "forwards" : "reverse"
      );

      const speedMap: any = {
        fast: "20s",
        normal: "35s",
        slow: "55s",
      };

      containerRef.current.style.setProperty(
        "--animation-duration",
        speedMap[speed]
      );
    }

    setStart(true);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden w-full relative z-[999]", className)}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap items-center gap-[13.25px] md:gap-[39px] lg:gap-[59px] relative z-9",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-center gap-[13.25px] md:gap-[39px] lg:gap-[25px] text-[40px] md:text-[80px] lg:text-[120px] 
                       font-serif text-[#6B3D2A] leading-[45px] md:leading-[80px] lg:leading-[123px] whitespace-nowrap -tracking-[0.8px]  md:-tracking-[1.6px] lg:-tracking-[2.4px]"
          >
            {item}
            <img
              src="/images/circle.png"
              alt="circle"
              className="h-[17px] w-[17px] md:h-full md:w-full"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
