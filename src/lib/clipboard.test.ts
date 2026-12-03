// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { textToCopy } from "./clipboard";

describe("textToCopy", () => {
  it("prefers data-copy (used for LaTeX)", () => {
    document.body.innerHTML =
      '<div data-copyable data-copy="\\frac{a}{b}"><button id="b">Copy</button></div>';
    expect(textToCopy(document.querySelector("#b") as Element)).toBe("\\frac{a}{b}");
  });

  it("falls back to the code text without the trailing newline (line numbers are CSS, not text)", () => {
    document.body.innerHTML =
      '<figure data-copyable><button id="b">Copy</button><pre><code><span class="line">a = 1</span>\n<span class="line">b = 2</span>\n</code></pre></figure>';
    expect(textToCopy(document.querySelector("#b") as Element)).toBe("a = 1\nb = 2");
  });

  it("returns null outside any copyable region", () => {
    document.body.innerHTML = '<button id="b">Copy</button>';
    expect(textToCopy(document.querySelector("#b") as Element)).toBeNull();
  });
});
