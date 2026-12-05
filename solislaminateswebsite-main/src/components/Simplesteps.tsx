"use client";
import React, { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "./SlideUp";

const steps = [
  {
    number: "01",
    title: "Connect With Us",
    description:
      "Share your requirements and project vision. Our team assists you with expert guidance tailored to your space.",
  },
  {
    number: "02",
    title: "Select Your Finish",
    description:
      "Explore our curated collections and choose from premium textures, tones, and styles that best match your interiors.",
  },
  {
    number: "03",
    title: "Delivered With Care",
    description:
      "Your selected laminates are packed and delivered with precision, ensuring quality arrives at your doorstep, ready to transform your space.",
  },
];

export default function Simplesteps() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-50px" });

  return (
    <section className="simple_steps_section pb-[100px]">
      <div className="container mx-auto px-6">

        <div ref={headingRef} className="simple_steps_heading text-center mb-[70px]">

          <SlideUp isInView={headingInView} delay={0.05}>
            <p className="subtitle font-sans text-[16px] leading-[20px] -tracking-[0.32px] text-[#1a1a1a]">
              How we work
            </p>
          </SlideUp>

          <SlideUp isInView={headingInView} delay={0.15}>
            <h2 className="simple_steps_title text-[38px] md:text-[50px] lg:text-[70px] leading-[53px] md:leading-[74px] -tracking-[1.4px] text-[#6B3E2C] font-serif mt-[10px]">
              3 Simple Steps
            </h2>
          </SlideUp>
        </div>

        <div className="flex flex-col items-center text-center">
          {steps.map((step, index) => {
            const ref = useRef(null);
            const inView = useInView(ref, { once: true, margin: "-50px" });

            return (
              <div key={index} ref={ref} className="relative flex flex-col items-center">

                <SlideUp isInView={inView} delay={0.1 + index * 0.15}>
                  <div className="flex items-center justify-center w-[84px] h-[84px] rounded-full border border-[#6B3E2C] text-[#6B3E2C] font-[400] text-[40px] leading-[56px] font-serif">
                    {step.number}
                  </div>
                </SlideUp>

                <SlideUp isInView={inView} delay={0.2 + index * 0.15} className="mt-[10px]">
                  <h3 className="text-[30px] md:text-[40px] leading-[42px] md:leading-[56px] -tracking-[0.6px] md:-tracking-[0.8px] font-normal font-serif text-[#6B3E2C]">
                    {step.title}
                  </h3>
                </SlideUp>

                <SlideUp isInView={inView} delay={0.3 + index * 0.15}>
                  <p className="max-w-[469px] text-[14px] md:text-[18px] leading-[15px] md:leading-[20px] -tracking-[0.28px] md:-tracking-[.36px] text-[#1a1a1a] font-sans">
                    {step.description}
                  </p>
                </SlideUp>

                {index < steps.length - 1 && (
                  <SlideUp isInView={inView} delay={0.4 + index * 0.15}>
                    <div className="border-l border-dashed border-[#6B3E2C] my-[20px] md:my-[30px] h-[80px]"></div>
                  </SlideUp>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
