import Link from "next/link";
import { listInstallmentSlugs } from "@/lib/content";
import { INSTALLMENTS, WAVES } from "@/lib/roadmap";
import { SITE } from "@/lib/site";
import { Bitsy } from "./bitsy";
import { type DrawerWave, RoadmapDrawer } from "./roadmap-drawer";
import styles from "./site-header.module.css";
import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const ready = new Set(await listInstallmentSlugs());
  const waves: DrawerWave[] = WAVES.map((wave) => ({
    id: wave.id,
    title: wave.title,
    accent: wave.accent,
    items: INSTALLMENTS.filter((item) => item.wave === wave.id).map((item) => ({
      slug: item.slug,
      n: item.n,
      title: item.title,
      sections: item.sections,
      ready: ready.has(item.slug),
      optional: item.optional ?? false,
    })),
  }));

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={`${SITE.shortName}, home`}>
          <Bitsy size={40} label="" float={false} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>TAOCP</span>
            <span className={styles.brandSub}>playful companion</span>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <RoadmapDrawer waves={waves} />
          <Link
            href="/glossary"
            className={`btn ${styles.glossary}`}
            data-variant="ghost"
            data-size="sm"
          >
            Glossary
          </Link>
        </nav>
        <div className={styles.tools}>
          <SoundToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
