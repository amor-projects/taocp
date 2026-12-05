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
  {
    id: "computational-method",
    term: "computational method",
    short:
      "Like an algorithm, but possibly without finiteness. Formally: states, inputs, outputs and a rule.",
    definition:
      "A procedure with every feature of an algorithm except possibly finiteness. Formally, a quadruple made of a set of states, a subset of inputs, a subset of outputs, and a rule that sends each state to the next and leaves every output state unchanged. An algorithm is a computational method whose computation always terminates.",
    since: 1,
    related: ["algorithm", "finiteness"],
  },
  {
    id: "replacement",
    term: "replacement (assignment)",
    short:
      "Compute the right-hand side with the current values, then store it in the variable on the left.",
    definition:
      "The basic action written with a left arrow in the book: evaluate the right-hand side using the current values of the variables, then store the result in the variable on the left, discarding its old value. Replacements in a sequence happen in the order written, each seeing the effect of the previous ones. It is an action, not a test for equality.",
    since: 1,
    related: ["algorithm"],
  },
  {
    id: "program",
    term: "program",
    short:
      "A computational method expressed in a computer language, where every statement has a definite meaning.",
    definition:
      "The expression of a computational method in a computer language, a language in which every statement has a definite meaning. One algorithm can have many programs, in different languages and for different machines.",
    since: 1,
    related: ["algorithm", "computational-method"],
  },
  {
    id: "analysis-of-algorithms",
    term: "analysis of algorithms",
    short:
      "Determining an algorithm's quantitative behaviour, such as how many times each step runs.",
    definition:
      "The study of how an algorithm performs: for instance, how many times each of its steps is executed, in the worst case or on average. The book's first example is the average number of times step E1 of Euclid's algorithm runs. It is distinct from the theory of algorithms, which asks whether effective algorithms exist at all for computing particular quantities.",
    since: 1,
    related: ["algorithm", "euclids-algorithm"],
  },
  {
    id: "loop-invariant",
    term: "loop invariant",
    short:
      "A property that holds every time a loop begins a new pass; used to prove an algorithm correct.",
    definition:
      "A statement about an algorithm's variables that is true each time execution reaches a given point in a loop. For Euclid's algorithm it is: the set of common divisors of m and n never changes. Proving that such a property holds, together with a measure that strictly decreases, is the usual way to show an algorithm is correct and terminates. Section 1.2.1 develops this with induction.",
    since: 1,
    related: ["euclids-algorithm", "mathematical-induction"],
  },
];

export function getTerm(id: string): GlossaryEntry | undefined {
  return GLOSSARY.find((entry) => entry.id === id);
}
