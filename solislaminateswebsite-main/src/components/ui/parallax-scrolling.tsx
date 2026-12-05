  "use client";

  import React, { useEffect, useRef, ReactNode } from "react";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import Lenis from "@studio-freight/lenis";

  interface ParallaxComponentProps {
    children: ReactNode;
    layers?: { selector: string; yPercent: number }[];
  }

  export function ParallaxComponent({ children, layers }: ParallaxComponentProps) {
    const parallaxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      gsap.registerPlugin(ScrollTrigger);

      const triggerElement = parallaxRef.current;
      if (!triggerElement) return;

      // Timeline for parallax layers
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      const defaultLayers = layers || [
        { selector: "[data-layer='1']", yPercent: 40 },
        { selector: "[data-layer='2']", yPercent: 0 },
      ];

      defaultLayers.forEach((layer, idx) => {
        const elements = triggerElement.querySelectorAll(layer.selector);
        tl.to(
          elements,
          { yPercent: layer.yPercent, ease: "none" },
          idx === 0 ? undefined : "<"
        );
      });

      // Smooth scrolling with Lenis
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);

      // Cleanup
      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
        gsap.killTweensOf(triggerElement);
        lenis.destroy();
      };
    }, [layers]);

    return <div ref={parallaxRef}>{children}</div>;
  }
