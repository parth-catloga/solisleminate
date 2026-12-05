"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProductTab() {
  // ---------- DATA ----------
  interface Category {
    id: string;
    name: string;
  }

  interface Product {
    id: string;
    ProuctName: string | null;
    ProductCode: string;
    fullSheetUrl: string | null;
    catagoryId: string;
  }

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<string>("");
  const [loading, setLoading] = useState(true);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/proxy/categories");
        const data = await res.json();
        if (data.success && data.data.categories) {
          setCategories(data.data.categories);
          if (data.data.categories.length > 0) {
            setActiveTab(data.data.categories[0].id);
          }
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Products when Active Tab changes
  useEffect(() => {
    if (!activeTab) return;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/proxy/products?categoryId=${activeTab}`);
        const data = await res.json();
        if (data.success && data.data.products) {
          setProducts(data.data.products);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeTab]);

  const activeCategoryName = categories.find(c => c.id === activeTab)?.name || "";

  const formatCategoryForUrl = (name: string) => {
    return name.toLowerCase().replace(/collection/g, '').trim().replace(/\s+/g, '');
  };

  return (
    <section className="product_tab_section pb-[100px]">
      <div className="container">
        <div className="flex flex-col md:flex-row gap-[20px]">

          {/* ---------- SIDEBAR ---------- */}
          <div className="w-full md:w-[270px] lg:w-[295px] flex-shrink-0">
            <h2 className="text-[40px] leading-[50px] -tracking-[0.8px] font-sans font-[600] mb-[20px] text-[#1a1a1a]">Solis Collection</h2>

            <div className="space-y-[8px]">
              {categories.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left px-[10px] py-[12px] rounded-[8px] flex items-center justify-between transition-all 
                    ${isActive ? "bg-[#6B3E2C] text-white" : "text-[#1a1a1a]"}`}
                  >
                    <span className=" text-[20px] leading-[20px] -tracking-[0.80px] font-sans">{tab.name}</span>

                    {/* CUSTOM ARROW BUTTON */}
                    <button
                      className={`w-[28px] h-[28px] flex items-center justify-center rounded-[8px] border 
                      transition-all duration-200
                      ${isActive ? "border-white" : "border-[#000]"}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={isActive ? "#fff" : "#000"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 18l6-6-6-6"></path>
                      </svg>
                    </button>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* ---------- PRODUCTS AREA ---------- */}
          <div className="flex-1">
            {loading ? (
              <div className="flex h-full items-center justify-center min-h-[400px]">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#6B3E2C] border-t-transparent"></div>
              </div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[20px] gap-y-[20px] md:gap-y-[30px]"
              >
                {products.length > 0 ? (
                  products.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="text-center relative"
                    >
                      <div className="rounded-2xl relative">
                        {/* Link to new preview page structure */}
                        <a href={`/preview/${formatCategoryForUrl(activeCategoryName)}/${p.ProductCode}.jpg`}>
                          <Image
                            src={p.fullSheetUrl || '/images/product_img.png'}
                            alt={p.ProuctName || p.ProductCode}
                            height={280}
                            width={245}
                            className="object-cover rounded-[12px] object-top mx-auto w-full h-[322px] lg:h-[230px] xl:h-[280px]"
                          />
                        </a>
                      </div>

                      <div className="product_data text-start mt-[12px]">
                        <a href={`/preview/${formatCategoryForUrl(activeCategoryName)}/${p.ProductCode}.jpg`}>
                          <p className="text-[13px] text-[#999999]">{activeCategoryName}</p>
                        </a>
                        <h4 className="text-[22px] text-[#1a1a1a] font-[500] mt-[2px]">{p.ProductCode}</h4>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-10 text-center text-gray-500">
                    No products found in this collection.
                  </div>
                )}
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
