"use client";

import Box from "@mui/material/Box";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const DURATION = 520;
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * Прелаз између страница са две "завесе" (као на референтном сајту):
 * при клику на интерни линк завесе се затворе, страница се промени и завесе се отворе.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [covered, setCovered] = useState(false);
  const [instant, setInstant] = useState(true);
  const pending = useRef(false);
  const safety = useRef<number | undefined>(undefined);

  // Нова страница је учитана: отвори завесе.
  useEffect(() => {
    pending.current = false;
    window.clearTimeout(safety.current);
    const id = window.setTimeout(() => {
      setInstant(false);
      setCovered(false);
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // исти пут: хеш или филтер
      if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/api")) return;
      if (pending.current) return;

      event.preventDefault();
      event.stopPropagation();
      pending.current = true;
      setInstant(false);
      setCovered(true);
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), DURATION);

      // Сигурносна мрежа: никад не остави страницу закључану иза завеса.
      safety.current = window.setTimeout(() => {
        pending.current = false;
        setCovered(false);
      }, 6000);
    };

    // Capture faza: mora pre Next Link-a, koji sam obrađuje klik.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  const curtain = {
    position: "absolute",
    width: "50%",
    bgcolor: "primary.dark",
    height: covered ? "100%" : "0%",
    transition: instant ? "none" : `height ${DURATION}ms ${EASE}`,
  } as const;

  return (
    <Box aria-hidden sx={{ position: "fixed", inset: 0, zIndex: 1600, pointerEvents: covered ? "auto" : "none" }}>
      <Box sx={{ ...curtain, left: 0, bottom: 0 }} />
      <Box sx={{ ...curtain, right: 0, top: 0 }} />
    </Box>
  );
}
