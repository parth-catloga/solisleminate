"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp"; 

export default function Faq() {
    const faqList = [
        { id: "q1", title: "How can I get in touch with Solis?", answer: "You can reach us through our contact form, email, or phone. Our team will respond promptly and guide you with the details you need." },
        { id: "q2", title: "Do you offer catalogue downloads?", answer: "Yes. All our luxury collections are available for download directly from the website. You may also request printed copies if needed." },
        { id: "q3", title: "Can I receive material samples?", answer: "Yes. Share your project details with us, and we’ll arrange samples to help you choose the perfect surface." },
        { id: "q4", title: "What information should I include when contacting Solis?", answer: "To assist you better, please share your location, required laminate type, quantity, and project category (home, commercial, hospitality)." },

        { id: "q5", title: "Can I request a product quotation?", answer: "Yes. Provide the product names or codes, and our team will share a tailored quotation based on your project needs." },
        { id: "q6", title: "Where can I find a Solis dealer?", answer: "Once you contact us, we’ll connect you with the nearest authorized Solis dealer in your city or region." },
        { id: "q7", title: "Do you work with interior designers and architects?", answer: "Absolutely. We collaborate closely with architects, designers, and studios for residential, commercial, and large-scale interior projects." },
        { id: "q8", title: "What is the typical response time?", answer: "We aim to respond within 1–2 business days, depending on the volume of inquiries." },
    ];

    const [open, setOpen] = useState<string | null>(null);
    const toggle = (id: string) => setOpen(open === id ? null : id);

    const headingRef = useRef(null);
    const leftRef = useRef(null);
    const rightRef = useRef(null);

    const headingInView = useInView(headingRef, { once: true, margin: "-100px" });
    const leftInView = useInView(leftRef, { once: true, margin: "-100px" });
    const rightInView = useInView(rightRef, { once: true, margin: "-100px" });

    return (
        <section className="w-full bg-[#6B3E2C] mb-[100px] lg:mb-[150px] py-[30px] md:py-[60px] lg:py-[100px]">
            <div className="container">

                <div ref={headingRef}>
                    <SlideUp isInView={headingInView}>
                        <h2 className="text-left md:text-center text-[38px] md:text-[50px] lg:text-[100px] leading-[45px] md:leading-[60px] lg:leading-[110px] font-serif mb-[35px] md:mb-[80px] lg:mb-[100px] text-[#D5B8A4] max-w-[730px] mx-auto -tracking-[0.76px] md:-tracking-[1px] lg:-tracking-[02px]">
                            Frequently Asked Questions
                        </h2>
                    </SlideUp>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] max-w-[610px] lg:max-w-full mx-auto">

                    <div ref={leftRef}>
                        <SlideUp isInView={leftInView} delay={0.15}>
                            <div className="flex flex-col gap-[30px] md:gap-[40px]">
                                {faqList.slice(0, 4).map((item) => (
                                    <div
                                        key={item.id}
                                        className="border-b border-dashed border-[#C49A85] pb-[30px]"
                                    >
                                        <button
                                            onClick={() => toggle(item.id)}
                                            className="pl-[10px] md:pl-[18px] w-full flex justify-between items-center text-left text-[16px] md:text-[22px] leading-[20px] md:leading-[22px] -tracking-[0.32px] md:-tracking-[0.44px] font-sans text-[#D5B8A4]"
                                        >
                                            {item.title}
                                            <img
                                                src="/images/add-circle-faq.svg"
                                                className={`transition-transform duration-300 ${open === item.id ? "rotate-45" : "rotate-0"}`}
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {open === item.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0, y: -10 }}
                                                    animate={{ height: "auto", opacity: 1, y: 0 }}
                                                    exit={{ height: 0, opacity: 0, y: -10 }}
                                                    transition={{
                                                        height: { type: "spring", stiffness: 180, damping: 22 },
                                                        opacity: { duration: 0.25 },
                                                    }}
                                                    className="overflow-hidden text-[16px] text-[#f0d8c8] font-sans"
                                                >
                                                    <p className="mt-[20px]">{item.answer}</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </SlideUp>
                    </div>

                    <div ref={rightRef}>
                        <SlideUp isInView={rightInView} delay={0.25}>
                            <div className="flex flex-col gap-[30px] md:gap-[40px]">
                                {faqList.slice(4).map((item) => (
                                    <div
                                        key={item.id}
                                        className="border-b border-dashed border-[#C49A85] pb-[30px]"
                                    >
                                        <button
                                            onClick={() => toggle(item.id)}
                                            className="pl-[10px] md:pl-[18px] w-full flex justify-between items-center text-left text-[16px] md:text-[22px] leading-[20px] md:leading-[22px] -tracking-[0.32px] md:-tracking-[0.44px] font-sans text-[#D5B8A4]"
                                        >
                                            {item.title}
                                            <img
                                                src="/images/add-circle-faq.svg"
                                                className={`transition-transform duration-300 ${open === item.id ? "rotate-45" : "rotate-0"}`}
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {open === item.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0, y: -10 }}
                                                    animate={{ height: "auto", opacity: 1, y: 0 }}
                                                    exit={{ height: 0, opacity: 0, y: -10 }}
                                                    transition={{
                                                        height: { type: "spring", stiffness: 180, damping: 22 },
                                                        opacity: { duration: 0.25 },
                                                    }}
                                                    className="overflow-hidden text-[16px] text-[#f0d8c8] font-sans"
                                                >
                                                    <p className="mt-[20px]">{item.answer}</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </SlideUp>
                    </div>

                </div>
            </div>
        </section>
    );
}
