"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "./SlideUp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { ProgressiveBlur } from "@/components/ProgressiveBlur"
import FloatingButtons from "@/components/FloatingButton"
import { LetterSwapForward } from "./ui/letter-swap"
import Image from "next/image";


export default function Footer() {
  // Separate refs for each section
  const logoRef = useRef(null);
  const logoInView = useInView(logoRef, { once: true, margin: "-100px" });

  const addrRef = useRef(null);
  const addrInView = useInView(addrRef, { once: true, margin: "-100px" });

  const bottomRef = useRef(null);
  const bottomInView = useInView(bottomRef, { once: true, margin: "-100px" });

  return (
    <>
      <footer className="bg-[#6B3E2C] pt-[60px] footer_section">
        <section className="container ">

          <SlideUp isInView={logoInView} delay={0}>
            <div ref={logoRef} className="logo_section flex justify-between items-center">
              <a href="/">
                <Image src="/images/logo_white.webp" alt="logo" width={293} height={78} className="w-[194px] h-[52px] lg:w-[296px] lg:h-[78px] object-cover" />
              </a>
            </div>
          </SlideUp>

          {/* Address + Nav */}
          <SlideUp isInView={addrInView} delay={0.2}>
            <div ref={addrRef} className="address_nav_section flex flex-col-reverse md:flex-row gap-[30px] md:gap-[46px] xl:gap-[146px] pt-[26px] md:pt-[70px] pb-[0px] xl:pb-[42px]">

              {/* Address */}
              <div className="addrss lg:max-w-[445px] max-w-[366px]">
                <SlideUp isInView={addrInView} delay={0.25}>
                  <h3 className="text-[35px] md:text-[38px] lg:text-[42px] font-serif font-[400] leading-[35px] md:leading-[38px] lg:leading-[42px] -tracking-[0.76px] lg:-tracking-[.92px] text-white">
                    Opp KEO Global, Haripar - Kerala, Road, Morbi, Gujarat 363642.
                  </h3>
                </SlideUp>

                <div className="flex gap-[13px] z-10 text-white md:hidden mt-[18px]">

                  {/* Whatsapp */}
                <SlideUp isInView={addrInView} delay={0.3}>
                  <a href="https://wa.me/+917567388884" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                    <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                  </a>
                </SlideUp>

                  {/* Instagram */}
                <SlideUp isInView={addrInView} delay={0.35}>
                  <a href="https://www.instagram.com/solis_laminates" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                    <FontAwesomeIcon icon={faInstagram} className="text-lg" />
                  </a>
                </SlideUp>

                  {/* Facebook */}
                  <SlideUp isInView={addrInView} delay={0.4}>
                    <a href="https://www.facebook.com/people/Solis-laminates/61596453583739/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                      <FontAwesomeIcon icon={faFacebookF} className="text-lg" />
                    </a>
                  </SlideUp>
                </div>

              </div>

              {/* Navigation + Contact */}
              <div className="nav_section flex lg:gap-[62px] md:gap-[30px] gap-[20px] flex-col xl:flex-row">
                <div className="flex xl:gap-[62px] gap-[40px]">

                  {/* Column 1 */}
                  <ul className="font-sans">
                    <SlideUp isInView={addrInView} delay={0.35}>

                      <li className="pb-[12px]">
                        <a href="/">
                          <LetterSwapForward
                            label="Home"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/story-of-solis">
                          <LetterSwapForward
                            label="Story of Solis"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/product">
                          <LetterSwapForward
                            label="Products"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/luxury-collection">
                          <LetterSwapForward
                            label="Luxury Collections"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/connect">
                          <LetterSwapForward
                            label="Connect"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                    </SlideUp>
                  </ul>


                  {/* Column 2 */}
                  <ul className="font-sans">
                    <SlideUp isInView={addrInView} delay={0.35}>

                      <li className="pb-[12px]">
                        <a href="/product">
                          <LetterSwapForward
                            label="Woodgrain Laminates"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/product">
                          <LetterSwapForward
                            label="Compact Laminates"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/product">
                          <LetterSwapForward
                            label="Performance Laminates"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                      <li className="pb-[12px]">
                        <a href="/product">
                          <LetterSwapForward
                            label="Furniture & Cabinetry"
                            className="text-[16px] leading-[21px] -tracking-[0.32px] text-white font-sans"
                          />
                        </a>
                      </li>

                    </SlideUp>
                  </ul>


                </div>


                {/* Contact */}
                <div className="contact flex gap-[20px] md:justify-end xl:justify-start">

                  {/* SMS ICON */}
                  <SlideUp isInView={addrInView} delay={0.5}>
                    <a
                      href="mailto:solislaminates@gmail.com"
                      className="circle-animation relative h-[82px] w-[82px] border border-[#A35F45] rounded-full p-2 flex items-center justify-center"
                    >
                      <Image src="/images/sms_white.svg" width={26} height={26} alt="sms" />
                    </a>
                  </SlideUp>

                  {/* CALL ICON */}
                  <SlideUp isInView={addrInView} delay={0.55}>
                    <a
                      href="tel:+91 7567388884"
                      className="circle-animation relative h-[82px] w-[82px] border border-[#A35F45] rounded-full p-2 flex items-center justify-center"
                    >
                      <Image src="/images/call_white.svg" width={26} height={26} alt="call" />
                    </a>
                  </SlideUp>

                </div>

              </div>
            </div>
          </SlideUp>
        </section>

        {/* Bottom SOLIS Section */}
        <SlideUp isInView={bottomInView} delay={0.6}>
          <div ref={bottomRef} className="solis_heading relative bg-[url('/images/SOLIS.png')] bg-no-repeat bg-center bg-contain w-full h-[171px] md:h-[315px] lg:h-[400px] pt-[30px] md:pt-[0] pb-[30px]">
            <div className="container h-full flex flex-row items-end justify-between text-white">
              <p className="text-white font-sans text-[12px] md:text-[16px] leading-[16px] md:leading-[21px] -tracking-[0.24px] md:-tracking-[0.32px] z-10">© {new Date().getFullYear()} All Rights Reserved.</p>
              <div className="flex gap-[13px] z-10 text-white hidden md:flex mt-[18px]">

                {/* Whatsapp */}
                <SlideUp isInView={addrInView} delay={0.3}>
                  <a href="https://wa.me/+917567388884" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                    <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                  </a>
                </SlideUp>

                {/* Instagram */}
                <SlideUp isInView={addrInView} delay={0.35}>
                  <a href="https://www.instagram.com/solis_laminates" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                    <FontAwesomeIcon icon={faInstagram} className="text-lg" />
                  </a>
                </SlideUp>

                {/* Facebook */}
                <SlideUp isInView={addrInView} delay={0.4}>
                  <a href="https://www.facebook.com/people/Solis-laminates/61596453583739/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D5B8A4] transition">
                    <FontAwesomeIcon icon={faFacebookF} className="text-lg" />
                  </a>
                </SlideUp>

              </div>


              
            </div>
          </div>
        </SlideUp>
      </footer>
      <ProgressiveBlur position="bottom" />

      <FloatingButtons />
    </>
  );
}
