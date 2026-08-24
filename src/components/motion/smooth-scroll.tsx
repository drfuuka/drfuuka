"use client";

import { useEffect } from "react";

const DURATION = 1150;

const easeInOutQuint = (t: number) =>
  t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let frame = 0;

    const scrollTo = (target: number) => {
      cancelAnimationFrame(frame);
      const start = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const end = Math.max(0, Math.min(target, max));
      const distance = end - start;
      if (Math.abs(distance) < 2) return;

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        window.scrollTo(0, start + distance * easeInOutQuint(progress));
        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;

      const anchor = (e.target as HTMLElement)?.closest<HTMLAnchorElement>(
        'a[href*="#"]'
      );
      if (!anchor || anchor.target === "_blank") return;

      // Only hijack links pointing at a hash on the page we are already on.
      // Cross-page hashes (e.g. "/#work" from the 404) must navigate normally.
      if (anchor.pathname !== window.location.pathname) return;

      const hash = anchor.hash;
      if (!hash || hash === "#") return;

      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;

      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollTo(hash === "#top" ? 0 : top - 24);
      history.replaceState(null, "", hash);
    };

    const cancel = () => cancelAnimationFrame(frame);

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
