// Installs git hooks via Lefthook, but only inside a git checkout.
// Keeps "pnpm install" working in a fresh unzip / CI / Vercel (where hooks are pointless).
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

if (process.env.CI || process.env.VERCEL || !existsSync(".git")) {
  console.log(
    "[prepare] No git checkout (or CI): skipping lefthook install. Run `git init && pnpm prepare` to enable hooks.",
  );
  process.exit(0);
}
const result = spawnSync("pnpm", ["exec", "lefthook", "install"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
process.exit(result.status ?? 0);
