"use client";

import { useId, useState } from "react";
import { readTransaction, rupiah } from "@/lib/read-transaction";

const examples = ["kopi susu 28rb pakai GoPay", "gaji masuk 10jt ke BNI", "taxi 85k from BCA", "lunch with Sarah"];

export function CaptureDemo() {
  const id = useId();
  const [text, setText] = useState(examples[0]);
  const draft = readTransaction(text);

  return (
    <div className="rounded-lg bg-ledger-raised p-5 sm:p-8">
      <label htmlFor={id} className="text-base font-bold">
        Type a transaction, in English or Indonesian
      </label>
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={80}
        autoComplete="off"
        className="mt-3 h-16 w-full rounded-md border-2 border-ledger-bright/50 bg-ledger px-4 text-xl font-bold text-paper caret-ledger-bright outline-none focus:border-ledger-bright sm:text-2xl"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setText(example)}
            className="min-h-[2.75rem] rounded-md bg-ledger px-3 text-[0.9375rem] text-ledger-bright transition-colors hover:bg-ledger-bright hover:text-ledger"
          >
            {example}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-6 min-h-[13.5rem] rounded-md [container-type:inline-size] bg-paper p-5 text-ink sm:p-6">
        {draft ? (
          <>
            <p className="flex items-baseline justify-between gap-4 text-base">
              <span className="font-bold">{draft.kind}</span>
              <span className="text-slate">Draft. Nothing saves until you say so.</span>
            </p>
            {/* Long amounts shrink to stay on one line. */}
            <p
              className="head tnum mt-2 whitespace-nowrap leading-none"
              style={{ fontSize: `min(4.5rem, ${(210 / rupiah(draft.amount).length).toFixed(1)}cqw)` }}
            >
              {rupiah(draft.amount)}
            </p>
            <dl className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-4 text-base">
              <Field name="Category" value={draft.category} />
              <Field name="Wallet" value={draft.wallet ?? "Which one?"} />
              <Field name="Note" value={draft.note} />
            </dl>
          </>
        ) : (
          <>
            <p className="head text-4xl leading-none sm:text-5xl">How much was it?</p>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate">
              There is no amount in that sentence, so there is no draft. With
              somebody’s money, asking beats guessing.
            </p>
          </>
        )}
      </div>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-haze">
        A rule-based imitation that runs in this page. The real one reads text,
        voice and receipts with a language model, and code does the maths.
      </p>
    </div>
  );
}

function Field({ name, value }: { name: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.9375rem] text-slate">{name}</dt>
      <dd className="break-words font-bold">{value}</dd>
    </div>
  );
}
