import remarkDirective from "remark-directive";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkLintEmphasisMarker from "remark-lint-emphasis-marker";
import remarkLintFileExtension from "remark-lint-file-extension";
import remarkLintListItemSpacing from "remark-lint-list-item-spacing";
import remarkLintNoHtml from "remark-lint-no-html";
import remarkLintMaximumLineLength from "remark-lint-maximum-line-length";
import remarkLintNoFileNameIrregularCharacters from "remark-lint-no-file-name-irregular-characters";
import remarkLintOrderedListMarkerValue from "remark-lint-ordered-list-marker-value";
import remarkLintTablePipeAlignment from "remark-lint-table-pipe-alignment";
import remarkPresetLintConsistent from "remark-preset-lint-consistent";
import remarkPresetLintMarkdownStyleGuide from "remark-preset-lint-markdown-style-guide";
import remarkPresetLintRecommended from "remark-preset-lint-recommended";
import remarkFixAsWritten from "./scripts/remark-fix-as-written.mjs";
import remarkLintProse from "./scripts/remark-lint-prose.mjs";

// For `.md` files, which are CommonMark. `.remarkrc.mdx.mjs` adapts this for
// `.mdx` files; `markdown.format: "detect"` makes the same split in the build.
export default {
  // Output style for `pnpm fix:remark`, matching the lint rules below
  settings: {
    bullet: "-",
    emphasis: "_",
    strong: "*",
    rule: "-",
    listItemIndent: "one",
  },
  plugins: [
    remarkFrontmatter,
    [remarkGfm, { tablePipeAlign: false }], // Tables and task lists
    remarkDirective, // Docusaurus admonitions (:::note)
    remarkFixAsWritten, // No needless escapes or table rewrites from `pnpm fix`
    remarkPresetLintConsistent,
    remarkPresetLintMarkdownStyleGuide,
    remarkPresetLintRecommended,
    [remarkLintEmphasisMarker, "_"],
    [remarkLintFileExtension, false], // Docs pages are .md; .mdx allowed
    [remarkLintListItemSpacing, { checkBlanks: true }],
    // Raw HTML in .md prose is passed through and silently eats text such as
    // <token> or <user>; put placeholders and config in code spans or blocks
    remarkLintNoHtml,
    [remarkLintMaximumLineLength, false], // Prose lines aren't wrapped
    [remarkLintNoFileNameIrregularCharacters, /[^-._\dA-Za-z]/],
    [remarkLintOrderedListMarkerValue, "ordered"], // Number lists 1, 2, 3
    [remarkLintTablePipeAlignment, false], // Long cells aren't padded
    // Filler, minimizing words and misspelled names; see the style guide
    remarkLintProse,
  ],
};
