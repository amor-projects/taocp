/**
 * Exercise ratings follow the scale Knuth uses in the book (00–50, optional M / HM prefix).
 * Our exercises are original, but they reuse the scale so difficulty means the same thing.
 */
export interface Rating {
  prefix: "" | "M" | "HM";
  level: number;
  tier: "immediate" | "simple" | "medium" | "hard" | "project" | "research";
  label: string;
  tone: "mint" | "sky" | "peach" | "coral";
}

const TIERS = [
  { min: 50, tier: "research", label: "Research problem", tone: "coral" },
  { min: 40, tier: "project", label: "Term project", tone: "coral" },
  { min: 30, tier: "hard", label: "Moderately hard", tone: "peach" },
  { min: 20, tier: "medium", label: "Medium", tone: "sky" },
  { min: 10, tier: "simple", label: "Simple", tone: "mint" },
  { min: 0, tier: "immediate", label: "Immediate", tone: "mint" },
] as const;

export function parseRating(input: string): Rating | null {
  const match = /^\s*(HM|M)?\s*(\d{1,2})\s*$/.exec(input.toUpperCase());
  if (!match) return null;
  const level = Number(match[2]);
  if (level > 50) return null;
  const tier = TIERS.find((t) => level >= t.min);
  if (!tier) return null;
  return {
    prefix: (match[1] as "M" | "HM" | undefined) ?? "",
    level,
    tier: tier.tier,
    label: tier.label,
    tone: tier.tone,
  };
}
