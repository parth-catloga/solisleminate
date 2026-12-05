"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function VideoPopup() {
  const [progress, setProgress] = useState(0);
  const [device, setDevice] = useState<
    "mobile" | "tablet" | "laptop" | "desktop"
  >("desktop");

  
  useEffect(() => {
    const updateDevice = () => {
      const w = window.innerWidth;

      if (w < 768) setDevice("mobile");
      else if (w < 1023) setDevice("tablet");
      else if (w < 1200) setDevice("laptop");   
      else setDevice("desktop");
    };

    updateDevice();
    window.addEventListener("resize", updateDevice);
    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = 800;
      const current = Math.min(window.scrollY / maxScroll, 1);
      setProgress(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  let baseWidth = 1240;
  let baseHeight = 482;

  if (device === "laptop") {
    baseWidth = 960;
    baseHeight = 420;
  } else if (device === "tablet") {
    baseWidth = 754;
    baseHeight = 482;
  } else if (device === "mobile") {
    baseWidth = 320;
    baseHeight = 259;
  }

  const fullWidth = typeof window !== "undefined" ? window.innerWidth : baseWidth;
  const fullHeight =
    typeof window !== "undefined" ? window.innerHeight : baseHeight;

  const width = baseWidth + (fullWidth - baseWidth) * progress;
  const height = baseHeight + (fullHeight - baseHeight) * progress;

  return (
    <section className="video_popup_section pt-[40px] md:pt-[80px]">
      <div className="flex justify-center items-start">
        <motion.video
          src="/images/solis_video.mp4"
          autoPlay
          loop
          muted
          style={{
            width: `${width}px`,
            height: `${height}px`,
            borderRadius: progress === 1 ? "0px" : "2rem",
            objectFit: "cover",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />
      </div>
    </section>
  );
}
