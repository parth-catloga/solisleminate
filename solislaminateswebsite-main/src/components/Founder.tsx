"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";

export default function Founder() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    const founders = [
        {
            name: "Mr. Parth Patel",
            title: "Founder & CEO",
            image: "/images/parth.png",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        },
        {
            name: "Mr. Savan Patel",
            title: "Founder & CEO",
            image: "/images/savan.jpg",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        },
        {
            name: "Mr. Rashik Patel",
            title: "Founder & CEO",
            image: "/images/rashik.png",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        },
        {
            name: "Mr. Suresh Patel",
            title: "Founder & CEO",
            image: "/images/suresh.png",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        },
        {
            name: "Mr. Sanjay Patel",
            title: "Founder & CEO",
            image: "/images/sanjay.png",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        },
        {
            name: "Mr. Kirit Patel",
            title: "Founder & CEO",
            image: "/images/kirit.png",
            desc1: "His journey began with a dream: to bring elegance into the everyday.",
            desc2:
                "Through refined textures and carefully curated tones, he built Solis as a quiet expression of luxury where material, design, and feeling meet.",
        }
    ];

    return (
        <section ref={sectionRef} className="founder_section pb-[100px] lg:pb-[200px]">

            <div className="container pl-[0px] lg:pl-[105px] !mb-[70px] md:!mb-[80px]">

                {/* HEADER */}
                <SlideUp isInView={isInView}>
                    <p className="text-[22px] text-[#1a1a1a] leading-[23px] -tracking-[0.44px] mb-[20px] font-sans">
                        Meet the Founder & Solis Team
                    </p>
                </SlideUp>

                <SlideUp isInView={isInView} delay={0.1}>
                    <h3 className="text-[38px] md:text-[74px] lg:text-[80px] font-serif text-[#6B3E2C] leading-[38px] md:leading-[74.36px] lg:leading-[80px] mb-[57px] lg:mb-[115px] -tracking-[0.76px] md:-tracking-[1.48px] lg:-tracking-[1.6px] max-w-[610px]">
                        People Behind the Solis Laminates
                    </h3>
                </SlideUp>

            </div>

            <div className="container">

                {/* GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[19px] gap-y-[40px]">

                    {founders.map((f, index) => (
                        <SlideUp key={index} isInView={isInView} delay={0.15 * index}>
                            <div className="flex flex-col xl:flex-row gap-[18px] items-center">

                                <div className="relative rounded-[10px] overflow-hidden">
                                    <Image
                                        src={f.image}
                                        alt={f.name}
                                        width={295}
                                        height={282}
                                        className="object-cover w-full xl:w-[295px] h-[350px] lg:h-[282px] "
                                    />
                                </div>

                                <div className="max-w-full xl:max-w-[298px]">
                                    <h3 className="text-[26px] md:text-[24px] lg:text-[29px] font-[400] leading-[26px] md:leading-[24px] lg:leading-[30px] font-sans -tracking-[0.52px] md:-tracking-[0.48px] lg:-tracking-[.58px] mb-[4px]">
                                        {f.name}
                                    </h3>

                                    <p className="text-[15px] md:text-[16px] leading-[18px] md:leading-[22px] text-[#1a1a1a] font-sans mb-[15px] md:mb-[20px] xl:mb-[35px] -tracking-[0.30px] md:-tracking-[0.32px]">
                                        {f.title}
                                    </p>

                                    <p className="text-[15px] md:text-[16px] leading-[18px] md:leading-[22px] text-[#1a1a1a] font-sans mb-[15px] md:mb-[20px] xl:mb-[35px] -tracking-[0.30px] md:-tracking-[0.32px]">
                                        {f.desc1}
                                    </p>

                                    <p className="text-[15px] md:text-[16px] leading-[18px] md:leading-[22px] text-[#1a1a1a] font-sans mb-[15px] md:mb-[20px] xl:mb-[35px] -tracking-[0.30px] md:-tracking-[0.32px]">
                                        {f.desc2}
                                    </p>
                                </div>

                            </div>
                        </SlideUp>
                    ))}

                </div>

            </div>

        </section>
    );
}
