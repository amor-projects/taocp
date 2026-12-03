import { getWave, type Installment } from "@/lib/roadmap";
import { Bitsy } from "./bitsy";
import styles from "./installment-header.module.css";
import { BookRef } from "./mdx/book-ref";

interface InstallmentHeaderProps {
  installment: Installment;
  title: string;
  summary: string;
  readingMinutes: number;
  updated?: string;
}

export function InstallmentHeader({
  installment,
  title,
  summary,
  readingMinutes,
  updated,
}: InstallmentHeaderProps) {
  const wave = getWave(installment.wave);
  const [start, end] = installment.pages;
  return (
    <header className={styles.header} data-accent={wave.accent}>
      <div className={styles.text}>
        <p className={styles.kicker}>
          <span className={styles.number}>{installment.n}</span>
          <span>
            {wave.title}
            {installment.part && `, part ${installment.part}`}
          </span>
        </p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.chips}>
          <BookRef
            sec={installment.sections.replace(/^§/, "").replace(/, §/g, ", ")}
            p={`${start}-${end}`}
          />
          {installment.optional && (
            <span
              className="chip"
              data-tone="peach"
              title="Marked optional on a first reading in the book"
            >
              optional on first read
            </span>
          )}
          {installment.mmix && (
            <span
              className="chip"
              data-tone="mint"
              title="The book teaches MIX here; this installment teaches MMIX"
            >
              MMIX edition
            </span>
          )}
          <span className="chip">{readingMinutes} min read</span>
          {updated && <span className="chip">updated {updated}</span>}
        </div>
      </div>
      <Bitsy size={110} mood="wave" look className={styles.mascot} />
    </header>
  );
}
