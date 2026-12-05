"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Product360view from "@/components/Product360view";
import RecentProduct from "@/components/RecentProduct";

interface Product {
    id: string;
    ProuctName: string | null;
    ProductCode: string; // This is often the design code like "7093"
    ProductDescription: string | null;
    fullSheetUrl: string | null;
    designCode: string | null;
    thickness: string | null;
    textureAvailibility: string | null;
    productSize: string | null;
    "360ImageUrl"?: string | null;
}

export default function PreviewPage() {
    const params = useParams();
    const { category, slug } = params as { category: string; slug: string };

    // Extract ProductCode (designCode) from slug. e.g. "7093.png" -> "7093"
    const productCode = slug ? decodeURIComponent(slug).split('.')[0] : null;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    const sectionRef = useRef(null);
    // const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    // For main product detail, we want it to animate in immediately on load, effectively "in view"
    const isInView = true;

    useEffect(() => {
        if (!productCode) return;

        const fetchProduct = async () => {
            try {
                // Fetch by Code
                const res = await fetch(`/api/proxy/products/code/${productCode}`);
                const data = await res.json();
                if (data.success && data.data.product) {
                    setProduct(data.data.product);
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [productCode]);

    if (loading) {
        return (
            <>
                <Header />
                <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>
                <Footer />
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Header />
                <div className="min-h-[50vh] flex items-center justify-center">Product not found</div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            {/* Hero Section with Full-Width Background Image */}
            <section 
                className="hero_section relative w-full pt-[60px] md:pt-[80px] lg:pt-[100px] pb-[60px] md:pb-[80px] lg:pb-[100px]"
                style={{
                    backgroundImage: 'url(/images/pro.webp)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    marginTop: '15px'
                }}
            >
                <div className="container relative z-10">
                    <SlideUp isInView={isInView} delay={0.1}>
                        <div className="max-w-[600px]">
                            <h1 className="text-[48px] md:text-[64px] lg:text-[80px] leading-[58px] md:leading-[77px] lg:leading-[96px] font-bold text-[#000] font-sans -tracking-[1.92px] md:-tracking-[2.56px] lg:-tracking-[3.2px] mb-[20px] md:mb-[30px]">
                                {product?.ProuctName || "Product Name"}
                            </h1>
                            <div className="breadcrum flex items-center gap-[6px] text-[14px] leading-[17px] -tracking-[0.28px] text-[#000] font-sans">
                                <a href="/" className="">Home</a>
                                <span>/</span>
                                <a href="/product" className="">{decodeURIComponent(category).charAt(0).toUpperCase() + decodeURIComponent(category).slice(1)}</a>
                                <span>/</span>
                                <span className="text-[#000]">{product?.ProuctName || productCode}</span>
                            </div>
                        </div>
                    </SlideUp>
                </div>
            </section>

            <section
                ref={sectionRef}
                className="product_detail pt-[30px] md:pt-[40px] lg:pt-[50px] pb-[30px] md:pb-[50px] lg:pb-[60px]"
            >
                <div className="container">

                    {product && (
                        <div className="product_detail flex flex-col md:flex-row gap-[20px] md:gap-[30px] lg:gap-[50px] items-center px-[16px] md:px-0">

                            <SlideUp isInView={isInView} delay={0.2}>
                                <div className="product_img">
                                    <Image
                                        src={product.fullSheetUrl || "/images/product_img.png"}
                                        width={610}
                                        height={572}
                                        className="object-contain w-full max-w-[367px] md:max-w-[450px] lg:max-w-[610px] h-auto"
                                        alt={product.ProuctName || "Product Image"}
                                    />
                                </div>
                            </SlideUp>

                            <SlideUp isInView={isInView} delay={0.3}>
                                <div className="product_description w-full md:w-[367px] lg:w-[505px] text-[#1a1a1a]">

                                    <div className="mb-[12px] md:mb-[16px] lg:mb-[20px]">
                                        <Image
                                            src="/images/logo.webp"
                                            alt="SOLIS LAMINATES"
                                            width={140}
                                            height={44}
                                            className="object-contain w-[100px] h-auto md:w-[120px] lg:w-[140px]"
                                            priority
                                        />
                                    </div>

                                    <p className="text-[16px] lg:text-[20px] leading-[19px] lg:leading-[24px] -tracking-[0.32px] lg:-tracking-[0.40px] font-sans text-[#929292]">
                                        {product.ProuctName}
                                    </p>

                                    <h1 className="text-[34px] lg:text-[44px] leading-[41px] lg:leading-[53px] font-[500] text-[#1a1a1a] font-sans -tracking-[1.34px] lg:-tracking-[1.76px] mt-[2px]">
                                        {product.ProductCode}
                                    </h1>

                                    <p className="text-[15px] md:text-[16px] lg:text-[18px] font-sans leading-[24px] md:leading-[26px] lg:leading-[28px] text-[#1a1a1a] font-normal mt-[16px] md:mt-[20px] lg:mt-[22px] tracking-normal">
                                        {product.ProductDescription || "No description available."}
                                    </p>

                                    <div className="mt-[24px] md:mt-[30px] lg:mt-[50px] flex flex-col gap-[20px] md:gap-[24px] lg:gap-[28px] w-full">

                                        <div className="pb-[16px] md:pb-[20px] border-b border-[#E5E5E5] last:border-b-0">
                                            <p className="text-[14px] lg:text-[16px] text-[#929292] mb-[8px] font-sans font-medium">Design Code</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[600] text-[#1a1a1a] font-sans">{product.designCode || "-"}</h4>
                                        </div>

                                        <div className="pb-[16px] md:pb-[20px] border-b border-[#E5E5E5] last:border-b-0">
                                            <p className="text-[14px] lg:text-[16px] text-[#929292] mb-[8px] font-sans font-medium">Design Name</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[600] text-[#1a1a1a] font-sans">{product.ProuctName || "-"}</h4>
                                        </div>

                                        {/* <div className="pb-[16px] md:pb-[20px] border-b border-[#E5E5E5] last:border-b-0">
                                            <p className="text-[14px] lg:text-[16px] text-[#929292] mb-[8px] font-sans font-medium">Thickness</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[600] text-[#1a1a1a] font-sans">{product.thickness || "-"}</h4>
                                        </div> */}

                                        <div className="pb-[16px] md:pb-[20px] border-b border-[#E5E5E5] last:border-b-0">
                                            <p className="text-[14px] lg:text-[16px] text-[#929292] mb-[8px] font-sans font-medium">Texture Availability</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[600] text-[#1a1a1a] font-sans">{product.textureAvailibility || "-"}</h4>
                                        </div>

                                        <div className="pb-[16px] md:pb-[20px] border-b-0">
                                            <p className="text-[14px] lg:text-[16px] text-[#929292] mb-[8px] font-sans font-medium">Product Size</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[600] text-[#1a1a1a] font-sans">
                                                {product.productSize || "-"}
                                            </h4>
                                        </div>

                                    </div>

                                    {/* Button */}
                                    <button className="mt-[20px] md:mt-[17px] lg:mt-[57px] bg-[#6B3E2C] text-white px-[20px] py-[10px] rounded-[10px] flex justify-start items-center gap-[28px]">
                                        <div className="max-w-[115px] text-left font-sans text-[18px] lg:text-[22px] font-[500] leading-[22px] lg:leading-[26px] -tracking-[0.72px] lg:-tracking-[0.88px] text-[#E5E5E5]">

                                            <p>Scroll Down</p>
                                            <p className="text-[14px] lg:text-[16px] leading-[17px] lg:leading-[29px] -tracking-[0.56px]">
                                                for 360 View
                                            </p>
                                        </div>
                                        <Image src="/images/360view.svg" alt="360 View" width={69} height={38} />
                                    </button>

                                </div>
                            </SlideUp>

                        </div>
                    )}
                </div>
            </section>
            <Product360view imageUrl={product["360ImageUrl"]} />
            <RecentProduct />
            <Footer />
        </>
    );
}
