import { Children, isValidElement, type ReactNode } from "react";
import { FlashcardsClient } from "./flashcards-client";

interface SideProps {
  children?: ReactNode;
}
interface CardProps {
  children?: ReactNode;
}

/** Question side of a card. */
export function Front(_props: SideProps): null {
  return null;
}
/** Answer side of a card. */
export function Back(_props: SideProps): null {
  return null;
}
/** One flashcard: contains exactly one <Front> and one <Back>. Only read by <Flashcards>. */
export function Card(_props: CardProps): null {
  return null;
}

/**
 * A deck of flip cards for active recall.
 *   <Flashcards>
 *     <Card><Front>What is …?</Front><Back>…</Back></Card>
 *   </Flashcards>
 */
export function Flashcards({ children }: { children?: ReactNode }) {
  const cards = Children.toArray(children)
    .filter((child) => isValidElement<CardProps>(child))
    .map((card, position) => {
      const sides = Children.toArray(card.props.children).filter((child) =>
        isValidElement<SideProps>(child),
      );
      const front = sides.find((side) => isValidElement(side) && side.type === Front);
      const back = sides.find((side) => isValidElement(side) && side.type === Back);
      if (!isValidElement<SideProps>(front) || !isValidElement<SideProps>(back)) {
        throw new Error(`<Flashcards>: card ${position + 1} needs both <Front> and <Back>`);
      }
      return { id: `card-${position}`, front: front.props.children, back: back.props.children };
    });
  if (cards.length === 0) return null;
  return <FlashcardsClient cards={cards} />;
}
