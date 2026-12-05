"use client";

import { useState, useEffect, useRef } from "react";

export default function CustomCursor() {
  const mousePosition = useRef({ x: 0, y: 0 });
  const dotPosition = useRef({ x: 0, y: 0 });
  const borderDotPosition = useRef({ x: 0, y: 0 });

  const [isMounted, setIsMounted] = useState(false);
  const [renderPos, setRenderPos] = useState({
    dot: { x: 0, y: 0 },
    border: { x: 0, y: 0 },
  });

  const [hoverType, setHoverType] = useState<"button" | "link" | "none">("none");

  const DOT_SMOOTHNESS = 0.22;
  const BORDER_DOT_SMOOTHNESS = 0.5;

  // Mount check - prevents hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Attach events to links & buttons (even after routing)
    const addHoverListeners = () => {
      const links = document.querySelectorAll("a");
      const buttons = document.querySelectorAll("button");

      links.forEach((el) => {
        el.addEventListener("mouseenter", () => setHoverType("link"));
        el.addEventListener("mouseleave", () => setHoverType("none"));
      });

      buttons.forEach((el) => {
        el.addEventListener("mouseenter", () => setHoverType("button"));
        el.addEventListener("mouseleave", () => setHoverType("none"));
      });
    };

    // Observe DOM changes → Next.js adds elements late
    const observer = new MutationObserver(() => addHoverListeners());
    observer.observe(document.body, { childList: true, subtree: true });

    addHoverListeners(); // First run

    // Animation loop
    const animate = () => {
      const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

      dotPosition.current.x = lerp(
        dotPosition.current.x,
        mousePosition.current.x,
        DOT_SMOOTHNESS
      );
      dotPosition.current.y = lerp(
        dotPosition.current.y,
        mousePosition.current.y,
        DOT_SMOOTHNESS
      );

      borderDotPosition.current.x = lerp(
        borderDotPosition.current.x,
        mousePosition.current.x,
        BORDER_DOT_SMOOTHNESS
      );
      borderDotPosition.current.y = lerp(
        borderDotPosition.current.y,
        mousePosition.current.y,
        BORDER_DOT_SMOOTHNESS
      );

      setRenderPos({
        dot: { ...dotPosition.current },
        border: { ...borderDotPosition.current },
      });

      requestAnimationFrame(animate);
    };

    const id = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [isMounted]);

  // Don't render until mounted on client
  if (!isMounted) return null;

  // Cursor colors
  let cursorColor = "#A35F45"; // default brown
  let borderColor = "#A35F45";

  if (hoverType === "button") {
    cursorColor = "#ffffff";
    borderColor = "#ffffff";
  } else if (hoverType === "link") {
    cursorColor = "#000000";
    borderColor = "#000000";
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999]">
      {/* Inner dot */}
      <div
        className="absolute rounded-full"
        style={{
          backgroundColor: cursorColor,
          width: "6px",
          height: "6px",
          transform: "translate(-50%, -50%)",
          left: `${renderPos.dot.x}px`,
          top: `${renderPos.dot.y}px`,
          transition: "background-color 0.25s ease",
        }}
      />

      {/* Outer ring */}
      <div
        className="absolute rounded-full"
        style={{
          border: `2px solid ${borderColor}`,
          width: hoverType !== "none" ? "22px" : "24px",
          height: hoverType !== "none" ? "22px" : "24px",
          transform: "translate(-50%, -50%)",
          left: `${renderPos.border.x}px`,
          top: `${renderPos.border.y}px`,
          transition:
            "width 0.28s ease, height 0.28s ease, border-color 0.25s ease",
        }}
      />
    </div>
  );
}