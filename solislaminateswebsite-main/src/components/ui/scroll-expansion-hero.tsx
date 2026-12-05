"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ScrollExpandVideoOnlyProps {
  videoSrc: string;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  scrollFactor?: number; // how strong expansion should be
}

export default function ScrollExpandVideoOnly({
  videoSrc,
  minWidth = 1240,
  minHeight = 432,
  maxWidth = 2400,   // INCREASED expansion range
  maxHeight = 1300,  // INCREASED expansion range
  scrollFactor = 0.002, // increase this for more dramatic expansion
}: ScrollExpandVideoOnlyProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      e.preventDefault();

      const delta = e.deltaY * scrollFactor; // more scroll effect
      const newProgress = Math.min(Math.max(progress + delta, 0), 1);

      setProgress(newProgress);
    };

    window.addEventListener("wheel", handleScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleScroll);
    };
  }, [progress, scrollFactor]);

  // Interpolate between min & max
  const width = minWidth + (maxWidth - minWidth) * progress;
  const height = minHeight + (maxHeight - minHeight) * progress;

  return (
    <div className="w-full flex items-center justify-center py-20">
      <motion.div
        style={{ width, height }}
        className="rounded-xl overflow-hidden shadow-2xl"
      >
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
