import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { buildRedirects } from "./build-redirects.mjs";

const script = fileURLToPath(new URL("build-redirects.mjs", import.meta.url));

/**
 * @param {Record<string, unknown>} [frontMatter]
 * @returns {string}
 */
const page = (frontMatter = {}) =>
  `---\n${Object.entries(frontMatter)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join("\n")}\n---\n\nText.\n`;

/**
 * @param {...string} replaces
 * @returns {string}
 */
const replacing = (...replaces) => page({ replaces });

/**
 * Builds a docs tree and a list of old URLs in a temporary directory.
 *
 * @param {import("node:test").TestContext} t
 * @param {Record<string, string>} pages Page contents by path under `docs/`.
 * @param {string[]} [oldUrls]
 */
function fixture(t, pages, oldUrls = []) {
  const root = mkdtempSync(path.join(tmpdir(), "redirects-"));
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

  const oldUrlsPath = path.join(root, "old-urls.txt");
  writeFileSync(oldUrlsPath, oldUrls.map((url) => `${url}\n`).join(""));

  return { root, docsDir, oldUrlsPath };
}

describe("buildRedirects", () => {
  it("matches a replaced URL with a trailing slash to the old URL", (t) => {
    const result = buildRedirects(
      fixture(t, { "guides/forums.md": replacing("/manual/forums/") }, [
        "/manual/forums",
      ]),
    );

    assert.deepEqual(result, {
      lines: [
        "/manual/forums /guides/forums 301",
        "/manual/forums/ /guides/forums 301",
      ],
      unmapped: [],
      conflicts: [],
      invalid: [],
    });
  });

  it("reports two pages that replace one URL, naming both", (t) => {
    const result = buildRedirects(
      fixture(t, { "a.md": replacing("/old"), "b.md": replacing("/old/") }, [
        "/old",
      ]),
    );

    assert.deepEqual(result.conflicts, [
      { url: "/old", pages: ["a.md", "b.md"] },
    ]);
    assert.deepEqual(result.lines, []);
    assert.deepEqual(result.unmapped, []);
  });

  it("doesn't count a URL listed twice on one page as a conflict", (t) => {
    const result = buildRedirects(
      fixture(t, { "a.md": replacing("/old", "/old/") }, ["/old"]),
    );

    assert.deepEqual(result.conflicts, []);
    assert.deepEqual(result.lines, ["/old /a 301", "/old/ /a 301"]);
  });

  it("reports an old URL that no page replaces", (t) => {
    const result = buildRedirects(
      fixture(t, { "a.md": page() }, ["/a", "/gone"]),
    );

    assert.deepEqual(result.unmapped, ["/gone"]);
  });

  it("skips old URLs that are still pages", (t) => {
    const result = buildRedirects(
      fixture(t, { "a.md": replacing("/a", "/b"), "b.mdx": page() }, [
        "/a",
        "/b",
      ]),
    );

    assert.deepEqual(result.lines, []);
    assert.deepEqual(result.unmapped, []);
  });

  it("keeps the home page, search and the API reference", (t) => {
    const result = buildRedirects(
      fixture(t, { "a.md": replacing("/search", "/api/get-me") }, [
        "/",
        "/search",
        "/api",
        "/api/get-me",
        "/apis",
      ]),
    );

    assert.deepEqual(result.lines, []);
    assert.deepEqual(result.unmapped, ["/apis"]);
  });

  it("checks API URLs against the generated reference when asked", (t) => {
    const result = buildRedirects({
      checkApi: true,
      ...fixture(
        t,
        {
          "a.md": replacing("/api/get-me", "/api/removed"),
          "api/xenforo-api.info.mdx": page({ id: "xenforo-api", slug: "/api" }),
          "api/get-me.api.mdx": page({ id: "get-me" }),
          "api/index.tag.mdx": page({ id: "index" }),
          "api/schemas/node.schema.mdx": page({ id: "node" }),
        },
        [
          "/api",
          "/api/get-me",
          "/api/gone",
          "/api/index",
          "/api/removed",
          "/api/schemas/node",
        ],
      ),
    });

    assert.deepEqual(result.lines, [
      "/api/removed /a 301",
      "/api/removed/ /a 301",
    ]);
    assert.deepEqual(result.unmapped, ["/api/gone"]);
  });

  it("derives each page's URL as Docusaurus does", (t) => {
    const pages = {
      "index.md": "/",
      "guides/index.md": "/guides",
      "forums/forums.mdx": "/forums",
      "tags/README.md": "/tags",
      "a/plain.md": "/a/plain",
      "a/absolute.md": "/elsewhere",
      "a/relative.md": "/a/renamed",
      "a/parent.md": "/up",
      "a/b/index.md": "/a/b/own",
      "a/identified.md": "/a/other-id",
    };
    /** @type {Record<string, Record<string, unknown>>} */
    const extra = {
      "a/absolute.md": { slug: "/elsewhere/" },
      "a/relative.md": { slug: "renamed" },
      "a/parent.md": { slug: "../up" },
      "a/b/index.md": { slug: "own" },
      "a/identified.md": { id: "other-id" },
    };
    const names = Object.keys(pages);
    const result = buildRedirects(
      fixture(
        t,
        Object.fromEntries(
          names.map((name, i) => [
            name,
            page({ ...extra[name], replaces: [`/old-${String(i)}`] }),
          ]),
        ),
        names.map((_, i) => `/old-${String(i)}`),
      ),
    );

    assert.deepEqual(
      [...result.lines].sort(),
      Object.values(pages).flatMap((url, i) => [
        `/old-${String(i)} ${url} 301`,
        `/old-${String(i)}/ ${url} 301`,
      ]),
    );
  });

  it("ignores API pages, partials and drafts", (t) => {
    const result = buildRedirects(
      fixture(
        t,
        {
          "api/a.mdx": replacing("/one"),
          "_partial.md": replacing("/two"),
          "draft.md": page({ draft: true, replaces: ["/three"] }),
        },
        ["/draft", "/one", "/three", "/two"],
      ),
    );

    assert.deepEqual(result.lines, []);
    assert.deepEqual(result.unmapped, ["/draft", "/one", "/three", "/two"]);
  });

  it("rejects what it can't turn into a redirect", (t) => {
    const result = buildRedirects(
      fixture(t, {
        "01-numbered.md": page(),
        "02.folder/page.md": page(),
        "2.3-notes.md": page(),
        "broken.md": "---\nreplaces: [\n---\n",
        "scalar.md": page({ replaces: "/old" }),
        "spaced.md": replacing("/old url"),
        "splat.md": replacing("/old/*"),
        "number.md": page({ replaces: [1] }),
      }),
    );

    assert.deepEqual(
      result.invalid.map(({ page }) => page),
      [
        "01-numbered.md",
        "02.folder/page.md",
        "broken.md",
        "number.md",
        "scalar.md",
        "spaced.md",
        "splat.md",
      ],
    );
    assert.deepEqual(result.lines, []);
  });

  it("reports a page whose own URL can't be a target", (t) => {
    const result = buildRedirects(
      fixture(
        t,
        {
          "a.md": page({ slug: "/a b", replaces: ["/one"] }),
          "c:d.md": replacing("/two"),
          "e*.md": page(),
        },
        ["/one", "/two"],
      ),
    );

    assert.deepEqual(result.invalid, [
      { page: "a.md", reason: 'not a URL path: "/a b"' },
      { page: "c:d.md", reason: 'not a URL path: "/c:d"' },
      { page: "e*.md", reason: 'not a URL path: "/e*"' },
    ]);
    assert.deepEqual(result.lines, []);
  });

  it("allows 2,000 rules and fails on more", (t) => {
    const urls = Array.from({ length: 1001 }, (_, i) => `/old-${String(i)}`);

    assert.equal(
      buildRedirects(fixture(t, { "a.md": replacing(...urls.slice(1)) }, urls))
        .lines.length,
      2000,
    );
    assert.throws(
      () => buildRedirects(fixture(t, { "a.md": replacing(...urls) }, urls)),
      /2002 redirect rules.*2000/,
    );
  });
});

describe("build-redirects command", () => {
  /**
   * @param {{ root: string, docsDir: string, oldUrlsPath: string }} paths
   * @param {...string} args
   */
  const run = ({ docsDir, oldUrlsPath }, ...args) =>
    spawnSync(
      process.execPath,
      [script, "--docs", docsDir, "--old-urls", oldUrlsPath, ...args],
      { encoding: "utf8" },
    );

  it("reports findings and passes without --strict", (t) => {
    const paths = fixture(t, { "a.md": page() }, ["/gone"]);
    const result = run(paths);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /unmapped old URLs: 1/);
  });

  for (const [name, pages, oldUrls, output] of /** @type {const} */ ([
    ["an unmapped URL", { "a.md": page() }, ["/gone"], /unmapped: \/gone/],
    [
      "a conflict",
      { "a.md": replacing("/old"), "b.md": replacing("/old") },
      ["/old"],
      /\/old: replaced by a\.md, b\.md/,
    ],
    [
      "an invalid page",
      { "a.md": page({ replaces: "/old" }) },
      [],
      /a\.md: replaces is not a list/,
    ],
  ])) {
    it(`fails on ${name} with --strict`, (t) => {
      const result = run(fixture(t, pages, [...oldUrls]), "--strict");

      assert.equal(result.status, 1);
      assert.match(result.stdout, output);
    });
  }

  it("passes with --strict when every old URL is mapped", (t) => {
    const paths = fixture(t, { "a.md": replacing("/old") }, ["/old"]);

    assert.equal(run(paths, "--strict").status, 0);
  });

  it("writes the redirects to the --out file", (t) => {
    const paths = fixture(t, { "a.md": replacing("/old") }, ["/old", "/gone"]);
    const out = path.join(paths.root, "_redirects");
    const result = run(paths, "--out", out);

    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(out, "utf8"), "/old /a 301\n/old/ /a 301\n");
    assert.match(result.stdout, /Redirects: 1 old URLs, 2 rules/);
  });

  it("writes nothing without --out", (t) => {
    const paths = fixture(t, { "a.md": replacing("/old") }, ["/old"]);
    run(paths);

    assert.equal(existsSync(path.join(paths.root, "_redirects")), false);
  });
});
