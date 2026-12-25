# Reader testing

A reader test finds out whether someone who knows only what the docs say can
understand and use a page. The reader must be fresh: no knowledge of how the
page was written, and no access to XenForo's source or a board. The reviewer
writes the questions; the reader answers them.

## 1. Choose the readers

For each page, pick the two or three readers who would realistically come to
it:

- **New administrator:** has just set up their first board. May never have run
  a board, or used forum software as a member. Doesn't know what a node, a user
  group or a thread prefix is.
- **Administrator new to XenForo:** has run a board on other forum software, so
  knows forums, but not XenForo's names or where its settings are.
- **Moderator:** a member with moderator permissions and no admin control panel
  access. For pages about posting, reading and moderating.
- **XenForo Cloud customer:** an administrator whose board is on XenForo Cloud,
  with no server access. For pages that may not apply to them, such as server
  pages, backups and add-ons.
- **Theme designer:** knows HTML and CSS, not XenForo's styles, templates or
  template syntax. For template and styling pages.
- **PHP developer new to XenForo:** comfortable with PHP, Composer and the
  command line; has never built a XenForo add-on. For the developer docs.
- **API consumer:** writes code against the REST API and doesn't build add-ons.
  For the API pages.

## 2. Write the questions

Write four to six questions per page, spread across its readers. Write the
questions a reader would arrive with, not questions shaped by what the page
happens to cover. Include:

- what the subject is, and when they'd need it
- the task that brings each reader here ("A member says they can't upload an
  avatar. What do I check?")
- the prerequisites ("Can I do this as a moderator?", "Does this apply on
  XenForo Cloud?")
- something a reader could get wrong if a step is ambiguous
- how they can tell it worked, and how to undo it

Some questions won't have answers on the page. Finding those is the point.

## 3. Run the readers

Start one subagent per reader, in parallel if you can. Give each reader at
most five pages; split a reader's pages across more subagents if there are more.
Give each one only this prompt, with the placeholders filled in. Don't add a
summary of the pages, hints or your own findings.

```text
You are <reader description from step 1>.

Answer the questions below using only these documentation pages:
<absolute paths of the pages for this reader>
You may also read pages they link to, under <absolute path of the docs/
folder>. Read nothing else: no source code, no web, no other files. Use only
what the pages say, even if you know more about XenForo.

Answer each page's questions from that page and the pages it links to. If
you answered from another page on the list that this page doesn't link to,
say so. If a page you needed says it's being written, say so.

For each question, reply with:
- Answer: your answer, in a sentence or two.
- Status: Answered, Partly, Not answered, or Stub (the answer is on a
  linked page that's being written).
- Evidence: the sentence from the page your answer relies on, quoted.
- Stuck on: any word, name or step you didn't understand or had to guess.

Then list, per page:
- Every term or name the page uses without explaining.
- Every assumption the page makes about what you already know or can access.
- Anything that seems contradictory or ambiguous.

Questions:
<numbered questions for this reader, grouped by page>
```

If you can't start subagents, don't answer the questions yourself: you've read
the pages as an editor, and you can't forget what you read. Write the prompts
to your report, stop before editing, and say in your reply that the reader test
needs running. The orchestrator runs the readers and gives you the results.

## 4. Read the results

- An answer without a quote isn't an answer. Count it as Not answered.
- **Partly** and **Not answered** point to gaps. Fix the writing where the docs
  hold the information. Report the rest under "Gaps".
- **Stub** isn't a gap in this page, as long as the link goes to the subject's
  home. Record it, and move on.
- An answer that relied on an unlinked page means the page needs that link.
- Words the reader got stuck on need defining or linking.
- If two readers give different answers to the same question, the page is
  ambiguous.
- An answer that confidently contradicts the page means the page misleads.
  Rewrite that part.

## 5. Reread after revising

When you've revised the pages, run the same questions for the pages you
changed with new readers, in fresh subagents. Record their results in the
After column of the report. Stop when the remaining failures are all gaps that
the docs can't fill, or stubs.
