import Link from "next/link";
import { Bitsy } from "@/components/bitsy";

export default function NotFound() {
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
      <Bitsy size={150} mood="oops" look interactive />
      <h1 style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)", fontWeight: 700 }}>
        That page isn't here (yet)
      </h1>
      <p style={{ maxWidth: "40ch", color: "var(--ink-2)", fontSize: "1.15rem" }}>
        Bitsy looked everywhere. The installment may not be written yet, or the link has a typo.
      </p>
      <Link href="/#roadmap" className="btn">
        Back to the roadmap
      </Link>
    </div>
  );
}
