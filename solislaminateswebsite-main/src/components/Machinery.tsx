"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export default function Machinery() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.2,
    });

    return (
        <section
            ref={sectionRef}
            className=" relative overflow-visible pb-[80px] md:pb-[150px]"
        >
            <div className="relative w-full container">

                {/* BACKGROUND IMAGE */}
                <div className="w-full rounded-[10px] overflow-hidden">
                    <Image
                        src="/images/plant_bg.png"
                        alt="Factory"
                        width={1240}
                        height={500}
                        className="w-full h-[335px] lg:h-[500px] object-cover"
                    />
                </div>

                <div className="flex flex-col md:flex-row justify-between relative z-9">

                    {/* SLIDE UP HEADING */}
                    <SlideUp isInView={isInView}>
                        <h2 className="mt-[20px] lg:mt-[30px] text-[26px] md:text-[36px] lg:text-[56px] leading-[26px] md:leading-[40px] lg:leading-[56px] max-w-[335px] xl:max-w-[602px] -tracking-[0.52px] md:-tracking-[1.12px] font-serif text-[#6B3E2C]">
                            Solis Plant Machinery <br /> with Advance Technology
                        </h2>
                    </SlideUp>

                    {/* SLIDE UP BROWN BOX */}

                    <div
                        className="
                                w-full md:w-[367px] lg:w-[505px] mt-[22px] md:-mt-[128px] lg:-mt-[211px]
                                bg-[#6B3E2C] rounded-[10px]
                                p-[25px] lg:p-[40px] flex flex-col gap-[22px] mr-0 md:mr-[30px] xl:mr-[105px]
                            "
                    >
                        {/* ROW 1 */}
                        <div className="grid grid-cols-3 gap-[9px] lg:gap-[12px]">
                            {[
                                "/images/company1.png",
                                "/images/company2.png",
                                "/images/company3.png",
                            ].map((logo, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#D6B8A7] rounded-[12px] w-[90px] lg:w-[125px] h-[90px] lg:h-[125px] flex items-center justify-center"
                                >
                                    <img src={logo} alt="" className="object-contain" />
                                </div>
                            ))}
                        </div>

                        {/* ROW 2 */}
                        <div className="grid grid-cols-3 gap-[9px] lg:gap-[12px]">
                            {[
                                "/images/company4.png",
                                "/images/company5.png",
                            ].map((logo, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#D5B8A4] rounded-[12px] w-[90px] lg:w-[125px] h-[90px] lg:h-[125px] flex items-center justify-center"
                                >
                                    <img src={logo} alt="" className="object-contain" />
                                </div>
                            ))}

                            <div></div>
                        </div>

                        {/* ROW 3 */}
                        <div className="grid grid-cols-3 gap-[9px] lg:gap-[12px]">
                            <div className="bg-[#D5B8A4] rounded-[12px] w-[90px] lg:w-[125px] h-[90px] lg:h-[125px] flex items-center justify-center">
                                <img src="/images/company6.png" alt="" className="object-contain" />
                            </div>

                            <div></div>
                            <div></div>
                        </div>
                    </div>


                </div>
            </div>
        </section>
    );
}
