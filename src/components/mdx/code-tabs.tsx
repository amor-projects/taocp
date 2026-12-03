import { Children, isValidElement, type ReactNode } from "react";
import { CodeTabsClient } from "./code-tabs-client";

interface TabProps {
  label: string;
  children?: ReactNode;
}

/** Marker component: <Tab label="C++"> … </Tab>. Only read by <CodeTabs>. */
export function Tab(_props: TabProps): null {
  return null;
}

/** Side-by-side alternatives, typically the same algorithm in MMIX and in C++. */
export function CodeTabs({ children }: { children?: ReactNode }) {
  const tabs = Children.toArray(children)
    .filter((child) => isValidElement<TabProps>(child))
    .map((child) => ({ label: child.props.label, content: child.props.children }));
  if (tabs.length === 0) return null;
  return <CodeTabsClient tabs={tabs} />;
}
