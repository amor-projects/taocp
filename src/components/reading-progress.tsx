"use client";

import { motion, useScroll, useSpring } from "motion/react";
import styles from "./reading-progress.module.css";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  return (
    <div className={styles.track} aria-hidden="true">
      <motion.div className={styles.bar} style={{ scaleX }} />
    </div>
  );
}
