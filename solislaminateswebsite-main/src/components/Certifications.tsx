"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";


export default function Certifications() {

    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: true,
        margin: "-100px",
    });

    return (
        <section
            ref={sectionRef}
            className="certification_section py-[80px] md:py-[100px] lg:py-[150px]"
        >
            <div className="container">

                <SlideUp isInView={isInView}>
                    <div className="heading max-w-[610px]">
                        <h3 className="text-[38px] md:text-[70px] font-serif leading-[38px] md:leading-[74.36px] -tracking-[0.76px] md:-tracking-[1.4px] text-[#6B3E2C]">
                            Where Excellence Earns Recognition
                        </h3>

                        <p className="text-[#1a1a1a] text-[16px] md:text-[22px] leading-[19px] md:leading-[26px] -tracking-[0.44px] font-sans max-w-[299px] md:max-w-[525px] mt-[28px]">
                            Our certifications reflect Solis’ commitment to refined craftsmanship,
                            consistent performance, and globally trusted quality.
                        </p>
                    </div>
                </SlideUp>

                <SlideUp isInView={isInView} delay={0.2}>
                    <div className="certificate_detail mt-[40px] lg:mt-[80px] w-full flex flex-col md:flex-row justify-between gap-[20px]">

                        <div className="flex gap-[20px] items-center">
                            <Image
                                src="/images/certificate1.png"
                                alt="ISO Certification"
                                width={160}
                                height={160}
                                className="w-[117px] md:w-[136px] lg:w-[160px] h-[117px] md:h-[136px] lg:h-[160px] object-contain"
                            />

                            <div className="max-w-[210px] lg:max-w-[400px]">
                                <h4 className="text-[20px] md:text-[24px] lg:text-[26px] font-sans font-[600] text-[#000] leading-[24px] md:leading-[29px] lg:leading-[31px]">
                                    ISO 9001:2008
                                </h4>

                                <p className="font-sans text-[12px] md:text-[14px] lg:text-[18px] leading-[14px] md:leading-[17px] lg:leading-[24px] text-[#1a1a1a] mt-[5px] lg:mt-[10px]">
                                    Certified systems that ensure dependable quality, refined
                                    performance, and an experience that consistently meets design
                                    expectations.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-[20px] items-center md:items-start lg:items-center">
                            <Image
                                src="/images/certificate2.png"
                                alt="IAF Certification"
                                width={160}
                                height={160}
                                className="w-[117px] md:w-[136px] lg:w-[160px] h-[117px] md:h-[136px] lg:h-[160px] object-contain"
                            />

                            <div className="max-w-[210px] lg:max-w-[400px]">
                                <h4 className="text-[20px] md:text-[24px] lg:text-[26px] font-sans font-[600] text-[#000] leading-[24px] md:leading-[29px] lg:leading-[31px]">
                                    IAF Certification
                                </h4>

                                <p className="font-sans text-[12px] md:text-[14px] lg:text-[18px] leading-[14px] md:leading-[17px] lg:leading-[24px] text-[#1a1a1a] mt-[5px] lg:mt-[10px]">
                                    Global accreditation that reinforces our promise to deliver
                                    products crafted with integrity, care, and international
                                    benchmarks.
                                </p>
                            </div>
                        </div>

                    </div>
                </SlideUp>

            </div>
        </section>
    );
}
