"use client";

import Blog from "./Blog";
import { BlogData } from "@/data/Blog";
import SlideUp from "./SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

export default function Recentblog() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, {
    once: true,
    amount: 0.3,
  });

  return (
    <section className="recent_blog w-full pt-[100px] pb-[100px] lg:pb-[150px]">
      <div className="container mx-auto">

        {/* Heading With SlideUp */}
        <div className="flex flex-col md:flex-row md:justify-between items-center pb-[40px] lg:pb-[60px] max-w-[305px] lg:max-w-[504px]">
          <SlideUp isInView={titleInView} delay={0}>
            <h2
              ref={titleRef}
              className="text-[40px] md:text-[60px] lg:text-[80px] 
              -tracking-[0.8px] md:-tracking-[1.2px] lg:-tracking-[1.6px]
              font-serif text-[#6B3E2C] 
              leading-[40px] md:leading-[60px] lg:leading-[80px] 
              m-0"
            >
              Recent Blog From Solis
            </h2>
          </SlideUp>
        </div>

        {/* Blog Grid */}
        <Blog data={BlogData} limit={3} />
      </div>
    </section>
  );
}
