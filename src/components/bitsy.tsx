"use client";

import {
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { MascotMood } from "@/lib/mascot-bus";
import styles from "./bitsy.module.css";
import { useSound } from "./sound-provider";

export type Mood = MascotMood;

interface BitsyProps {
  /** Rendered width in px; the height follows the artwork's proportions. */
  size?: number;
  mood?: Mood;
  /** Hops (and plays a sound) when pressed. */
  interactive?: boolean;
  /** Trigger an externally requested hop, such as a study milestone. */
  hop?: number;
  /** Pupils follow the pointer. */
  look?: boolean;
  /** Float gently up and down. */
  float?: boolean;
  /** Called after an interactive mascot is pressed. */
  onInteract?: () => void;
  /** Accessible label for the interactive button. */
  interactionLabel?: string;
  className?: string;
  /** Accessible name. Pass "" to mark the mascot as decorative. */
  label?: string;
}

const EYES = [
  { cx: 47, cy: 58 },
  { cx: 73, cy: 58 },
] as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function Bitsy({
  size = 120,
  mood = "idle",
  interactive = false,
  hop: externalHop = 0,
  look = false,
  float = true,
  onInteract,
  interactionLabel = "Pet Bitsy",
  className,
  label = "Bitsy, the companion's mascot",
}: BitsyProps) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const controls = useAnimationControls();
  const { play } = useSound();
  const id = useId();
  const cheerTimer = useRef<number | undefined>(undefined);
  const [blink, setBlink] = useState(false);
  const [cheer, setCheer] = useState(false);
  const shownMood: Mood = cheer ? "happy" : mood;

  useEffect(() => () => window.clearTimeout(cheerTimer.current), []);

  useEffect(() => {
    if (!externalHop || reduce) return;
    void controls.start({
      y: [0, -22, 0],
      scaleY: [1, 1.07, 0.92, 1],
      transition: { duration: 0.55, ease: "easeOut" },
    });
  }, [controls, externalHop, reduce]);

  // Random blinking.
  useEffect(() => {
    if (reduce || shownMood === "sleepy" || shownMood === "happy") return;
    let timeout: number;
    const schedule = () => {
      timeout = window.setTimeout(
        () => {
          setBlink(true);
          timeout = window.setTimeout(() => {
            setBlink(false);
            schedule();
          }, 130);
        },
        2200 + Math.random() * 3600,
      );
    };
    schedule();
    return () => window.clearTimeout(timeout);
  }, [reduce, shownMood]);

  // Pupils follow the pointer.
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const pupilX = useSpring(lookX, { stiffness: 220, damping: 22 });
  const pupilY = useSpring(lookY, { stiffness: 220, damping: 22 });
  useEffect(() => {
    if (!look || reduce) return;
    const onMove = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const dx = (event.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2);
      const dy = (event.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2);
      lookX.set(clamp(dx, -1, 1) * 3.4);
      lookY.set(clamp(dy, -1, 1) * 3);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [look, reduce, lookX, lookY]);

  const thinking = shownMood === "think";
  const eyesClosed = shownMood === "sleepy";
  const smiling = shownMood === "happy";

  const handlePress = () => {
    if (!interactive) return;
    play("success");
    setCheer(true);
    window.clearTimeout(cheerTimer.current);
    cheerTimer.current = window.setTimeout(() => setCheer(false), 1100);
    onInteract?.();
    if (!reduce) {
      void controls.start({
        y: [0, -22, 0],
        scaleY: [1, 1.07, 0.92, 1],
        transition: { duration: 0.55, ease: "easeOut" },
      });
    }
  };

  const decorative = label === "";
  const body = (
    <motion.svg
      ref={ref}
      viewBox="0 0 120 132"
      width={size}
      height={(size * 132) / 120}
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      animate={controls}
      style={{ overflow: "visible", transformOrigin: "50% 100%" }}
    >
      <ellipse className={styles.shadow} cx="60" cy="124" rx="31" ry="4.5" />

      <motion.g
        animate={float && !reduce ? { y: [0, -3.5, 0] } : undefined}
        transition={{ duration: 3.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        {/* antenna with a glowing bulb */}
        <path className={styles.stroke} d="M60 29 C60 20 64 14 70 11" />
        <motion.circle
          className={styles.bulb}
          cx="71"
          cy="9"
          r="6.5"
          animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />

        {/* feet */}
        <ellipse className={styles.limb} cx="44" cy="106" rx="11" ry="6.5" />
        <ellipse className={styles.limb} cx="76" cy="106" rx="11" ry="6.5" />

        {/* arms */}
        <motion.ellipse
          className={styles.limb}
          cx="22"
          cy="74"
          rx="7"
          ry="11"
          animate={
            shownMood === "wave" && !reduce ? { rotate: [0, -38, 0, -38, 0] } : { rotate: 0 }
          }
          transition={{
            duration: 1.2,
            repeat: shownMood === "wave" ? Number.POSITIVE_INFINITY : 0,
          }}
          style={{ transformBox: "fill-box", transformOrigin: "80% 20%" }}
        />
        <ellipse className={styles.limb} cx="98" cy="74" rx="7" ry="11" />

        {/* body */}
        <rect className={styles.body} x="24" y="28" width="72" height="78" rx="36" />
        <ellipse className={styles.belly} cx="60" cy="88" rx="22" ry="13" />
        <text className={styles.binary} x="60" y="93" textAnchor="middle">
          01
        </text>

        {/* eyes */}
        {EYES.map((eye, index) =>
          smiling ? (
            <path
              key={eye.cx}
              className={styles.stroke}
              d={`M${eye.cx - 9} ${eye.cy + 3} Q${eye.cx} ${eye.cy - 9} ${eye.cx + 9} ${eye.cy + 3}`}
            />
          ) : eyesClosed ? (
            <path
              key={eye.cx}
              className={styles.stroke}
              d={`M${eye.cx - 9} ${eye.cy} Q${eye.cx} ${eye.cy + 5} ${eye.cx + 9} ${eye.cy}`}
            />
          ) : (
            <motion.g
              key={eye.cx}
              animate={{ scaleY: blink ? 0.08 : 1 }}
              transition={{ duration: 0.07 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <clipPath id={`${id}-eye-${index}`}>
                <ellipse cx={eye.cx} cy={eye.cy} rx="9.5" ry="11" />
              </clipPath>
              <ellipse className={styles.eyeWhite} cx={eye.cx} cy={eye.cy} rx="9.5" ry="11" />
              <g clipPath={`url(#${id}-eye-${index})`}>
                <motion.g
                  style={thinking ? undefined : { x: pupilX, y: pupilY }}
                  animate={thinking ? { x: 3, y: -4 } : oopsOffset(shownMood)}
                >
                  <circle className={styles.pupil} cx={eye.cx} cy={eye.cy + 1} r="5.6" />
                  <circle className={styles.glint} cx={eye.cx + 1.8} cy={eye.cy - 1.6} r="1.7" />
                </motion.g>
              </g>
            </motion.g>
          ),
        )}

        {/* cheeks */}
        <circle className={styles.cheek} cx="37" cy="73" r="5.5" />
        <circle className={styles.cheek} cx="83" cy="73" r="5.5" />

        {/* mouth */}
        {smiling ? (
          <>
            <path className={styles.mouthOpen} d="M50 73 Q60 92 70 73 Z" />
            <ellipse className={styles.tongue} cx="60" cy="83" rx="5.2" ry="3.2" />
          </>
        ) : thinking ? (
          <circle className={styles.mouthOpen} cx="66" cy="79" r="3.2" />
        ) : shownMood === "oops" ? (
          <path className={styles.stroke} d="M49 81 Q54.5 74 60 81 T71 81" />
        ) : (
          <path className={styles.stroke} d="M51 76 Q60 84 69 76" />
        )}

        {/* mood extras */}
        {thinking && (
          <g className={styles.thought}>
            <circle cx="95" cy="32" r="2.4" />
            <circle cx="103" cy="22" r="3.4" />
            <circle cx="113" cy="9" r="4.6" />
          </g>
        )}
        {shownMood === "oops" && (
          <path className={styles.sweat} d="M90 40 q-5 8 0 11 q5 -3 0 -11z" />
        )}
        {shownMood === "sleepy" && (
          <text className={styles.zzz} x="96" y="26">
            z
          </text>
        )}
      </motion.g>
    </motion.svg>
  );

  if (!interactive) return body;
  return (
    <button
      type="button"
      className={styles.hit}
      onClick={handlePress}
      data-sound="off"
      aria-label={interactionLabel}
    >
      {body}
    </button>
  );
}

function oopsOffset(mood: Mood) {
  return mood === "oops" ? { x: 0, y: 3 } : { x: 0, y: 0 };
}
