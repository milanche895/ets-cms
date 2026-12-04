"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Кашњење у секундама (за степеновано појављивање). */
  delay?: number;
  variant?: "up" | "fade" | "clip";
  fullHeight?: boolean;
  sx?: SxProps<Theme>;
};

const hidden = {
  up: { opacity: 0, transform: "translateY(32px)" },
  fade: { opacity: 0, transform: "none" },
  clip: { opacity: 1, transform: "none", clipPath: "inset(0 0 100% 0)" },
} as const;

/** Елемент се глатко појављује када уђе у видно поље. */
export function Reveal({ children, delay = 0, variant = "up", fullHeight = false, sx }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Посматра се увек неисечен спољни елемент (потпуно исечен елемент се никад не сматра видљивим,
  // па се слике у њему не би ни учитале). Сечење ради само унутрашњи омотач.
  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <Box
      ref={ref}
      sx={[
        {
          height: fullHeight ? "100%" : undefined,
          ...(variant === "clip"
            ? {}
            : {
                ...(shown ? { opacity: 1, transform: "none" } : hidden[variant]),
                transition: `opacity 0.8s ${ease} ${delay}s, transform 0.8s ${ease} ${delay}s`,
              }),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {variant === "clip" ? (
        <Box
          sx={{
            height: "100%",
            clipPath: shown ? "inset(0 0 0 0)" : "inset(0 0 92% 0)",
            transition: `clip-path 1s ${ease} ${delay}s`,
          }}
        >
          {children}
        </Box>
      ) : (
        children
      )}
    </Box>
  );
}
