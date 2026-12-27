import assert from "node:assert/strict";
import { test } from "node:test";
import { remark } from "remark";
import remarkFrontmatter from "remark-frontmatter";
import remarkLint from "remark-lint";
import remarkLintProse from "./remark-lint-prose.mjs";
import { RULES } from "./prose-rules.mjs";

/**
 * Lints Markdown, with front matter, with only the prose rule enabled.
 * @param {string} markdown
 */
async function lint(markdown) {
  const file = await remark()
    .use(remarkFrontmatter)
    .use(remarkLint)
    .use(remarkLintProse)
    .process(markdown);
  return file.messages.map((message) => ({
    reason: message.reason,
    line: message.line,
    column: message.column,
  }));
}

test("every rule flags its own bad example", async () => {
  for (const rule of RULES) {
    const messages = await lint(rule.bad);
    assert.ok(
      messages.some((message) => message.reason.includes(rule.message)),
      `rule ${rule.id} did not flag: ${rule.bad}`,
    );
  }
});

test("rule ids are unique", () => {
  const ids = RULES.map((rule) => rule.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("reports the matched text and its position", async () => {
  const messages = await lint("# Title\n\nYou can simply restart it.\n");
  assert.equal(messages.length, 1);
  assert.match(messages[0]?.reason ?? "", /^"simply": /);
  assert.equal(messages[0]?.line, 3);
  assert.equal(messages[0]?.column, 9);
});

test("matches regardless of case unless the rule is case-sensitive", async () => {
  assert.equal((await lint("Simply restart it.\n")).length, 1);
  assert.equal((await lint("Run Xenforo here.\n")).length, 1);
  assert.equal((await lint("Run XenForo here.\n")).length, 0);
});

test("matches a phrase across a line break", async () => {
  const messages = await lint(
    "Caching plays a\ncrucial role in performance.\n",
  );
  assert.equal(messages.length, 1);
  assert.equal(messages[0]?.line, 1);
});

test("reports the line of a match on a later line of a paragraph", async () => {
  const messages = await lint("First line.\nSecond line is simply here.\n");
  assert.equal(messages[0]?.line, 2);
  assert.equal(messages[0]?.column, 16);
});

test("ignores code spans, code blocks and frontmatter-like code", async () => {
  const markdown = [
    "Avoid `simply` in prose.",
    "",
    "```bash",
    "echo 'simply leverage this'",
    "```",
    "",
  ].join("\n");
  assert.deepEqual(await lint(markdown), []);
});

test("doesn't match inside longer words or hostnames", async () => {
  assert.deepEqual(await lint("Justify the addonly placeholder TODOS.\n"), []);
  assert.deepEqual(await lint("See docs.xenforo.com for details.\n"), []);
  assert.deepEqual(await lint("The add-on is installed.\n"), []);
});

test("doesn't flag a pattern mentioned in quotation marks", async () => {
  assert.deepEqual(
    await lint('Avoid words like "simply" and “obviously”.\n'),
    [],
  );
  assert.deepEqual(await lint('Don\'t open with "In summary…".\n'), []);
  assert.equal((await lint('It "simply works" for you.\n')).length, 0);
  assert.equal((await lint("You can simply restart it.\n")).length, 1);
});

test("can be turned off around a quoted example", async () => {
  const markdown = [
    "<!-- lint disable prose -->",
    "",
    "You can simply restart it.",
    "",
    "<!-- lint enable prose -->",
    "",
    "You can simply restart it.",
    "",
  ].join("\n");
  const messages = await lint(markdown);
  assert.equal(messages.length, 1);
  assert.equal(messages[0]?.line, 7);
});

test("flags tracking parameters in link URLs", async () => {
  const messages = await lint(
    "See [the guide](https://example.com/guide?utm_source=chatgpt.com).\n",
  );
  assert.equal(messages.length, 1);
  assert.match(messages[0]?.reason ?? "", /tracking parameter/);
});

test("flags link text that doesn't describe the destination", async () => {
  const messages = await lint("For details, [click here](./back-up.md).\n");
  assert.equal(messages.length, 1);
  assert.match(messages[0]?.reason ?? "", /link text/);
  assert.deepEqual(await lint("See [Back up your board](./back-up.md).\n"), []);
});

test("doesn't flag a pattern later in a quoted phrase", async () => {
  assert.deepEqual(
    await lint('Avoid phrases like "you can simply restart it".\n'),
    [],
  );
  assert.deepEqual(await lint("Avoid “you can simply restart it”.\n"), []);
  assert.equal((await lint('Say "yes" and simply restart it.\n')).length, 1);
});

test("doesn't flag interface labels in bold", async () => {
  assert.deepEqual(await lint("Open the **CPU Utilization** panel.\n"), []);
  assert.deepEqual(await lint("Select **Simply Static**.\n"), []);
});

test('flags "just" only where it minimizes a step', async () => {
  assert.equal((await lint("Just run the playbook again.\n")).length, 1);
  assert.equal((await lint("Done. Just run it again.\n")).length, 1);
  assert.deepEqual(await lint("The value you just set is stored.\n"), []);
  assert.deepEqual(
    await lint("XenForo doesn't just use the permission cache.\n"),
    [],
  );
  assert.deepEqual(
    await lint("Read [Tags](./tags.md) or `tags` just run once.\n"),
    [],
  );
  assert.equal(
    (await lint("Read [Tags](./tags.md). Just run it again.\n")).length,
    1,
  );
  assert.equal((await lint("**Note:** Just run it again.\n")).length, 1);
});

test("allows phrases that are fine in technical writing", async () => {
  assert.deepEqual(await lint("To summarize disk usage, run `du -sh`.\n"), []);
  assert.deepEqual(
    await lint("The spam checker uses a third-party service.\n"),
    [],
  );
});

test("doesn't flag URLs", async () => {
  assert.deepEqual(
    await lint("See <https://example.com/xenforo/addons>.\n"),
    [],
  );
  assert.deepEqual(
    await lint("See https://example.com/xenforo/addons today.\n"),
    [],
  );
});

test("matches a hyphen-or-space phrase across a line break", async () => {
  assert.equal((await lint("It's cutting\nedge technology.\n")).length, 1);
});

test("matches a phrase across a line break in a blockquote", async () => {
  assert.equal((await lint("> Caching plays a\n> crucial role.\n")).length, 1);
});

test("checks reference-style links", async () => {
  const markdown =
    "See [here][guide].\n\n[guide]: https://example.com/?utm_source=x\n";
  const messages = await lint(markdown);
  assert.equal(messages.length, 2);
});

test("flags placeholders and prose in the title and description", async () => {
  const messages = await lint(
    "---\ntitle: TODO\ndescription: Simply tag a thread.\n---\n\nText.\n",
  );
  assert.deepEqual(
    messages.map((message) => [message.line, message.column]),
    [
      [2, 8],
      [3, 14],
    ],
  );
});

test("checks a quoted front matter value", async () => {
  const messages = await lint('---\ntitle: "Simply tag a thread"\n---\n');
  assert.equal(messages.length, 1);
  assert.equal(messages[0]?.column, 9);
});

test("ignores other front matter fields", async () => {
  const markdown =
    "---\nslug: /manual/addons\ncovers:\n  - option:XF:addons\n---\n\nText.\n";
  assert.deepEqual(await lint(markdown), []);
});

test("checks a multi-line front matter value", async () => {
  for (const [markdown, line, column] of /** @type {const} */ ([
    ["---\ndescription: >-\n  TODO\n---\n", 3, 3],
    ["---\ndescription: |\n  Tag a thread.\n  TODO\n---\n", 4, 3],
    ["---\ndescription: Tag a thread,\n  then TODO\n---\n", 3, 8],
    ['---\ntitle: "Tag a thread,\n  TODO"\n---\n', 3, 3],
  ])) {
    const messages = await lint(markdown);
    assert.deepEqual(
      messages.map((message) => [message.line, message.column]),
      [[line, column]],
      markdown,
    );
  }
});

test("flags a title over 40 characters, except on exempt types", async () => {
  const at40 = "a".repeat(40);
  /** @param {string} title @param {string} type */
  const page = (title, type) => `---\ntitle: ${title}\ntype: ${type}\n---\n`;
  assert.deepEqual(await lint(page(at40, "how-to")), []);
  assert.equal((await lint(page(`${at40}a`, "how-to"))).length, 1);
  assert.deepEqual(await lint(page(`${at40}a`, "troubleshooting")), []);
  assert.deepEqual(await lint(page(`${at40}a`, "reference")), []);
});
