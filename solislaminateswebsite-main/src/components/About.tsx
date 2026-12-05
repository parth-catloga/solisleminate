"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";

// ---------------- Counter Component ----------------
interface CounterProps {
  value: string;
  className?: string;
  isInView: boolean;
  duration?: number;
}

const Counter = ({ value, className, isInView }: CounterProps) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;

    let currentVal = 0;
    // If number is small (like 10), simpler animation
    // If large (like 1000), use the "never ending" slow tail effect
    const isLargeNumber = numericValue > 100;

    // Config
    const fastDuration = 2000; // ms to reach inflection point
    const slowTickInterval = 2000; // ms per number in slow phase
    const buffer = isLargeNumber ? 5 : 0; // how many numbers to "slow tick" at the end
    const inflectionPoint = numericValue - buffer;

    let startTime: number | null = null;
    let slowPhaseStarted = false;
    let slowTimer: NodeJS.Timeout;

    const step = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;

      if (!slowPhaseStarted) {
        // Fast Phase
        if (elapsed < fastDuration) {
          const progress = elapsed / fastDuration;
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const nextVal = Math.floor(easeOut * inflectionPoint);
          setCount(nextVal);
          requestAnimationFrame(step);
        } else {
          // Fast phase done, ensure we are at inflection point
          setCount(inflectionPoint);
          currentVal = inflectionPoint;
          slowPhaseStarted = true;

          if (buffer > 0) {
            // Start separate slow interval for the last few digits
            startSlowTicks();
          } else {
            // Just finish if no buffer
            setCount(numericValue);
          }
        }
      }
    };

    const startSlowTicks = () => {
      const tick = () => {
        if (currentVal < numericValue) {
          currentVal++;
          setCount(currentVal);
          slowTimer = setTimeout(tick, slowTickInterval);
        }
      };
      // Initial kick off for slow phase
      slowTimer = setTimeout(tick, slowTickInterval);
    };

    requestAnimationFrame(step);

    return () => clearTimeout(slowTimer);
  }, [isInView, numericValue]);

  return (
    <h3 className={className}>
      {count}
      {suffix}
    </h3>
  );
};
3
// ---------------- About Section ----------------
export default function About() {
  const stats = [
    {
      value: "1000+",
      title: "Curated Designs",
      description:
        "A thoughtfully curated collection inspired by global trends, offering premium textures and finishes for every interior vision.",
    },
    {
      value: "1000+",
      title: "Global Store Presence",
      description:
        "Solis surfaces are trusted and available in over a thousand stores across worldwide markets.",
    },
    {
      value: "95%",
      title: "Customer Satisfaction",
      description:
        "Trusted by architects, designers, and homeowners—our commitment to quality and service reflects in consistently high satisfaction.",
    },
    {
      value: "10+",
      title: "Years of Craft & Expertise",
      description:
        "Backed by over a decade of experience, Solis blends refined craftsmanship with advanced manufacturing to deliver excellence.",
    },
  ];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="about_section bg-[#6B3E2C] py-[60px] px-[16px] md:py-[70px] md:px-[40px] lg:px-[100px] text-[#D5B8A4]">
      <div ref={containerRef} className="container flex flex-col">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-start md:items-center justify-between py-[18px] lg:py-[25px] ${index === 1 ? "" : "border-t border-b border-[#D5B8A4]"
              }`}
          >
            {/* Number Counter */}
            <SlideUp isInView={isInView} delay={0.1 * index}>
              <Counter
                value={item.value}
                className="text-[70px] md:text-[120px] lg:text-[150px] leading-[85px] md:leading-[135px] lg:leading-[165px] font-serif -tracking-[3px] font-[400] text-left"
                isInView={isInView}
                duration={2000}
              />
            </SlideUp>

            <div className="text-start md:text-end max-w-[340px] lg:max-w-[663px] font-sans">
              {/* Title */}
              <SlideUp isInView={isInView} delay={0.15 + 0.1 * index}>
                <h4 className="text-[18px] md:text-[26px] lg:text-[36px] leading-[25px] md:leading-[35px] lg:leading-[45px] font-sans font-[400] -tracking-[0.5px] md:-tracking-[1px] lg:-tracking-[1.2px] mb-[10px]">
                  {item.title}
                </h4>
              </SlideUp>

              {/* Description */}
              <SlideUp isInView={isInView} delay={0.25 + 0.1 * index}>
                <p className="text-[12px] md:text-[16px] lg:text-[22px] leading-[15px] md:leading-[20px] lg:leading-[30px] -tracking-[0.25px] md:-tracking-[0.33px] lg:-tracking-[0.44px] font-[400]">
                  {item.description}
                </p>
              </SlideUp>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
