import remarkLintNoHtml from "remark-lint-no-html";
import remarkMdx from "remark-mdx";
import config from "./.remarkrc.mjs";

// For `.mdx` files: MDX syntax, and JSX isn't reported as raw HTML
export default {
  ...config,
  plugins: [
    remarkMdx,
    ...config.plugins.filter((plugin) => plugin !== remarkLintNoHtml),
  ],
};
