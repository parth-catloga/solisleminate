"use client";
import { useState, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import SlideUp from "./SlideUp";
import { LetterSwapForward } from "./ui/letter-swap"
import Image from "next/image";


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHeight, setMenuHeight] = useState(0);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Measure height when opened
  useLayoutEffect(() => {
    if (menuOpen && menuRef.current) {
      setMenuHeight(menuRef.current.scrollHeight);
    }
  }, [menuOpen]);

  return (
    <header className="header_section pt-[30px] md:pt-[64px] relative">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <SlideUp isInView={true} delay={0.05}>
          <Link href="/">
            <Image
              src="/images/logo.webp"
              alt="Logo"
              width={158}
              height={50}
              className="object-contain lg:w-[210px] w-[158px] h-auto"
              priority
  fetchPriority="high"
            />
          </Link>
        </SlideUp>

        {/* Nav */}
        <SlideUp isInView={true} delay={0.1}>
          <nav className="font-sans font-medium lg:p-[0px] lg:py-[18px] lg:px-[32px] lg:bg-[#fff] rounded-[120px] text-[#1A1A1A]">
            <div className="nav_bar flex gap-[26px] items-center">

              <Link href="/">
                <LetterSwapForward
                  label="Home"
                  className="hidden lg:flex text-[16px] leading-[21px] -tracking-[0.32px]"
                />
              </Link>
              <SlideUp isInView={true} delay={0.18}>  <Link href="/story-of-solis">
                <LetterSwapForward
                  label="Story of Solis"
                  className="hidden lg:flex text-[16px] leading-[21px] -tracking-[0.32px]"
                />
              </Link>
              </SlideUp>
              <SlideUp isInView={true} delay={0.21}>  <Link href="/jounral-product">
                <LetterSwapForward
                  label="Products"
                  className="hidden lg:flex text-[16px] leading-[21px] -tracking-[0.32px]"
                />
              </Link></SlideUp>
              <SlideUp isInView={true} delay={0.24}> <Link href="/luxury-collection">
                <LetterSwapForward
                  label="Luxury Collections"
                  className="hidden lg:flex text-[16px] leading-[21px] -tracking-[0.32px]"
                />
              </Link></SlideUp>
              <SlideUp isInView={true} delay={0.27}> <Link href="/connect">
                <LetterSwapForward
                  label="Connect"
                  className="hidden lg:flex text-[16px] leading-[21px] -tracking-[0.32px]"
                />
              </Link></SlideUp>

              <SlideUp isInView={true} delay={0.3}>
                <div className="header_popup flex items-center justify-center">
                  <button onClick={() => setMenuOpen(true)} className="bg-[#6b3e2c] h-[36px] w-[36px] rounded-full flex justify-center items-center">
                    <Image src="/images/navbar.svg" loading="lazy" width={20} height={20} alt="nav_btn" />
                  </button>
                </div>
              </SlideUp>

            </div>
          </nav>
        </SlideUp>

      </div>

      {/* Popup Section */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#FFFFFF1A] backdrop-blur-[25px] z-50 overflow-hidden flex justify-end"
          >
            <div className="container relative">
              <motion.div
                key="shutter"
                ref={menuRef}
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: menuHeight || "auto",
                  opacity: 1,
                  transition: { duration: 0.5, ease: "easeInOut" },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.5, ease: "easeInOut" },
                }}
                className="absolute top-0 md:top-[64px] lg:right-[0px] md:right-[40px] right-[0px] bg-white rounded-0 md:rounded-[50px] w-[100%] md:w-[90%] max-w-[613px] shadow-2xl overflow-hidden origin-top"
              >

                {/* Header */}
                <SlideUp isInView={true} delay={0.05}>
                  <div className="nav_menu_header flex justify-between items-center md:px-[30px] py-[38px] px-[17px] md:py-[17px] md:mb-[30px]">
                    <Link href="/">
                      <Image
                        src="/images/logo.webp"
                        alt="Logo"
                         priority
  fetchPriority="high"
                        width={143}
                        height={50}
                        className="object-contain w-[143px]"
                      />
                    </Link>
                    <button
                      onClick={() => setMenuOpen(false)}
                      className="h-[36px] w-[36px] flex items-center justify-center rounded-full bg-[#6B3E2C]"
                    >
                      <Image src="/images/add-circle.png" alt="close-btn" width={26} height={26} loading="lazy" />
                    </button>
                  </div>
                </SlideUp>

                {/* Navigation Links */}
                <div className="flex flex-wrap items-start gap-[40px] md:gap-[40px] px-[16px] md:px-[30px] mb-[30px]">






                  <SlideUp isInView={true} delay={0.1}>
                    <ul className="nav_link flex items-start flex-col gap-[6px] md:gap-[12px] w-full md:w-auto basis-[calc(50%-21.75px)] md:basis-auto md:basis-auto order-1">
                      <li>
                        <Link href="/">
                          <LetterSwapForward
                            label="Home"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/story-of-solis">
                          <LetterSwapForward
                            label="Story of Solis"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/jounral-product">
                          <LetterSwapForward
                            label="Products"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/luxury-collection">
                          <LetterSwapForward
                            label="Luxury Collections"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/connect">
                          <LetterSwapForward
                            label="Connect"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                    </ul>
                  </SlideUp>

                  <SlideUp isInView={true} delay={0.15}>
                    <ul className="nav_link items-start flex flex-col gap-[6px] md:gap-[12px] w-full md:w-auto basis-[calc(50%-15px)] md:basis-auto order-3 md:order-2">
                      <li>
                        <Link href="/product">
                          <LetterSwapForward
                            label="Woodgrain Laminates"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/product">
                          <LetterSwapForward
                            label="Compact Laminates"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/product">
                          <LetterSwapForward
                            label="Performances Laminates"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/product">
                          <LetterSwapForward
                            label="Furniture & Cabinetry"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                    </ul>
                  </SlideUp>

                  <SlideUp isInView={true} delay={0.2}>
                    <ul className="nav_link items-start flex flex-col gap-[6px] md:gap-[12px] w-full md:w-auto basis-[calc(50%-21.75px)] md:basis-auto order-2 md:order-3">
                      <li>
                        <Link href="/blog">
                          <LetterSwapForward
                            label="Blog"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link href="/specification">
                          <LetterSwapForward
                            label="Technical Specification"
                            className="text-[14px] md:text-[16px] leading-[18px] md:leading-[21px] font-[500] -tracking-[0.28px] md:-tracking-[0.32px] font-sans"
                          />
                        </Link>
                      </li>
                    </ul>
                  </SlideUp>

                </div>

                {/* Footer */}
                <div className="mb-[34px] px-[16px] md:px-[30px] flex flex-col md:flex-row items-start md:items-center gap-[20px]">

                  <SlideUp isInView={true} delay={0.25}>
                    <div className="address">
                      <p className="text-[24px] font-sans font-[500] leading-[24px] text-[#1A1A1A] tracking-[-0.48px] max-w-[347px]">
                        Opp KEO Global, Haripar - Kerala
                        <br />
                        Road, Morbi, Gujarat 363642.
                      </p>
                    </div>
                  </SlideUp>

                  <SlideUp isInView={true} delay={0.3}>
                    <div className="flex gap-[20px] connect_circle md:ml-auto">

                      <a href="mailto:solislaminates@gmail.com"
                        className="circle-animation relative h-[82px] w-[82px] border border-[#A35F45] rounded-full p-2 flex items-center justify-center"
                      >
                        <Image src="/images/sms.png" alt="mail" width={26} height={26} loading="lazy" />
                      </a>


                      <a href="tel:+917567388885"
                        className="circle-animation relative h-[82px] w-[82px] border border-[#A35F45] rounded-full p-2 flex items-center justify-center"
                      >
                        <Image src="/images/call.png" alt="call" width={26} height={26} loading="lazy" />
                      </a>
                    </div>
                  </SlideUp>
                </div>

              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}