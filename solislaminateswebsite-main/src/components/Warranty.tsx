"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export default function Warranty() {

    const headingRef = useRef(null);
    const isInView = useInView(headingRef, { once: true, margin: "-100px" });

    const listRef = useRef(null);
    const listInView = useInView(listRef, { once: true, margin: "-100px" });

    return (
        <section ref={headingRef} className="warranty_section pt-[50px] md:pt-[100px] lg:pt-[122px] pb-[100px] lg:pb-[116px]">
            <div className="container">
                <div className="flex gap-[50px] lg:gap-[105px] items-center flex-col lg:flex-row">

                    {/* LEFT TEXT CONTENT */}
                    <div className="max-w-full lg:max-w-[630px]">

                        {/* Heading */}
                        <SlideUp isInView={isInView} delay={0.1}>
                            <h3 className="text-[38px] md:text-[60px] lg:text-[70px] leading-[45px] md:leading-[75px] lg:leading-[74.36px] font-serif text-[#6B3E2C] mb-[10px] md:mb-[20px] -tracking-[0.76px] md:-tracking-[1.2px] lg:-tracking-[1.4px]">
                                Warranty Assurance
                            </h3>
                        </SlideUp>

                        {/* Paragraph */}
                        <SlideUp isInView={isInView} delay={0.3}>
                            <p className="text-[#1a1a1a] font-sans text-[16px] md:text-[22px] leading-[20px] md:leading-[28px] mb-[40px] -tracking-[0.44px]">
                                Each Solis laminate is crafted with care and precision.<br />
                                We offer warranty protection against manufacturing defects when the product is used, installed, and maintained as recommended
                            </p>
                        </SlideUp>

                        {/* LIST ITEMS */}
                        <ul
                            ref={listRef}
                            className="text-[#1a1a1a] font-sans text-[16px] md:text-[22px] leading-[20px] md:leading-[26px] mb-[0px] md:mb-[40px] -tracking-[0.32px] md:-tracking-[0.44px] lg:max-w-[603px] capitalize"
                        >
                            {[
                                "Kindly check the sheet in all aspects immediately after purchasing & prior to cutting.",
                                "In case of manufacturing defect, only replacement of used sheet will be made.",
                                "No warranty for corner crack or air bubble.",
                                "No claim will be entertained thereafter in any of the specified cases.",
                                "No claim will be entertained for air bubbles.",
                                "No claim will be entertained for cracking arising out of groove cutting or L shape."
                            ].map((text, i) => (
                                <SlideUp key={i} isInView={listInView} delay={0.4 + i * 0.1}>
                                    <li className="flex gap-[8px] mb-[20px] items-center md:items-start">
                                        <img
                                            src="/images/arrow-square-right.svg"
                                            alt=""
                                            className="mt-[3px]"
                                        />
                                        {text}
                                    </li>
                                </SlideUp>
                            ))}
                        </ul>

                    </div>

                    {/* RIGHT IMAGES */}
                    <div className="flex flex-col md:flex-row lg:flex-col gap-[20px] lg:gap-[43px]">

                        <SlideUp isInView={isInView} delay={0.2}>
                            <Image
                                src="/images/warranty1.webp"
                                alt="Warranty Example"
                                width={505}
                                height={243}
                                className="rounded-lg object-cover w-[367px] lg:w-[505px]"
                            />
                        </SlideUp>

                        <SlideUp isInView={isInView} delay={0.3}>
                            <Image
                                src="/images/warranty2.png"
                                alt="Warranty Example"
                                 width={505}
                                height={243}
                                className="rounded-lg object-cover w-[367px] lg:w-[505px]"
                            />
                        </SlideUp>

                    </div>

                </div>
            </div>
        </section>
    );
}
