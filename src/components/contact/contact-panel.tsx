"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Crew } from "@/components/stickman/crew";
import { profile } from "@/data/profile";

export function ContactPanel() {
  const [bow, setBow] = useState(0);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
      setBow((n) => n + 1);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <div className="shell">
        <h2 className="head max-w-[12ch] text-head-xl">Tell me what you want built.</h2>
        <p className="mt-6 max-w-prose text-lead">
          A product, a platform, a film, or something without a name yet. Send
          me the messy version.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a className="btn bg-ink text-paper" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" onClick={copy} className="btn border-2 border-ink">
            {status === "copied" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            {status === "copied" ? "Copied" : "Copy address"}
          </button>
        </div>
        <p aria-live="polite" className="mt-4 min-h-[3rem] max-w-prose text-base font-bold">
          {status === "copied"
            ? "Terima kasih. That bow is a sungkem, the Javanese way to show deep respect."
            : status === "failed"
              ? "Your browser blocked the copy. The address is on the button, ready to select."
              : ""}
        </p>
      </div>
      <div className="mx-auto w-full max-w-shell px-2">
        <Crew bow={bow} />
      </div>
    </>
  );
}
