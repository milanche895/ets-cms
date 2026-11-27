"use client";

import Box from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";

/** Наслов чије речи "излазе" једна за другом, као редови текста на референтном сајту. */
export function RevealText({ text, delay = 0, immediate = false }: { text: string; delay?: number; immediate?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <span ref={ref}>
      {words.map((word, index) => (
        <Box
          key={`${word}-${index}`}
          component="span"
          sx={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", pb: "0.12em", mb: "-0.12em" }}
        >
          <Box
            component="span"
            sx={{
              display: "inline-block",
              transform: shown ? "translateY(0)" : "translateY(110%)",
              transition: `transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay + index * 0.06}s`,
            }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </Box>
        </Box>
      ))}
    </span>
  );
}
