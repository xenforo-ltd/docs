import assert from "node:assert/strict";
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

import { readFrontMatter } from "./check-coverage.mjs";
import {
  STUB_BODY,
  categories,
  isStub,
  renderStub,
  scaffold,
  sidebarPositions,
} from "./scaffold-pages.mjs";

/** @typedef {import("./scaffold-pages.mjs").PlannedPage} PlannedPage */

/**
 * @param {string} pagePath
 * @param {Partial<PlannedPage>} [fields]
 * @returns {PlannedPage}
 */
const page = (pagePath, fields = {}) => ({
  path: pagePath,
  title: `Title of ${path.posix.basename(pagePath)}`,
  description: "What the reader can do here.",
  type: "how-to",
  covers: [],
  replaces: [],
  ...fields,
});

const plan = [
  page("docs/manual/index.md", { title: "The manual", type: "explanation" }),
  page("docs/manual/running/index.md", {
    title: "Running",
    type: "explanation",
  }),
  page("docs/manual/running/a.md"),
  page("docs/manual/running/styles/index.md", {
    title: "Styles",
    type: "explanation",
  }),
  page("docs/manual/running/styles/b.md"),
  page("docs/manual/running/c.md"),
  page("docs/manual/concepts/index.md", {
    title: "Concepts",
    type: "explanation",
  }),
];

describe("sidebarPositions", () => {
  it("numbers the pages and folders of each folder in plan order", () => {
    const positions = sidebarPositions(plan);

    assert.equal(positions.get("docs/manual/index.md"), 1);
    assert.equal(positions.get("docs/manual/running"), 2);
    assert.equal(positions.get("docs/manual/concepts"), 3);
    assert.equal(positions.get("docs/manual/running/index.md"), 1);
    assert.equal(positions.get("docs/manual/running/a.md"), 2);
    assert.equal(positions.get("docs/manual/running/styles"), 3);
    assert.equal(positions.get("docs/manual/running/c.md"), 4);
    assert.equal(positions.get("docs/manual/running/styles/b.md"), 2);
  });
});

describe("categories", () => {
  it("labels each folder with its landing page's title", () => {
    assert.deepEqual(Object.fromEntries(categories(plan)), {
      "docs/manual/running": { label: "Running", position: 2 },
      "docs/manual/running/styles": { label: "Styles", position: 3 },
      "docs/manual/concepts": { label: "Concepts", position: 3 },
    });
  });

  it("fails on a folder without a landing page", () => {
    assert.throws(
      () => categories([page("docs/manual/running/a.md")]),
      /has no index\.md/,
    );
  });
});

describe("renderStub", () => {
  it("writes the front matter in order, then the stub body", () => {
    const content = renderStub(
      page("docs/manual/running/a.md", {
        title: "Permission values: Yes, No and Never",
        covers: ["concept:XF:permission-values"],
        replaces: ["/manual/old"],
      }),
      4,
    );
    const frontMatter = readFrontMatter(content);

    assert.deepEqual(Object.keys(frontMatter), [
      "title",
      "description",
      "type",
      "covers",
      "replaces",
      "sidebar_position",
    ]);
    assert.equal(frontMatter.title, "Permission values: Yes, No and Never");
    assert.deepEqual(frontMatter.covers, ["concept:XF:permission-values"]);
    assert.equal(frontMatter.sidebar_position, 4);
    assert.ok(content.endsWith(`---\n\n${STUB_BODY}`));
  });

  it("writes a sidebar label when the plan has one", () => {
    const fields = { sidebarLabel: "Cache" };
    const content = renderStub(page("docs/manual/a.md", fields), 1);

    assert.equal(readFrontMatter(content).sidebar_label, "Cache");
  });

  it("keeps the manual's landing page at the home page", () => {
    const content = renderStub(page("docs/manual/index.md"), 1);

    assert.equal(readFrontMatter(content).slug, "/");
  });
});

describe("isStub", () => {
  it("recognizes a stub and a written page", () => {
    assert.equal(isStub(renderStub(page("docs/manual/a.md"), 1)), true);
    assert.equal(
      isStub("---\ntitle: A\n---\n\nAn opening paragraph.\n"),
      false,
    );
  });
});

describe("scaffold", () => {
  /**
   * @param {import("node:test").TestContext} t
   * @returns {string}
   */
  const tempRoot = (t) => {
    const root = mkdtempSync(path.join(tmpdir(), "scaffold-"));
    t.after(() => {
      rmSync(root, { recursive: true, force: true });
    });
    return root;
  };

  it("writes stubs and categories, and leaves written pages alone", (t) => {
    const root = tempRoot(t);
    const written = path.join(root, "docs/manual/running/a.md");
    mkdirSync(path.dirname(written), { recursive: true });
    writeFileSync(written, "---\ntitle: A\n---\n\nWritten.\n");

    const result = scaffold({ pages: plan, root });

    assert.deepEqual(result.kept, ["docs/manual/running/a.md"]);
    assert.equal(
      readFileSync(written, "utf8"),
      "---\ntitle: A\n---\n\nWritten.\n",
    );
    assert.ok(
      isStub(readFileSync(path.join(root, "docs/manual/running/c.md"), "utf8")),
    );
    assert.deepEqual(
      JSON.parse(
        readFileSync(
          path.join(root, "docs/manual/running/styles/_category_.json"),
          "utf8",
        ),
      ),
      { label: "Styles", position: 3 },
    );
  });

  it("removes stubs and categories the plan drops, and reports other pages", (t) => {
    const root = tempRoot(t);
    scaffold({ pages: plan, root });
    const unplanned = path.join(root, "docs/devs/old.md");
    mkdirSync(path.dirname(unplanned), { recursive: true });
    writeFileSync(unplanned, "# Old page\n");

    const result = scaffold({
      pages: plan.filter((entry) => !entry.path.includes("/styles/")),
      root,
    });

    assert.deepEqual(result.removed.sort(), [
      "docs/manual/running/styles/_category_.json",
      "docs/manual/running/styles/b.md",
      "docs/manual/running/styles/index.md",
    ]);
    assert.equal(
      existsSync(path.join(root, "docs/manual/running/styles")),
      false,
    );
    assert.deepEqual(result.unplanned, ["docs/devs/old.md"]);
  });

  it("writes nothing on a second run", (t) => {
    const root = tempRoot(t);
    scaffold({ pages: plan, root });

    assert.equal(scaffold({ pages: plan, root }).written, 0);
  });
});
