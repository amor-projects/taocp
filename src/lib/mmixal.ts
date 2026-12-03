import type { LanguageRegistration } from "shiki";

/**
 * A TextMate grammar for MMIXAL, Knuth's assembly language for MMIX.
 *
 * MMIXAL is line-oriented:   LABEL  OPCODE  OPERANDS  free-form comment
 * (the label must start in column 1; a line whose first character is % or ; or // is a comment).
 */
const PSEUDO_OPS = "LOC|GREG|IS|BYTE|WYDE|TETRA|OCTA|PREFIX|LOCAL|SPEC|EXTERN|BSPEC|ESPEC";

export const mmixalLanguage = {
  name: "mmixal",
  scopeName: "source.mmixal",
  aliases: ["mmix", "mms"],
  patterns: [{ include: "#comment-line" }, { include: "#instruction-line" }],
  repository: {
    "comment-line": {
      match: "^[ \\t]*(?:%|;|//).*$",
      name: "comment.line.mmixal",
    },
    "instruction-line": {
      match:
        "^([A-Za-z_:][A-Za-z0-9_:]*|[0-9]H)?[ \\t]+([A-Za-z][A-Za-z0-9]*)(?:[ \\t]+(\\S*)(.*))?$",
      captures: {
        "1": { name: "entity.name.label.mmixal" },
        "2": {
          patterns: [
            { match: `\\b(?:${PSEUDO_OPS})\\b`, name: "keyword.control.pseudo.mmixal" },
            { match: "[A-Za-z0-9]+", name: "keyword.other.opcode.mmixal" },
          ],
        },
        "3": { patterns: [{ include: "#operands" }] },
        "4": { name: "comment.line.mmixal" },
      },
    },
    operands: {
      patterns: [
        { match: '"[^"]*"', name: "string.quoted.double.mmixal" },
        { match: "'(?:[^'])'", name: "string.quoted.single.mmixal" },
        { match: "#[0-9A-Fa-f]+", name: "constant.numeric.hex.mmixal" },
        {
          match: "\\$[0-9]+|\\$[A-Za-z_:][A-Za-z0-9_:]*",
          name: "variable.language.register.mmixal",
        },
        { match: "\\br[A-Z]{1,2}\\b", name: "variable.language.register.mmixal" },
        { match: "\\b[0-9]+[BFH]?\\b", name: "constant.numeric.decimal.mmixal" },
        { match: "[A-Za-z_:][A-Za-z0-9_:]*", name: "variable.other.mmixal" },
        { match: "[-+*/<>&|^~,()@]|<<|>>|//", name: "keyword.operator.mmixal" },
      ],
    },
  },
} as unknown as LanguageRegistration;
