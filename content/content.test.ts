import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { describe, expect, it } from "vitest";
import { CALLOUT_KINDS } from "@/components/mdx/callout";
import { getTerm } from "@/content/glossary";
import { listInstallmentSlugs, loadInstallment, loadPage } from "@/lib/content";
import { installmentFrontmatter, pageFrontmatter } from "@/lib/frontmatter";
import { parsePageRange } from "@/lib/pages";
import { parseRating } from "@/lib/rating";
import { getInstallment, INSTALLMENTS } from "@/lib/roadmap";

const root = path.join(process.cwd(), "content");
const files = (dir: string) =>
  readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => ({ dir, name: f.replace(/\.mdx$/, ""), file: path.join(root, dir, f) }));
const all = [...files("pages"), ...files("installments")];

/** Source with fenced code removed (so examples in code don't count as real usage). */
const proseOf = (source: string) =>
  source.replace(/```[\s\S]*?```/g, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const fencesOf = (source: string) =>
  [...source.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((m) => m[1] ?? "");

describe("content files", () => {
  it("finds the style guide and the template", () => {
    expect(all.map((f) => f.name)).toEqual(expect.arrayContaining(["style-guide", "_template"]));
  });

  describe.each(all)("$dir/$name.mdx", ({ dir, name, file }) => {
    const raw = readFileSync(file, "utf8");
    const { data, content } = matter(raw);
    const prose = proseOf(content);

    it("has valid frontmatter", () => {
      const schema = dir === "pages" ? pageFrontmatter : installmentFrontmatter;
      expect(schema.safeParse(data).error?.message).toBeUndefined();
    });

    it("has no imports or exports (components come from the shared map)", () => {
      expect(prose).not.toMatch(/^\s*(import|export)\s/m);
    });

    it("only references glossary terms that exist", () => {
      for (const m of prose.matchAll(/<Term\s+id="([^"]+)"/g)) {
        expect(getTerm(m[1] as string), `unknown <Term id="${m[1]}">`).toBeDefined();
      }
    });

    it("uses valid callout types", () => {
      for (const m of prose.matchAll(/<Callout\b[^>]*\btype="([^"]+)"/g)) {
        expect(Object.keys(CALLOUT_KINDS), `unknown callout type "${m[1]}"`).toContain(m[1]);
      }
    });

    it("has parseable page references and ratings", () => {
      for (const m of prose.matchAll(/<(?:BookRef|Callout)\b[^>]*\bp="([^"]+)"/g)) {
        expect(parsePageRange(m[1] as string), `bad page "${m[1]}"`).not.toBeNull();
      }
      for (const m of prose.matchAll(/<Exercise\b[^>]*\brating="([^"]+)"/g)) {
        expect(parseRating(m[1] as string), `bad rating "${m[1]}"`).not.toBeNull();
      }
    });

    it("keeps code ASCII-only (Comic Shanns Mono has no Greek letters or math symbols)", () => {
      for (const code of fencesOf(content)) {
        const bad = [...code].filter(
          (ch) =>
            ch.charCodeAt(0) > 0x7e || (ch.charCodeAt(0) < 0x20 && ch !== "\n" && ch !== "\t"),
        );
        expect(bad, `non-ASCII characters in a code block: ${bad.join(" ")}`).toEqual([]);
      }
    });

    it("compiles as MDX", async () => {
      const loaded =
        dir === "pages"
          ? await loadPage(name)
          : name.startsWith("_")
            ? "template"
            : await loadInstallment(name);
      expect(loaded).toBeTruthy();
    });
  });

  it("only publishes installments that exist in the roadmap, with matching numbers", async () => {
    for (const slug of await listInstallmentSlugs()) {
      const doc = await loadInstallment(slug);
      expect(doc?.frontmatter.installment).toBe(getInstallment(slug)?.n);
    }
  });

  it("glossary entries point at real installments and real related terms", async () => {
    const { GLOSSARY } = await import("@/content/glossary");
    const ids = new Set(GLOSSARY.map((g) => g.id));
    expect(ids.size).toBe(GLOSSARY.length);
    for (const entry of GLOSSARY) {
      expect(
        INSTALLMENTS.some((i) => i.n === entry.since),
        `${entry.id}: since ${entry.since}`,
      ).toBe(true);
      for (const related of entry.related ?? [])
        expect(ids.has(related), `${entry.id} → ${related}`).toBe(true);
      expect(entry.short.length).toBeLessThan(140);
    }
  });
});
