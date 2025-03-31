import { z } from "zod";
import { codes } from "iso-language-codes";
import { pipe, unique, sort, map } from "remeda";

const cc = pipe(
  codes,
  map((c) => c.iso639_1 as string),
  unique(),
  sort((a, b) => a.localeCompare(b))
);

export const variantSchema = z.object({
  filename: z.string(),
  language: z.string().refine((lang) => cc.includes(lang), {
    message: `Invalid language code, must be one of: ${cc.join(", ")}`,
  }),
  format: z.enum(["print", "screen"]),
});

export const itemSchema = z.object({
  name: z.string(),
  summary: z.string(),
  description: z.string(),
  sourceURL: z.string().url(),
  tags: z.array(z.string()),
  variants: z.array(variantSchema),
});

export type Variant = z.infer<typeof variantSchema>;
export type Item = z.infer<typeof itemSchema>;
