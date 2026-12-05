import { afterEach, describe, expect, it, vi } from "vitest";
import { nextMascotPrompt } from "./mascot-prompts";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("mascot prompts", () => {
  it("returns a fresh humorous line when humor is selected", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);

    const first = nextMascotPrompt();
    const second = nextMascotPrompt(first.text);

    expect(first.mood).toBe("happy");
    expect(second.mood).toBe("happy");
    expect(second.text).not.toBe(first.text);
  });

  it("offers a reflective programming prompt outside the humor draw", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(0.99).mockReturnValueOnce(0);

    const prompt = nextMascotPrompt();

    expect(prompt.mood).toBe("think");
    expect(prompt.text).toContain("?");
  });
});
