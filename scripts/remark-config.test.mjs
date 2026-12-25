import assert from "node:assert/strict";
import { test } from "node:test";
import { remark } from "remark";
import { VFile } from "vfile";
import mdConfig from "../.remarkrc.mjs";
import mdxConfig from "../.remarkrc.mdx.mjs";

/**
 * Lints a page with one of the repository's remark configurations.
 * @param {typeof mdConfig} config
 * @param {string} path
 * @param {string} value
 */
async function lint(config, path, value) {
  const file = await remark().use(config).process(new VFile({ path, value }));
  return file.messages.map((message) => message.ruleId);
}

test(".md pages are CommonMark, so braces are plain text", async () => {
  assert.deepEqual(await lint(mdConfig, "page.md", "The {name} token.\n"), []);
});

test(".md pages can't contain raw HTML", async () => {
  assert.deepEqual(await lint(mdConfig, "page.md", "Enter <token> here.\n"), [
    "no-html",
  ]);
});

test(".mdx pages can use components", async () => {
  assert.deepEqual(
    await lint(mdxConfig, "page.mdx", "<Tabs>\n  Text.\n</Tabs>\n"),
    [],
  );
});

test("both formats get the prose rule", async () => {
  for (const [config, path] of /** @type {const} */ ([
    [mdConfig, "page.md"],
    [mdxConfig, "page.mdx"],
  ])) {
    assert.deepEqual(await lint(config, path, "Simply restart it.\n"), [
      "prose",
    ]);
  }
});

test("allows tables and task lists", async () => {
  const value =
    "| A | Longer |\n| --- | --- |\n| Longer cell | B |\n\n- [ ] One\n";
  assert.deepEqual(await lint(mdConfig, "page.md", value), []);
});
