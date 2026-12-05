"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

export default function ProductTabsGrid() {
  // ---------- DATA ----------
  const tabs = [
    { id: "morph", img: "/images/Morpinchh.png" },
    { id: "pastel", img: "/images/Pastelium.png" },
    { id: "woodolis", img: "/images/Woodolis.png" },
  ];

  const products = [
    { id: "1", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "2", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "3", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "4", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "5", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "6", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "7", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "8", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "morph" },
    { id: "9", img: "/images/product_img.png", title: "Morpinch Collection", code: "7091", tabId: "woodolis" },
    { id: "10", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "11", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "12", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "13", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "14", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "15", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "16", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "woodolis" },
    { id: "17", img: "/images/product_img.png", title: "Morpinch Collection", code: "7093", tabId: "pastel" },
    { id: "18", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "19", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "20", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "21", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "22", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "23", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
    { id: "24", img: "/images/product_img.png", title: "Morpinch Collection", code: "7096", tabId: "pastel" },
  ];

  const [activeTab, setActiveTab] = useState("morph");

  // ---------- VIEWPORT ANIMATION ----------
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filteredProducts = products.filter((p) => p.tabId === activeTab);

  return (
    <div className="w-full pt-[20px] md:pt-[50px] lg:pt-[60px]" ref={ref}>

      {/* ---------- TABS ---------- */}
      <div className="flex items-center justify-center gap-[10px] md:gap-[30px] mb-[30px] md:mb-[50px] max-w-[283px] md:max-w-[490px] mx-auto">
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileTap={{ scale: 0.9 }}
            className={`cursor-pointer rounded-[10px] p-2 transition h-[45px] md:h-[68px] w-[124px] flex items-center justify-center
              ${activeTab === tab.id ? "bg-white shadow-md" : ""}`}
          >
            <img src={tab.img} alt="tab" className="rounded-lg object-contain max-h-[31px] md:max-h-[48px]" />
          </motion.div>
        ))}
      </div>

      {/* ---------- GRID WITH ANIMATION ---------- */}
      <motion.div
        key={activeTab}   // triggers animation when tab changes
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: inView ? 1 : 0,
          y: inView ? 0 : 20,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[17px] gap-y-[17px] lg:gap-y-[30px]"
      >
        {filteredProducts.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="text-center"
          >
            <div className="rounded-2xl">
              <Image
                src={p.img}
                alt={p.title}
                width={245}
                height={230}
                className="object-cover rounded-[10px] object-top mx-auto w-full h-[322px] md:h-[230px]"
              />
            </div>

            <div className="product_data text-start">
              <p className="text-[14px] leading-[17px] -tracking-[0.28px] mt-[10px] text-[#929292]">{p.title}</p>
              <h4 className="text-[24px] text-[#1a1a1a] leading-[29px] font-[500] -tracking-[0.96px] mt-[2px]">{p.code}</h4>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}
