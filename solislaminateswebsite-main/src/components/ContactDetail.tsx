"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import SlideUp from "@/components/SlideUp";

export default function ContactDetail() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <>
            <section ref={ref} className="contact_detail_section ">
                <div className="container">

                    <SlideUp isInView={isInView} delay={0.1}>
                        <div className="story_heading max-w-[722px] lg:max-w-[794px] pb-[16px] md:pb-[45px] lg:pb-[40px] ml-auto">
                            <p className="story_heading text-[24px] md:text-[40px] lg:text-[46px] leading-[30px] md:leading-[50px] -tracking-[0.48px] md:-tracking-[0.80px] lg:-tracking-[0.92px] font-sans font-[400] text-left md:text-right text-[#1a1a1a]">
                                We craft premium laminates to elevate modern residential, commercial & hospitality spaces.
                            </p>
                        </div>
                    </SlideUp>

                    <div className="connect flex justify-between gap-[50px]  md:gap-[20px] flex-col-reverse md:flex-row">

                        <SlideUp isInView={isInView} delay={0.2}>
                            <div className="connect_img">
                                <Image
                                    src="/images/solis1.webp"
                                    alt="Connect"
                                    width={505}
                                    height={417}
                                    className="w-full md:w-[271px] lg:w-[505px] h-[348px] lg:h-[417px] rounded-[30px]"
                                />
                            </div>
                        </SlideUp>

                        <div className="connect_detail">

                            <SlideUp isInView={isInView} delay={0.35}>
                                <div className="mb-[16px] md:mb-[82px]">
                                    <p className="font-sans text-[16px] lg:text-[22px] leading-[22px] lg:leading-[26px] -tracking-[0.32px] lg:-tracking-[.44px] max-w-[335px] lg:max-w-[442px] ml-auto">
                                        Connect with the Solis team to request a quote, explore our luxury collections,
                                        or receive curated guidance tailored to your space.
                                    </p>
                                </div>
                            </SlideUp>

                            <div className="connect_circle flex gap-[24px] lg:gap-[30px]">

                                <SlideUp isInView={isInView} delay={0.45}>
                                    <div className="circle-animation relative msg_circle h-[152px] md:h-[212px] lg:h-[272px] w-[152px] md:w-[212px] lg:w-[272px] border border-[#A35F45] rounded-full flex justify-center flex-col items-center">
                                        <a href="mailto:solislaminates@gmail.com" className="z-9">
                                            <Image src="/images/sms-black.svg" alt="Message" width={24} height={24} />
                                        </a>
                                        <a href="mailto:solislaminates@gmail.com" className="z-9 text-center font-sans text-[16px] md:text-[20px] leading-[20px] md:leading-[25px] -tracking-[0.32px] md:-tracking-[0.4px] text-[#1a1a1a] mt-[10px] capitalize">
                                            Send a message
                                        </a>
                                    </div>
                                </SlideUp>

                                <SlideUp isInView={isInView} delay={0.55}>
                                    <div className="circle-animation relative call_circle h-[152px] md:h-[212px] lg:h-[272px] w-[152px] md:w-[212px] lg:w-[272px] border border-[#A35F45] rounded-full flex justify-center flex-col items-center">
                                        <a href="tel:+91 7567388884" className="z-9">
                                            <Image src="/images/call-black.svg" alt="Call" width={24} height={24} />
                                        </a>
                                        <a href="tel:+91 7567388884" className="z-9 text-center font-sans text-[16px] md:text-[20px] leading-[20px] md:leading-[25px] -tracking-[0.32px] md:-tracking-[0.4px] text-[#1a1a1a] mt-[10px]">
                                            +91 75673 88884
                                        </a>
                                    </div>
                                </SlideUp>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
