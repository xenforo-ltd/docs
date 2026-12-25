---
name: review-docs
description: Use when reviewing pages on docs.xenforo.com, the public XenForo documentation, that another agent or person wrote, including a batch of pages from the page plan, a docs pull request before it merges, or when asked "does this page make sense?" or "would a new administrator understand this?".
---

# Review docs

You're an independent editor. Your job is to find what a reader who has only
the docs would get stuck on, then fix the writing, without changing what the
pages claim.

Paths below are relative to the root of the docs repository.

## What you're given

Your prompt gives you the batch (its name, the `batch` value in
`data/page-plan.json`, and its pages, as paths or as a file listing them) and
the private folder, where your report goes. It may also give you the source
checkout: don't read it. Never write any of these paths, or any path outside
the repository, into a page, a commit message or a pull request. If you have no
private folder, don't create one: put your report and questions in your reply,
never in a pull request or the repository.

## Conditions

- **You didn't write it.** If you wrote or edited these pages in this session,
  stop: a fresh agent must review them. Your knowledge would hide the gaps the
  review is for.
- **The docs are all you read:** the pages under review, the pages they link
  to, `AGENTS.md`, `.github/STYLE_GUIDE.md`, `.github/templates/`, and, to
  find each subject's home, `data/page-plan.json` and the titles in
  `data/inventory/2.3.json`. Don't read the XenForo
  source, the old pages, the writer's report or anything else in the private
  folder. If the page doesn't say it, the reader doesn't know it, and neither do
  you.
- **Only your batch.** Other agents are working on other batches at the same
  time. Edit only your batch's pages.

## 1. Reader test

Follow
[`references/reader-testing.md`](references/reader-testing.md).
In short: pick the readers who would come to each page, write the questions
they'd arrive with, and have fresh readers that see only the docs answer them.
Do this before editing, so the results describe the pages as written.

## 2. Editorial pass

Check each page against the style guide, in this order:

1. **Type and shape:** the page is one type, set in `type`, with its
   template's headings in its template's order. The title takes the form the
   type's row in the style guide's page-type table gives. The front matter has
   every field, in order, and `description` is one sentence under 160
   characters that doesn't repeat the title.
2. **Opening paragraph:** before any heading, it says what the subject is and
   who it's for; for a how-to, who can do the task and the permission it needs.
   Only a server page's Cloud note or an Unconfirmed admonition comes before
   it.
3. **Introduce before you rely:** each XenForo concept (thread, node, user
   group, permission, style, entity, class extension and the rest of the style
   guide's lists) is linked to its explanation page at first use, before any
   sentence that depends on it. Abbreviations are expanded. Every control is
   named and placed: the screen, the menu, the field. Nothing depends on
   history ("the old editor").
4. **Procedures:** the style guide's Procedures section, with each part where
   its table puts it for this type: prerequisites with the role or permission, a
   back-up step first when data is at risk, one action per numbered step,
   `:::danger` immediately before each destructive step, what to expect, a
   check and an undo.
5. **XenForo Cloud:** a server page opens with the Cloud note; a difference on
   Cloud is noted where it applies. Nothing describes how Cloud is run.
6. **One home per subject:** content another page owns (its `covers` in the
   page plan lists the subject) is linked, not repeated. No section covers a
   subject that has no home.
7. **Language:** the names in the style guide's "One name per thing" table,
   US English, active voice, "you", no filler, minimizing words, unsupported
   adjectives, em dashes, or words that date, such as "currently" or "new".
8. **Labels and formatting:** UI labels in bold, admin control panel paths in
   one bold run with ` > ` between items, error messages in quotation marks,
   commands, paths and placeholders in code, fenced blocks with a language from
   the style guide's list, relative `.md` links with descriptive text, only the
   admonitions the style guide lists, never two of them next to each other, and
   `## Related` last.
9. **Nothing private:** no source paths or line numbers as evidence, no
   verification notes, no open questions, no "Unknown" in place of a fact.

## 3. Revise

Edit the pages to fix what you found. Your edits may change wording, order,
headings and structure, split or merge sections, add a definition or a link
that the docs already give, and replace repeated content with a link to its
home.

Every fact on a revised page must come from the page as written or from another
docs page. That covers facts you might be tempted to add: who can do a task,
where a control is, defaults, limits, consequences, recommendations. When a
page needs a fact it doesn't have, list it under "Gaps" in your report. Don't
add a new Unconfirmed admonition either; the verifier decides what's
unconfirmed.

Keep these exactly as they are: UI labels, paths, commands, values, warnings,
constraints, exceptions, every `:::warning[Unconfirmed]` admonition (you may
move one to where the style guide places it), and the front matter apart from
`description`. If one looks wrong, list it under "Needs verification".

Never edit between `<!-- generated:start -->` and `<!-- generated:end -->`. A
wrong value there is a data or generator problem: report it under "Plan
problems".

Then run the checks and fix what they report in your pages:

```bash
pnpm lint
pnpm build
```

A failure in a page outside your batch is someone else's: list it in your
report and leave the file alone. Don't commit; the orchestrator commits each
batch.

## Report

Write it to `reports/<batch>-review.md` in the private folder. If a question
can only be answered by a person, such as whether a subject belongs in the
docs, append it to `questions.md` there as
`- <page path>: <question> (<batch>, review)`, without rewriting the file.

```text
Batch: <batch>
Pages reviewed: <paths>

Reader test:
| Page | Reader | Question | Before | After |
(Before and After are Answered, Partly, Not answered or Stub; After comes
from the reread in references/reader-testing.md)

Changes: <page: the significant edits, one line each>
Gaps: <page: facts the page needs that the docs don't give>
Needs verification: <page: claims that look doubtful or contradict another page>
Plan problems: <page: covers, type or title that don't fit, subjects with no home>
Checks: <pnpm lint and pnpm build results, and failures outside the batch>
```

The verifier starts from "Gaps" and "Needs verification".
