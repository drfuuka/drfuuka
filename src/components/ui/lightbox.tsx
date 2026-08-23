"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import { flushSync } from "react-dom";
import type { Gallery } from "@/data/projects";
import { startViewTransition } from "@/lib/view-transition";

type LightboxProps = {
  items: Gallery[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;
  const active = isOpen ? items[index] : null;

  const goPrev = useCallback(() => {
    if (index === null) return;
    startViewTransition(
      () =>
        flushSync(() => onNavigate((index - 1 + items.length) % items.length)),
      { type: "gallery-prev" }
    );
  }, [index, items.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null) return;
    startViewTransition(
      () => flushSync(() => onNavigate((index + 1) % items.length)),
      { type: "gallery-next" }
    );
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || !active) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-ink-sunken/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
    >
      <div
        style={{ viewTransitionName: "lightbox-chrome" }}
        className="flex items-center justify-between border-b border-hairline px-gutter py-5"
      >
        <span className="font-mono text-eyebrow uppercase text-bone-faint">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          data-cursor="Close"
          aria-label="Close"
          className="flex items-center gap-2 font-mono text-eyebrow uppercase text-bone-dim transition-colors duration-300 hover:text-bone"
        >
          Close <X size={14} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-gutter py-8 lg:flex-row lg:items-center lg:gap-16 lg:py-12">
        <div
          style={{ viewTransitionName: "work-frame" }}
          className="relative w-full flex-1 overflow-hidden border border-hairline bg-ink-raised"
        >
          <Image
            src={active.url}
            alt={active.title}
            width={1920}
            height={1080}
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="h-auto w-full object-contain"
            priority
          />
        </div>

        <div className="w-full shrink-0 lg:max-w-sm">
          <h3 className="font-display text-3xl leading-tight">{active.title}</h3>
          {active.description ? (
            <p className="mt-5 text-pretty text-sm leading-relaxed text-bone-dim">
              {active.description}
            </p>
          ) : null}

          {items.length > 1 ? (
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center border border-hairline text-bone-dim transition-colors duration-300 hover:border-brass hover:text-brass"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center border border-hairline text-bone-dim transition-colors duration-300 hover:border-brass hover:text-brass"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
