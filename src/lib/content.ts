import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { evaluate } from "@mdx-js/mdx";
import matter from "gray-matter";
import type { MDXContent } from "mdx/types";
import { Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import {
  type InstallmentFrontmatter,
  installmentFrontmatter,
  type PageFrontmatter,
  pageFrontmatter,
} from "./frontmatter";
import { rehypeCodeMeta } from "./mdx/rehype-code-meta";
import { rehypeToc, type TocEntry } from "./mdx/rehype-toc";
import { remarkTex } from "./mdx/remark-tex";
import { getInstallment } from "./roadmap";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface LoadedDoc<F> {
  frontmatter: F;
  Content: MDXContent;
  toc: TocEntry[];
  readingMinutes: number;
}

/** Roughly how long prose takes to read: words outside code fences at ~200 wpm, min 1. */
export function estimateReadingMinutes(source: string): number {
  const prose = source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/<[^>]+>/g, " ");
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function compile(body: string, file: string) {
  const toc: TocEntry[] = [];
  try {
    const module = await evaluate(body, {
      Fragment,
      jsx,
      jsxs,
      development: false,
      remarkPlugins: [remarkGfm, remarkMath, remarkTex],
      rehypePlugins: [rehypeSlug, rehypeCodeMeta, [rehypeToc, { sink: toc }]],
    });
    return { Content: module.default, toc };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Could not compile ${file}: ${reason}`);
  }
}

async function readDoc(file: string): Promise<{ data: unknown; body: string } | null> {
  try {
    const raw = await readFile(file, "utf8");
    const { data, content } = matter(raw);
    return { data, body: content };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/** Slugs (file names without .mdx) of written installments. Files starting with "_" are templates. */
export async function listInstallmentSlugs(): Promise<string[]> {
  const dir = path.join(CONTENT_DIR, "installments");
  let files: string[];
  try {
    files = await readdir(dir);
  } catch {
    return [];
  }
  return files
    .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
    .map((name) => name.slice(0, -".mdx".length))
    .filter((slug) => getInstallment(slug) !== undefined)
    .sort();
}

export async function loadInstallment(
  slug: string,
): Promise<LoadedDoc<InstallmentFrontmatter> | null> {
  if (!getInstallment(slug)) return null;
  const file = path.join(CONTENT_DIR, "installments", `${slug}.mdx`);
  const doc = await readDoc(file);
  if (!doc) return null;
  const parsed = installmentFrontmatter.safeParse(doc.data);
  if (!parsed.success) throw new Error(`Bad frontmatter in ${file}:\n${parsed.error.message}`);
  const expected = getInstallment(slug);
  if (expected && expected.n !== parsed.data.installment) {
    throw new Error(
      `${file}: frontmatter says installment ${parsed.data.installment}, roadmap says ${expected.n}`,
    );
  }
  const { Content, toc } = await compile(doc.body, file);
  return {
    frontmatter: parsed.data,
    Content,
    toc,
    readingMinutes: estimateReadingMinutes(doc.body),
  };
}

export async function loadPage(name: string): Promise<LoadedDoc<PageFrontmatter> | null> {
  const file = path.join(CONTENT_DIR, "pages", `${name}.mdx`);
  const doc = await readDoc(file);
  if (!doc) return null;
  const parsed = pageFrontmatter.safeParse(doc.data);
  if (!parsed.success) throw new Error(`Bad frontmatter in ${file}:\n${parsed.error.message}`);
  const { Content, toc } = await compile(doc.body, file);
  return {
    frontmatter: parsed.data,
    Content,
    toc,
    readingMinutes: estimateReadingMinutes(doc.body),
  };
}
