"use client";

import Blog from "./Blog";
import { BlogData, BlogItem } from "@/data/Blog";
import SlideUp from "./SlideUp";
import { useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";

export default function Bloggrid() {
    const titleRef = useRef(null);
    const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

    const [blogs, setBlogs] = useState<BlogItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch('/api/proxy/blogs');
                const result = await res.json();
                if (result.success && Array.isArray(result.data.blogs)) {
                    const mappedBlogs: BlogItem[] = result.data.blogs.map((b: any) => ({
                        id: b.id,
                        title: b.title,
                        slug: b.slug,
                        desc: b.excerpt || '',
                        img: b.coverImageUrl || '/images/solis1.webp' // Fallback image
                    }));
                    setBlogs(mappedBlogs);
                }
            } catch (error) {
                console.error("Failed to fetch blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <section className="w-full pt-[50px] md:pt-[87px] lg:pt-[156px] lg:pb-[197px] pb-[100px]">
            <div className="container mx-auto">

                <div
                    ref={titleRef}
                    className="flex flex-col md:flex-row md:justify-between gap-[10px] items-center pb-[40px] md:pb-[50px]"
                >
                    <SlideUp isInView={isTitleInView} delay={0}>
                        <h1 className="max-w-[367px] lg:max-w-[504px] text-[60px] lg:text-[80px] -tracking-[1.2px] lg:-tracking-[1.6px] font-serif text-[#6B3E2C] leading-[60px] lg:leading-[80px] m-0 text-center md:text-start">
                            Exploring the Art of Interiors
                        </h1>
                    </SlideUp>

                    <SlideUp isInView={isTitleInView} delay={0.2}>
                        <p className="max-w-[303px] lg:max-w-[401px] font-sans text-[16px] md:text-[18px] lg:text-[22px] leading-[16px] md:leading-[18px] lg:leading-[22px] text-[#000] -tracking-[0.32px] md:-tracking-[0.36px] lg:-tracking-[.44px] text-center md:text-end">
                            Thoughts, stories, and insights that celebrate materiality,
                            craftsmanship, and modern design culture.
                        </p>
                    </SlideUp>
                </div>

                {loading ? (
                    <div className="text-center py-20 text-[#6B3E2C] text-lg">Loading stories...</div>
                ) : blogs.length > 0 ? (
                    <Blog data={blogs} />
                ) : (
                    <div className="text-center py-20 text-gray-500 font-sans text-lg">No blogs published yet.</div>
                )}
            </div>
        </section>
    );
}
