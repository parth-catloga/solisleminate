"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function PageTransition({ onFinish }: { onFinish: () => void }) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (pathname === "/") return;

    setIsAnimating(true);

    const timer = setTimeout(() => {
      setIsAnimating(false);
      onFinish();
    }, 2400);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (pathname === "/") return null;

  // Individual laminate sheets with different sizes and positions
  // Individual laminate sheets with different sizes and positions
  const laminateSheets = [
    {
      color: "#d4a574",
      delay: 0,
      texture: "wood-light",
      width: "35%",
      left: "10%",
      rotation: -8
    },
    {
      color: "transparent", // Texture provides color
      delay: 200,
      texture: "woven-beige",
      width: "40%",
      left: "30%",
      rotation: 5
    },
    {
      color: "transparent", // Texture provides color
      delay: 400,
      texture: "fabric-grey",
      width: "38%",
      left: "55%",
      rotation: -3
    },
    {
      color: "transparent", // Texture provides color
      delay: 600,
      texture: "chevron-blue",
      width: "42%",
      left: "15%",
      rotation: 7
    },
    {
      color: "#5a3221",
      delay: 800,
      texture: "wood-dark",
      width: "36%",
      left: "45%",
      rotation: -5
    },
    {
      color: "#4a2817",
      delay: 1000,
      texture: "solid-dark",
      width: "39%",
      left: "25%",
      rotation: 4
    },
  ];

  return (
    <div className={`laminate-transition-wrapper ${isAnimating ? "active" : ""}`}>
      {/* Background overlay that builds up */}
      <div className="laminate-bg-overlay" />

      {/* Falling laminate sheets */}
      {laminateSheets.map((sheet, index) => (
        <div
          key={index}
          className="laminate-sheet"
          style={{
            backgroundColor: sheet.color,
            animationDelay: `${sheet.delay}ms`,
            zIndex: 9999 + index,
            width: sheet.width,
            left: sheet.left,
            '--rotation': `${sheet.rotation}deg`,
          } as React.CSSProperties}
        >
          {/* Different texture patterns for each sheet */}
          <div className={`laminate-texture-${sheet.texture}`} />

          {/* Wood grain lines */}
          {sheet.texture.includes('wood') && (
            <div className="wood-grain-lines" />
          )}

          {/* Subtle shadow for depth */}
          <div className="sheet-shadow" />
        </div>
      ))}

      {/* Logo reveal in center */}
      <div className="laminate-logo-container">
        <Image
          src="/images/logo_white.webp"
          alt="Logo"
          className="laminate-logo"
          width={300}
          height={60}
          priority
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
