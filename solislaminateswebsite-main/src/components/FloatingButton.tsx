"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const threshold = window.innerHeight * 0.7;
      setShow(scrollPos > threshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Correctly typed Variants
  const buttonAnim: Variants = {
    hidden: {
      opacity: 0,
      x: 120,
      rotate: 45,
      scale: 0.7,
    },
    show: {
      opacity: 1,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      x: 60,
      rotate: -20,
      scale: 0.8,
      transition: { duration: 0.25 },
    },
  };



  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-[50px] right-4 md:right-6 flex flex-col gap-4 z-50"
          variants={buttonAnim}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <motion.a
            href="https://wa.me/+917567388884"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[50px] md:w-[70px] h-[50px] md:h-[70px] flex justify-center items-center rounded-full bg-green-500 text-white text-3xl shadow-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.2, rotate: [0, 20, -20, 0] }}
            whileTap={{ scale: 0.9 }}
          >
            <FontAwesomeIcon icon={faWhatsapp} />
          </motion.a>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-[50px] md:w-[70px] h-[50px] md:h-[70px] flex justify-center items-center rounded-full border border-[#875143] text-white bg-[#875143] text-2xl shadow-xl"
            whileHover={{ scale: 1.1, rotate: [0, 20, -20, 0] }}
            whileTap={{ scale: 0.9 }}
          >
            <FontAwesomeIcon icon={faArrowUp} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
