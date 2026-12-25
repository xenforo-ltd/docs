import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { checkCoverage } from "./check-coverage.mjs";

const script = fileURLToPath(new URL("check-coverage.mjs", import.meta.url));

/**
 * @param {string[]} covers
 * @returns {string}
 */
const page = (...covers) =>
  `---\ntype: reference\ncovers: ${JSON.stringify(covers)}\n---\n\nText.\n`;

/**
 * Builds a docs tree and an inventory in a temporary directory.
 *
 * @param {import("node:test").TestContext} t
 * @param {Record<string, string>} pages Page contents by path under `docs/`.
 * @param {string[]} [ids]
 */
function fixture(t, pages, ids = ["option:XF:a", "option:XF:b"]) {
  const root = mkdtempSync(path.join(tmpdir(), "coverage-"));
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
  });

  const docsDir = path.join(root, "docs");
  mkdirSync(docsDir);
  for (const [name, content] of Object.entries(pages)) {
    const file = path.join(docsDir, name);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, content);
  }

  const inventoryPath = path.join(root, "inventory.json");
  writeFileSync(
    inventoryPath,
    JSON.stringify({ source: {}, items: ids.map((id) => ({ id })) }),
  );

  return { docsDir, inventoryPath };
}

describe("checkCoverage", () => {
  it("reports an unknown id with the page path and the id", (t) => {
    const result = checkCoverage(
      fixture(t, { "manual/a.md": page("option:XF:nope") }),
    );

    assert.deepEqual(
      result.unknown.map(({ page, id }) => ({ page, id })),
      [{ page: "manual/a.md", id: "option:XF:nope" }],
    );
  });

  it("lists the inventory items that no page covers", (t) => {
    const result = checkCoverage(fixture(t, { "a.md": page("option:XF:a") }));

    assert.deepEqual(result.uncovered, ["option:XF:b"]);
    assert.deepEqual(result.unknown, []);
  });

  it("reads .md and .mdx pages in nested folders, generated or not", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "a.md": page("option:XF:a"),
        "manual/reference/options.mdx": `${page("option:XF:b")}\n<Generated />\n`,
      }),
    );

    assert.deepEqual(result.uncovered, []);
    assert.equal(result.pages, 2);
  });

  it("lists pages without a type and doesn't count what they cover", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "none.md": "# Old page\n",
        "untyped.md": '---\ncovers: ["option:XF:a"]\n---\n',
        "empty.md": "---\ntype:\n---\n",
      }),
    );

    assert.deepEqual(result.missingType, ["empty.md", "none.md", "untyped.md"]);
    assert.deepEqual(result.uncovered, ["option:XF:a", "option:XF:b"]);
    assert.equal(result.pages, 0);
  });

  it("skips the generated API pages, partials and other files", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "api/thread.api.mdx": page("option:XF:nope"),
        "api/index.md": "# API\n",
        "manual/_partial.mdx": "Partial.\n",
        "manual/_parts/a.md": "Partial.\n",
        "manual/_category_.json": "{}",
      }),
    );

    assert.deepEqual(result.unknown, []);
    assert.deepEqual(result.missingType, []);
    assert.equal(result.pages, 0);
  });

  it("reads a folder named api below the top level", (t) => {
    const result = checkCoverage(
      fixture(t, { "devs/api/a.md": page("option:XF:a") }),
    );

    assert.deepEqual(result.uncovered, ["option:XF:b"]);
  });

  it("reports covers values that aren't strings", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "a.md": "---\ntype: reference\ncovers: [option:XF:a, 5]\n---\n",
        "b.md": "---\ntype: reference\ncovers: option:XF:b\n---\n",
      }),
    );

    assert.deepEqual(result.unknown, [
      { page: "a.md", id: 5, reason: "not a string" },
      { page: "b.md", id: "option:XF:b", reason: "covers is not a list" },
    ]);
    assert.deepEqual(result.uncovered, ["option:XF:b"]);
  });

  it("reports an id that one page lists twice", (t) => {
    const result = checkCoverage(
      fixture(t, { "a.md": page("option:XF:a", "option:XF:a") }),
    );

    assert.deepEqual(result.unknown, [
      { page: "a.md", id: "option:XF:a", reason: "listed twice on this page" },
    ]);
    assert.deepEqual(result.duplicated, []);
  });

  it("reports an id that two pages cover, with the pages", (t) => {
    const result = checkCoverage(
      fixture(t, { "a.md": page("option:XF:a"), "b.md": page("option:XF:a") }),
    );

    assert.deepEqual(result.unknown, []);
    assert.deepEqual(result.duplicated, [
      { id: "option:XF:a", pages: ["a.md", "b.md"] },
    ]);
  });

  it("accepts each of the five page types", (t) => {
    const types = [
      "tutorial",
      "how-to",
      "troubleshooting",
      "explanation",
      "reference",
    ];
    const result = checkCoverage(
      fixture(
        t,
        Object.fromEntries(
          types.map((type) => [`${type}.md`, `---\ntype: ${type}\n---\n`]),
        ),
      ),
    );

    assert.deepEqual(result.badType, []);
    assert.equal(result.pages, 5);
  });

  it("reports any other type and doesn't count what the page covers", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "a.md": '---\ntype: guide\ncovers: ["option:XF:a"]\n---\n',
      }),
    );

    assert.deepEqual(result.badType, [{ page: "a.md", type: "guide" }]);
    assert.deepEqual(result.missingType, []);
    assert.deepEqual(result.uncovered, ["option:XF:a", "option:XF:b"]);
    assert.equal(result.pages, 0);
  });

  it("names an unknown id on a page without a usable type", (t) => {
    const result = checkCoverage(
      fixture(t, {
        "a.md": '---\ncovers: ["option:XF:nope"]\n---\n',
        "b.md": '---\ntype: guide\ncovers: ["option:XF:gone"]\n---\n',
      }),
    );

    assert.deepEqual(
      result.unknown.map(({ page, id }) => ({ page, id })),
      [
        { page: "a.md", id: "option:XF:nope" },
        { page: "b.md", id: "option:XF:gone" },
      ],
    );
  });

  it("reports front matter that isn't valid YAML", (t) => {
    const result = checkCoverage(fixture(t, { "a.md": "---\ntype: [\n---\n" }));

    assert.equal(result.unknown.length, 1);
    assert.equal(result.unknown[0].page, "a.md");
    assert.match(result.unknown[0].reason, /^invalid front matter/);
    assert.deepEqual(result.missingType, []);
  });

  it("reads front matter with a byte order mark and CRLF line endings", (t) => {
    const content = `\uFEFF${page("option:XF:a").replaceAll("\n", "\r\n")}`;
    const result = checkCoverage(fixture(t, { "a.md": content }));

    assert.deepEqual(result.uncovered, ["option:XF:b"]);
    assert.deepEqual(result.missingType, []);
  });
});

describe("check-coverage command", () => {
  /**
   * @param {{ docsDir: string, inventoryPath: string }} paths
   * @param {string[]} flags
   */
  const run = ({ docsDir, inventoryPath }, ...flags) =>
    spawnSync(
      process.execPath,
      [script, ...flags, "--docs", docsDir, "--inventory", inventoryPath],
      { encoding: "utf8" },
    );

  it("prints counts and exits 0 in report mode", (t) => {
    const result = run(
      fixture(t, { "a.md": page("option:XF:nope"), "old.md": "# Old\n" }),
    );

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /uncovered items: 2/);
    assert.match(result.stdout, /unknown ids: 1/);
    assert.match(result.stdout, /legacy \(no type\): 1/);
    assert.match(result.stdout, /a\.md: option:XF:nope/);
  });

  for (const [name, pages] of Object.entries({
    "an uncovered item": { "a.md": page("option:XF:a") },
    "an unknown id": {
      "a.md": page("option:XF:a", "option:XF:b", "option:XF:nope"),
    },
    "an id that two pages cover": {
      "a.md": page("option:XF:a", "option:XF:b"),
      "b.md": page("option:XF:a"),
    },
    "a page with an unrecognized type": {
      "a.md": page("option:XF:a", "option:XF:b"),
      "b.md": "---\ntype: guide\n---\n",
    },
    "a page without a type": {
      "a.md": page("option:XF:a", "option:XF:b"),
      "old.md": "# Old\n",
    },
  })) {
    it(`exits non-zero in strict mode on ${name}`, (t) => {
      assert.equal(run(fixture(t, pages), "--strict").status, 1);
    });
  }

  it("names the pages that cover one id", (t) => {
    const paths = fixture(t, {
      "a.md": page("option:XF:a", "option:XF:b"),
      "b.md": page("option:XF:a"),
    });

    for (const flags of [[], ["--strict"]]) {
      assert.match(
        run(paths, ...flags).stdout,
        /option:XF:a: covered by a\.md, b\.md/,
      );
    }
  });

  it("prints only the first few duplicates in report mode", (t) => {
    const ids = ["1", "2", "3", "4", "5", "6", "7"].map((n) => `x:${n}`);
    const paths = fixture(
      t,
      { "a.md": page(...ids), "b.md": page(...ids) },
      ids,
    );
    const count = (/** @type {string[]} */ ...flags) =>
      run(paths, ...flags).stdout.match(/: covered by /g)?.length;

    assert.equal(count(), 5);
    assert.equal(count("--strict"), 7);
  });

  it("exits 0 in strict mode without findings", (t) => {
    const result = run(
      fixture(t, { "a.md": page("option:XF:a", "option:XF:b") }),
      "--strict",
    );

    assert.equal(result.status, 0, result.stderr);
  });
});
