"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface SlideUpProps {
  children: React.ReactNode;
  isInView: boolean;
  delay?: number;
  className?: string;
}

export default function SlideUp({ children, isInView, delay = 0, className }: SlideUpProps) {
  const [mask, setMask] = useState(true);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setMask(false), 800 + delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  return (
    <div className={mask ? "overflow-hidden" : ""}>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
