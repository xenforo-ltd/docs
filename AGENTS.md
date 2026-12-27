# AGENTS.md

## Project

The source of [docs.xenforo.com](https://docs.xenforo.com), XenForo's public
documentation: a Docusaurus 3 site in `xenforo-ltd/docs`, served as static
assets by a Cloudflare Worker (`wrangler.jsonc`). Anyone can read it, and
anyone can read this repository.

The docs describe XenForo 2.3. They have two audiences, and
[`.github/STYLE_GUIDE.md`](.github/STYLE_GUIDE.md#who-youre-writing-for)
describes each one:

- **The manual** (`docs/manual/`) is for administrators, who are also members
  and moderators of their own board. Some have never run a board or used forum
  software. Assume nothing. Templates and styling are in the manual, and the
  developer docs link to them.
- **The developer docs** (`docs/devs/`) are for add-on developers who know PHP,
  Composer and the command line, but not XenForo.

Every page is one of five page types: `tutorial`, `how-to`, `troubleshooting`,
`explanation` or `reference`.

## Read before writing

- [`.github/STYLE_GUIDE.md`](.github/STYLE_GUIDE.md): how pages are shaped and
  written. Read all of it before writing or reviewing a page. It's the
  standard every page is checked against.
- [`.github/templates/`](.github/templates/): one template per page type.
- [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md): how public
  contributors report errors and propose fixes.

## Layout

- `docs/manual/`: the administrator manual.
- `docs/devs/`: the developer docs.
- `docs/api/`: the REST API reference, generated from
  `static/api/openapi.json` by `docusaurus-plugin-openapi-docs` (with
  `src/openapi/`). Don't edit it; it's gitignored and rebuilt by `pnpm start`
  and `pnpm build`.
- `data/`: the data the scripts and checks use. Most of it is generated:
  don't edit a generated file by hand; change the script that writes it and
  run it again. It holds:
  - `data/old-urls.txt`: every URL of the site before the rewrite, which the
    redirect check uses.
  - `data/2.3/`: reference data generated from the pinned XenForo 2.3 source,
    with the pin itself in `data/2.3/source.json`.
  - `data/inventory/2.3.json`: every item the docs must cover. It's built
    from `data/2.3/` and `data/inventory/curated.json`, which is edited by
    hand.
  - `data/page-plan.json`: every planned page, with its path, URL, title,
    description, type, the inventory items it covers, the old URLs it
    replaces and its writing batch. The curated pages in it are edited by
    hand; `node scripts/plan-reference-pages.mjs` plans the reference pages
    and the generated items again, and fills `replaces`. When it homes an
    admin menu entry or a route on the wrong page, name the right one in
    `HOMES` in that script. It fails when two
    pages share a title (ignoring case and a trailing "s"), a title is over
    40 characters (`reference` and `troubleshooting` pages are exempt) or a
    reference page covers more than 60 items. An optional `sidebarLabel`
    becomes the page's `sidebar_label`.
  - `data/old-url-map.json`: the page that replaces each old URL, edited by
    hand. An old URL that a page is served at needs no entry: it goes in
    that page's `replaces` without one.
- `scripts/`: Node.js scripts and their tests (`*.test.mjs`). Never published.
- `.github/`: the style guide, the page templates, the contributing guide,
  issue templates and CI workflows. Never published.
- `src/`, `static/`: site components, styles and static assets.
- `.agents/skills/`: the write, review and verify skills. `.claude/skills` is
  a symlink to it, so Claude Code sees the same skills. Never published.

## Commands

- `pnpm install`: install dependencies. pnpm downloads the right Node.js.
- `pnpm start`: development server at `http://localhost:3000`.
- `pnpm build`: production build into `build/`. Fails on broken links and
  anchors.
- `pnpm lint`: every lint check (ESLint, Prettier, remark with the prose rule,
  cspell, tsc, coverage, redirect and identifier reports, generated reference
  pages).
- `pnpm fix`: fix formatting and lint issues where it can.
- `pnpm check:coverage`: the strict coverage check (see [Checks](#checks)).
- `pnpm test`: tests for `scripts/` (`node --test scripts/`).
- `pnpm generate:reference --source <checkout>`: regenerate `data/2.3/` from a
  local checkout of the XenForo source. The checkout needs the `2314` tag, which
  marks the items that are new since then.
- `pnpm generate:reference-pages`: write the lists on the reference pages from
  `data/`. It needs no XenForo source. Run it after `data/2.3/`, the inventory
  or the page plan changes. `pnpm lint` fails when a page is out of date.

## Rules

[`.github/STYLE_GUIDE.md`](.github/STYLE_GUIDE.md) has the full rules. The ones
that matter most:

- **One question per page, one home per subject.** The page whose `covers`
  lists an inventory item is that item's home. Other pages link to it.
- **Assume nothing in the manual.** Link each XenForo concept to its
  explanation page before the page relies on it, even "thread", "tag" or
  "article forum".
- **Front matter.** Every page has `title`, `description`, `type`, `covers`,
  `replaces` and `verified`. When a page exists as a stub, keep its front
  matter, add `verified: ""` after `replaces`, and write its body from the
  template for its `type`. Stubs come from `data/page-plan.json`, written by
  `node scripts/scaffold-pages.mjs`, which never changes a written page. It
  rebuilds a stub's front matter from the plan, so change the plan, not the
  stub.
- **Generated lists.** On a reference page, `pnpm generate:reference-pages`
  owns everything between `<!-- generated:start -->` and
  `<!-- generated:end -->`, and replaces it each time. Don't edit that part by
  hand: change the data, or the renderers in `scripts/reference-pages/`. The
  prose rule and the spelling check skip it, because it quotes XenForo's own
  wording. Edit the text around it like any other page.
- **Pages are `.md`**, parsed as CommonMark, so a brace in prose can't break
  the build. Use `.mdx` only when a page needs a React component.
- **Code and placeholders go in code.** Commands, paths, configuration and
  placeholders such as `<board-url>` go in code spans or fenced blocks. In
  prose, `<board-url>` is read as an HTML tag and disappears from the page.
- **Links** between pages are relative `.md` file links, never URLs.
- **URLs stay stable.** A page's URL comes from its path. When moving or
  renaming a page, set `slug` to keep its URL.
- **US English**, and the prose rules in the style guide. `pnpm lint` fails on
  the patterns in `scripts/prose-rules.mjs`, and on raw HTML in `.md` files.

## Facts

A page that reads well but is wrong does more harm than no page.

- **Facts come from three sources only:**
  1. the pinned XenForo 2.3 source: the commit recorded in
     `data/2.3/source.json`;
  2. a local XenForo 2.3 install: a read-only command, or what its pages show;
  3. a person's answer.
- **Everything else is a lead, never a source:** the old pages (on `main` and
  on the live site), xenforo.com community posts, third-party guides and what
  you remember about XenForo. Follow a lead to the source, then cite the
  source, not the lead.
- **UI labels and admin control panel paths come from the phrases** in each
  add-on's `_data/phrases.xml` and from `_data/admin_navigation.xml`, exactly
  as they appear.
- **An unconfirmed fact** gets `:::warning[Unconfirmed]` at the start of its
  section, worded for the reader. The question goes on the private list (see
  below), never on the page.
- **Cloud differences** are limited to what a XenForo Cloud customer sees in
  their own admin control panel, or what xenforo.com publishes. No
  infrastructure, internal processes, retention periods or plan details unless
  the customer's own screens show them.
- **The xenforo.com customer area** (downloads, licenses, Cloud subscriptions)
  is described only as a customer sees it.

## Nothing private in this repository

This repository and its pull requests are public. These never go in a file,
commit message, pull request or comment here:

- agent reports and review or verification notes;
- evidence that cites XenForo source paths or line numbers;
- open questions;
- XenForo bugs found while writing or verifying;
- internal add-ons, internal systems, staff names, and customer or board data.

Pages never cite source paths as evidence. A developer page may name a file or
class the reader has in their own copy of XenForo, such as `src/config.php`,
when the reader needs it.

Reports, questions and bugs go to a private working folder outside this
repository. It holds:

- `reports/`: one report per agent run, named
  `<batch>-<write|review|verify>.md`;
- `questions.md`: open questions, one bullet each, naming the page it affects;
- `bugs.md`: XenForo bugs, anything that may be security-relevant first;
- `decisions.md`: decisions made while building.

### Paths you're given

The person or orchestrator running you gives you:

- the path of the checkout of the pinned XenForo source;
- the path of the private working folder;
- the list of pages you're working on (a batch from `data/page-plan.json`);
- optionally, a local XenForo install;
- optionally, the folder names of the add-ons behind XenForo Cloud and the
  xenforo.com customer area, which you may read within your skill's limits
  but never name on a page.

Never write any of these paths into this repository, a commit message or a
pull request.

If you weren't given a private folder, don't create one. Put your report,
questions and bugs (anything that may be security-relevant first) in your
reply, never in a pull request or the repository.

## Checks

- `pnpm lint` and `pnpm build` must pass before you finish.
- **Coverage check** (`pnpm check:coverage`): fails when an inventory item has
  no home page or more than one, when a page's `covers` names an id that isn't
  in the inventory, or when a page has no `type` or one that isn't a page type.
  Only pages with a page type count as homes. `pnpm lint` runs it as a report
  (`pnpm lint:coverage`) until every page is written.
- **Redirect check** (`pnpm check:redirects`): fails when a URL in
  `data/old-urls.txt` is neither a page nor in a page's `replaces`, when two
  pages replace the same URL, or when a `replaces` entry isn't a URL path. The
  home page, `/search` and `/api` URLs count as served. `pnpm build` ends by
  writing `build/_redirects` from every page's `replaces`, with and without a
  trailing slash, and `pnpm lint` runs the check as a report
  (`pnpm lint:redirects`) until every page is written.
- **Identifier check** (`pnpm lint:identifiers`): finds admin control panel
  paths and identifiers on the written pages that aren't in `data/2.3/`, so a
  renamed or removed one shows up when the data is regenerated. It skips stubs
  and generated blocks. It prints what it finds and passes; `--strict` makes it
  fail. In the developer docs, ids that start with `demo` are the examples'
  own. When a finding is right on the page but can't be in the data, add it to
  `ALLOWED_PATHS` or `ALLOWED_NAMES` in `scripts/check-identifiers.mjs`, with
  the reason. It checks:
  - **paths**: every bold run with `>` between its items must be a menu entry or
    an option group, from the top-level menu down;
  - **identifiers in code** whose form says what they are: `$xf.options.<id>`,
    `hasPermission('<group>', '<id>')`, `$config['<key>']`, `xf:<command>`,
    `<xf:tag>`, functions and filters in `{{ … }}`, and code events. An id
    after a label is checked too: "**Option ID:** `boardTitle`".
    `config.php` keys come from `data/inventory/2.3.json`, because `data/2.3/`
    doesn't have them.
- CI's build job runs the strict coverage and redirect checks.

## Skills

Skills live in `.agents/skills/`. `.claude/skills` is a symlink to that
folder, so Claude Code sees the same skills. An agent without skill support
can read `.agents/skills/<skill>/SKILL.md` directly.

- `write-docs`: write or rewrite pages.
- `review-docs`: review pages another agent or person wrote, with a reader test
  by fresh readers who see only the docs.
- `verify-docs`: check a page's facts against the pinned source and a local
  install, and set `verified`. Its `references/xenforo-source.md` says where
  each kind of fact lives in the source, for writers too.

Each page is written, then reviewed, then verified, each in a fresh session.
The writer never reviews or verifies its own page. In a batch run, these agents
don't commit: the orchestrator commits each batch.

## Maintaining this file

Any change to the structure, conventions, commands, checks or skills updates
this file in the same commit. When something marked "coming" lands, remove the
word.
