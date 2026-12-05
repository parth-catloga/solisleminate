"use client";

import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface VideoBackgroundWrapperProps {
  children: ReactNode;
}

const desktopImages = [
  "/images/slide1.webp",
  "/images/slide2.webp",
  "/images/slide3.webp",
  "/images/slide4.webp",
  "/images/slide5.webp",
  "/images/solis1.webp",
  "/images/cat2.webp",
];

export default function VideoBackgroundWrapper({
  children,
}: VideoBackgroundWrapperProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // Detect mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Carousel timer for desktop
  useEffect(() => {
    if (isMobile) return;

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % desktopImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isMobile]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background: Video for Mobile, Carousel for Desktop */}
      <div className="absolute inset-0 z-[-1] bg-black">
        {isMobile ? (
          <video
            src="/images/home_mobile.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }} // Slight overlay effect
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <Image
                src={desktopImages[currentImage]}
                alt="Hero Background"
                fill
                className="object-cover"
                priority={true}
              />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
