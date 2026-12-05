"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
    star?: number;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current?.appendChild(duplicatedItem);
      });
      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "right" ? "forwards" : "reverse"
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty("--animation-direction", "reverse");
      containerRef.current.style.setProperty("--animation-duration", "40s");
      setStart(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn("scroller relative z-20 overflow-hidden", className)}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-[14px] md:gap-[30px]",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            className="relative w-[297px] md:w-[389px] lg:w-[607px] max-w-full shrink-0 rounded-[10px] bg-[#fff] p-[24px] md:p-[34px]"
          >
            <blockquote>
              {item.star && (
                <div className="flex  mb-[14px] md:mb-[25px]">
                  {Array.from({ length: item.star }).map((_, i) => (
                    <img
                      key={i}
                      src="/images/star.webp"
                      alt="star"
                      className="mr-1"
                    />
                  ))}
                </div>
              )}

              <span
                className="relative z-20 font-serif text-[19px] md:text-[24px] lg:text-[31px]
             leading-[23px] md:leading-[30px] lg:leading-[31px]
             -tracking-[0.38px] md:-tracking-[0.48px] lg:-tracking-[0.62px]
             line-clamp-4 h-[92px] md:h-[120px] lg:h-[124px]"
              >
                {item.quote}
              </span>
              <div className="relative z-20 mt-[14px] md:mt-[49px] lg:mt-[46px] flex flex-row items-center">
                <span className="flex flex-col gap-1">
                  <span className="text-[14px] md:text-[16px] lg:text-[18px] leading-[15px]  md:leading-[18px] lg:leading-[20px] text-[#1A1A1A] -tracking-[0.28px] md:-tracking-[0.35px] lg:-tracking-[0.36px]">
                    {item.name}
                  </span>
                  <span className="text-[14px] md:text-[16px] lg:text-[18px] leading-[15px]  md:leading-[18px] lg:leading-[20px] text-[#1A1A1A] -tracking-[0.28px] md:-tracking-[0.35px] lg:-tracking-[0.36px]">
                    {item.title}
                  </span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}

      </ul>
    </div>
  );
};
