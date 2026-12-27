import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  alphabetRanges,
  batchReferencePages,
  checkPlan,
  homeLinkedItems,
  orderPages,
  pageUrl,
  planPages,
  planReferenceKinds,
  slugify,
  splitLargePages,
} from "./plan-reference-pages.mjs";

/** @typedef {import("./plan-reference-pages.mjs").Item} Item */
/** @typedef {import("./plan-reference-pages.mjs").Page} Page */

/**
 * @param {string} id `<kind>:<addOn>:<name>`
 * @param {Partial<Item>} [fields]
 * @returns {Item}
 */
const item = (id, fields = {}) => {
  const [kind = "", addOn = ""] = id.split(":");
  return {
    id,
    kind,
    addOn,
    title: id,
    description: null,
    audience: "manual",
    curated: false,
    ...fields,
  };
};

/**
 * @param {string} path
 * @param {Partial<Page>} [fields]
 * @returns {Page}
 */
const page = (path, fields = {}) => ({
  path,
  title: path,
  description: "A page.",
  type: "how-to",
  section: "",
  covers: [],
  batch: "running-01",
  ...fields,
});

/** @type {import("./plan-reference-pages.mjs").ReferenceData} */
const data = {
  optionGroups: {
    "option:XF:boardTitle": ["basicBoard", "pwa"],
    "option:XF:enablePush": ["alerts", "pwa"],
  },
  optionGroupTitles: {
    basicBoard: "Basic options",
    alerts: "User alerts and notifications",
    pwa: "PWA options",
    xfmg: "XenForo Media Gallery",
  },
  permissionGroups: {
    "permission:XF:forum.view": "forumPermissions",
  },
  permissionGroupTitles: { forumPermissions: "Forum permissions" },
  commands: {
    "cli:XF:xf-rebuild:search": "xf-rebuild:search",
    "cli:XF:xf-dev:export": "xf-dev:export",
  },
};

describe("pageUrl", () => {
  it("serves a folder's index.md at the folder's URL", () => {
    assert.equal(pageUrl("docs/manual/running/index.md"), "/manual/running");
    assert.equal(pageUrl("docs/devs/index.md"), "/devs");
  });

  it("serves other pages at their path", () => {
    assert.equal(
      pageUrl("docs/manual/running/nodes/create-a-forum.md"),
      "/manual/running/nodes/create-a-forum",
    );
  });

  it("keeps the manual's landing page at the home page", () => {
    assert.equal(pageUrl("docs/manual/index.md"), "/");
  });
});

describe("slugify", () => {
  it("drops parentheses and punctuation, and spells out &", () => {
    assert.equal(
      slugify("Search engine optimization (SEO)"),
      "search-engine-optimization",
    );
    assert.equal(slugify("Node & forum list"), "node-and-forum-list");
    assert.equal(
      slugify("Threads, discussions and direct messages"),
      "threads-discussions-and-direct-messages",
    );
  });
});

describe("orderPages", () => {
  it("puts landing pages first, then the fixed folder order, then first appearance", () => {
    const ordered = orderPages([
      page("docs/devs/index.md"),
      page("docs/manual/running/b.md"),
      page("docs/manual/running/a.md"),
      page("docs/manual/running/index.md"),
      page("docs/manual/using/index.md"),
      page("docs/manual/index.md"),
    ]).map((entry) => entry.path);

    assert.deepEqual(ordered, [
      "docs/manual/index.md",
      "docs/manual/running/index.md",
      "docs/manual/running/b.md",
      "docs/manual/running/a.md",
      "docs/manual/using/index.md",
      "docs/devs/index.md",
    ]);
  });
});

describe("batchReferencePages", () => {
  it("batches each folder's pages together, eight at most", () => {
    const pages = [
      ...Array.from({ length: 9 }, (_, i) =>
        page(`docs/manual/reference/options/p${String(i)}.md`),
      ),
      page("docs/manual/reference/criteria.md"),
      page("docs/manual/reference/options/last.md"),
      page("docs/manual/reference/index.md"),
    ];
    batchReferencePages(pages);

    assert.deepEqual(
      pages.map((entry) => entry.batch),
      [
        ...Array.from({ length: 8 }, () => "reference-01"),
        "reference-02",
        "reference-03",
        "reference-02",
        "reference-03",
      ],
    );
  });
});

describe("homeLinkedItems", () => {
  const pages = [
    page("docs/manual/running/a.md", { covers: ["acp-task:XF:a"] }),
    page("docs/devs/guides/b.md", { covers: ["extension-point:XF:b"] }),
    page("docs/manual/running/c.md", { covers: ["acp-task:XF:c"] }),
  ];
  const inventory = [
    item("acp-task:XF:a", {
      curated: true,
      related: ["route:XF:admin:x", "route:XF:admin:dev"],
    }),
    item("extension-point:XF:b", {
      curated: true,
      audience: "devs",
      related: ["route:XF:admin:dev"],
    }),
    item("acp-task:XF:c", { curated: true, related: ["route:XF:admin:x"] }),
    item("route:XF:admin:x"),
    item("route:XF:admin:dev", { audience: "devs" }),
    item("route:XF:public:lonely"),
    item("option:XF:boardTitle"),
  ];

  it("picks the first listing page with the item's audience", () => {
    const { linked } = homeLinkedItems(pages, inventory);

    assert.deepEqual(linked.get("docs/manual/running/a.md"), [
      "route:XF:admin:x",
    ]);
    assert.deepEqual(linked.get("docs/devs/guides/b.md"), [
      "route:XF:admin:dev",
    ]);
    assert.equal(linked.get("docs/manual/running/c.md"), undefined);
  });

  it("returns the items no page lists, and only linked kinds", () => {
    const { unlisted } = homeLinkedItems(pages, inventory);

    assert.deepEqual(
      unlisted.map((entry) => entry.id),
      ["route:XF:public:lonely"],
    );
  });
});

describe("planReferenceKinds", () => {
  it("homes an option on its first group's page, and gives every group a page", () => {
    const pages = planReferenceKinds(
      [item("option:XF:boardTitle"), item("option:XF:enablePush")],
      data,
    );
    const byPath = new Map(pages.map((entry) => [entry.path, entry]));

    assert.deepEqual(
      byPath.get("docs/manual/reference/options/basic.md")?.covers,
      ["option:XF:boardTitle"],
    );
    assert.equal(
      byPath.get(
        "docs/manual/reference/options/user-alerts-and-notifications.md",
      )?.title,
      "User alerts and notifications options",
    );
    assert.deepEqual(
      byPath.get("docs/manual/reference/options/pwa.md")?.covers,
      [],
    );
    assert.equal(
      byPath.get("docs/manual/reference/options/index.md")?.type,
      "explanation",
    );
    assert.equal(
      byPath.get("docs/manual/reference/index.md")?.type,
      "explanation",
    );
  });

  it("puts permissions on their interface group's page", () => {
    const pages = planReferenceKinds([item("permission:XF:forum.view")], data);
    assert.ok(
      pages.some(
        (draft) =>
          draft.path === "docs/manual/reference/permissions/forum.md" &&
          draft.title === "Forum permissions",
      ),
    );
  });

  it("puts developer commands on a page per namespace", () => {
    const pages = planReferenceKinds(
      [
        item("cli:XF:xf-dev:export", { audience: "devs" }),
        item("cli:XF:xf-rebuild:search"),
      ],
      data,
    );
    const paths = pages.map((entry) => entry.path);

    assert.ok(paths.includes("docs/devs/reference/commands/xf-dev.md"));
    assert.ok(paths.includes("docs/manual/reference/commands/xf-rebuild.md"));
  });

  it("keeps an add-on with few reference pages out of a reference folder", () => {
    const pages = planReferenceKinds(
      [item("cron:XFES:a"), item("widget:XFES:b")],
      data,
    );

    assert.deepEqual(pages.map((entry) => entry.path).sort(), [
      "docs/manual/official-add-ons/enhanced-search/cron-entries.md",
      "docs/manual/official-add-ons/enhanced-search/widgets.md",
    ]);
    assert.equal(pages[0]?.title, "Enhanced Search cron entries");
  });

  it("splits an add-on page with too many items by group", () => {
    /** @type {Item[]} */
    const many = [];
    const groups = /** @type {Record<string, string>} */ ({});
    for (let i = 0; i < 61; i++) {
      const id = `permission:XFMG:p${String(i)}`;
      many.push(item(id));
      groups[id] = i % 2 ? "xfmgAlbum" : "xfmgMedia";
    }
    const pages = planReferenceKinds(many, {
      ...data,
      permissionGroups: groups,
      permissionGroupTitles: {
        xfmgAlbum: "XFMG: Album permissions",
        xfmgMedia: "XFMG: Media permissions",
      },
    });
    const byPath = new Map(pages.map((entry) => [entry.path, entry]));
    const base = "docs/manual/official-add-ons/media-gallery/reference";

    assert.equal(byPath.get(`${base}/permissions/album.md`)?.covers.length, 30);
    assert.equal(
      byPath.get(`${base}/permissions/media-and-upload-quota.md`)?.title,
      "Media Gallery media and upload quota permissions",
    );
    assert.equal(byPath.get(`${base}/permissions/index.md`)?.covers.length, 0);
    assert.ok(byPath.has(`${base}/index.md`));
  });
});

/**
 * The number of items on each page, by file name.
 *
 * @param {Page[]} pages
 * @returns {Record<string, number>}
 */
const sizesOf = (pages) =>
  Object.fromEntries(
    pages.map((entry) => [
      entry.path.split("/").at(-1) ?? "",
      entry.covers.length,
    ]),
  );

describe("splitLargePages", () => {
  /**
   * @param {string} pagePath
   * @param {string[]} covers
   * @returns {import("./plan-reference-pages.mjs").Draft}
   */
  const draft = (pagePath, covers) => ({
    path: pagePath,
    title: "Board URLs",
    description: "Routes.",
    type: "reference",
    section: "reference",
    covers,
    batch: "",
    order: [21],
  });

  it("leaves a page within the limit alone", () => {
    const small = draft("docs/manual/reference/board-urls.md", [
      "route:XF:public:threads",
    ]);
    assert.deepEqual(splitLargePages([small], data), [small]);
  });

  it("splits board URLs into members, content and admin control panel pages", () => {
    const covers = [
      ...Array.from(
        { length: 30 },
        (_, i) => `route:XF:public:members/x${String(i)}`,
      ),
      ...Array.from(
        { length: 30 },
        (_, i) => `route:XF:public:threads/x${String(i)}`,
      ),
      "route:XF:admin:setup",
    ];
    const pages = splitLargePages(
      [draft("docs/manual/reference/board-urls.md", covers)],
      data,
    );
    const byPath = new Map(pages.map((entry) => [entry.path, entry]));
    const base = "docs/manual/reference/board-urls";

    assert.equal(byPath.get(`${base}/index.md`)?.title, "Board URLs");
    assert.equal(byPath.get(`${base}/index.md`)?.covers.length, 0);
    assert.equal(byPath.get(`${base}/index.md`)?.type, "explanation");
    assert.equal(
      byPath.get(`${base}/members-and-accounts.md`)?.covers.length,
      30,
    );
    assert.equal(
      byPath.get(`${base}/forums-and-content.md`)?.covers.length,
      30,
    );
    assert.deepEqual(byPath.get(`${base}/admin-control-panel.md`)?.covers, [
      "route:XF:admin:setup",
    ]);
  });

  it("splits code events by the first word of their name", () => {
    const covers = [
      ...Array.from({ length: 25 }, (_, i) => `code-event:XF:app_${String(i)}`),
      ...Array.from(
        { length: 25 },
        (_, i) => `code-event:XF:entity_${String(i)}`,
      ),
      ...Array.from(
        { length: 25 },
        (_, i) => `code-event:XF:templater_${String(i)}`,
      ),
    ];
    const pages = splitLargePages(
      [draft("docs/devs/reference/code-events.md", covers)],
      data,
    );
    const sizes = sizesOf(pages);

    assert.deepEqual(sizes, {
      "index.md": 0,
      "application-and-requests.md": 25,
      "add-ons-entities-and-users.md": 25,
      "templates-and-content.md": 25,
    });
  });

  it("splits xf-dev commands into export, import and the rest", () => {
    /** @type {Record<string, string>} */
    const commands = {};
    const covers = [];
    for (const [i, name] of [
      "export",
      "export-x",
      "import",
      "import-y",
      "info",
    ].entries()) {
      for (let j = 0; j < 13; j++) {
        const id = `cli:XF:xf-dev:${name}-${String(i)}-${String(j)}`;
        commands[id] = j ? `xf-dev:${name}-${String(j)}` : `xf-dev:${name}`;
        covers.push(id);
      }
    }
    const pages = splitLargePages(
      [draft("docs/devs/reference/commands/xf-dev.md", covers)],
      { ...data, commands },
    );
    const sizes = sizesOf(pages);

    assert.deepEqual(sizes, {
      "index.md": 0,
      "export.md": 26,
      "import.md": 26,
      "other.md": 13,
    });
  });

  it("splits template functions into ranges of the alphabet", () => {
    const covers = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"].flatMap(
      (letter) =>
        Array.from(
          { length: 13 },
          (_, i) => `template-function:XF:${letter}${String(i)}`,
        ),
    );
    const pages = splitLargePages(
      [draft("docs/manual/reference/templates/functions.md", covers)],
      data,
    );

    assert.deepEqual(
      pages.map((entry) => [entry.title, entry.covers.length]),
      [
        ["Board URLs", 0],
        ["Template functions A to C", 39],
        ["Template functions D to G", 52],
        ["Template functions H to Z", 39],
      ],
    );
    assert.equal(
      pages[1]?.path,
      "docs/manual/reference/templates/functions/functions-a-to-c.md",
    );
  });
});

describe("alphabetRanges", () => {
  it("cuts at the letters nearest an even share", () => {
    const ids = [
      ...Array.from({ length: 40 }, (_, i) => `x:XF:a${String(i)}`),
      ...Array.from({ length: 10 }, (_, i) => `x:XF:m${String(i)}`),
      ...Array.from({ length: 30 }, (_, i) => `x:XF:s${String(i)}`),
    ];
    assert.deepEqual(
      alphabetRanges(ids).map((range) => [
        range.from,
        range.to,
        range.ids.length,
      ]),
      [
        ["a", "l", 40],
        ["m", "z", 40],
      ],
    );
  });

  it("keeps a list within the limit in one range", () => {
    assert.deepEqual(
      alphabetRanges(["x:XF:b", "x:XF:a"]).map((range) => [
        range.from,
        range.to,
        range.ids,
      ]),
      [["a", "z", ["x:XF:a", "x:XF:b"]]],
    );
  });
});

describe("planPages", () => {
  const inventory = [
    item("acp-task:XF:a", { curated: true, related: ["route:XF:public:x"] }),
    item("route:XF:public:x"),
    item("bb-code:XF:b"),
  ];
  const curated = [
    page("docs/manual/index.md", { type: "explanation" }),
    page("docs/manual/running/index.md", { type: "explanation" }),
    page("docs/manual/running/a.md", { covers: ["acp-task:XF:a"] }),
  ];
  const oldUrlMap = { "/manual/old-a": "docs/manual/running/a.md" };

  it("adds reference pages, homes linked items and fills url and replaces", () => {
    const pages = planPages({ pages: curated, inventory, data, oldUrlMap });
    const byPath = new Map(pages.map((entry) => [entry.path, entry]));

    assert.deepEqual(byPath.get("docs/manual/running/a.md")?.covers, [
      "acp-task:XF:a",
      "route:XF:public:x",
    ]);
    assert.deepEqual(byPath.get("docs/manual/running/a.md")?.replaces, [
      "/manual/old-a",
    ]);
    assert.equal(
      byPath.get("docs/manual/running/a.md")?.url,
      "/manual/running/a",
    );
    assert.deepEqual(byPath.get("docs/manual/reference/bb-codes.md")?.covers, [
      "bb-code:XF:b",
    ]);
    assert.equal(
      byPath.get("docs/manual/reference/bb-codes.md")?.batch,
      "reference-01",
    );
  });

  it("puts an old URL a page is still served at in its own replaces", () => {
    const pages = planPages({
      pages: curated,
      inventory,
      data,
      oldUrlMap,
      oldUrls: ["/", "/manual/old-a", "/manual/running"],
    });
    const byPath = new Map(pages.map((entry) => [entry.path, entry]));

    assert.deepEqual(byPath.get("docs/manual/running/index.md")?.replaces, [
      "/manual/running",
    ]);
    assert.deepEqual(byPath.get("docs/manual/index.md")?.replaces, []);
  });

  it("lists an old URL once when the map also has the page's own URL", () => {
    const pages = planPages({
      pages: curated,
      inventory,
      data,
      oldUrlMap: { "/manual/running": "docs/manual/running/index.md" },
      oldUrls: ["/manual/running"],
    });

    assert.deepEqual(
      pages.find(({ path }) => path === "docs/manual/running/index.md")
        ?.replaces,
      ["/manual/running"],
    );
  });

  it("gives the same plan when run on its own output", () => {
    const once = planPages({ pages: curated, inventory, data, oldUrlMap });
    const twice = planPages({ pages: once, inventory, data, oldUrlMap });

    assert.deepEqual(twice, once);
  });
});

describe("checkPlan", () => {
  const inventory = [item("bb-code:XF:a"), item("bb-code:XF:b")];
  const index = page("docs/manual/index.md", { type: "explanation" });

  it("passes a complete plan", () => {
    assert.deepEqual(
      checkPlan({
        pages: [
          index,
          page("docs/manual/a.md", {
            covers: ["bb-code:XF:a", "bb-code:XF:b"],
            replaces: ["/manual/a"],
          }),
        ],
        inventory,
        oldUrls: ["/", "/api/x", "/manual/a"],
        oldUrlMap: {},
      }),
      [],
    );
  });

  it("finds uncovered, doubly covered and unknown ids", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", { covers: ["bb-code:XF:a", "bb-code:XF:z"] }),
        page("docs/manual/b.md", { covers: ["bb-code:XF:a"] }),
      ],
      inventory,
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.ok(problems.includes("bb-code:XF:b: no page covers it"));
    assert.ok(
      problems.includes(
        "bb-code:XF:a: covered by docs/manual/a.md, docs/manual/b.md",
      ),
    );
    assert.ok(
      problems.includes("bb-code:XF:z: covered, but not in the inventory"),
    );
  });

  it("finds pages that break the folder rules", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/nodes/nodes.md", {
          covers: ["bb-code:XF:a", "bb-code:XF:b"],
        }),
      ],
      inventory,
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.ok(
      problems.some((problem) => problem.includes("named after its folder")),
    );
    assert.ok(problems.some((problem) => problem.includes("has no index.md")));
  });

  it("finds duplicate titles and reference pages over the limit", () => {
    const covers = Array.from(
      { length: 61 },
      (_, i) => `bb-code:XF:x${String(i)}`,
    );
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", {
          title: "Same",
          covers: ["bb-code:XF:a", "bb-code:XF:b"],
        }),
        page("docs/devs/index.md", { title: "same", type: "explanation" }),
        page("docs/devs/list.md", { type: "reference", covers }),
      ],
      inventory: [...inventory, ...covers.map((id) => item(id))],
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.ok(
      problems.includes("docs/devs/index.md: same title as docs/manual/a.md"),
    );
    assert.ok(
      problems.includes("docs/devs/list.md: covers 61 items, more than 60"),
    );
  });

  it("finds titles over 40 characters, except on exempt types", () => {
    const title = "a".repeat(41);
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", { title, type: "how-to" }),
        page("docs/manual/b.md", { title: `b${title}`, type: "reference" }),
      ],
      inventory: [],
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.deepEqual(
      problems.filter((problem) => problem.includes("title")),
      ["docs/manual/a.md: title is over 40 characters"],
    );
  });

  it("treats titles that differ only by a trailing s as the same", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", {
          title: "BB code",
          covers: ["bb-code:XF:a", "bb-code:XF:b"],
        }),
        page("docs/manual/b.md", { title: "BB codes" }),
      ],
      inventory,
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.ok(
      problems.includes("docs/manual/b.md: same title as docs/manual/a.md"),
    );
  });

  it("finds old URLs in no page's replaces, or in two", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", {
          covers: ["bb-code:XF:a", "bb-code:XF:b"],
          replaces: ["/manual/x"],
        }),
        page("docs/manual/b.md", { replaces: ["/manual/x"] }),
      ],
      inventory,
      oldUrls: ["/manual/a", "/manual/x"],
      oldUrlMap: { "/manual/x": "docs/manual/a.md" },
    });

    assert.ok(problems.includes("old URL /manual/a: in no page's replaces"));
    assert.ok(
      problems.includes(
        "old URL /manual/x: replaced by docs/manual/a.md, docs/manual/b.md",
      ),
    );
  });

  it("finds a replaced URL that isn't an old URL", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", {
          covers: ["bb-code:XF:a", "bb-code:XF:b"],
          replaces: ["/manual/a", "/manual/typo"],
        }),
      ],
      inventory,
      oldUrls: ["/manual/a"],
      oldUrlMap: {},
    });

    assert.deepEqual(problems, [
      "old URL /manual/typo: in replaces, but not in data/old-urls.txt",
    ]);
  });

  it("finds oversized batches", () => {
    const pages = [
      index,
      ...Array.from({ length: 9 }, (_, i) =>
        page(`docs/manual/p${String(i)}.md`),
      ),
    ];
    pages[1]?.covers.push("bb-code:XF:a", "bb-code:XF:b");
    const problems = checkPlan({
      pages,
      inventory,
      oldUrls: [],
      oldUrlMap: {},
    });

    assert.ok(problems.includes("batch running-01: 10 pages, more than 8"));
  });

  it("finds unmapped old URLs and needless or broken map entries", () => {
    const problems = checkPlan({
      pages: [
        index,
        page("docs/manual/a.md", { covers: ["bb-code:XF:a", "bb-code:XF:b"] }),
      ],
      inventory,
      oldUrls: ["/manual/old", "/manual/a", "/manual/gone"],
      oldUrlMap: {
        "/manual/a": "docs/manual/a.md",
        "/manual/gone": "docs/manual/missing.md",
      },
    });

    assert.ok(
      problems.includes("old URL /manual/old: no page serves or replaces it"),
    );
    assert.ok(
      problems.some((problem) => problem.includes("/manual/a is served by")),
    );
    assert.ok(
      problems.some((problem) => problem.includes("which isn't planned")),
    );
  });
});
