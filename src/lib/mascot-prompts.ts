import type { MascotMood } from "./mascot-bus";

export interface MascotPrompt {
  text: string;
  mood: Extract<MascotMood, "think" | "happy">;
}

const INSIGHTS = [
  "What is the smallest example that would make this claim fail?",
  "Which detail would you need to preserve to reconstruct the whole computation?",
  "Can you describe the algorithm's central idea before looking at its notation?",
  "What does this representation make easy to see—and what does it hide?",
  "If two methods give the same answer, how would you compare the work they do?",
  "What invariant could connect the start of this computation to its finish?",
  "Which assumption is quietly doing the most work in this argument?",
  "How would you explain this idea using a tiny input you can trace by hand?",
  "What would change if the input arrived in a different order?",
  "Can you find a counterexample before trying to prove the general case?",
  "Which part is mathematics, and which part is a choice of notation?",
  "What useful question does this model let us ask that was hard to ask before?",
  "How could you check the result independently of the method that produced it?",
  "What does the algorithm gain, and what does it spend to get that gain?",
  "Which step would you ask a skeptical reader to verify first?",
  "Could the same idea be expressed with fewer moving parts?",
];

const HUMOR = [
  "I tried to read all of TAOCP at once. My stack overflowed.",
  "Knuth's notation is so precise, even my confusion has a subscript.",
  "I asked MIX for a break. It said it was already mixed up.",
  "My favorite proof is the one that ends with Q.E.D. and a snack.",
];

export function nextMascotPrompt(previous?: string): MascotPrompt {
  const isHumor = Math.random() < 0.18;
  const pool = isHumor ? HUMOR : INSIGHTS;
  const choices = pool.filter((prompt) => prompt !== previous);
  const index = Math.floor(Math.random() * choices.length);
  const text = choices[index] ?? pool[0] ?? "What would you try next?";

  return { text, mood: isHumor ? "happy" : "think" };
}
