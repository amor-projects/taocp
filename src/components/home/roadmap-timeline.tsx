import { listInstallmentSlugs } from "@/lib/content";
import { groupByWave } from "@/lib/roadmap";
import { InstallmentStop } from "./installment-stop";
import styles from "./roadmap-timeline.module.css";

export async function RoadmapTimeline() {
  const ready = new Set(await listInstallmentSlugs());
  const groups = groupByWave();
  return (
    <section id="roadmap" className={`container ${styles.section}`} aria-labelledby="roadmap-title">
      <h2 className={styles.heading} id="roadmap-title">
        The roadmap
      </h2>
      <p className={styles.intro}>
        {groups.reduce((total, g) => total + g.items.length, 0)} installments in a sensible study
        order. Each one covers a slice of the book, and you can mark it finished when you get there.
      </p>
      <div className={styles.waves}>
        {groups.map(({ wave, items }) => (
          <section
            key={wave.id}
            className={styles.wave}
            data-accent={wave.accent}
            aria-labelledby={`wave-${wave.id}`}
          >
            <header className={styles.waveHead}>
              <h3 className={styles.waveTitle} id={`wave-${wave.id}`}>
                {wave.title}
              </h3>
              <p className={styles.waveBlurb}>{wave.blurb}</p>
            </header>
            <ol className={styles.list}>
              {items.map((item) => (
                <li key={item.slug}>
                  <InstallmentStop item={item} ready={ready.has(item.slug)} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
