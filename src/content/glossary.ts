/**
 * The cumulative glossary. Each installment adds the terms it introduces.
 * `short` is a one-sentence version used in hover cards; `definition` is the fuller entry.
 * Reference a term in MDX with <Term id="algorithm">algorithm</Term>.
 */
export interface GlossaryEntry {
  id: string;
  term: string;
  short: string;
  definition: string;
  /** The installment (by number) where the term is introduced. */
  since: number;
  /** Other glossary ids worth reading next. */
  related?: readonly string[];
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: "algorithm",
    term: "algorithm",
    short:
      "A finite set of rules giving a sequence of operations that solves a particular type of problem.",
    definition:
      "A finite set of rules that specifies a sequence of operations for solving a particular type of problem. Knuth requires five features of an algorithm: finiteness, definiteness, input, output and effectiveness.",
    since: 1,
    related: ["finiteness", "definiteness", "effectiveness", "euclids-algorithm"],
  },
  {
    id: "finiteness",
    term: "finiteness",
    short: "An algorithm must always stop after a finite number of steps.",
    definition:
      "One of the five features of an algorithm: for every input, it terminates after finitely many steps. A procedure that might run forever is a computational method, but not an algorithm in Knuth's sense.",
    since: 1,
    related: ["algorithm"],
  },
  {
    id: "definiteness",
    term: "definiteness",
    short: "Every step must be stated precisely and unambiguously.",
    definition:
      "One of the five features of an algorithm: each step is precisely defined, so that two readers following the same instructions on the same input perform the same actions.",
    since: 1,
    related: ["algorithm"],
  },
  {
    id: "effectiveness",
    term: "effectiveness",
    short: "Every operation must be basic enough to be carried out exactly in finite time.",
    definition:
      "One of the five features of an algorithm: its operations are basic enough that a person could, in principle, carry each one out exactly, with pencil and paper, in a finite amount of time.",
    since: 1,
    related: ["algorithm"],
  },
  {
    id: "gcd",
    term: "greatest common divisor (gcd)",
    short: "The largest positive integer that divides both numbers.",
    definition:
      "For positive integers m and n, the largest positive integer that divides both of them, written gcd(m, n). Euclid's algorithm computes it.",
    since: 1,
    related: ["euclids-algorithm"],
  },
  {
    id: "euclids-algorithm",
    term: "Euclid's algorithm",
    short: "Finds gcd(m, n) by replacing (m, n) with (n, m mod n) until the second number is 0.",
    definition:
      "A method for finding the greatest common divisor of two positive integers: divide m by n, and if the remainder r is zero the answer is n; otherwise replace m by n and n by r and repeat. It is the book's first example of an algorithm.",
    since: 1,
    related: ["gcd", "algorithm"],
  },
  {
    id: "mathematical-induction",
    term: "mathematical induction",
    short: "Prove a statement for all n by proving a base case and a step from n to n + 1.",
    definition:
      "A proof technique for statements about every integer n at or above some starting value: show the statement holds for the starting value (the base case), and show that if it holds for n then it holds for n + 1 (the inductive step).",
    since: 2,
  },
  {
    id: "mix",
    term: "MIX",
    short: "The hypothetical computer used for the programs in this edition of the book.",
    definition:
      "The imaginary computer Knuth uses to write and analyse programs in this edition of Volume 1. This companion teaches MMIX instead, and notes where the book's MIX details differ.",
    since: 11,
    related: ["mmix"],
  },
  {
    id: "mmix",
    term: "MMIX",
    short: "Knuth's 64-bit RISC computer, the machine our programs run on.",
    definition:
      "Knuth's modern replacement for MIX: a 64-bit RISC computer with 256 general registers. Described in Knuth's separate MMIX material rather than in the printed Third Edition of Volume 1.",
    since: 11,
    related: ["mmixal", "mix"],
  },
  {
    id: "mmixal",
    term: "MMIXAL",
    short: "The assembly language for MMIX.",
    definition:
      "The assembly language of MMIX: each line is an optional label, an opcode, operands and a free-form comment. An assembler translates it into the machine's numeric instructions.",
    since: 12,
    related: ["mmix"],
  },
];

export function getTerm(id: string): GlossaryEntry | undefined {
  return GLOSSARY.find((entry) => entry.id === id);
}
