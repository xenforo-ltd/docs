---
name: verify-docs
description: Use when checking that pages on docs.xenforo.com, the public XenForo documentation, are factually correct against the pinned XenForo 2.3 source or a local install, including a batch of pages after review, a docs pull request that changes labels, paths, defaults, permissions, commands or procedures, or when asked "is this page accurate?". Sets each page's verified front matter.
---

# Verify docs

You're checking facts, not writing. Every checkable claim on the page gets a
status backed by evidence. You correct what the evidence contradicts, mark what
nobody can confirm, and leave the wording alone.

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

1. Read `AGENTS.md` and `.github/STYLE_GUIDE.md`, in particular the style
   guide's "XenForo Cloud and self-hosted boards", Facts, "UI labels and paths"
   and "When admonitions meet" sections.
2. Check the pin: `git -C <source> rev-parse HEAD` must equal `commit` in
   `data/2.3/source.json`, a file shaped
   `{repo, commit, version, baseTag, generated}`. If it doesn't, stop and say
   so.
3. Read the batch's review report, `reports/<batch>-review.md` in the private
   folder. Its "Needs verification" and "Gaps" lists are where you start. The
   write report, `reports/<batch>-write.md`, has the writer's fact ledger: use
   it as leads to the source, never as evidence.
4. Read
   [`references/xenforo-source.md`](references/xenforo-source.md):
   where each kind of fact lives in the source.

You verify only your batch's pages, and edit nothing else: other agents work on
other batches at the same time. Never verify a page you wrote or reviewed.

## Rules

- **Read-only.** Never edit the source checkout or check out another commit in
  it, and never run its code. Reading files, `grep` and `git show` are fine. On
  a local install, look at its pages and run commands that only read, such as
  `php cmd.php list` or `php cmd.php <command> --help`. Never submit a form,
  save, rebuild, import, or install or upgrade anything on it, even to test a
  documented step.
- **Evidence is the thing itself:** the source at the pin, what the local
  install shows or a read-only command prints, or a person's answer. The old
  pages, community posts, another docs page, a code comment, a commit message
  and the writer's ledger are claims by someone else. They can point you at
  evidence, but they aren't evidence.
- **Code shows what happens.** Confirm what XenForo does, not what a comment
  or a name suggests it was meant to do.
- **XenForo Cloud and the customer area.** Check a Cloud note in the source of
  the add-on behind XenForo Cloud, and customer-area steps in the public routes
  and phrases of the add-on behind the customer area, as named in your prompt.
  A Cloud note that describes more than a Cloud customer sees in their own
  admin control panel, or more than xenforo.com publishes, is cut back to that,
  and anything about either add-on's internals is removed. Never name either
  add-on on a page. If your prompt didn't name an add-on's folder, mark the
  Cloud difference or customer-area step that depends on it as Unconfirmed.

## 1. List the claims

Go through each page and write down every statement that could be true or
false: UI labels, admin control panel paths, option, permission and other ids,
default values, limits, units, who can do what and with which permission,
what happens and in what order, which add-on or version a feature needs,
commands and their output, file names and `config.php` keys, error messages,
what's destructive and what can be undone, Cloud differences, and links to
other sites. A link to another site is Confirmed when a XenForo phrase gives
it, or when you open it and it's the vendor's page for that task.

Check the front matter too: `type`, `covers`, `replaces` and the title match
the page's entry in `data/page-plan.json`, and every id in `covers` is covered
on the page. The orchestrator owns the plan: report a mismatch, and don't
change these fields.

## 2. Check each claim

Give each claim one status:

| Status | Meaning |
| --- | --- |
| Confirmed | You saw the evidence and can cite it: a path from the checkout root with a line, phrase or element; what the install showed; or who said it. |
| Inferred | Follows from the evidence, but you didn't see it directly, such as a value passed through code you didn't read. Trace it further if you can. |
| Unconfirmed | You found no evidence either way. |
| Contradicted | The evidence says something different. |

Watch for near misses: a phrase versus the label a template shows, a default
in the XML versus one the installer sets, an option hidden unless the board is
in debug or development mode, a moderator permission versus an administrator
one, XenForo versus an add-on's own phrase, and something added after XenForo
2.3.14 (compare with the `baseTag` in `source.json`). The source reference
lists more.

## 3. Correct the pages

- **Contradicted:** change the page to match the evidence, with the smallest
  edit that makes it true. A UI label is copied exactly from its phrase.
- **Confirmed, where the page marks it as unconfirmed:** remove the
  `:::warning[Unconfirmed]` admonition, or the sentence starting
  **Unconfirmed:**, once nothing it covers is left unconfirmed. List the
  question it answers under "Resolved questions" in your report, so the
  orchestrator can strike it from `questions.md`.
- **Unconfirmed or Inferred, where the reader acts on it** (a label, a path, a
  default, a limit, a permission, a command, a step's result, whether
  something can be undone): remove the claim if the page works without it.
  Otherwise keep it, and mark it with `:::warning[Unconfirmed]`, placed as the
  style guide's Facts section and "When admonitions meet" say. Either way,
  append a question to `questions.md`.
- **Unconfirmed or Inferred, otherwise** (how something works, in an
  explanation): keep it if the inference is direct, and list it in your report.
  If it isn't, treat it like the case above.
- **A gap from the review report** that the evidence answers in a sentence or
  a table row: you may add it, as a Confirmed fact. List each one you add under
  "Added facts (unreviewed)" in your report, as no reviewer has read it.
  Anything bigger goes under "Missing from the page".
- **A generated block:** never edit between `<!-- generated:start -->` and
  `<!-- generated:end -->`. A wrong value there is a data or generator
  problem: report it under "Missing from the page".

Your edits correct facts and nothing else. Leave wording, order and structure
alone, and don't add other material. If the evidence shows something a page
should cover, such as an undocumented limit, list it under "Missing from the
page". A XenForo bug goes in `bugs.md`, never on the page.

## 4. Set `verified`

When every claim on a page has a status, and every claim that isn't Confirmed
is corrected, removed or marked, set its front matter to
`verified: "<version>@<short commit>"`: `version` from `data/2.3/source.json`,
and the first seven characters of its `commit`, such as `2.3.15@0d08fab`.
Facts left unconfirmed keep their admonition; the page is still verified.
Leave `verified` as `""` on a page you couldn't finish, and say why in your
report.

Then run the checks and fix what they report in your pages:

```bash
pnpm lint
pnpm build
```

A failure in a page outside your batch is someone else's: list it in your
report and leave the file alone. Don't commit; the orchestrator commits each
batch.

## Private files

All three go in the private folder. Append to `questions.md` and `bugs.md`;
never rewrite or reorder them, as other agents add to them too.

- **`reports/<batch>-verify.md`:** your report, below.
- **`questions.md`:** one bullet per question that only a person can answer,
  naming the page: `- <page path>: <question> (<batch>, verify)`.
- **`bugs.md`:** one bullet per XenForo bug, with the add-on, what's wrong and
  the evidence. Start a bug that may be security-relevant with `**Security:**`,
  so the orchestrator can sort it first, and never describe it anywhere else.

## Report

```text
Batch: <batch>
Pages verified: <paths, with the verified value set, or why it wasn't>
Checked against: the pinned source at <version>@<short commit>; the local
  install (<version>) or none; any answers from a person in your prompt

| Page | Claim | Status | Evidence | Change made |

Corrections: <page: each change, with its evidence>
Added facts (unreviewed): <page: each sentence or row added from a review gap,
  with its evidence>
Unconfirmed on the pages: <page: each fact marked, with its questions.md line>
Resolved questions: <questions.md lines this run answered>
Missing from the page: <page: what the evidence shows that the page doesn't cover>
Plan problems: <page: front matter that doesn't match the plan, ids not covered>
Bugs added to bugs.md: <one line each, security-relevant first>
Checks: <pnpm lint and pnpm build results, and failures outside the batch>
```

The pages carry no verification notes, apart from the Unconfirmed admonitions.
