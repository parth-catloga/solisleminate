"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export default function ProductHero() {

    const parentRef = useRef(null);
    const isInView = useInView(parentRef, { once: true, margin: "-100px" });

    return (
        <>
            <section
                ref={parentRef}
                className="product_hero_section pt-[90px] lg:pt-[115px] pb-[30px] md:pb-[105px] lg:pb-[150px]"
            >
                <div className="container">

                    <div className="main_section flex items-center justify-between flex-col md:flex-row gap-[20px]">

                        {/* TEXT SECTION */}
                        <SlideUp isInView={isInView} delay={0.1}>
                            <div className="heading_section max-w-[401px] lg:max-w-[610px]">
                                <h1 className="font-serif text-[37px] md:text-[47px] lg:text-[80px] leading-[42px] md:leading-[50px] lg:leading-[85px] tracking-[0.74px] md:-tracking-[0.94px] lg:-tracking-[1.6px] text-[#6B3E2C]">
                                    Solis Stone & Marble Collection
                                </h1>

                                <p className="font-sans mt-[20px] text-[18px] lg:text-[24px] leading-[18px] lg:leading-[24px] -tracking-[0.36px] lg:-tracking-[0.48px] text-[#1a1a1a]">
                                    Elegance crafted in natural tones surfaces that capture the depth, calm, and timeless beauty of stone in a refined, modern form.
                                </p>
                            </div>
                        </SlideUp>

                        {/* IMAGE */}
                        <SlideUp isInView={isInView} delay={0.2}>
                            <div className="w-full">
                                <Image
                                    src="/images/solis34.webp"
                                    alt="category"
                                    width={583}
                                    height={390}
                                    className="w-[343px] md:-w-[333px] lg:w-[583px] h-[219px] md:h-[213px] lg:h-[390px] rounded-[30px] object-cover"
                                />
                            </div>
                        </SlideUp>

                    </div>

                </div>
            </section>
        </>
    );
}
