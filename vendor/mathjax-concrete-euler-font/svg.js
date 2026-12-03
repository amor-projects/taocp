"use strict";
/*
 * Node-side MathJax component entry for the CMU Concrete + Euler Math font.
 *
 * The upstream package ships a plain CommonJS wrapper here. MathJax's loader,
 * however, expects `[font]/svg` to be a *component* that registers the font class
 * with the global MathJax object (this is what the official @mathjax/*-font
 * packages do in their webpacked svg.js). This file does exactly that, and pulls
 * the font data in statically from ./cjs/svg.js (no dynamic chunks needed).
 */
const { MathJaxConcreteEuler } = require("./cjs/svg.js");

const global = MathJax._.components.global;
const NAME = "mathjax-concrete-euler";

global.combineWithMathJax({
  _: { output: { fonts: { [NAME]: { svg_ts: { MathJaxConcreteEulerFont: MathJaxConcreteEuler } } } } },
});

if (MathJax.startup) {
  global.combineDefaults(MathJax, "config", {
    output: { font: `[${NAME}]` },
    svg: { fontData: MathJaxConcreteEuler, dynamicPrefix: `[${NAME}]/svg/dynamic` },
  });
}

exports.MathJaxConcreteEuler = MathJaxConcreteEuler;
