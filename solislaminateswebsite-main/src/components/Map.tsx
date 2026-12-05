"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";

export default function Map() {
    const ref = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="map_section py-[50px] md:py-[100px] lg:py-[150px]">
            <div className="container" ref={ref}>
                <SlideUp isInView={isInView} delay={0.1}>
                    <div className="map rounded-[40px] overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.571744160556!2d70.83437677604866!3d22.929161619806152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39598bbe816c5c31%3A0xeb57e4024152486a!2sSOLIS%20LAMINATES%20LLP!5e0!3m2!1sen!2sin!4v1764133389624!5m2!1sen!2sin"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-[484px] md:h-[330px] lg:h-[543px] rounded-[40px] border-0"
                        />
                    </div>
                </SlideUp>
            </div>
        </section>
    );
}
