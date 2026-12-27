# Style guide

How to write pages for docs.xenforo.com, whether you're a person or an agent.
Every page is checked against this guide. The page templates are in
[`templates/`](templates/), one per page type. [`AGENTS.md`](../AGENTS.md)
covers the repository, its commands and checks, and
[`CONTRIBUTING.md`](CONTRIBUTING.md) covers how to propose a change.

When this guide doesn't cover something, follow the
[Google developer documentation style guide](https://developers.google.com/style).

## Who you're writing for

### The manual: administrators

The manual is for people who run a XenForo board. Some are experienced. Many
are not: some have never run a board, and some have never used forum software
as a member.

An administrator is also a member and a moderator of their own board. The
manual covers what they do in all three roles: posting and reading on the
board, moderating it, and running it from the admin control panel.

Templates and styling are in the manual too: styles, style properties,
templates, the template syntax and LESS, for administrators and theme
designers.

Assume nothing. A reader may not know how to tag a thread, how to sort a
thread list, what a node is or what an article forum is. Say where a control
is, what it's called and what it does. Link each XenForo idea to the page that
explains it.

Assuming nothing doesn't mean writing down to the reader. They're capable adults
who are new to this subject. Keep the exact option name, the real limit and the
precise term, and make each one reachable by introducing what it belongs to
first.

### XenForo Cloud and self-hosted boards

XenForo Cloud customers and self-hosted administrators are one reader, and the
manual is one manual.

- **Server pages** (installing, upgrading, server requirements, `config.php`,
  file permissions, the server cron job, web server setup) open with the Cloud
  note in [XenForo Cloud notes](#xenforo-cloud-notes), so Cloud customers know
  to skip them. Cloud customers can't edit `config.php`, so any page about it
  is a server page. Write "the server cron job" for the scheduled task on the
  server, to keep it apart from the **Cron entries** in the admin control
  panel.
- **Where a task differs on Cloud**, such as backups or installing add-ons,
  the page says so at that point, with a Cloud note.
- **Say only what a Cloud customer can see** in their own admin control panel,
  or what xenforo.com publishes. Never describe how Cloud is run: no
  infrastructure, internal processes, retention periods or plan details,
  unless the customer's own screens show them.

### The developer docs: add-on developers

The developer docs are for people who build XenForo add-ons. Assume they're
comfortable with PHP, Composer and the command line, and that they don't know
XenForo. Explain XenForo's own ideas (entities, finders, repositories, class
extensions, code events, the add-on lifecycle). Don't teach PHP.

Templates and styling are in the manual. When a developer page needs the
template syntax, link to the manual's template syntax reference rather than
repeating it.

REST API consumers who don't build add-ons have one how-to (authenticate and
make a first request) and the API reference.

### The curse of knowledge

The better you know a subject, the harder it is to see what a reader doesn't
know about it. This is the main risk for agents, which write straight after
hours inside XenForo's source. Before you finish a page, read it as someone who
has never used XenForo. Look for every name, abbreviation and assumption the
page doesn't explain.

## Page types

Every page is exactly one type, set in its `type` front matter. The type
decides its template and its shape. These are the types of the
[Diátaxis](https://diataxis.fr/) framework, with troubleshooting split out of
how-to.

| `type` | The reader wants to | Shape | Title | Template |
| --- | --- | --- | --- | --- |
| `tutorial` | learn by doing, from scratch | One guided path with a known result | What they'll have: "Set up your first board" | [tutorial](templates/tutorial.md) |
| `how-to` | get one task done | Prerequisites, numbered steps, a check, an undo | A verb phrase: "Tag a thread" | [how-to](templates/how-to.md) |
| `troubleshooting` | fix something that's wrong | The symptom, then each cause with its fix | The symptom: "Members aren't receiving emails" | [troubleshooting](templates/troubleshooting.md) |
| `explanation` | understand how or why | Prose: mechanism, reasons, consequences | A noun phrase: "Nodes and forum types" | [explanation](templates/explanation.md) |
| `reference` | look up a fact | Tables and lists with the same fields, exact values | What's listed: "Forum permissions" | [reference](templates/reference.md) |

Mixing types is the usual way a page goes wrong. A procedure interrupted by
background is hard to follow, and a reference table with an explanation in
every cell is hard to scan. When a how-to needs background, link to the
explanation page. When a reference page needs context, give it in a sentence
above the table and link to the explanation.

- **Tutorials** follow one path, with no choices or alternatives. Every step
  works on a fresh XenForo 2.3 board, each stage ends by saying what the reader
  should see now, and the page ends by saying how to remove what they built.
  Keep explanation to a sentence and link to the rest.
- **How-to guides** do one task. If the task has two forms that differ in more
  than a step (for example, on Cloud and self-hosted), give each form its own
  `###` heading under `## Steps`.
- **Troubleshooting pages** start from what the reader sees, in their words
  and with the exact error message, and work down the causes from most to
  least likely.
- **Explanation pages** have no numbered steps. They link to the how-to guides
  for each task.
- **Reference pages** have no narrative. Where part of a page is generated
  from `data/`, don't edit that part by hand: change the data or the generator.

## Page shape

### One question per page, one home per subject

A page answers one question. A task an administrator might be sent a link to
gets its own page, not a section of a longer one.

Each subject has one home: the page whose `covers` front matter lists the
subject's inventory id. Other pages link to the home and say only what they
need in one or two sentences. Before writing about a subject, look up its home
in `data/page-plan.json`. If it's another page, link to it. If a subject has no
home, don't add a section for it: report it (see
[`AGENTS.md`](../AGENTS.md#nothing-private-in-this-repository)), or open an
issue.

### Front matter

Every page starts with this front matter, in this order. The templates carry
it.

```yaml
---
title: Tag a thread
description: Add tags to a thread so members can find threads on the same subject.
type: how-to
covers:
  - feature:XF:thread-tags
replaces:
  - /manual/content/attributes/tags
verified: ""
---
```

| Field | What it holds |
| --- | --- |
| `title` | The page title, in sentence case, in the form its type's row in [Page types](#page-types) gives. It's the page's heading, so the body has no `#` heading. At most 40 characters, except on `reference` and `troubleshooting` pages; see [Titles](#titles). |
| `description` | One sentence, under 160 characters, saying what the reader can do or learn here. It's shown in search results and link previews. Don't repeat the title. |
| `type` | `tutorial`, `how-to`, `troubleshooting`, `explanation` or `reference`. |
| `covers` | The inventory ids this page is the home for, copied from `data/inventory/2.3.json`, such as `option:XF:boardTitle`. Each id is covered by exactly one page. May be `[]`, for example on a landing page. |
| `replaces` | The old URLs this page takes over, copied from `data/old-urls.txt` (a leading `/`, no trailing `/`, no `.html`). Each old URL is replaced by exactly one page. May be `[]`. |
| `verified` | Left as `""` by the writer. The verify-docs skill sets it to `<version>@<short commit>` of the pinned source, such as `2.3.15@0d08fab`, once it has checked every fact on the page. Facts it couldn't confirm keep their `Unconfirmed` admonition. Any later change to a fact sets `verified` back to `""`. |

`covers` and `replaces` come from the page plan. Don't move an id or an old
URL to another page on your own; propose the change in your report, or in an
issue.

Add Docusaurus keys such as `slug`, `sidebar_label` or `sidebar_position` only
when the page needs them, after `verified`.

### Titles

A title is also a sidebar entry and the text of every link to the page, so keep
it short:

- **Name the task, not the details.** "Add a control panel page", not "Add a
  control panel page with an admin controller and navigation entry".
- **Use XenForo's own term**, and explain it in the description and the opening
  paragraph: "Discourage a member", not "Discourage a member by slowing down
  the board for them".
- **Don't list everything on the page.** "Moderate profile posts", not "Edit,
  delete, restore or approve profile posts".

`pnpm lint` fails on a title over 40 characters. `reference` and
`troubleshooting` pages are exempt, because they're named after an interface
label or a symptom, but keep those short too. When a title needs context that
its folder already gives, keep the full title and set a shorter
`sidebar_label`: "Cache settings in config.php" is "Cache" in the sidebar.

### The opening paragraph

The page opens with a paragraph, before any heading, that says what the
subject is and who it's for. For a how-to, that means what the task does, when
someone would do it, and who can do it: a member, a moderator or an
administrator, and the permission it needs. Someone who reads only the opening
paragraph should know whether the page is the one they need.

Only two things can come before the opening paragraph: the Cloud note on a
server page, and an Unconfirmed admonition for a fact in the opening paragraph
(see [When admonitions meet](#when-admonitions-meet)).

### Introduce before you rely

- **Link each concept to its explanation page** the first time the page uses
  it, before any sentence that depends on it. In the manual this includes
  forum basics: thread, post, reaction, tag, prefix, node, forum type, user
  group, permission, style, template, phrase, add-on. In the developer docs it
  includes entity, finder, repository, class extension, code event, template
  modification and development mode.
- **Expand abbreviations** the first time they appear on a page, unless
  they're standard across the industry (PHP, HTTP, SQL, DNS). Write "admin
  control panel", not "ACP".
- **Say where.** Name the screen, the menu and the field. "Change the option"
  isn't enough when there are hundreds of options.
- **Say why** when a step or setting isn't self-explanatory. One sentence is
  usually enough.
- **Don't assume history.** "The old editor" and "as before" mean nothing to a
  new administrator. Describe XenForo 2.3 as it is.

### Procedures

A procedure, in a how-to, tutorial or troubleshooting page, must work for
someone doing it for the first time. Every procedure has these parts:

1. **Prerequisites**: the role or permission needed, anything that must be set
   up first (linked to its how-to), and any XenForo Cloud difference.

2. **A back-up step** when the procedure can lose or overwrite data. Make it the
   first prerequisite, and link to the backup page rather than repeating how to
   back up.

3. **Steps**: numbered, one action each, starting with a verb. After a step
   whose result isn't obvious, say what the reader should see. Put each command
   in a fenced block with the output to expect, and say where to run it (the
   directory, and which machine).

4. **A danger admonition immediately before each destructive step.** A step is
   destructive when it permanently deletes or overwrites content, members,
   settings or files, merges records, uninstalls an add-on, or can't otherwise
   be undone from within XenForo. The admonition goes directly before the step,
   never after it:

   ```md
   :::danger
   Deleting a forum also deletes every thread in it. This can't be undone.
   :::
   ```

5. **A check**: what to open, and what the reader should see.

6. **An undo**: how to reverse the change. If it can't be reversed, say so, as
   well as in the danger admonition.

Where each part goes depends on the page type:

| Part | `how-to` | `troubleshooting` | `tutorial` |
| --- | --- | --- | --- |
| Prerequisites and back-up step | `## Before you start` | `## Before you start` | `## Before you start` |
| Steps | `## Steps` | Inside each cause's `##` section | Inside each stage's `##` section |
| Check | `## Check that it worked` | At the end of each cause's section | At the end of each stage: what the reader should see now |
| Undo | `## Undo the change` | At the end of each cause's section, as a step or sentence starting "To undo the fix," | `## Remove what you built`, at the end: how to remove it, or that nothing needs removing |

`## Check that it worked` and `## Undo the change` are for how-to guides only.
In a how-to, leave out `## Undo the change` only when the task changes nothing,
such as finding a member's IP address. Leave out `## Before you start` only
when the reader needs nothing beyond the role the opening paragraph names.

### XenForo Cloud notes

A Cloud difference goes in a note at the point where it applies:

```md
:::note[XenForo Cloud]
On XenForo Cloud, TODO: what a Cloud customer sees or does instead.
:::
```

A server page opens with this note, before the opening paragraph:

```md
:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::
```

### Third-party services

Some tasks need an account with another service: a connected-account provider,
a payment provider, a captcha service, an email service or an Elasticsearch
host. Describe the XenForo side, and link to the vendor's own instructions for
theirs. Their screens change without notice, so don't describe them. Say which
values the reader must bring back to XenForo, using XenForo's labels for them.

### The Related section

Every page ends with `## Related`: a bulleted list of the pages a reader is
likely to need next. The link text is the page's title. Add a short clause
after a colon when the title doesn't say why it's relevant.

```md
## Related

- [Nodes and forum types](../concepts/nodes.md): what a forum is, and the other node types
- [Create a forum](./create-a-forum.md)
```

## Facts

A page that reads well but is wrong does more harm than no page.

- **Facts come from three sources only:** the pinned XenForo 2.3 source (the
  commit in `data/2.3/source.json`), a local XenForo 2.3 install (a read-only
  command, or what its pages show), or a person's answer.

- **Everything else is a lead, never a source:** the old pages, xenforo.com
  community posts, third-party guides, and what you or an agent remember about
  XenForo. Follow a lead to the source.

- **UI labels and admin control panel paths come from the phrases**, in each
  add-on's `_data/phrases.xml`, and from `_data/admin_navigation.xml`, copied
  exactly. Never write a label from memory or from an older version.

- **Never invent** an option, permission, label, path, command, default value,
  limit or behavior to fill a gap.

- **Code shows what happens, not what was intended.** Describe what XenForo
  does. Don't present intent you inferred from code as fact.

- **Mark what you couldn't confirm.** The section that contains an unconfirmed
  fact starts with this admonition, worded for the reader (see
  [When admonitions meet](#when-admonitions-meet) for the opening paragraph,
  steps, and other admonitions):

  ```md
  :::warning[Unconfirmed]
  The default value on this page hasn't been confirmed for XenForo 2.3. Check it on your own board before relying on it.
  :::
  ```

  The open question goes on the private questions list (see
  [`AGENTS.md`](../AGENTS.md#nothing-private-in-this-repository)), never on
  the page. Remove the admonition once the fact is confirmed. Don't write
  "Unknown" in place of a fact: if the page is useful without the fact, leave
  the fact out and record the question.

- **Keep how you checked off the page.** Source paths, line numbers and
  verification notes never appear on a page.

- **Never write a password, API key or other secret**, even as an example. Use
  a placeholder in a code span, such as `<api-key>`.

## Language

- **US English.** XenForo's own interface is in US English. `pnpm lint` checks
  spelling against a US English dictionary.
- **Plain words, precise terms.** Use the everyday word when it means the same
  thing ("use", not "utilize"). Use XenForo's term when it's the right one.
- **Active voice and present tense.** "XenForo sends an alert", not "an alert
  is sent".
- **Address the reader as "you"**, and use the imperative in steps ("Select
  **Save**"). Contractions are fine. Avoid "we".
- **Be specific.** Give the number, the label, the path, the error message.
- **Don't minimize.** "Simply", "just", "easy" and "obviously" tell a reader
  who is stuck that they shouldn't be.
- **Write timelessly.** Avoid "currently", "new", "recently" and "soon". An
  item the inventory marks `newSince2314` was added after XenForo 2.3.14. Say
  which version it needs, using the `version` in `data/2.3/source.json`: "This
  needs XenForo `<version>` or later." Whether those items appear at launch at
  all is decided for the whole project; the page plan says which pages hold
  them.
- **No em dashes.** Use a comma, a colon, parentheses or two sentences.

### One name per thing

Use the name XenForo's interface uses, every time. A reader assumes two names
mean two things. In the developer docs, use the code's own names when you mean
the code, such as the `XF\Entity\User` class.

| Write | For | Don't write |
| --- | --- | --- |
| board | a whole XenForo installation | "site", "community", "forum" |
| forum | a forum node, where members post threads | "board" |
| member | a person with an account | "user", except in a UI label and in "user group" |
| user group | a group that members belong to and permissions are set on: XenForo's own term | "member group", "usergroup" |
| guest | a visitor who isn't logged in | "anonymous user" |
| administrator | a member who can use the admin control panel | "admin", except in a UI label |
| admin control panel | the administration area | "ACP", "admin CP", "back end" |
| add-on | a package that extends XenForo | "addon", "plugin", "extension" |
| XenForo Cloud | XenForo's hosted service | "Cloud" on its own, on first use |
| self-hosted | a board on the customer's own server | "downloaded", "licensed" |

## UI labels and paths

- **Labels in bold**, exactly as the phrase reads, including its
  capitalization: **Save**, **Board title**.
- **Admin control panel paths** go in one bold run with `>` between the items
  and a space on each side of it, from the top-level menu down to the page, as the admin navigation
  shows them: "go to **Forums > Nodes**". Check every item against
  `_data/admin_navigation.xml` and its `admin_navigation.*` phrases. Then:
  - **Options**: the last item of the path is the option group's title, from
    its `option_group.*` phrase. Name the option after it: "go to
    **Setup > Options > Basic options**, then set **Board title**".
  - **A record from a list**: the path ends at the list. Choosing the record is
    its own sentence or step, outside the bold run: "go to
    **Forums > Nodes**, then select the forum you want to change".
  - **A tab on an edit form**: name the tab after the record, outside the bold
    run: "go to **Users > Search for users**, select the member, then select
    the **IP addresses** tab".
- **Front-end controls**: say where on the page the control is, in the default
  style, as well as what it's called. If it moves into a menu on narrow
  screens, say so.
- **Error messages** the reader sees go in quotation marks, exactly as the
  phrase reads. Long or multi-line output, such as a server log entry, goes in a
  fenced `text` block.

## Headings

- **Sentence case**: "Restore a board from a backup", not "Restore a Board
  From a Backup".
- **Descriptive and searchable.** A heading should make sense on its own in a
  search result.
- **Task headings start with a verb** ("Create a forum"). Other headings are
  noun phrases ("How permissions combine").
- **The template headings stay as they are**: `## Before you start`,
  `## Steps`, `## Check that it worked`, `## Undo the change`,
  `## If none of these fixed it`, `## Remove what you built`, `## Next steps`,
  `## Related`.
- **Don't skip levels**, and put some text between a heading and its first
  subheading.

## Formatting

- **Paragraphs** for explanation and reasoning. Don't break connected reasoning
  into bullets.

- **Numbered lists** for steps in order, **bulleted lists** for items in no
  order, **tables** for items that share the same fields. Don't make a table of
  two items.

- **Code** for commands, paths, file names, configuration keys, option and
  permission ids, values, template and PHP code, and placeholders. Placeholders
  look like `<board-url>`, and must be in code: in prose they're read as HTML
  and disappear.

- **Fenced blocks** always name their language, from this list only:
  `bash` or `sh` (shell commands and scripts), `php`, `html` (XenForo
  templates and HTML), `css`, `less`, `js` (JavaScript), `json`, `xml` (such
  as an add-on's `_data` files), `yaml`, `sql`, `ini` (such as `php.ini`),
  `apacheconf` (Apache configuration and `.htaccess`), `nginx`, `diff`, and
  `text` (output, logs and anything else). `md` is for this guide's own
  examples.

- **Developer examples** use the add-on ID `Demo/Example` unless the page
  continues an earlier example (the "Let's build an add-on" tutorial uses
  `Demo/Portal`). Show full class names with their namespaces.

- **Bold** for UI labels, and sparingly for the term a list item defines. Not
  for emphasis in running prose.

- **Links** between pages are relative `.md` file links, such as
  `[Create a forum](./create-a-forum.md)`, never URLs. Link to the most
  specific section. The link text names the destination, never "click here"
  or "this page". Links to other sites are full `https://` URLs.

- **Images.** The rewrite adds no new screenshots or videos. Any image kept
  needs alt text, and the information in it must also be in the text.

- **Admonitions**, only these, from most to least severe:

  | Admonition | For |
  | --- | --- |
  | `:::danger` | Immediately before a destructive step |
  | `:::warning` | A risk the reader must know before they go on |
  | `:::warning[Unconfirmed]` | At the start of the section that contains an unconfirmed fact |
  | `:::note[XenForo Cloud]` | A Cloud difference, or a server page's opening |
  | `:::note` | A useful aside |
  | `:::info[Being written]` | A planned page that isn't written yet. Removed when it is. |

  See [When admonitions meet](#when-admonitions-meet) for where they go when
  two would be next to each other.

### When admonitions meet

Never put two admonitions next to each other. When two would meet, keep the
most severe one, by the order in the table above, as the admonition. Merge the
other into the paragraph or step it belongs to, as a sentence:

- **A Cloud note** becomes a sentence starting "On XenForo Cloud,".
- **An Unconfirmed admonition** becomes a sentence starting **Unconfirmed:**,
  so it can still be found. Its question still goes on the private list.
- **A `:::danger`** is never merged. It always stays immediately before its
  step, so the other admonition is the one merged.

The opening paragraph and each `##` section count as a section. A fact in the
opening paragraph gets its Unconfirmed admonition before the opening paragraph,
and a fact inside a step gets it at the start of the section that contains the
step. On a server page, the Cloud note always comes first, so an Unconfirmed
admonition for the opening paragraph goes directly after the opening paragraph
instead.

## Patterns to avoid

These examples show each pattern. They aren't facts to copy.

**Assumed knowledge.** Instead of:

```text
Create a node and set its permissions.
```

Write:

```text
Create a forum: the place where members start threads on one subject. A forum
is one type of node, the building blocks of your board's structure. See Nodes
and forum types.
```

**Filler.** Instead of:

```text
Tags play a crucial role in ensuring a seamless browsing experience.
```

Write:

```text
Tags are keywords that members add to a thread. Selecting a tag lists
everything tagged with it.
```

**Other habits** that show up in generated text, and in any text written in a
hurry:

- **Preambles and recaps.** "This page explains…", "In summary…". Start with
  the content and stop when it's done.
- **Writing in the order you found things.** A page that walks through the
  source file by file follows the code, not the reader.
- **Repeating another page.** Link to the subject's home.
- **Unsupported adjectives.** "Fast", "powerful", "secure": give the number or
  the mechanism, or drop the word.
- **Set phrasing.** "It's not X, it's Y", groups of three by default, a closing
  line restating the point, and a question that the next sentence answers.
- **Formatting for its own sake.** Bold scattered through prose, headings for
  one-line sections.

## How pages are checked

`pnpm lint` runs on every pull request. It checks:

- **Spelling**, with cspell. Add real terms such as product names to
  `.cspell.json` rather than rewording around them. Only US spellings pass.
- **Markdown style**, with remark.
- **Prose patterns that are always wrong**: minimizing words, filler, leftover
  chat text, placeholders such as `TODO`, Latin abbreviations, em dashes,
  misspelled product names, tracking parameters in links and vague link text.
  It reads the text, the `title` and the `description`, and skips code, bold
  labels and anything in quotation marks. The templates mark everything to
  replace with `TODO`, so a page can't pass with a template instruction left in
  its title, description or text. The rules are in `scripts/prose-rules.mjs`.
  They catch only the clear cases, so the rest of this guide still needs a
  reader. Rewrite a flagged sentence rather than working around the rule.

The coverage check and the redirect check make sure every inventory item has a
page and every old URL has a new home (see [`AGENTS.md`](../AGENTS.md#checks)).

Lint can't tell whether a page makes sense or is true. Each page is written,
then reviewed by a fresh reader who has seen only the docs, then verified
against the source, by different people or agents. The writer never reviews or
verifies its own page.

## Related

- [`AGENTS.md`](../AGENTS.md): the repository, commands, facts and checks
- [Contributing](CONTRIBUTING.md): reporting errors and proposing fixes
- [Page templates](templates/)
- [Diátaxis](https://diataxis.fr/): the framework behind the page types
- [Google developer documentation style guide](https://developers.google.com/style)
