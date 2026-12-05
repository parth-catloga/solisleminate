"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import SlideUp from "./SlideUp";
import type { BlogItem } from "@/data/Blog";
import Image from "next/image";

interface BlogProps {
  data: BlogItem[];
  limit?: number;
}

export default function Blog({ data, limit }: BlogProps) {
  const list = limit ? data.slice(0, limit) : data;

  return (
    <div className="blog grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[20px] gap-y-[40px] lg:gap-y-[64px] lg:gap-y-[84px]">
      {list.map((item, i) => {

        const ref = useRef(null);
        const isInView = useInView(ref, { once: true, amount: 0.3 });

        return (
          <div ref={ref} key={i}>
            <SlideUp isInView={isInView} delay={i * 0.1}>
              <div className="rounded-2xl transition-all">

                {/* Image */}
                <div className="overflow-hidden rounded-xl">
                  <a href={item.slug ? `/blog/${item.slug}` : "/blog/singleblog"}>
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={400}
                      height={300}
                      className="rounded-xl w-full h-[342px] md:h-[367px] lg:h-[400px] object-cover transition-transform duration-500 ease-out hover:scale-110 hover:-rotate-1"
                    />
                  </a>
                </div>


                {/* Title */}
                <h3 className="mt-[20px] text-[24px] font-[500] text-[#000] leading-[24px] -tracking-[0.42px] text-start">
                  <a href={item.slug ? `/blog/${item.slug}` : "/blog/singleblog"}>{item.title}</a>
                </h3>

                {/* Description */}
                <p className="text-[#7D7D7D] text-[16px] mt-[10px] leading-[16px] -tracking-[0.32px]">
                  {item.desc}
                </p>

              </div>
            </SlideUp>
          </div>
        );
      })}
    </div>
  );
}
