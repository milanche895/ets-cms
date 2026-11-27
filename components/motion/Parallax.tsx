"use client";

import Box from "@mui/material/Box";
import { useEffect, useRef, type ReactNode } from "react";

/** Позадинска слика која се благо помера спорије од садржаја при скролу, уз спор улазни зум. */
export function Parallax({ children, speed = 0.25 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.5);
      node.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <Box ref={ref} sx={{ position: "absolute", top: 0, left: 0, right: 0, bottom: "-20%", willChange: "transform" }}>
      <Box className="hero-zoom" sx={{ position: "absolute", inset: 0 }}>
        {children}
      </Box>
    </Box>
  );
}
