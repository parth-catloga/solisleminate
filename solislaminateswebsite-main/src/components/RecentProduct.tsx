"use client";

import { useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";
import SlideUp from "@/components/SlideUp";
import Image from "next/image";

interface Product {
  id: string;
  ProuctName: string | null;
  ProductCode: string;
  fullSheetUrl: string | null;
}

export default function RecentProduct() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const res = await fetch('/api/proxy/products/random');
        const data = await res.json();
        if (data.success && Array.isArray(data.data.products)) {
          setProducts(data.data.products);
        }
      } catch (err) {
        console.error("Failed to fetch recent products", err);
      }
    };
    fetchRecent();
  }, []);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="recent_products_section mt-[50px] md:pt-[100px] lg:pt-[150px] pb-[100px] lg:pb-[110px]"
    >
      <div className="container">

        {/* ----- HEADING ----- */}
        <SlideUp isInView={isInView} delay={0.1}>
          <h2 className="text-[40px] lg:text-[80px] leading-[40px] lg:leading-[80px] -tracking-[0.4px] lg:-tracking-[1.6px] font-sans font-bold text-[#6B3E2C] mb-[30px] md:mb-[40px] lg:mb-[50px]">
            Recent Products
          </h2>
        </SlideUp>

        {/* ----- GRID ----- */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-y-[20px] gap-x-[20px] md:gap-y-[30px]">

          {products.map((p, i) => (
            <SlideUp
              key={p.id}
              isInView={isInView}
              delay={0.2 + i * 0.15}
            >
              <div className="recentProduct_card transition">

                <div className="h-[322px] md:h-[223px] lg:h-[277px] overflow-hidden">
                  <a href={`/preview/collection/${p.ProductCode}.png`}>
                    <Image
                      src={p.fullSheetUrl || "/images/product_img.png"}
                      alt={p.ProuctName || "product"}
                      width={295}
                      height={277}
                      className="rounded-[10px] object-cover w-full h-full object-top"
                    />
                  </a>
                </div>

                {/* TEXT */}
                <div className="product_data text-start mt-[10px]">
                  <a href={`/preview/collection/${p.ProductCode}.png`} className="text-[14px] leading-[17px] font-sans -tracking-[0.28px] text-[#929292]">
                    {p.ProuctName || "Collection"}
                  </a>

                  <h4 className="text-[24px] text-[#1a1a1a] font-sans -tracking-[1.04px] leading-[29px] font-[500] mt-[2px]">
                    {p.ProductCode}
                  </h4>
                </div>

              </div>
            </SlideUp>
          ))}

        </div>

      </div>
    </section>
  );
}
