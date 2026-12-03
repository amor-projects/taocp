import type { PageRange } from "./pages";

export type Accent = "sun" | "sky" | "mint" | "peach" | "coral" | "leaf";

export interface Wave {
  id: string;
  title: string;
  blurb: string;
  accent: Accent;
}

export const WAVES = [
  {
    id: "warmup",
    title: "Warm-up",
    blurb: "What counts as an algorithm, and how to read the book's notation.",
    accent: "sun",
  },
  {
    id: "math",
    title: "The math toolkit",
    blurb: "Induction, sums, binomials, generating functions, and a first real analysis.",
    accent: "sky",
  },
  {
    id: "machine",
    title: "The machine",
    blurb: "A small computer (MMIX) so that every cost is a real number, not a guess.",
    accent: "mint",
  },
  {
    id: "techniques",
    title: "Programming techniques",
    blurb: "Subroutines, coroutines, interpreters and input/output.",
    accent: "peach",
  },
  {
    id: "structures",
    title: "Data structures",
    blurb: "Lists, trees, multilinked structures and the memory underneath them.",
    accent: "coral",
  },
] as const satisfies readonly Wave[];

export type WaveId = (typeof WAVES)[number]["id"];

export interface Installment {
  /** 1-based position in the study order. */
  n: number;
  slug: string;
  wave: WaveId;
  title: string;
  /** Book sections covered, e.g. "§1.2.6". */
  sections: string;
  /** Printed page range in the book (see lib/pages.ts). Split installments share their range. */
  pages: PageRange;
  /** "1 of 2" for installments that split one long section. */
  part?: string;
  /** Marked with a star (optional on first reading) in the book. */
  optional?: boolean;
  /** The book covers the MIX computer here; this companion teaches the MMIX equivalent. */
  mmix?: boolean;
  summary: string;
}

export const INSTALLMENTS: readonly Installment[] = [
  {
    n: 1,
    slug: "01-algorithms",
    wave: "warmup",
    title: "What is an algorithm?",
    sections: "§1.1",
    pages: [1, 9],
    summary:
      "Euclid's algorithm, the five properties of an algorithm, and how to read the book's notation.",
  },
  {
    n: 2,
    slug: "02-induction",
    wave: "math",
    title: "Mathematical induction",
    sections: "§1.2.1",
    pages: [10, 20],
    summary: "Proving things about every n, and proving that an algorithm is correct.",
  },
  {
    n: 3,
    slug: "03-powers-logs-sums",
    wave: "math",
    title: "Powers, logarithms, sums and products",
    sections: "§1.2.2–1.2.3",
    pages: [21, 38],
    summary: "The working vocabulary for counting what a program does.",
  },
  {
    n: 4,
    slug: "04-integer-functions-permutations",
    wave: "math",
    title: "Integer functions, number theory, permutations",
    sections: "§1.2.4–1.2.5",
    pages: [39, 51],
    summary: "Floor and ceiling, mod and gcd, factorials and permutations.",
  },
  {
    n: 5,
    slug: "05-binomial-coefficients-1",
    wave: "math",
    title: "Binomial coefficients, part 1",
    sections: "§1.2.6",
    pages: [52, 74],
    part: "1 of 2",
    summary: "Counting subsets, Pascal's triangle, and the first batch of identities.",
  },
  {
    n: 6,
    slug: "06-binomial-coefficients-2",
    wave: "math",
    title: "Binomial coefficients, part 2",
    sections: "§1.2.6",
    pages: [52, 74],
    part: "2 of 2",
    summary: "The harder identities, and how to find new ones yourself.",
  },
  {
    n: 7,
    slug: "07-harmonic-fibonacci",
    wave: "math",
    title: "Harmonic and Fibonacci numbers",
    sections: "§1.2.7–1.2.8",
    pages: [75, 86],
    summary: "Two sequences that keep turning up in the analysis of algorithms.",
  },
  {
    n: 8,
    slug: "08-generating-functions",
    wave: "math",
    title: "Generating functions",
    sections: "§1.2.9",
    pages: [87, 95],
    summary: "Turning a sequence into a function so algebra can do the counting.",
  },
  {
    n: 9,
    slug: "09-analysis-of-an-algorithm",
    wave: "math",
    title: "Analysis of an algorithm",
    sections: "§1.2.10",
    pages: [96, 106],
    summary: "The toolkit pays off: a complete average-case analysis of a small algorithm.",
  },
  {
    n: 10,
    slug: "10-asymptotics",
    wave: "math",
    title: "Asymptotic representations",
    sections: "§1.2.11",
    pages: [107, 123],
    optional: true,
    summary: "O-notation, Euler's summation formula, and some asymptotic calculations.",
  },
  {
    n: 11,
    slug: "11-the-machine-mmix",
    wave: "machine",
    title: "MMIX: the machine",
    sections: "§1.3.1",
    pages: [124, 143],
    mmix: true,
    summary: "Registers, memory and instructions of the computer our programs run on.",
  },
  {
    n: 12,
    slug: "12-mmix-assembly",
    wave: "machine",
    title: "MMIX assembly language",
    sections: "§1.3.2",
    pages: [144, 163],
    mmix: true,
    summary: "Writing, assembling and running real programs.",
  },
  {
    n: 13,
    slug: "13-permutations-in-mmix",
    wave: "machine",
    title: "Permutations in MMIX",
    sections: "§1.3.3",
    pages: [164, 185],
    mmix: true,
    summary: "A first substantial application: multiplying and inverting permutations.",
  },
  {
    n: 14,
    slug: "14-subroutines-coroutines",
    wave: "techniques",
    title: "Subroutines and coroutines",
    sections: "§1.4.1–1.4.2",
    pages: [186, 199],
    summary: "Two ways to split a program into cooperating pieces.",
  },
  {
    n: 15,
    slug: "15-interpretive-routines",
    wave: "techniques",
    title: "Interpretive routines",
    sections: "§1.4.3",
    pages: [200, 214],
    summary: "Programs that run other programs: simulators and tracers.",
  },
  {
    n: 16,
    slug: "16-io-and-history",
    wave: "techniques",
    title: "Input, output and history",
    sections: "§1.4.4–1.4.5",
    pages: [215, 231],
    summary: "Buffering, and where these ideas came from.",
  },
  {
    n: 17,
    slug: "17-stacks-queues-deques",
    wave: "structures",
    title: "Stacks, queues and deques",
    sections: "§2.1, §2.2.1",
    pages: [232, 243],
    summary: "Information structures, and the three simplest linear lists.",
  },
  {
    n: 18,
    slug: "18-sequential-allocation",
    wave: "structures",
    title: "Sequential allocation",
    sections: "§2.2.2",
    pages: [244, 253],
    summary: "Keeping lists in consecutive memory, and what happens when they grow.",
  },
  {
    n: 19,
    slug: "19-linked-allocation-1",
    wave: "structures",
    title: "Linked allocation, part 1",
    sections: "§2.2.3",
    pages: [254, 272],
    part: "1 of 2",
    summary: "Lists made of nodes and pointers.",
  },
  {
    n: 20,
    slug: "20-linked-allocation-2",
    wave: "structures",
    title: "Linked allocation, part 2",
    sections: "§2.2.3",
    pages: [254, 272],
    part: "2 of 2",
    summary: "Putting linked lists to work.",
  },
  {
    n: 21,
    slug: "21-circular-lists",
    wave: "structures",
    title: "Circular lists",
    sections: "§2.2.4",
    pages: [273, 279],
    summary: "Lists that loop back on themselves.",
  },
  {
    n: 22,
    slug: "22-doubly-linked-lists",
    wave: "structures",
    title: "Doubly linked lists",
    sections: "§2.2.5",
    pages: [280, 297],
    summary: "Pointers in both directions.",
  },
  {
    n: 23,
    slug: "23-arrays-orthogonal-lists",
    wave: "structures",
    title: "Arrays and orthogonal lists",
    sections: "§2.2.6",
    pages: [298, 307],
    summary: "Multidimensional data, sparse and dense.",
  },
  {
    n: 24,
    slug: "24-trees-traversal",
    wave: "structures",
    title: "Trees and traversing binary trees",
    sections: "§2.3, §2.3.1",
    pages: [308, 333],
    summary: "What a tree is, and the ways to walk through one.",
  },
  {
    n: 25,
    slug: "25-binary-tree-representation",
    wave: "structures",
    title: "Binary tree representation of trees",
    sections: "§2.3.2",
    pages: [334, 347],
    summary: "Storing any tree as a binary tree.",
  },
  {
    n: 26,
    slug: "26-other-tree-representations",
    wave: "structures",
    title: "Other representations of trees",
    sections: "§2.3.3",
    pages: [348, 361],
    summary: "Alternative layouts and what each one is good at.",
  },
  {
    n: 27,
    slug: "27-tree-math-1",
    wave: "structures",
    title: "Mathematical properties of trees, part 1",
    sections: "§2.3.4.1–2.3.4.2",
    pages: [362, 381],
    summary: "Free trees and oriented trees.",
  },
  {
    n: 28,
    slug: "28-tree-math-2",
    wave: "structures",
    title: "Mathematical properties of trees, part 2",
    sections: "§2.3.4.3–2.3.4.6",
    pages: [382, 407],
    optional: true,
    summary: "The infinity lemma, enumeration of trees, path length.",
  },
  {
    n: 29,
    slug: "29-lists-garbage-collection",
    wave: "structures",
    title: "Lists and garbage collection",
    sections: "§2.3.5",
    pages: [408, 423],
    summary: "General lists, and reclaiming memory nobody can reach.",
  },
  {
    n: 30,
    slug: "30-multilinked-structures",
    wave: "structures",
    title: "Multilinked structures",
    sections: "§2.4",
    pages: [424, 434],
    summary: "Nodes that belong to several lists at once.",
  },
  {
    n: 31,
    slug: "31-dynamic-storage-allocation",
    wave: "structures",
    title: "Dynamic storage allocation",
    sections: "§2.5, §2.6",
    pages: [435, 465],
    summary: "How a memory manager hands out and takes back blocks.",
  },
];

export function getInstallment(slug: string): Installment | undefined {
  return INSTALLMENTS.find((item) => item.slug === slug);
}

export function getNeighbours(slug: string): { prev?: Installment; next?: Installment } {
  const index = INSTALLMENTS.findIndex((item) => item.slug === slug);
  if (index === -1) return {};
  return { prev: INSTALLMENTS[index - 1], next: INSTALLMENTS[index + 1] };
}

export function groupByWave(
  items: readonly Installment[] = INSTALLMENTS,
): Array<{ wave: Wave; items: Installment[] }> {
  return WAVES.map((wave) => ({ wave, items: items.filter((item) => item.wave === wave.id) }));
}

export function getWave(id: WaveId): Wave {
  const wave = WAVES.find((w) => w.id === id);
  if (!wave) throw new Error(`Unknown wave: ${id}`);
  return wave;
}

/** "Chapter 1" or "Chapter 2", derived from the section numbers ("§1.2.6" → 1). */
export function chapterOf(item: Installment): 1 | 2 {
  const match = /§(\d)/.exec(item.sections);
  return match?.[1] === "2" ? 2 : 1;
}
