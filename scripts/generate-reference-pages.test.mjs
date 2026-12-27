import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  generate,
  loadData,
  replaceBlock,
} from "./generate-reference-pages.mjs";
import { Context, relativeLink } from "./reference-pages/context.mjs";
import { RENDERERS, routeUrls, schedule } from "./reference-pages/kinds.mjs";
import {
  code,
  fromHtml,
  fromText,
  paragraph,
  stringify,
  table,
} from "./reference-pages/markdown.mjs";
import {
  defaultValue,
  type,
  withoutBoardValues,
} from "./reference-pages/options.mjs";

/**
 * @typedef {import("./reference-pages/context.mjs").Data} Data
 * @typedef {import("./reference-pages/context.mjs").Page} Page
 * @typedef {import("./reference-pages/options.mjs").Option} Option
 */

const OPTIONS = "docs/manual/reference/options";

/**
 * @param {Partial<Page>} page
 * @returns {Page}
 */
const page = (page) => ({
  path: "docs/manual/a.md",
  title: "A page",
  description: "A page.",
  type: "how-to",
  covers: [],
  replaces: [],
  batch: "manual-01",
  ...page,
});

/**
 * @param {string} nativeId
 * @param {Partial<Option>} [option]
 * @returns {Option}
 */
const option = (nativeId, option) => ({
  id: `option:XF:${nativeId}`,
  addOn: "XF",
  nativeId,
  title: nativeId,
  description: null,
  newSince2314: false,
  groups: ["basic"],
  displayOrder: { basic: 10 },
  advanced: false,
  editFormat: "onoff",
  params: {},
  choices: [],
  dataType: "boolean",
  default: true,
  ...option,
});

/** The pages every option page links to. */
const LINKED = [
  "docs/manual/concepts/board/options.md",
  "docs/manual/running/system/admin-control-panel/change-an-option.md",
  "docs/manual/running/system/admin-control-panel/show-advanced-options.md",
  "docs/devs/concepts/add-ons/debugging.md",
].map((path) => page({ path, title: path }));

/**
 * @param {Partial<Data> & { options?: Option[] }} [data]
 * @returns {Data}
 */
function dataWith({ options = [], pages = [], inventory = [] } = {}) {
  return {
    pages: [...LINKED, ...pages],
    inventory,
    version: "2.3.15",
    references: [
      {
        kind: "option",
        items: options,
        groupTitles: { basic: "Basic options", debug: "Debug options" },
        debugOnlyGroups: ["debug"],
      },
      {
        kind: "acp-navigation",
        items: [
          Object.assign(option("log"), {
            title: "Server error log",
            link: "logs/errors",
            path: ["Logs", "Server error log"],
          }),
        ],
      },
    ],
  };
}

const BASIC = page({
  path: `${OPTIONS}/basic.md`,
  title: "Basic options",
  description:
    "The options under Setup > Options > Basic options, with what each one controls.",
  type: "reference",
  batch: "reference-08",
  covers: ["option:XF:title"],
});

/**
 * @param {string} html
 * @param {Partial<Page>} [from]
 */
const markdown = (html, from) => {
  const context = new Context(
    dataWith({ options: [option("title")], pages: [BASIC] }),
  );
  return stringify(fromHtml(html, context.linkResolver(page(from ?? {}))));
};

describe("text from XenForo", () => {
  it("turns HTML into Markdown", () => {
    assert.equal(
      markdown("One<br />\n<br />\nTwo <b>bold</b> <i>a &gt; b</i>.<br>"),
      "One\n\nTwo **bold** _a > b_.\n",
    );
    assert.equal(
      markdown(
        "<p>Call <code><em>get()</em></code>:</p>\n<pre>a &amp;$b\n\tc</pre>",
      ),
      "Call `get()`:\n\n```php\na &$b\n\tc\n```\n",
    );
  });

  it("fails on a tag it doesn't know, or one that isn't closed", () => {
    assert.throws(() => markdown("<video>"), /Unknown tag <video>/u);
    assert.throws(() => markdown("<b>bold"), /isn't closed/u);
    assert.throws(() => markdown("<code>x"), /isn't closed/u);
  });

  it("puts placeholders and code in code spans", () => {
    assert.equal(
      stringify([
        paragraph(
          fromText(
            "Use {title} with --force in _output/a.php, \\XF\\App or [CODE=x]; mail bounce+a@example.com. A Mac/PC.",
          ),
        ),
      ]),
      "Use `{title}` with `--force` in `_output/a.php`, `\\XF\\App` or `[CODE=x]`; mail `bounce+a@example.com`. A Mac/PC.\n",
    );
    assert.equal(markdown("<strong>{ip}</strong>"), "`{ip}`\n");
  });

  it("escapes what Markdown would swallow", () => {
    const value = stringify([
      paragraph("Enter <token> or *stars*"),
      table(["A|B"], [[code("int|string")]]),
    ]);
    assert.equal(
      value,
      "Enter \\<token> or \\*stars\\*\n\n| A\\|B |\n| --- |\n| `int\\|string` |\n",
    );
  });

  it("turns links into the admin control panel into menu paths", () => {
    const link = (/** @type {string} */ href, /** @type {string} */ text) =>
      markdown(`See <a href="${href}">${text}</a>.`);
    assert.equal(
      link("admin.php?logs/errors/#a", "Server error log"),
      "See **Logs > Server error log**.\n",
    );
    assert.equal(
      link("admin.php?logs/errors", "the errors"),
      "See the errors (**Logs > Server error log**).\n",
    );
    assert.equal(
      link("admin.php?logs/errors", "here"),
      "See at **Logs > Server error log**.\n",
    );
    assert.equal(link("{link}", "the list"), "See the list.\n");
    assert.equal(
      link("admin.php?options/title/view", "the title"),
      "See [the title](./reference/options/basic.md#title).\n",
    );
    assert.equal(
      link("https://www.example.com/a", "here"),
      "See [example.com](https://www.example.com/a).\n",
    );
  });

  it("leaves out the sentences about the reader's own server", () => {
    assert.equal(
      withoutBoardValues(
        "Set the size in KB. This server limits it to <b>{serverMaxFileSize}</b> KB.",
      ),
      "Set the size in KB.",
    );
  });
});

describe("options", () => {
  /** @param {Option} o */
  const defaults = (o) => stringify([paragraph(defaultValue(o).inline)]).trim();

  it("says what a reader can enter", () => {
    /** @param {Partial<Option>} o */
    const typeOf = (o) => type(option("a", o));
    assert.equal(typeOf({}), "On or off");
    assert.equal(
      typeOf({
        editFormat: "spinbox",
        dataType: "positive_integer",
        params: { max: "50", units: "Days" },
      }),
      "A whole number from 1 to 50, in days",
    );
    assert.equal(
      typeOf({
        editFormat: "onofftextbox",
        dataType: "array",
        params: { type: "spinbox", min: "0" },
      }),
      "On or off, with a whole number, 0 or more",
    );
    assert.equal(
      typeOf({
        editFormat: "radio",
        choices: [
          { value: "a", label: "First" },
          { value: "b", label: "Second, or both" },
        ],
      }),
      "One of: First; Second, or both",
    );
    assert.throws(() => typeOf({ editFormat: "new" }), /unknown format/u);
  });

  it("shows defaults in words", () => {
    /** @param {Partial<Option>} o */
    const of = (o) => defaults(option("a", o));
    assert.equal(of({}), "On");
    assert.equal(of({ default: 1, params: { units: "Days" } }), "1 day");
    assert.equal(of({ default: "" }), "Empty");
    assert.equal(of({ default: "zip\ntxt" }), "`zip`, `txt`");
    assert.equal(
      of({ default: "b", choices: [{ value: "b", label: "Second" }] }),
      "Second",
    );
    assert.equal(
      of({
        default: { enabled: "1", days: "7" },
        params: {
          onoff: "enabled",
          value: "days",
          type: "spinbox",
          units: "Days",
        },
      }),
      "On; 7 days",
    );
    assert.equal(
      of({ default: { enabled: false, host: "", port: 25 } }),
      "Off; `port`: `25`",
    );
    assert.equal(of({ default: { host: "" } }), "Empty");
    assert.equal(of({ default: [] }), "Empty");
  });

  it("gives each option an anchor, and links the others in its group", () => {
    const context = new Context(
      dataWith({
        options: [
          option("title", { displayOrder: { basic: 20 }, advanced: true }),
          option("first", { newSince2314: true }),
          option("other", {
            groups: ["basic", "debug"],
            displayOrder: { basic: 1, debug: 1 },
          }),
          option("hidden", { groups: ["debug"], displayOrder: { debug: 1 } }),
        ],
        pages: [
          { ...BASIC, covers: ["option:XF:title", "option:XF:first"] },
          page({
            path: `${OPTIONS}/debug.md`,
            description: "Setup > Options > Debug options, and",
            covers: ["option:XF:other", "option:XF:hidden"],
          }),
        ],
      }),
    );
    const render = (/** @type {string} */ path) =>
      stringify(RENDERERS.option(context.page(path), context));

    const basic = render(`${OPTIONS}/basic.md`);
    assert.ok(
      basic.indexOf("## first {#first}") < basic.indexOf("## title {#title}"),
    );
    assert.match(basic, /This needs XenForo `2\.3\.15` or later\./u);
    assert.match(basic, /\*\*Shown:\*\* only when \[advanced options\]/u);
    assert.match(basic, /- \[other\]\(\.\/debug\.md#other\)\n$/u);

    const debug = render(`${OPTIONS}/debug.md`);
    assert.equal(debug.match(/only in \[debug mode\]/gu)?.length, 1);
    assert.match(
      debug,
      /\*\*Also in:\*\* \*\*Setup > Options > Basic options/u,
    );
  });
});

describe("schedules and routes", () => {
  it("puts a cron entry's schedule in words", () => {
    /**
     * @param {number[]} hours
     * @param {number[]} minutes
     */
    const daily = (hours, minutes) =>
      schedule({ day_type: "dom", dom: [-1], hours, minutes });
    assert.equal(daily([14], [5]), "Every day at 14:05 UTC");
    assert.equal(daily([-1], [0]), "Every hour, on the hour");
    assert.equal(
      daily([-1], [2, 32]),
      "Every 30 minutes, starting at 2 minutes past the hour",
    );
    assert.equal(daily([-1], [2, 5]), "Every hour, at 2 and 5 minutes past");
    assert.equal(
      schedule({
        day_type: "dow",
        dow: [0, 3],
        hours: [5],
        minutes: [37],
      }),
      "Sunday and Wednesday at 05:37 UTC",
    );
  });

  it("writes a route's URLs with placeholders", () => {
    assert.deepEqual(routeUrls("public:account", null), ["account/"]);
    assert.deepEqual(
      routeUrls(
        "public:threads/post",
        ":+int<thread_id,title>/post-:+int_p<post_id>",
      ),
      ["threads/<title>.<thread_id>/post-<post_id>"],
    );
    assert.deepEqual(
      routeUrls("public:forums", ":str_int<node_name,node_id,title>/:page"),
      ["forums/<node_name>/", "forums/<title>.<node_id>/"],
    );
    assert.deepEqual(routeUrls("admin:warnings/actions", "actions/:int<id>/"), [
      "admin.php?warnings/actions/<id>/",
    ]);
  });
});

describe("generate", () => {
  const tasks = Array.from({ length: 10 }, (_, index) =>
    page({
      path: `docs/manual/task-${String(index)}.md`,
      title: `Task ${String(index)}`,
      covers: [`acp-task:XF:${String(index)}`],
    }),
  );
  const landing = page({
    path: `${OPTIONS}/index.md`,
    title: "Options by group",
    type: "reference",
    batch: "reference-08",
  });
  const data = dataWith({
    options: [option("title"), option("second")],
    pages: [
      landing,
      { ...BASIC, covers: ["option:XF:title", "option:XF:second"] },
      ...tasks,
    ],
    inventory: tasks.map(({ covers }, index) => ({
      id: covers[0],
      curated: true,
      related:
        index === 5
          ? ["option:XF:title", "option:XF:second"]
          : ["option:XF:title"],
    })),
  });

  /** @param {Map<string, string>} files */
  const run = (files) => {
    const result = generate(data, (path) => files.get(path));
    for (const [path, content] of result.changes) {
      files.set(path, content);
    }
    return result;
  };

  /** @returns {Map<string, string>} */
  const written = () => {
    /** @type {Map<string, string>} */
    const files = new Map();
    run(files);
    return files;
  };

  it("writes a whole page over a stub, and changes nothing the second time", () => {
    const files = written();
    assert.deepEqual([...files.keys()], [landing.path, BASIC.path]);
    const content = files.get(BASIC.path) ?? "";
    assert.match(
      content,
      /^replaces: \[\]\nverified: ""\nsidebar_position: \d+\n---\n\nThese /mu,
    );
    assert.ok(!content.includes("Being written"));
    assert.match(
      files.get(landing.path) ?? "",
      /- \[Basic options\]\(\.\/basic\.md\)/u,
    );

    assert.equal(run(files).changes.size, 0);
  });

  it("lists up to eight related pages, the most used first", () => {
    const section = written().get(BASIC.path)?.split("## Related\n\n")[1] ?? "";
    const links = section.trim().split("\n");
    assert.equal(links.length, 8);
    assert.equal(links[0], "- [Task 5](../../task-5.md)");
    assert.equal(links.at(-1), "- [Options by group](./index.md)");
  });

  it("changes only the generated part of a written page", () => {
    const files = written();
    const original = files.get(BASIC.path) ?? "";
    const edited = original
      .replace("These [options]", "All of these [options]")
      .replace("## Related", "## See also");
    files.set(
      BASIC.path,
      edited.replace("**Default:** On", "**Default:** Off"),
    );

    assert.deepEqual([...run(files).changes.keys()], [BASIC.path]);
    assert.equal(files.get(BASIC.path), edited);
  });

  it("refuses a written page without its markers", () => {
    const files = written();
    files.set(BASIC.path, "---\ntitle: A\n---\n\nWritten by hand.\n");
    const { changes, errors } = run(files);
    assert.equal(changes.size, 0);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /basic\.md needs one/u);
  });

  it("needs exactly one pair of markers, in order", () => {
    const [start, end] = ["<!-- generated:start -->", "<!-- generated:end -->"];
    assert.equal(replaceBlock(`a ${start} b ${end} c`, "$&"), "a $& c");
    assert.equal(replaceBlock(`${end} ${start}`, "x"), null);
    assert.equal(replaceBlock(`${start} ${start} ${end}`, "x"), null);
    assert.equal(replaceBlock(start, "x"), null);
  });
});

describe("the committed data", () => {
  const data = loadData(new URL("..", import.meta.url).pathname);
  const pages = generate(data, () => undefined).changes;

  it("fills every planned reference page", () => {
    const planned = data.pages.filter((p) => p.batch.startsWith("reference-"));
    assert.deepEqual(
      [...pages.keys()],
      planned.map((p) => p.path),
    );
  });

  it("leaves no HTML or phrase placeholder in the text", () => {
    for (const [path, content] of pages) {
      const text = content
        .replace(/^---\n[\s\S]*?\n---\n/u, "")
        .replaceAll(/<!--.*?-->/gu, "")
        .replaceAll(/^```[\s\S]*?^```/gmu, "")
        .replaceAll(/`[^`\n]*`/gu, "");
      assert.doesNotMatch(text, /(?<!\\)<\/?[a-z]/iu, path);
      assert.doesNotMatch(text, /\{(?!#)/u, path);
      assert.doesNotMatch(text, /&(?:amp|gt|lt|quot);/u, path);
    }
  });
});

describe("relativeLink", () => {
  it("starts with a dot", () => {
    assert.equal(relativeLink("docs/a/b.md", "docs/a/c.md"), "./c.md");
    assert.equal(relativeLink("docs/a/b.md", "docs/c.md"), "../c.md");
  });
});
