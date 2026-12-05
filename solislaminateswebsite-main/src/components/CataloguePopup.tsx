"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";


export default function CataloguePopup({ open, onClose, item }: any) {

  // ...
  const [formData, setFormData] = useState({ name: "", email: "", number: "" });
  // ...

  // Placeholder for validate and setLoading, assuming they exist elsewhere in the component
  // For the purpose of this edit, we'll assume they are defined.
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    let tempErrors: any = {};
    let isValid = true;

    if (!formData.name) {
      tempErrors.name = "Name is required";
      isValid = false;
    }
    if (!formData.email) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is not valid";
      isValid = false;
    }
    if (!formData.number) {
      tempErrors.number = "Mobile number is required";
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.number)) { // Basic 10-digit number validation
      tempErrors.number = "Mobile number is not valid (10 digits)";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev: any) => ({ ...prev, [name]: undefined })); // Clear error on change
  };


  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // 1. Submit contact info to backend
      console.log('Submitting payload:', {
        name: formData.name,
        email: formData.email,
        mobile: formData.number,
        catalogName: item.title,
      });

      const res = await fetch("/api/proxy/catalog-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.number,
          catalogName: item.title,
        }),
      });

      const responseData = await res.json().catch(() => ({}));

      if (!res.ok) {
        console.error('Backend error:', responseData);
        throw new Error(responseData.message || responseData.error || `Server error: ${res.status}`);
      }

      // 2. Trigger File Download
      // Prefer URL from backend response
      const fileUrl = responseData.data?.fileUrl || item.pdf || item.brochureUrl;

      if (fileUrl) {
        const link = document.createElement("a");
        link.href = fileUrl;
        link.setAttribute("download", `${item.title}.pdf`);
        link.setAttribute("target", "_blank");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        alert("File not found for this catalogue.");
      }

      onClose();
      setFormData({ name: "", email: "", number: "" }); // Reset form

    } catch (error: any) {
      console.error("Download Error:", error);
      alert(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!item) return null; // nothing selected yet

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/20 flex justify-center items-center z-[999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white rounded-[10px] p-[20px] md:p-[40px] w-[343px] md:w-[732px] lg:w-[932px] flex gap-[30px] relative"
          >

            <button
              onClick={onClose}
              className="absolute -top-[40px] right-0 bg-white w-[36px] h-[36px] rounded-full flex items-center justify-center shadow hover:bg-gray-200 transition"
            >
              <FontAwesomeIcon icon={faTimes} className="text-[24px]" />
            </button>

            <div className="w-[321px] lg:w-[345px]">
              <h2 className="text-[26px] lg:text-[38px] leading-[30px] lg:leading-[42px] -tracking-[0.52px] lg:-tracking-[0.76px] font-[500] font-sans pb-[10px]">{item.title}</h2>
              <div className="border border-[2px] border-[#6B3E2C] w-[200px] "></div>
              <p className="text-[14px] lg:text-[16px] leading-[17px] lg:leading-[22px] -tracking-[0.56px] lg:-tracking-[0.64px] font-[500] font-sans text-[#1a1a1a] mt-[16px]">
                Download a beautifully curated catalogue featuring Solis' finest luxury laminate designs today
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col  gap-[12px] mt-[16px] ">

                {/* Name */}
                <div className="flex flex-col gap-[4px]">
                  <label className="text-[16px] leading-[21px] -tracking-[0.64px]  text-[#969696]">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className={`border ${errors.name ? 'border-red-500' : 'border-[#D3D3D3]'} text-[16px] leading-[21px] -tracking-[0.64px]  text-[#000] rounded-[17px] font-sans p-[16px]`}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="text-red-500 text-xs pl-2">{errors.name}</span>}
                </div>

                {/* Number */}
                <div className="flex flex-col gap-[4px]">
                  <label className="text-[16px] leading-[21px] -tracking-[0.64px]  text-[#969696]">Number</label>
                  <input
                    type="text"
                    placeholder="Enter your mobile number"
                    className={`border ${errors.number ? 'border-red-500' : 'border-[#D3D3D3]'} rounded-[17px] text-[16px] leading-[21px] -tracking-[0.64px] font-sans p-[16px]`}
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                  />
                  {errors.number && <span className="text-red-500 text-xs pl-2">{errors.number}</span>}
                </div>

                <div className="flex flex-col gap-[4px]">
                  <label className="text-[16px] leading-[21px] -tracking-[0.64px]  text-[#969696]">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className={`border ${errors.email ? 'border-red-500' : 'border-[#D3D3D3]'}  rounded-[17px] text-[16px] leading-[21px] -tracking-[0.64px] font-sans  p-[16px]`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="text-red-500 text-xs pl-2">{errors.email}</span>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#6B3E2C] text-white p-[16px] text-[16px] leading-[21px] -tracking-[0.64px] font-sans font-[500] rounded-[17px] mt-[18px] lg:mt-[36px] disabled:opacity-70"
                >
                  {loading ? "Processing..." : "Download Catalogue"}
                </button>
              </form>

            </div>

            <div className="hidden md:block rounded-[10px] w-[300px] lg:w-[477px]">

              <img
                src={item.img}
                className="w-full h-[300px] lg:h-[477px] object-cover rounded-[10px]"
                alt={item.title}
              />
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
