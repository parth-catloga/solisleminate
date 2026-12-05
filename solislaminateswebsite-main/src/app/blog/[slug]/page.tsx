"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Blogdetail, { BlogData } from "@/components/Blogdetail";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function SingleBlogPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const [blog, setBlog] = useState<BlogData | null>(null);

    useEffect(() => {
        if (!slug) return;
        async function fetchBlog() {
            try {
                const res = await fetch(`/api/proxy/blogs/${slug}`);
                const data = await res.json();
                if (data.success && data.data.blog) {
                    setBlog(data.data.blog);
                }
            } catch (e) {
                console.error("Failed to fetch blog:", e);
            }
        }
        fetchBlog();
    }, [slug]);

    return (
        <>
            <Header />
            <Blogdetail blog={blog} />
            <Footer />
        </>
    );
}
