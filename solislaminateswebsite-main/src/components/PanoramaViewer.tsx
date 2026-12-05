"use client";

import { useEffect, useRef } from "react";
import "pannellum/build/pannellum.css";

type PanoramaProps = {
  src: string;
  width?: string;
  height?: string;
  hfov?: number;
  minHfov?: number;
  maxHfov?: number;
  autoRotate?: number;
  pitch?: number;
  yaw?: number;
  borderRadius?: string;
};

export default function PanoramaViewer({
  src,
  width = "100%",
  height = "480px",
  hfov = 100,
  minHfov = 50,
  maxHfov = 120,
  autoRotate = -1,
  pitch = 0,
  yaw = 180,
  borderRadius = "60px",
}: PanoramaProps) {
  const panoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!panoRef.current) return;

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
    script.async = true;

    script.onload = () => {
      const pannellum = (window as any).pannellum;
      if (!pannellum) return;

      pannellum.viewer(panoRef.current, {
        type: "equirectangular",
        panorama: src,
        autoLoad: true,
        autoRotate,
        hfov,
        minHfov,
        maxHfov,
        pitch,
        yaw,
        compass: false,
        showZoomCtrl: false,
        showFullscreenCtrl: false,
        mouseZoom: true,
        friction: 0.2,
        showControls: false,
      });
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [src, hfov, autoRotate, pitch, yaw]);

  return (
    <div
      ref={panoRef}
      style={{
        width,
        height,
        borderRadius,
        overflow: "hidden",
        margin: "0 auto",
        backgroundColor: "#000",
      }}
    />
  );
}
