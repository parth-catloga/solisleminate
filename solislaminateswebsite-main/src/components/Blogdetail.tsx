"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

export interface BlogData {
  title: string;
  excerpt: string;
  coverImageUrl: string;
  content: string;
}

interface BlogDetailProps {
  blog: BlogData | null;
}

export default function BlogDetail({ blog }: BlogDetailProps) {
  // We trigger animations immediately on mount to ensure visibility in all environments
  const titleInView = true;
  const imgInView = true;
  const contentInView = true;

  if (!blog) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-xl text-[#6B3E2C]">Loading blog details...</p>
      </div>
    );
  }

  return (
    <section className="single_blog_section pt-[71px] md:pt-[120px] lg:pt-[150px]">
      <div className="container">

        {/* Heading */}
        <div className="heading_section flex flex-col gap-4 items-center">
          <div className="w-full flex justify-center">
            <SlideUp isInView={titleInView} delay={0}>
              <h1
                className="text-[40px] md:text-[60px] lg:text-[80px] leading-[40px] md:leading-[60px] lg:leading-[80px] font-serif text-[#6B3E2C] -tracking-[1.2px] md:-tracking-[1.6px] text-center"
              >
                {blog.title}
              </h1>
            </SlideUp>
          </div>

          <div className="w-full flex justify-center">
            <SlideUp isInView={titleInView} delay={0.2}>
              <p className="max-w-[585px] text-[16px] md:text-[22px] leading-[16px] md:leading-[32px] text-[#000] -tracking-[0.32px] md:-tracking-[0.44px] text-center">
                {blog.excerpt}
              </p>
            </SlideUp>
          </div>
        </div>

        {/* Banner Image */}
        <div className="w-full">
          <SlideUp isInView={imgInView} delay={0.3}>
            <div
              className="blog_img pt-[33px] md:pt-[50px] lg:pt-[80px] pb-[40px] md:pb-[65px] lg:pb-[100px]"
            >
              <Image
                src={blog.coverImageUrl || '/images/solis25.webp'}
                alt={blog.title}
                width={1240}
                height={529}
                className="w-full h-[146px] md:h-[322px] lg:h-[529px] rounded-[11px] md:rounded-[30px] object-cover"
              />
            </div>
          </SlideUp>
        </div>

        {/* Full Content */}
        <div className="w-full">
          <SlideUp isInView={contentInView} delay={0.2}>
            <div
              className="blog_detail font-sans max-w-[560px] lg:max-w-[820px] mx-auto prose prose-brown prose-lg"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </SlideUp>
        </div>

      </div>
    </section>
  );
}
