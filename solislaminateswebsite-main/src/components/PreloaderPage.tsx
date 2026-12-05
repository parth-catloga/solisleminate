// components/PreloaderPage.tsx
"use client";
import { useEffect, useState } from "react";

interface PreloaderProps {
  onFinish: () => void;
}

export default function PreloaderPage({ onFinish }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onFinish(), 400); // small fade out delay
    }, 800); // minimum display time
    return () => clearTimeout(timer);
  }, [onFinish]);

  return visible ? (
    <div className="fixed inset-0 flex items-center justify-center bg-[#fff] z-50 transition-opacity duration-400">
      <img src="/images/logo.png" alt="Logo" className="w-[200px] h-auto object-contain" />
    </div>
  ) : null;
}
