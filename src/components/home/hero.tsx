import Link from "next/link";
import { SITE } from "@/lib/site";
import { EuclidPlayground } from "./euclid-playground";
import styles from "./hero.module.css";

export function Hero({ firstReady }: { firstReady?: string }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker} style={{ "--i": 0 } as React.CSSProperties}>
            {SITE.tagline}
          </p>
          <h1 className={styles.title} style={{ "--i": 1 } as React.CSSProperties}>
            <span className={styles.pre}>The Art of</span>
            <span className={styles.main}>Computer Programming</span>
          </h1>
          <p className={styles.lede} style={{ "--i": 2 } as React.CSSProperties}>
            {SITE.description}
          </p>
          <div className={styles.actions} style={{ "--i": 3 } as React.CSSProperties}>
            {firstReady ? (
              <Link href={`/learn/${firstReady}`} className="btn">
                Start reading
              </Link>
            ) : (
              <a href="#roadmap" className="btn">
                See the roadmap
              </a>
            )}
            <a href="#how" className="btn" data-variant="ghost">
              How this works
            </a>
          </div>
        </div>
        <div className={styles.demo} style={{ "--i": 4 } as React.CSSProperties}>
          <EuclidPlayground />
        </div>
      </div>
    </section>
  );
}
