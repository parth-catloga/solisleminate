"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

type ProgressiveBlurProps = {
  className?: string;
  backgroundColor?: string;
  position?: "top" | "bottom";
  height?: string;
  blurAmount?: string;
};

const ProgressiveBlur = ({
  className = "",
  backgroundColor = "#f5f4f3",
  position = "top",
  height = "100px",
  blurAmount = "4px",
}: ProgressiveBlurProps) => {
  const isTop = position === "top";
  const controls = useAnimation();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const findAndObserve = () => {
      const hero = document.querySelector(".hero_section");
      const footer = document.querySelector(".footer_section");

      if (!hero || !footer) {
        setTimeout(findAndObserve, 300);
        return;
      }

      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        ([heroEntry, footerEntry]: IntersectionObserverEntry[]) => {
          const heroVisible = heroEntry?.intersectionRatio > 0.5; // visible > 50%
          const footerVisible = footerEntry?.isIntersecting;

          // Show blur only when hero is less than 50% visible AND footer is not visible
          controls.start({
            opacity: !heroVisible && !footerVisible ? 1 : 0,
            transition: { duration: 0.6 },
          });
        },
        {
          root: null,
          threshold: [0, 0.5, 1], // triggers at 0%, 50%, 100%
        }
      );

      observerRef.current.observe(hero);
      observerRef.current.observe(footer);
    };

    findAndObserve();

    return () => observerRef.current?.disconnect();
  }, [controls, isMounted]);

  if (!isMounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={controls}
      className={`pointer-events-none absolute left-0 w-full select-none z-10 ${className}`}
      style={{
        position: "fixed",
        [isTop ? "top" : "bottom"]: 0,
        height,
        background: isTop
          ? `linear-gradient(to top, transparent, ${backgroundColor})`
          : `linear-gradient(to bottom, transparent, ${backgroundColor})`,
        maskImage: isTop
          ? `linear-gradient(to bottom, ${backgroundColor} 50%, transparent)`
          : `linear-gradient(to top, ${backgroundColor} 50%, transparent)`,
        WebkitMaskImage: isTop
          ? `linear-gradient(to bottom, ${backgroundColor} 50%, transparent)`
          : `linear-gradient(to top, ${backgroundColor} 50%, transparent)`,
        WebkitBackdropFilter: `blur(${blurAmount})`,
        backdropFilter: `blur(${blurAmount})`,
        WebkitUserSelect: "none",
        userSelect: "none",
      }}
    />
  );
};

export { ProgressiveBlur };
