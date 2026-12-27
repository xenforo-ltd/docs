import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import {
  generate,
  loadData,
  replaceBlock,
} from "./generate-reference-pages.mjs";
import { HOMES } from "./plan-reference-pages.mjs";
import { Context, relativeLink } from "./reference-pages/context.mjs";
import { RENDERERS, routeUrls, schedule } from "./reference-pages/kinds.mjs";
import {
  code,
  fromHtml,
  fromText,
  join,
  paragraph,
  stringify,
  table,
} from "./reference-pages/markdown.mjs";
import { defaultParts, forThePage, type } from "./reference-pages/options.mjs";

/**
 * @typedef {import("./reference-pages/context.mjs").Data} Data
 * @typedef {import("./reference-pages/context.mjs").Page} Page
 * @typedef {import("./reference-pages/options.mjs").Option} Option
 */

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OPTIONS = "docs/manual/reference/options";

/** @param {string} value */
const escaped = (value) =>
  value.replaceAll(/[$()*+.?[\\\]^{|}]/gu, String.raw`\$&`);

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

  it("keeps a value in one code span", () => {
    for (const value of [
      "index.php?",
      "public:template_name",
      "public:template_name:name",
      "my_group.welcome_message",
      "Demo/Thing:app_setup",
      "$data['one']['two']",
    ]) {
      assert.deepEqual(fromText(value), [code(value)]);
    }
  });

  it("keeps a quoted value in the code span of its option", () => {
    assert.deepEqual(fromText("--a 'GET b/' --a 'GET b/{id}/'"), [
      code("--a 'GET b/' --a 'GET b/{id}/'"),
    ]);
  });

  it("drops the quotes around code, and knows dot files", () => {
    assert.equal(
      stringify([
        paragraph(
          fromText(
            "Use 'public:template_name' in .phpstorm.meta.php or .claude/skills. It's fine.",
          ),
        ),
      ]),
      "Use `public:template_name` in `.phpstorm.meta.php` or `.claude/skills`. It's fine.\n",
    );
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
      "See Server error log (**Logs > Server error log**).\n",
    );
    assert.equal(
      markdown('Look (in <a href="admin.php?logs/errors">the log</a>).'),
      "Look (in the log, **Logs > Server error log**).\n",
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
      forThePage(
        "Set the size in KB. This server limits it to <b>{serverMaxFileSize}</b> KB.",
      ),
      "Set the size in KB.",
    );
    assert.equal(
      forThePage("Select it from the list above."),
      "Select it from the list.",
    );
  });
});

describe("options", () => {
  /** @param {Option} o */
  const defaults = (o) =>
    stringify([paragraph(join(defaultParts(o), "; "))]).trim();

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
        editFormat: "spinbox",
        dataType: "positive_integer",
        params: { min: "0", units: "Days" },
      }),
      "A whole number, 1 or more, in days",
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
    assert.equal(of({ default: [] }), "Empty");
    assert.throws(() => of({ default: { host: "a" } }), /no labels/u);
    assert.equal(
      defaults(option("defaultStyleId", { default: 1 })),
      "The style with the ID `1`",
    );
    assert.equal(defaults(option("addBanUserGroup", { default: 0 })), "None");
    assert.match(
      defaults(option("import_vb_table", { default: "import_table_name" })),
      /^`import_table_name`, a placeholder/u,
    );
  });

  it("shows the default of an option's own control with its labels", () => {
    const enabled = [{ key: "enabled" }];
    /** @type {Option["form"]} */
    const form = [
      { key: "enabled", type: "switch", label: "", units: "", within: [] },
      {
        key: "days",
        type: "value",
        label: "Keep for",
        units: "Days",
        within: enabled,
      },
      {
        key: "format",
        type: "choice",
        label: "Format",
        units: "",
        choices: [
          { value: "", label: "Plain" },
          { value: "x", label: "Custom" },
        ],
        within: enabled,
      },
      {
        key: "custom",
        type: "value",
        label: "Custom format",
        units: "",
        within: [...enabled, { key: "format", value: "x" }],
      },
      { key: "hash", type: "switch", label: "Hash it", units: "", within: [] },
    ];
    /** @param {object} value */
    const own = (value) =>
      option("a", {
        editFormat: "template",
        dataType: "array",
        form,
        default: value,
      });
    assert.equal(
      defaults(own({ enabled: "1", days: "1", format: false, last_sent: 5 })),
      "On; Keep for: 1 day; Format: Plain; Hash it: Off",
    );
    assert.equal(
      defaults(own({ enabled: "1", days: "", format: "x", custom: "a_b" })),
      "On; Keep for: Empty; Format: Custom; Custom format: `a_b`; Hash it: Off",
    );
    assert.equal(
      defaults(own({ enabled: "0", days: "7" })),
      "Off; Hash it: Off",
    );
    assert.equal(type(own({})), "Several settings");
    assert.equal(
      type({ ...own({}), form: form.slice(0, 2) }),
      "On or off, with more settings",
    );
    assert.throws(
      () => defaults(own({ enabled: 1, format: "y" })),
      /choice y/u,
    );
    assert.deepEqual(
      defaultParts({ ...own({ host: "" }), form: undefined, editable: false }),
      [],
    );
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
  const data = loadData(ROOT);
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

describe("a page for each kind", () => {
  const data = loadData(ROOT);
  const pages = generate(data, () => undefined).changes;
  const everything = [...pages.values()].join("\n");
  /** @param {string} kind */
  const items = (kind) =>
    data.references.find((reference) => reference.kind === kind)?.items ?? [];
  /** @param {string} file */
  const read = (file) => pages.get(file) ?? assert.fail(`no ${file}`);

  it("names no stored key in the default of an option", () => {
    assert.doesNotMatch(everything, /`\w+`: `/u);
    assert.doesNotMatch(everything, /Its own control/u);
  });

  it("says both things an option can need to be shown", () => {
    assert.match(
      read("docs/manual/reference/options/debug.md"),
      /## Current version ID[^#]*#currentVersionId\}[\s\S]*?only in \[debug mode\][^\n]*, when \[advanced options\][^\n]* are shown/u,
    );
  });

  it("has every help entry for BB codes", () => {
    const page = read("docs/manual/reference/bb-codes.md");
    /** @typedef {{ title: string, description: string | null }} Help */
    const entries = items("bb-code")
      .filter(({ addOn, description }) => addOn === "XF" && description)
      .flatMap((item) => {
        const { moreHelp = [] } = /** @type {{ moreHelp?: Help[] }} */ (item);
        return [item, ...moreHelp];
      });
    for (const { title } of entries) {
      const heading = title.slice(title.indexOf(" - ") + 3);
      assert.ok(page.includes(`## ${heading}\n`), title);
    }
    assert.match(page, /`\[TABLE\]`, `\[TD\]`, `\[TH\]`, `\[TR\]`/u);
    assert.match(page, /`\[URL=link\]`, `\[EMAIL=address\]`/u);
    assert.match(page, /## Other BB codes[\s\S]*- `\[HR\]`/u);
  });

  it("has every permission, with its values", () => {
    for (const { nativeId } of items("permission")) {
      assert.ok(everything.includes(`\`${nativeId}\``), nativeId);
    }
    assert.match(
      read("docs/manual/reference/permissions/general.md"),
      /\| Maximum [^|]*\| Unlimited or a number \|/u,
    );
  });

  it("has every command, with the defaults its description leaves out", () => {
    for (const { nativeId } of items("cli")) {
      assert.ok(everything.includes(`php cmd.php ${nativeId}`), nativeId);
    }
    assert.match(everything, /--max-execution-time[^\n]*\(default: `55`\)/u);
    assert.doesNotMatch(everything, /Default: 500\. \(default/u);
  });

  it("shows no value from the reader's own board in a BB code example", () => {
    const page = read("docs/manual/reference/bb-codes.md");
    assert.match(page, /^\[IMG\]https:\/\/www\.example\.com/mu);
    assert.match(page, /^\[USER=1\]Username\[\/USER\]$/mu);
  });

  it("marks the arguments a code event passes by reference", () => {
    const page = read(
      "docs/devs/reference/code-events/application-and-requests.md",
    );
    assert.match(
      page,
      /`app_api_validate_request`[\s\S]*?`\$request`[\s\S]*?`&\$result`[\s\S]*?`&\$error`[\s\S]*?`&\$code`/u,
    );
  });

  it("describes every command option", () => {
    assert.doesNotMatch(everything, /^\| `[^|]*--[a-z-]+[^|]*` \| \|$/mu);
  });

  it("sends the manual's readers to pages for them", () => {
    for (const [path, content] of pages) {
      if (/^docs\/manual\/(?!.*(?:xf-designer|options\/debug))/u.test(path)) {
        assert.doesNotMatch(content, /\]\([./]*\/devs\/guides\//u, path);
      }
    }
    assert.match(
      read("docs/manual/reference/board-urls/admin-control-panel.md"),
      /^\| `cron` \|.*manage-cron-entries\.md/mu,
    );
  });

  it("has every template tag, and those that go inside others", () => {
    for (const { title } of items("template-tag")) {
      assert.ok(everything.includes(`| \`${title}\` |`), title);
    }
    const landing = read("docs/manual/reference/templates/tags/index.md");
    assert.match(landing, /\| `xf:else` \| `xf:foreach`, `xf:if` \|/u);
    assert.match(landing, /\| `xf:cell` \| `xf:datarow` \|/u);
  });

  it("has every menu entry of the admin control panel", () => {
    const text = [
      "docs/manual/reference/admin-control-panel-pages.md",
      "docs/devs/reference/admin-control-panel-pages.md",
    ]
      .map((file) => read(file).split("<!-- generated:start -->")[1])
      .join("\n")
      .replaceAll("\\&", "&");
    const rows = text.split("\n").filter((line) => line.startsWith("| **"));
    for (const item of items("acp-navigation")) {
      const { path: menu } = /** @type {{ path: string[] }} */ (
        /** @type {unknown} */ (item)
      );
      const isHere = (/** @type {string} */ row, /** @type {string} */ cell) =>
        new RegExp(`^\\| \\*\\*\\[?${escaped(cell)}(?:\\]|\\*)`, "u").test(row);
      const own = rows.some((row) => isHere(row, menu.join(" > ")));
      const inSection = rows.some(
        (row) =>
          isHere(row, menu.slice(0, -1).join(" > ")) &&
          row.split(" | ")[1].includes(menu.at(-1) ?? ""),
      );
      assert.ok(own || inSection, item.id);
    }
  });

  it("has every public and admin route once", () => {
    const text = [
      "docs/devs/reference/routes.md",
      "docs/manual/reference/board-urls/admin-control-panel.md",
      "docs/manual/reference/board-urls/forums-and-content.md",
      "docs/manual/reference/board-urls/members-and-accounts.md",
    ]
      .map(read)
      .join("\n");
    const shown = [...text.matchAll(/^\| `([^`]+)` \| `(admin\.php)?/gmu)].map(
      ([, route, admin]) => `${admin ? "admin" : "public"}:${route}`,
    );
    const routes = items("route")
      .map(({ nativeId }) => nativeId)
      .filter((id) => !id.startsWith("api:"));
    assert.deepEqual(shown.sort(), routes.sort());
  });

  it("homes each entry in HOMES on the page it names", () => {
    for (const [id, home] of Object.entries(HOMES)) {
      const page = data.pages.find((p) => p.covers.includes(id));
      assert.equal(page?.path, home, id);
    }
  });
});

describe("--check", () => {
  const copy = mkdtempSync(path.join(tmpdir(), "reference-pages-"));
  before(() => {
    for (const folder of ["data", "docs", "scripts"]) {
      cpSync(path.join(ROOT, folder), path.join(copy, folder), {
        recursive: true,
      });
    }
    for (const file of ["package.json", ".remarkrc.mjs"]) {
      cpSync(path.join(ROOT, file), path.join(copy, file));
    }
    symlinkSync(
      path.join(ROOT, "node_modules"),
      path.join(copy, "node_modules"),
    );
  });
  after(() => {
    rmSync(copy, { recursive: true });
  });

  const check = () => {
    try {
      execFileSync(
        process.execPath,
        ["scripts/generate-reference-pages.mjs", "--check"],
        { cwd: copy, stdio: "pipe", encoding: "utf8" },
      );
      return "";
    } catch (error) {
      return /** @type {{ stderr: string }} */ (error).stderr;
    }
  };

  it("passes on the committed pages, and names one that's out of date", () => {
    assert.equal(check(), "");

    const file = "docs/manual/reference/criteria.md";
    const absolute = path.join(copy, file);
    const edited = readFileSync(absolute, "utf8").replace("## User", "## Any");
    writeFileSync(absolute, edited);
    assert.match(check(), new RegExp(`^${escaped(file)} is out of date`, "mu"));
    assert.equal(readFileSync(absolute, "utf8"), edited);
  });
});

describe("relativeLink", () => {
  it("starts with a dot", () => {
    assert.equal(relativeLink("docs/a/b.md", "docs/a/c.md"), "./c.md");
    assert.equal(relativeLink("docs/a/b.md", "docs/c.md"), "../c.md");
  });
});
