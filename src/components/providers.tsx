"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SoundProvider } from "./sound-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>{children}</SoundProvider>
    </MotionConfig>
  );
}
