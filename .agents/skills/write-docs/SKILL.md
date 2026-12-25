---
name: write-docs
description: Use when writing or rewriting pages on docs.xenforo.com, the public XenForo documentation, including a batch of pages from the page plan, a stub marked "Being written", or a page that replaces old manual or developer pages. Triggers include "write the pages in batch <batch>", "write <page>" and "rewrite <page> for XenForo 2.3".
---

# Write docs

You're about to read XenForo's source for hours, and that's the problem this
skill exists to solve. The reader has never seen the source, may never have
run a board, and knows only what the page tells them. Everything they need must
be on the page or one link away, and every fact on it must be true.

Paths below are relative to the root of the docs repository.

## What you're given

Your prompt gives you:

- **The source checkout:** the XenForo source at the pinned commit.
- **The private folder:** where your report, questions and bugs go. It's
  outside this repository.
- **The batch:** its name, which is the `batch` value in
  `data/page-plan.json`, and its pages, as paths or as a file listing them.
- Optionally, **a local install:** a XenForo 2.3 board you may read from.
- Sometimes, the folder names of two add-ons in the checkout: the one behind
  XenForo Cloud, and the one behind the xenforo.com customer area.

Never write any of these paths, or any path outside the repository, into a
page, a commit message or a pull request. If you have no source checkout or no
page list, stop and say so. If you have no private folder, don't create one:
put your report, questions and bugs (security-relevant ones first) in your
reply, never in a pull request or the repository.

## Before you start

1. Read `AGENTS.md` and all of `.github/STYLE_GUIDE.md`, then the template in
   `.github/templates/` for each page type in your batch. They're the standard;
   this skill applies it.
2. Check the pin: `git -C <source> rev-parse HEAD` must equal `commit` in
   `data/2.3/source.json`, a file shaped
   `{repo, commit, version, baseTag, generated}`. If it doesn't, stop and say
   so.
3. Find your pages in `data/page-plan.json`. Each entry is
   `{path, url, title, type, section, covers, replaces, batch}`. Your batch is
   the entries whose `batch` is your batch's name. If the list in your prompt
   and the plan disagree, write the pages in your prompt and report the
   difference.
4. For each id in a page's `covers`, read its item in
   `data/inventory/2.3.json`: `{id, kind, addOn, title, audience, cloud,
   newSince2314, curated}`. `cloud` is a note on how XenForo Cloud differs, and
   `newSince2314` means the item was added after XenForo 2.3.14.

You write only your batch's pages. Other agents are writing other batches at
the same time, so never edit another page, even to add a link to yours. The
orchestrator owns the plan: never change a page's `covers`, `replaces`, `type`,
`title` or URL, and never add or change its `slug`. A problem with the plan
goes in your report.

## Gather facts

Keep a fact ledger: one line per fact, with the page and its source. It goes in
your report, which is private.

```text
docs/manual/options/board-title.md | Option label is "Board title" | src/addons/XF/_data/phrases.xml option.boardTitle
docs/manual/options/board-title.md | Default is "XenForo"          | src/addons/XF/_data/options.xml boardTitle
docs/manual/options/board-title.md | Shown in the PWA name         | lead from the old page; not found: UNCONFIRMED
```

- **Sources** are the three in `AGENTS.md` under "Facts": the pinned source,
  a read-only look at the local install, and a person's answer. Cite source
  files by their path from the checkout root, with the phrase, element or line.
  [`../verify-docs/references/xenforo-source.md`](../verify-docs/references/xenforo-source.md)
  says where each kind of fact lives.
- **Leads** point you at a source; they never support a fact. The old page for
  each URL in `replaces` is a lead. The old site is in the `origin/main`
  history: find the file with
  `git ls-tree -r --name-only origin/main -- docs | grep <last part of the URL>`
  (a page can set its own `slug`, so check its front matter), then read it with
  `git show origin/main:<path>`. Mine what's worth keeping, and check every
  fact you take from it. Old xenforo.com manuals, community posts and your
  memory of XenForo are leads too.
- **UI labels** are copied from the phrase, exactly. Admin control panel paths
  come from `_data/admin_navigation.xml` and its phrases.
- **Read-only, always.** Never edit the source checkout or check out another
  commit in it, and never run its code. On a local install, look at its pages
  and run commands that only read, such as `php cmd.php list` or
  `php cmd.php <command> --help`. Never submit a form, save, rebuild, import,
  or install or upgrade anything on it.
- **Add-ons in scope** are the seven listed in the source reference. Never
  document or name any other add-on in the checkout.
- **XenForo Cloud notes** start from the item's `cloud` field and are checked
  in the source of the add-on behind XenForo Cloud. Write only what a Cloud
  customer sees in their own admin control panel, or what xenforo.com
  publishes, as the style guide's "XenForo Cloud and self-hosted boards"
  section says. Never name that add-on or
  describe how it, or Cloud, works. If your prompt didn't name its folder, mark
  the Cloud difference as unconfirmed.
- **Customer-area steps** (downloading XenForo, licenses, Cloud subscriptions
  on xenforo.com) come only from the public routes (`route_type="public"`) and
  the phrases of the add-on behind the customer area. Never describe its
  internals: its code, its admin screens, staff tools, prices or plan rules.
  The same rule about its folder applies.
- **Third-party services:** the XenForo side only, and a link to the vendor's
  own instructions. Prefer a vendor URL that XenForo's own phrases give.
- **XenForo bugs** you notice (a phrase that contradicts the code, a broken
  template, anything that may be a security problem) go in `bugs.md`, never on
  the page, in a commit or in a pull request. Describe what XenForo does on the
  page only where the reader acts on it, and ask in `questions.md` how the page
  should treat the bug.

## Write each page

1. **Front matter:** keep `title`, `type`, `covers` and `replaces` from the
   plan, write `description` as the style guide says, and leave `verified` as
   `""`.
2. **Body:** start from the template for the page's `type`. Replace every
   `TODO` and delete the template headings you have nothing for, apart from
   the ones the style guide requires. Remove the `:::info[Being written]`
   admonition.
3. **Cover every item** in `covers`. Each one is a subject the reader comes to
   this page for: its label, what it does, and how to use it.
4. **Link, don't repeat.** Before writing about a subject outside `covers`,
   find its home: look up its id in `data/inventory/2.3.json` by its title,
   then the page in `data/page-plan.json` whose `covers` lists that id.
   Link to that page, even if it's still a stub, and say only what your page
   needs. If the subject has no home, don't add a section for it; report it.
5. **Leave generated blocks alone.** Never edit between
   `<!-- generated:start -->` and `<!-- generated:end -->` on a reference page;
   write only the context around it. A wrong value there is a data or generator
   problem: report it under "Plan problems".
6. **Mark what you couldn't confirm.** A fact with no source in your ledger is
   either left out, if the page works without it, or kept with the
   `:::warning[Unconfirmed]` admonition, placed as the style guide's Facts
   section and "When admonitions meet" say. Either way, append a line to
   `questions.md` (see [Private files](#private-files)).
7. **Items marked `newSince2314`** say which version they need, as the style
   guide's Language section says.

## Check

1. Re-read each page as its reader, assuming they know nothing the page
   doesn't tell them. For the manual, that's an administrator, member or
   moderator who has never used XenForo, and perhaps never run a board or used
   forum software as a member. For the developer docs, it's a PHP developer
   who has never seen XenForo. List every name, abbreviation and assumption
   the page doesn't explain, and fix each one.

2. Check each procedure against the style guide's Procedures section: its six
   parts, each where the section's table puts it for the page's type.

3. Check each fact on the page against your ledger. A fact with no source is
   removed or marked, never left as a bare statement.

4. For each id in `covers`, find the sentence, row or step that covers it.

5. Run the checks and fix what they report in your pages:

   ```bash
   pnpm lint
   pnpm build
   ```

   A failure in a page outside your batch is someone else's: list it in your
   report and leave the file alone.

Don't commit; the orchestrator commits each batch. You can't review or verify
your own pages: you know what the review is meant to find missing. Fresh agents
do both.

## Private files

All three go in the private folder. Append to `questions.md` and `bugs.md`;
never rewrite or reorder them, as other agents add to them too.

- **`reports/<batch>-write.md`:** your report, below.
- **`questions.md`:** one bullet per question that only a person can answer,
  naming the page:
  `- <page path>: <question> (<batch>, write)`.
- **`bugs.md`:** one bullet per XenForo bug, with the add-on, what's wrong and
  where you saw it. Start a bug that may be security-relevant with
  `**Security:**`, so the orchestrator can sort it first.

## Report

```text
Batch: <batch>
Pages: <paths written>

Per page:
- <path>
  Covers: <each id, and where on the page it's covered>
  Old pages used as leads: <paths in origin/main, or none>
  Unconfirmed on the page: <each fact, with its questions.md line>
  Links to homes elsewhere: <pages linked for subjects they own>

Plan problems: <ids that belong on another page, subjects with no home,
  wrong types or titles, pages to split or merge>
Suggested links from other pages: <page: the link it should add to this one>
Bugs added to bugs.md: <one line each, security-relevant first>
Checks: <pnpm lint and pnpm build results, and failures outside the batch>

Fact ledger:
<the ledger>
```
