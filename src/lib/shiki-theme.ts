import type { ThemeRegistrationRaw } from "shiki";

/**
 * Syntax colors, one palette per mode. The accents are the deep/bright variants from tokens.css.
 * (Exported so the contrast tests can check every foreground against its background.)
 */
export const SYNTAX = {
  light: {
    bg: "#fbfeff",
    fg: "#1d3340",
    comment: "#587080",
    punctuation: "#435f6e",
    keyword: "#b8321f",
    type: "#0a68ad",
    fn: "#0a7a5d",
    string: "#a94f00",
    number: "#2f7d27",
    structure: "#7a5800",
    register: "#0a68ad",
  },
  dark: {
    bg: "#0f1f29",
    fg: "#e6f1f4",
    comment: "#8aa4b0",
    punctuation: "#a8c0ca",
    keyword: "#ff8b7e",
    type: "#62c3f7",
    fn: "#4fddb4",
    string: "#ffac72",
    number: "#8bdb7c",
    structure: "#ffd25e",
    register: "#62c3f7",
  },
} as const;

export type SyntaxMode = keyof typeof SYNTAX;

/** No bold or italic anywhere: Comic Shanns Mono ships a single weight, and faux styles blur it. */
export function makeTheme(mode: SyntaxMode): ThemeRegistrationRaw {
  const c = SYNTAX[mode];
  const rule = (scope: string[], foreground: string) => ({ scope, settings: { foreground } });
  return {
    name: `taocp-${mode}`,
    type: mode,
    colors: { "editor.background": c.bg, "editor.foreground": c.fg },
    settings: [
      { settings: { foreground: c.fg } },
      rule(["comment", "punctuation.definition.comment"], c.comment),
      rule(
        ["punctuation", "meta.brace", "keyword.operator", "punctuation.separator"],
        c.punctuation,
      ),
      rule(
        [
          "keyword",
          "keyword.control",
          "storage",
          "storage.type",
          "storage.modifier",
          "keyword.operator.new",
          "keyword.operator.delete",
          "keyword.operator.sizeof",
          "keyword.operator.alignof",
          "keyword.operator.expression",
          "keyword.other.opcode",
        ],
        c.keyword,
      ),
      rule(
        [
          "entity.name.type",
          "entity.name.class",
          "entity.name.namespace",
          "entity.other.inherited-class",
          "support.type",
          "support.class",
          "storage.type.built-in",
          "storage.type.primitive",
        ],
        c.type,
      ),
      rule(
        [
          "entity.name.function",
          "support.function",
          "entity.name.function.call",
          "meta.function-call",
        ],
        c.fn,
      ),
      rule(["string", "string.quoted", "punctuation.definition.string"], c.string),
      rule(
        ["constant.numeric", "constant.language", "constant.character", "constant.other"],
        c.number,
      ),
      rule(
        [
          "meta.preprocessor",
          "keyword.control.directive",
          "keyword.control.pseudo",
          "entity.name.label",
          "entity.name.function.preprocessor",
        ],
        c.structure,
      ),
      rule(["variable.language.register"], c.register),
    ],
  };
}
