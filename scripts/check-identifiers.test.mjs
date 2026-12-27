import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { checkPage, loadKnown } from "./check-identifiers.mjs";
import { STUB_BODY } from "./scaffold-pages.mjs";

const script = fileURLToPath(new URL("check-identifiers.mjs", import.meta.url));

/** @type {import("./check-identifiers.mjs").Known} */
const known = {
  paths: new Set([
    "Appearance",
    "Appearance > Widgets",
    "Groups & permissions",
    "Groups & permissions > Permissions",
    "Groups & permissions > Permissions > Node permissions",
    "Setup",
    "Setup > Options",
    "Setup > Options > Basic options",
  ]),
  options: new Set(["boardTitle"]),
  permissions: new Set(["forum.viewOthers", "general.view"]),
  events: new Set(["entity_structure"]),
  config: new Set(["cache", "enableMail"]),
  commands: new Set(["xf:upgrade", "xf-dev:import"]),
  tags: new Set(["xf:if", "xf:else", "xf:title"]),
  functions: new Set(["count", "phrase"]),
  filters: new Set(["number", "default"]),
};

/**
 * @param {string} content
 * @param {string} [page]
 * @returns {string[]} The values at fault.
 */
const values = (content, page = "manual/a.md") =>
  checkPage(page, content, known).map(({ value }) => value);

/** @param {string} content */
const inDevs = (content) => values(content, "devs/a.md");

describe("control panel paths", () => {
  it("accepts menu entries, menus and option groups", () => {
    assert.deepEqual(
      values(
        "Go to **Appearance > Widgets**, **Groups & permissions >\nPermissions** or **Setup > Options > [Basic options](./b.md)**.\n",
      ),
      [],
    );
  });

  it("finds a renamed entry, a missing menu and a wrong order", () => {
    assert.deepEqual(
      checkPage(
        "manual/a.md",
        "One.\n\n**Appearance > Gadgets**\n\n- **Groups & permissions > Node permissions**\n\n**Options > Basic options**\n",
        known,
      ),
      [
        {
          line: 3,
          value: "Appearance > Gadgets",
          reason: 'no "Gadgets" under Appearance',
        },
        {
          line: 5,
          value: "Groups & permissions > Node permissions",
          reason:
            'no "Node permissions" under Groups & permissions; the data has Groups & permissions > Permissions > Node permissions',
        },
        {
          line: 7,
          value: "Options > Basic options",
          reason:
            'no "Options" menu; the data has Setup > Options > Basic options',
        },
      ],
    );
  });

  it("finds different capitals, and an option in a path", () => {
    assert.deepEqual(
      values(
        "**Setup > Options > Basic Options**, **Setup > Options > Basic options > Board title**\n",
      ),
      [
        "Setup > Options > Basic Options",
        "Setup > Options > Basic options > Board title",
      ],
    );
  });

  it("ignores bold text that isn't a control panel path", () => {
    assert.deepEqual(
      values(
        "**Save**, **Upgrade to <version>...**, **Posts > 5**, **What's new > Featured content**, Appearance > Gadgets\n",
      ),
      [],
    );
  });

  it("accepts a path on the allow list", () => {
    assert.deepEqual(values("**Setup > XenForo Cloud > Backups**\n"), []);
  });

  it("accepts an entry a developer example adds, under a real menu", () => {
    const page =
      "**Setup > Options > Example options**, **Setup > Extras > Example options**\n";

    assert.deepEqual(inDevs(page), ["Setup > Extras > Example options"]);
    assert.equal(values(page).length, 2);
  });
});

describe("identifiers", () => {
  it("checks options", () => {
    assert.deepEqual(
      values(
        "- **Option ID:** `boardName`\n- `$xf.options.boardTitel` and `$xf.options.boardTitle`\n\n```php\n$a = \\XF::options()->boardTitle;\n$b = \\XF::options()->boardUrl;\n\\XF::options()->offsetExists('x');\n```\n",
      ),
      ["boardName", "boardTitel", "boardUrl"],
    );
  });

  it("checks permissions", () => {
    assert.deepEqual(
      values(
        "`hasPermission('general', 'view')`, `hasPermission('general', 'edit')`, `hasNodePermission($node->node_id, 'view')`, `hasNodePermission($id, 'viewAll')`, `hasContentPermission('node', $id, 'edit')`, `hasContentPermission('category', $id, 'edit')`, `hasPermission()`\n\n**Permission ID:** `forum.edit`\n",
      ),
      ["general.edit", "forum.viewAll", "forum.edit", "forum.edit"],
    );
  });

  it("checks code events", () => {
    assert.deepEqual(
      values(
        'The `entity_struct` code event, the code event `entity_structure`, the `post_insert` event.\n\n```php\n\\XF::fire(\'templater_setup\', []);\n```\n\n```xml\n<listener event_id="app_setup" callback_class="A" />\n```\n',
      ),
      ["entity_struct", "templater_setup", "app_setup"],
    );
  });

  it("skips the config.php settings of an old forum's software", () => {
    const content = "`$config['super_admins']`\n";
    const importers = "manual/official-add-ons/importers/sources/a.md";
    assert.deepEqual(values(content, importers), []);
    assert.deepEqual(values(content), ["super_admins"]);
  });

  it("checks config.php settings by their first key", () => {
    assert.deepEqual(
      values(
        "`$config['cache']['nope']`, `$config['enablemail']`\n\n```php\n$config['enableMail'] = false;\n$config['enableEmail'] = false;\n    $config['local'] = 1;\n```\n",
      ),
      ["enablemail", "enableEmail"],
    );
  });

  it("checks commands, in spans and in shell blocks", () => {
    assert.deepEqual(
      values(
        "`xf-dev:import`, `xf-dev:imports`, `xf-dev:<name>`, `xf:`, `php cmd.php list xf-dev`\n\n```bash\nphp cmd.php xf:upgrade\nphp cmd.php xf:update --force\n```\n\n```js\non('xf:whatever');\n```\n",
      ),
      ["xf-dev:imports", "xf:update"],
    );
  });

  it("checks tags, functions and filters", () => {
    assert.deepEqual(
      values(
        "`<xf:if>`, `xf:title`, `<xf:iff>`, `<xf:comment>`\n\n```html\n<xf:if is=\"counts($a) > 1\">\n  {{ phrase('some(text)') }}{{ $x.method() }}\n  {{ phrases('x') }}{$n|number}{$n|numbers}\n  {{ $n|default('a|b') }}{{ $a || count($b) }}\n</xf:if>\n```\n\n`${{ hashFiles('x') }}`\n",
      ),
      ["xf:iff", "counts", "phrases", "numbers"],
    );
  });

  it("gives the line, and the name with other capitals", () => {
    assert.deepEqual(
      checkPage(
        "manual/a.md",
        "---\ntitle: A\n---\n\nText.\n\n```php\n\n$config['EnableMail'] = false;\n```\n",
        known,
      ),
      [
        {
          line: 9,
          value: "EnableMail",
          reason: "not a config.php setting; the data has enableMail",
        },
      ],
    );
  });

  it("allows the ids that developer examples define", () => {
    const page =
      "`$xf.options.demoExampleLimit`, `hasPermission('demoExample', 'view')`, `hasPermission('general', 'demoView')`\n\n```bash\nphp cmd.php demo-example:greet\n```\n";

    assert.deepEqual(inDevs(page), []);
    assert.equal(values(page).length, 4);
  });

  it("skips generated blocks, and keeps the lines after them", () => {
    const findings = checkPage(
      "manual/a.md",
      "<!-- generated:start -->\n\n`xf:nope`\n\n<!-- generated:end -->\n\n`xf:nothing`\n",
      known,
    );

    assert.deepEqual(
      findings.map(({ line, value }) => ({ line, value })),
      [{ line: 7, value: "xf:nothing" }],
    );
  });

  it("reads .mdx pages", () => {
    assert.deepEqual(
      values("<Tabs>\n\n`xf:nope`\n\n</Tabs>\n", "manual/a.mdx"),
      ["xf:nope"],
    );
  });
});

describe("the committed data", () => {
  it("has every kind of name", () => {
    const data = loadKnown(fileURLToPath(new URL("../data", import.meta.url)));

    assert.ok(data.paths.has("Setup > Options > Basic options"));
    assert.ok(data.options.has("boardTitle"));
    assert.ok(data.permissions.has("forum.postThread"));
    assert.ok(data.events.has("entity_structure"));
    assert.ok(data.config.has("localDataUrl"));
    assert.ok(data.config.has("fsAdapters"));
    assert.ok(data.commands.has("xf:run-jobs"));
    assert.ok(data.tags.has("xf:macro"));
    assert.ok(data.tags.has("xf:else"));
    assert.ok(data.functions.has("phrase"));
    assert.ok(data.filters.has("number"));
  });
});

describe("the command", () => {
  /**
   * @param {import("node:test").TestContext} t
   * @param {Record<string, string>} pages
   * @param {string[]} args
   */
  function run(t, pages, ...args) {
    const docs = mkdtempSync(path.join(tmpdir(), "identifiers-"));
    t.after(() => {
      rmSync(docs, { recursive: true, force: true });
    });
    for (const [name, content] of Object.entries(pages)) {
      const file = path.join(docs, name);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    return spawnSync(process.execPath, [script, "--docs", docs, ...args], {
      encoding: "utf8",
    });
  }
  const pages = {
    "manual/a.md": "**Setup > Nope**\n",
    "manual/b.md": `---\ntitle: B\n---\n\n${STUB_BODY}`,
  };

  it("reports findings and passes", (t) => {
    const { status, stdout } = run(t, pages);

    assert.equal(status, 0);
    assert.match(stdout, /on 1 written pages: 1 not in the data/);
    assert.match(stdout, /manual\/a\.md:1: Setup > Nope/);
  });

  it("fails with --strict, but only when there are findings", (t) => {
    assert.equal(run(t, pages, "--strict").status, 1);
    assert.equal(
      run(t, { "manual/a.md": "**Setup > Options**\n" }, "--strict").status,
      0,
    );
  });
});
