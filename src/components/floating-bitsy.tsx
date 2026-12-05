"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MascotMood } from "@/lib/mascot-bus";
import { onMascot } from "@/lib/mascot-bus";
import { nextMascotPrompt } from "@/lib/mascot-prompts";
import { Bitsy } from "./bitsy";
import styles from "./floating-bitsy.module.css";

export function FloatingBitsy() {
  const pathname = usePathname();
  const [mood, setMood] = useState<MascotMood>("idle");
  const [say, setSay] = useState<string | null>(null);
  const [hop, setHop] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const previousPrompt = useRef<string | undefined>(undefined);

  const react = useCallback(
    (nextMood: MascotMood, text: string | null, ms: number, shouldHop = true) => {
      window.clearTimeout(timer.current);
      setMood(nextMood);
      setSay(text);
      if (shouldHop) setHop((value) => value + 1);
      timer.current = window.setTimeout(() => {
        setMood("idle");
        setSay(null);
      }, ms);
    },
    [],
  );

  useEffect(
    () => onMascot((event) => react(event.mood, event.say ?? null, event.ms ?? 2400)),
    [react],
  );
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (pathname === "/") return null;

  return (
    <div className={styles.floating}>
      <AnimatePresence>
        {say && (
          <motion.div
            key={say}
            className={styles.bubble}
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
          >
            {say}
          </motion.div>
        )}
      </AnimatePresence>
      <Bitsy
        mood={mood}
        look
        interactive
        interactionLabel="Ask Bitsy for an insight or a laugh"
        onInteract={() => {
          const prompt = nextMascotPrompt(previousPrompt.current);
          previousPrompt.current = prompt.text;
          react(prompt.mood, prompt.text, 5200, false);
        }}
        hop={hop}
        className={styles.mascot}
        size={80}
        float={false}
      />
    </div>
  );
}
