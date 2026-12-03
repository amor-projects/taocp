"use client";

import { Bitsy } from "@/components/bitsy";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="container"
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "1rem",
        padding: "5rem 0 3rem",
        textAlign: "center",
      }}
    >
      <Bitsy size={150} mood="oops" look />
      <h1 style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)", fontWeight: 700 }}>
        Something went wrong
      </h1>
      <p style={{ maxWidth: "40ch", color: "var(--ink-2)", fontSize: "1.15rem" }}>
        Bitsy tripped over a wire. Try again, and if it keeps happening, reload the page.
      </p>
      <button type="button" className="btn" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
