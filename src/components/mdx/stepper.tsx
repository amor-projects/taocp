import { Children, isValidElement, type ReactNode } from "react";
import { StepperClient } from "./stepper-client";

interface StepProps {
  title: string;
  children?: ReactNode;
}

/** Marker component: <Step title="…"> … </Step>. Only read by <Stepper>. */
export function Step(_props: StepProps): null {
  return null;
}

interface StepperProps {
  /** Heading shown on the player, e.g. "Euclid's algorithm on 544 and 119". */
  title: string;
  children?: ReactNode;
}

/**
 * A step-through player for traces: each <Step> is a full MDX block (text, tables, math, code).
 * Learners can step, jump, or let it autoplay.
 */
export function Stepper({ title, children }: StepperProps) {
  const steps = Children.toArray(children)
    .filter((child) => isValidElement<StepProps>(child))
    .map((child) => ({ title: child.props.title, content: child.props.children }));
  if (steps.length === 0) return null;
  return <StepperClient title={title} steps={steps} />;
}
