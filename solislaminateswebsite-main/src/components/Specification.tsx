"use client";
import { useRef, useState } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export default function Specification() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [openSection, setOpenSection] = useState<string | null>("product");

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <section
      ref={ref}
      className="specification_section py-[60px] lg:py-[100px] bg-[#fff]"
    >
      <SlideUp isInView={isInView}>
        <div className="container">
          <div className="specification_main_section flex gap-[40px] lg:gap-[125px] items-center xl:items-start flex-col lg:flex-row">
            {/* LEFT */}
            <div className="specification_left w-full lg:w-[610px]">
              <SlideUp isInView={isInView} delay={0.1}>
                <h3 className="text-[60px] lg:text-[80px] font-serif text-[#6B3E2C] mb-[30px] lg:mb-[40px] leading-[75px] -tracking-[1.2px] lg:-tracking-[1.6px]">
                  Specifications
                </h3>
              </SlideUp>

<SlideUp isInView={isInView} delay={0.3}>
              <div className="space-y-0">
                {/* 01 PRODUCT SPEC */}
                <div className="border-b border-t border-[#D4C4B0] pb-[24px] pt-[24px]">
                  <button
                    onClick={() => toggleSection("product")}
                    className="flex justify-between items-center w-full text-left"
                  >
                    <div className="flex-1">
                      <div className="text-[18px] md:text-[22px] leading-[22px] md:leading-[26px] font-sans -tracking-[0.35px] md:-tracking-[.88px] text-[#1a1a1a]">
                        01
                      </div>
                      <h3 className="text-[18px] md:text-[30px] leading-[22px] md:leading-[36px] font-sans -tracking-[0.35px] md:-tracking-[1.2px] text-[#1a1a1a]">
                        Product Specification
                      </h3>
                    </div>

                    <div className="w-[24px] md:w-8 h-[24px] md:h-8 flex-shrink-0">
                      <Image
                        src="/images/add-circle.svg"
                        alt="toggle icon"
                        width={32}
                        height={32}
                        className={`w-full h-full transition-transform duration-300 ${
                          openSection === "product" ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "product" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        transition={{
                          height: {
                            type: "spring",
                            stiffness: 180,
                            damping: 22,
                          },
                          opacity: { duration: 0.25 },
                          y: { duration: 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-[30px]">
                          <div className="flex flex-wrap md:flex-unset gap-[28px] pb-[30px]">
                            <div>
                              <h5 className="font-sans text-[14px] leading-[18px] text-[#929292] -tracking-[0.56px]">
                                Products
                              </h5>
                              <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                                High Pressure Decorative <br /> Lamited Sheets
                              </p>
                            </div>

                            <div>
                              <h5 className="font-sans text-[14px] leading-[18px] text-[#929292] -tracking-[0.56px]">
                                Size
                              </h5>
                              <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                                2440mm x 1220mm <br /> (8'x4')
                              </p>
                            </div>

                            <div>
                              <h5 className="font-sans text-[14px] leading-[18px] text-[#929292] -tracking-[0.56px]">
                                Thickness
                              </h5>
                              <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                                1mm <br /> Other thickness available on request
                              </p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-sans text-[14px] leading-[18px] text-[#929292] -tracking-[0.56px]">
                              Product Conformity to
                            </h5>
                            <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500] w-[343px] md:w-[443px]">
                              British European Standard-BSEN 438, American Nema
                              ID - 3, BIS (Bureau of Indian standard) IS: 2046
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 02 WARRANTY */}
                <div className="border-b border-[#D4C4B0] pb-[24px] pt-[24px]">
                  <button
                    onClick={() => toggleSection("warranty")}
                    className="flex justify-between items-center w-full text-left"
                  >
                    <div className="flex-1">
                      <div className="text-[18px] md:text-[22px] leading-[22px] md:leading-[26px] font-sans -tracking-[0.35px] md:-tracking-[.88px] text-[#1a1a1a]">
                        02
                      </div>
                      <h3 className="text-[18px] md:text-[30px] leading-[22px] md:leading-[36px] font-sans -tracking-[0.35px] md:-tracking-[1.2px] text-[#1a1a1a]">
                        Limited Warranty
                      </h3>
                    </div>

                    <div className="w-[24px] md:w-8 h-[24px] md:h-8 flex-shrink-0">
                      <Image
                        src="/images/add-circle.svg"
                        alt="toggle icon"
                        width={32}
                        height={32}
                        className={`w-full h-full transition-transform duration-300 ${
                          openSection === "warranty"
                            ? "rotate-45"
                            : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "warranty" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        transition={{
                          height: {
                            type: "spring",
                            stiffness: 180,
                            damping: 22,
                          },
                          opacity: { duration: 0.25 },
                          y: { duration: 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-[30px]">
                          <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                            Solis laminates are made with care and expected to
                            be free from manufacturing defects. Our one-year
                            warranty applies to the original buyer, and we
                            recommend checking all sheets before installation.
                          </p>

                          <p className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                            This warranty does not cover damage from improper
                            handling, incorrect installation, misuse, or any
                            alterations made after purchase. As applications
                            vary, Solis' responsibility extends only up to the
                            point of sale.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 03 CARE */}
                <div className="border-b border-[#D4C4B0] pb-[24px] pt-[24px]">
                  <button
                    onClick={() => toggleSection("care")}
                    className="flex justify-between items-center w-full text-left"
                  >
                    <div className="flex-1">
                      <div className="text-[18px] md:text-[22px] leading-[22px] md:leading-[26px] font-sans -tracking-[0.35px] md:-tracking-[.88px] text-[#1a1a1a]">
                        03
                      </div>
                      <h3 className="text-[18px] md:text-[30px] leading-[22px] md:leading-[36px] font-sans -tracking-[0.35px] md:-tracking-[1.2px] text-[#1a1a1a]">
                        Care & Maintenance
                      </h3>
                    </div>

                    <div className="w-8 h-8 flex-shrink-0w-[24px] md:w-8 h-[24px] md:h-8 flex-shrink-0">
                      <Image
                        src="/images/add-circle.svg"
                        alt="toggle icon"
                        width={32}
                        height={32}
                        className={`w-full h-full transition-transform duration-300 ${
                          openSection === "care" ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "care" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        transition={{
                          height: {
                            type: "spring",
                            stiffness: 180,
                            damping: 22,
                          },
                          opacity: { duration: 0.25 },
                          y: { duration: 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-[30px]">
                          <p className="font-sans text-[16px] leading-[23px] text-[#1a1a1a] -tracking-[0.64px] font-[500]">
                            Use felt protectors under furniture and clean
                            primarily with dry dusting. Avoid wet mopping or
                            letting moisture sit on the surface; a lightly damp
                            cloth may be used occasionally. Do not use
                            detergents, abrasives, soaps, waxes, or polishing
                            products. Use hard-surface vacuum tools only,
                            avoiding rotating brushes or steam cleaners. Wipe
                            spills immediately to preserve the laminate's
                            finish and longevity.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 04 NOTES */}
                <div className="border-b border-[#D4C4B0] pb-[24px] pt-[24px]">
                  <button
                    onClick={() => toggleSection("notes")}
                    className="flex justify-between items-center w-full text-left"
                  >
                    <div className="flex-1">
                      <div className="text-[18px] md:text-[22px] leading-[22px] md:leading-[26px] font-sans -tracking-[0.35px] md:-tracking-[.88px] text-[#1a1a1a]">
                        04
                      </div>
                      <h3 className="text-[18px] md:text-[30px] leading-[22px] md:leading-[36px] font-sans -tracking-[0.35px] md:-tracking-[1.2px] text-[#1a1a1a]">
                        Notes
                      </h3>
                    </div>

                    <div className="w-[24px] md:w-8 h-[24px] md:h-8 flex-shrink-0">
                      <Image
                        src="/images/add-circle.svg"
                        alt="toggle icon"
                         width={32}
                        height={32}
                        className={`w-full h-full transition-transform duration-300 ${
                          openSection === "notes" ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSection === "notes" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        transition={{
                          height: {
                            type: "spring",
                            stiffness: 180,
                            damping: 22,
                          },
                          opacity: { duration: 0.25 },
                          y: { duration: 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-[30px]">
                          <ol className="font-sans text-[16px] leading-[22px] text-[#1a1a1a] -tracking-[0.64px] font-[500] list-decimal pl-5">
                            <li>
                              Samples represent the general colour, pattern, and
                              surface finish, but not the exact sheet thickness.
                              High-gloss laminates are recommended for vertical
                              use only.
                            </li>
                            <li>
                              Additional finishes and custom options are
                              available on request.
                            </li>
                            <li>
                              Actual product colours may vary slightly from
                              QR-code previews due to lighting and display
                              differences.
                            </li>
                          </ol>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              </SlideUp>
            </div>

            {/* RIGHT IMAGE */}
            <div className="specification_right w-full lg:w-[505px]">
              <SlideUp isInView={isInView} delay={0.2}>
                <Image
                  src="/images/solis11.webp"
                  alt="Specifications"
                  height={555}
                  width={505}
                  className="w-full h-[298px] md:h-[405px] lg:h-[555px] rounded-[30px] object-cover"
                />
              </SlideUp>
            </div>
          </div>
        </div>
      </SlideUp>
    </section>
  );
}
