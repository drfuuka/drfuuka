export type Draft = {
  kind: "Expense" | "Income" | "Transfer";
  amount: number;
  wallet: string | null;
  category: string;
  note: string;
};

const UNITS: Record<string, number> = {
  k: 1e3, rb: 1e3, ribu: 1e3,
  jt: 1e6, juta: 1e6, m: 1e6, mio: 1e6,
};

const WALLETS = ["BCA", "BNI", "BRI", "Mandiri", "Jago", "GoPay", "OVO", "DANA", "ShopeePay", "Cash", "Tunai", "Savings"];

const CATEGORIES: [string, RegExp][] = [
  ["Food & drink", /coffee|kopi|lunch|dinner|breakfast|makan|sarapan|bakso|nasi|mie|ayam|snack|jajan|boba|tea|teh/i],
  ["Transport", /gojek|grab|taxi|ojek|bensin|fuel|petrol|parkir|parking|tol|toll|train|kereta|mrt|bus/i],
  ["Bills", /listrik|electric|internet|wifi|pulsa|rent|kos|air|water|bpjs/i],
  ["Shopping", /shirt|baju|sepatu|shoes|shopee|tokopedia|belanja|groceries/i],
  ["Fun", /movie|film|netflix|spotify|game|concert|konser/i],
];

/**
 * A pocket imitation of Finnel's text capture. Plain rules, no model, nothing
 * leaves the page. Like the real one, it returns nothing rather than guess.
 */
export function readTransaction(text: string): Draft | null {
  const match = text.match(/(\d[\d.,]*)\s*(ribu|juta|mio|rb|jt|k|m)?\b/i);
  if (!match) return null;

  const unit = match[2]?.toLowerCase();
  // With a unit, a comma or dot is a decimal mark ("1,5jt"). Without one it
  // groups thousands ("35.000").
  const figure = unit
    ? Number(match[1].replace(",", ".").replace(/\.$/, ""))
    : Number(match[1].replace(/[.,]/g, ""));
  const amount = Math.round(figure * (unit ? UNITS[unit] : 1));
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const wallet = WALLETS.find((name) => new RegExp(`\\b${name}\\b`, "i").test(text)) ?? null;
  const kind = /transfer|pindah|top ?up/i.test(text)
    ? "Transfer"
    : /gaji|salary|masuk|bonus|refund|dibayar|paid me|received/i.test(text)
      ? "Income"
      : "Expense";
  const category =
    kind === "Transfer"
      ? "Between wallets"
      : kind === "Income"
        ? "Income"
        : CATEGORIES.find(([, words]) => words.test(text))?.[0] ?? "Uncategorised";

  const note = text
    .replace(match[0], " ")
    .replace(new RegExp(`\\b(from|to|with|via|into|pakai|pake|dari|ke|di)\\s+(${WALLETS.join("|")})\\b`, "gi"), " ")
    .replace(/\s+/g, " ")
    .trim();

  return { kind, amount, wallet, category, note: note || kind };
}

export const rupiah = (amount: number) => `Rp ${amount.toLocaleString("id-ID")}`;
