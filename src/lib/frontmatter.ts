import { z } from "zod";

export const installmentFrontmatter = z.object({
  title: z.string().min(1),
  installment: z.number().int().positive(),
  summary: z.string().min(1),
  /**
   * Date (YYYY-MM-DD) of the last substantive edit. YAML turns an unquoted 2026-12-02 into a Date,
   * so accept both and normalise to the ISO string.
   */
  updated: z
    .union([z.iso.date(), z.date().transform((d) => d.toISOString().slice(0, 10))])
    .optional(),
});

export const pageFrontmatter = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
});

export type InstallmentFrontmatter = z.infer<typeof installmentFrontmatter>;
export type PageFrontmatter = z.infer<typeof pageFrontmatter>;
