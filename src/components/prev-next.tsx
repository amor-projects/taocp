import Link from "next/link";
import { cx } from "@/lib/cx";
import type { Installment } from "@/lib/roadmap";
import { Icons } from "./icons";
import styles from "./prev-next.module.css";

interface PrevNextProps {
  prev?: Installment;
  next?: Installment;
  ready: ReadonlySet<string>;
}

function Slot({ item, dir, ready }: { item?: Installment; dir: "prev" | "next"; ready: boolean }) {
  if (!item) return <span />;
  const body = (
    <>
      {dir === "prev" && <Icons.prev className={styles.arrow} />}
      <span className={styles.text}>
        <span className={styles.kicker}>{dir === "prev" ? "Previous" : "Next"}</span>
        <span className={styles.title}>{item.title}</span>
        <span className={styles.meta}>
          {ready ? item.sections : `${item.sections}, coming soon`}
        </span>
      </span>
      {dir === "next" && <Icons.next className={styles.arrow} />}
    </>
  );
  const className = cx(styles.slot, dir === "next" && styles.next);
  return ready ? (
    <Link href={`/learn/${item.slug}`} className={className}>
      {body}
    </Link>
  ) : (
    <span className={className} data-disabled="true">
      {body}
    </span>
  );
}

export function PrevNext({ prev, next, ready }: PrevNextProps) {
  return (
    <nav className={styles.nav} aria-label="Previous and next installment">
      <Slot item={prev} dir="prev" ready={prev ? ready.has(prev.slug) : false} />
      <Slot item={next} dir="next" ready={next ? ready.has(next.slug) : false} />
    </nav>
  );
}
