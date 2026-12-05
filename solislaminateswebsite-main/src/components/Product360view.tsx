"use client";

import PanoramaViewer from "@/components/PanoramaViewer";
import SlideUp from "@/components/SlideUp";
import { useRef } from "react";
import { useInView } from "framer-motion";

interface Product360viewProps {
    imageUrl?: string | null;
}

export default function Product360view({ imageUrl }: Product360viewProps) {

    const viewRef = useRef(null);
    const isInView = useInView(viewRef, { once: true, margin: "-100px" });

    const defaultImageUrl = "/images/360img.webp";

    // 360 images are stored on our own server (/uploads/...), which loads from the
    // same address as the website, so no proxy is needed.
    const finalImageUrl = imageUrl || defaultImageUrl;

    return (
        <section ref={viewRef} className="product_360 w-full">
            <div className="w-full px-[16px] md:px-[40px] lg:px-[60px]">

                <SlideUp isInView={isInView} delay={0.1}>
                    <div className="w-full h-[70vh] min-h-[500px] max-h-[800px] md:h-[75vh] md:min-h-[600px] lg:h-[80vh] lg:min-h-[700px] lg:max-h-[900px] overflow-hidden rounded-[10px]">
                        <PanoramaViewer
                            src={finalImageUrl}
                            borderRadius="0px"
                            height="100%"
                            width="100%"
                        />
                    </div>
                </SlideUp>

            </div>
        </section>
    );
}
