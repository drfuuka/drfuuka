"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const ease = [0.76, 0, 0.24, 1] as const;

export function Intro() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
    }, 1650);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  if (!mounted || reduced) return null;

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink-sunken"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        >
          <div className="overflow-hidden">
            <motion.span
              className="block font-display text-2xl text-bone md:text-3xl"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              {profile.name}
            </motion.span>
          </div>
          <motion.div
            className="mt-6 h-px bg-brass"
            initial={{ width: 0 }}
            animate={{ width: "12rem" }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
          />
          <motion.span
            className="mt-6 font-mono text-eyebrow uppercase text-bone-faint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {profile.role} — Est. {profile.since}
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
