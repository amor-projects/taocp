import type { ReactNode } from "react";
import { getTerm } from "@/content/glossary";
import { TermClient } from "./term-client";

/** <Term id="algorithm">algorithm</Term>: a glossary term with a hover/focus card. */
export function Term({ id, children }: { id: string; children?: ReactNode }) {
  const entry = getTerm(id);
  if (!entry)
    throw new Error(`<Term id="${id}">: no such glossary entry (src/content/glossary.ts)`);
  return (
    <TermClient id={id} term={entry.term} short={entry.short}>
      {children ?? entry.term}
    </TermClient>
  );
}
