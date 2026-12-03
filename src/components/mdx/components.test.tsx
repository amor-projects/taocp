// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { SoundProvider } from "../sound-provider";
import { CodeTabsClient } from "./code-tabs-client";
import { FlashcardsClient } from "./flashcards-client";
import { Reveal } from "./reveal";
import { StepperClient } from "./stepper-client";

afterEach(cleanup);

const wrap = (node: React.ReactNode) => render(<SoundProvider>{node}</SoundProvider>);

describe("StepperClient", () => {
  const steps = [
    { title: "One", content: <p>first body</p> },
    { title: "Two", content: <p>second body</p> },
    { title: "Three", content: <p>third body</p> },
  ];

  it("starts at step 1 with the previous controls disabled", () => {
    wrap(<StepperClient title="Demo" steps={steps} />);
    expect(screen.getByText("Step 1 of 3")).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Previous step" }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect(screen.getByText("first body")).toBeTruthy();
  });

  it("steps forward/back, jumps, and disables at the ends", async () => {
    const user = userEvent.setup();
    wrap(<StepperClient title="Demo" steps={steps} />);
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(await screen.findByText("Step 2 of 3")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Last step" }));
    expect(await screen.findByText("Step 3 of 3")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Next step" }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    await user.click(screen.getByRole("button", { name: /Step 1: One/ }));
    expect(await screen.findByText("Step 1 of 3")).toBeTruthy();
  });

  it("responds to arrow keys", async () => {
    const user = userEvent.setup();
    wrap(<StepperClient title="Demo" steps={steps} />);
    screen.getByRole("button", { name: "Next step" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(await screen.findByText("Step 2 of 3")).toBeTruthy();
    await user.keyboard("{ArrowLeft}");
    expect(await screen.findByText("Step 1 of 3")).toBeTruthy();
  });
});

describe("CodeTabsClient", () => {
  const tabs = [
    { label: "MMIX", content: <p>mmix code</p> },
    { label: "C++", content: <p>cpp code</p> },
  ];

  it("shows one panel at a time and keeps both in the DOM", () => {
    wrap(<CodeTabsClient tabs={tabs} />);
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(panels).toHaveLength(2);
    expect(panels[0]?.hasAttribute("hidden")).toBe(false);
    expect(panels[1]?.hasAttribute("hidden")).toBe(true);
  });

  it("switches on click and with arrow keys (roving tabindex)", async () => {
    const user = userEvent.setup();
    wrap(<CodeTabsClient tabs={tabs} />);
    await user.click(screen.getByRole("tab", { name: "C++" }));
    expect(screen.getByRole("tab", { name: "C++" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tab", { name: "MMIX" }).getAttribute("tabindex")).toBe("-1");
    fireEvent.keyDown(screen.getByRole("tab", { name: "C++" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "MMIX" }).getAttribute("aria-selected")).toBe("true");
  });
});

describe("Reveal", () => {
  it("keeps its content hidden until asked, then toggles", async () => {
    const user = userEvent.setup();
    wrap(
      <Reveal kind="solution" label="Show the solution">
        <p>the answer</p>
      </Reveal>,
    );
    const button = screen.getByRole("button", { name: /Show the solution/ });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("the answer")).toBeNull();
    await user.click(button);
    expect(screen.getByText("the answer")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /Hide the solution/ }).getAttribute("aria-expanded"),
    ).toBe("true");
  });
});

describe("FlashcardsClient", () => {
  const cards = [
    { id: "a", front: <p>Q1</p>, back: <p>A1</p> },
    { id: "b", front: <p>Q2</p>, back: <p>A2</p> },
  ];

  it("only enables Got it / Again after flipping, and tracks the score", async () => {
    const user = userEvent.setup();
    wrap(<FlashcardsClient cards={cards} />);
    const gotIt = screen.getByRole("button", { name: /Got it/ }) as HTMLButtonElement;
    expect(gotIt.disabled).toBe(true);
    await user.click(screen.getByRole("button", { name: /Showing the question/ }));
    expect(gotIt.disabled).toBe(false);
    await user.click(gotIt);
    expect(screen.getByText("Card 2 of 2")).toBeTruthy();
    expect(screen.getByText(/1\/2 known/)).toBeTruthy();
  });

  it("offers to start over once every card has a verdict", async () => {
    const user = userEvent.setup();
    wrap(<FlashcardsClient cards={cards} />);
    for (let i = 0; i < 2; i++) {
      await user.click(screen.getByRole("button", { name: /Showing the question/ }));
      await user.click(screen.getByRole("button", { name: /Got it/ }));
    }
    expect(screen.getByRole("button", { name: /Start over/ })).toBeTruthy();
  });
});
