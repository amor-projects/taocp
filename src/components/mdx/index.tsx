import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { Bitsy } from "../bitsy";
import { BookRef } from "./book-ref";
import { Callout } from "./callout";
import { CodeBlock } from "./code-block";
import { CodeTabs, Tab } from "./code-tabs";
import { Exercise, Hint, Solution } from "./exercise";
import { Figure } from "./figure";
import { Back, Card, Flashcards, Front } from "./flashcards";
import { H2, H3, H4 } from "./headings";
import { Step, Stepper } from "./stepper";
import { Term } from "./term";
import { Tex } from "./tex";

function Anchor({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

/**
 * Everything an installment's MDX can use without importing.
 * (Typed loosely on purpose: several entries are async server components, which MDXComponents' types predate.)
 */
export const mdxComponents: Record<string, unknown> = {
  // markdown elements
  a: Anchor,
  h2: H2,
  h3: H3,
  h4: H4,
  pre: CodeBlock,
  table: Table,
  // teaching components
  Callout,
  Tex,
  CodeTabs,
  Tab,
  Exercise,
  Hint,
  Solution,
  Stepper,
  Step,
  Flashcards,
  Card,
  Front,
  Back,
  Term,
  BookRef,
  Figure,
  Bitsy,
};
