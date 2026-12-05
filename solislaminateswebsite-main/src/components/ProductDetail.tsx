"use client";

import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

interface Product {
    id: string;
    ProuctName: string | null;
    ProductCode: string;
    ProductDescription: string | null;
    fullSheetUrl: string | null;
    designCode: string | null;
    thickness: string | null;
    // Add other fields if needed from API response
}

export default function ProductDetail() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/proxy/products/${id}`);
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
    }, [id]);

    if (loading) return <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>;
    if (!product && !loading) return <div className="min-h-[50vh] flex items-center justify-center">Product not found</div>;

    return (
        <section
            ref={sectionRef}
            className="product_detail pt-[30px] lg:pt-[64px] pb-[50px] md:pb-[100px] lg:pb-[111px]"
        >
            <div className="container">

                <SlideUp isInView={isInView} delay={0.1}>
                    <div className="breadcrum flex items-center gap-[6px] text-[14px] leading-[17px] -tracking-[0.28px] text-[#000] font-sans mb-[30px] md:mb-[50px]">
                        <a href="/" className="">Home</a>
                        <span>/</span>
                        <a href="/product" className="">Products</a>
                        <span>/</span>
                        <span className="text-[#000]">{product?.ProductCode}</span>
                    </div>
                </SlideUp>

                {product && (
                    <div className="product_detail flex flex-col md:flex-row gap-[30px] md:gap-[20px] lg:gap-[125px] items-center">

                        <SlideUp isInView={isInView} delay={0.2}>
                            <div className="product_img bg-[#fefefe00] rounded-[10px]">
                                <Image
                                    src={product.fullSheetUrl || "/images/product_img.png"}
                                    width={610}
                                    height={572}
                                    className="object-contain w-[367px] lg:w-[610px] h-screen lg:h-[572px]"
                                    alt={product.ProuctName || "Product Image"}
                                />
                            </div>
                        </SlideUp>

                        <SlideUp isInView={isInView} delay={0.3}>
                            <div className="product_description md:w-[367px] lg:w-[505px] text-[#1a1a1a]">

                                <p className="text-[16px] lg:text-[20px] leading-[19px] lg:leading-[24px] -tracking-[0.32px] lg:-tracking-[0.40px] font-sans text-[#929292]">
                                    {product.ProuctName}
                                </p>

                                <h1 className="text-[34px] lg:text-[44px] leading-[41px] lg:leading-[53px] font-[500] text-[#1a1a1a] font-sans -tracking-[1.34px] lg:-tracking-[1.76px] mt-[2px]">
                                    {product.ProductCode}
                                </h1>

                                <p className="text-[14px] lg:text-[18px] font-sans leading-[17px] lg:leading-[22px] text-[#1a1a1a] mt-[16px] md:mt-[20px] lg:mt-[22px] -tracking-[0.56px] lg:-tracking-[0.72px]">
                                    {product.ProductDescription || "No description available."}
                                </p>

                                <div className="mt-[16px] md:mt-[20px] lg:mt-[60px] flex flex-col gap-[12px] lg:gap-[20px]">

                                    <div className="flex gap-[28px]">
                                        <div>
                                            <p className="text-[14px] lg:text-[16px] text-[#929292]">Design Code</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[500] mt-[4px]">{product.designCode || "-"}</h4>
                                        </div>

                                        <div>
                                            <p className="text-[14px] lg:text-[16px] text-[#929292]">Design Name</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[500] mt-[4px]">{product.ProuctName || "-"}</h4>
                                        </div>

                                        <div>
                                            <p className="text-[14px] lg:text-[16px] text-[#929292]">Thickness</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[500] mt-[4px]">{product.thickness || "-"}</h4>
                                        </div>
                                    </div>

                                    <div className="flex gap-[28px]">
                                        <div>
                                            <p className="text-[14px] lg:text-[16px] text-[#929292]">Texture Availability</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[500] mt-[4px]">SF</h4>
                                        </div>

                                        <div>
                                            <p className="text-[14px] lg:text-[16px] text-[#929292]">Product Size</p>
                                            <h4 className="text-[18px] lg:text-[22px] font-[500] mt-[4px]">
                                                2440 mm × 1220 mm (8’x4’)
                                            </h4>
                                        </div>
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
    );
}
