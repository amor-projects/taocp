// Enforces Conventional Commits, plus a "content" type for new/updated installments.
//   feat(ui): add flashcard shuffle
//   content(installment-02): write section on induction
import { readFileSync } from "node:fs";

const file = process.argv[2];
const firstLine = readFileSync(file, "utf8").split("\n")[0] ?? "";
const pattern =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert|content)(\([\w./-]+\))?!?: .{1,100}$/;

if (firstLine.startsWith("Merge ") || firstLine.startsWith("Revert ") || pattern.test(firstLine)) {
  process.exit(0);
}
console.error(
  `\nCommit message does not follow Conventional Commits:\n  "${firstLine}"\n\n` +
    "Expected:  type(scope): summary\n" +
    "Types:     feat fix docs style refactor perf test build ci chore revert content\n",
);
process.exit(1);
