---
title: Built-in BB codes
description: The BB codes XenForo includes, with what each one does and an example.
type: reference
covers:
  - bb-code:XF:attach
  - bb-code:XF:b
  - bb-code:XF:center
  - bb-code:XF:code
  - bb-code:XF:color
  - bb-code:XF:email
  - bb-code:XF:embed
  - bb-code:XF:font
  - bb-code:XF:heading
  - bb-code:XF:hr
  - bb-code:XF:html
  - bb-code:XF:i
  - bb-code:XF:icode
  - bb-code:XF:img
  - bb-code:XF:indent
  - bb-code:XF:ispoiler
  - bb-code:XF:justify
  - bb-code:XF:left
  - bb-code:XF:list
  - bb-code:XF:media
  - bb-code:XF:php
  - bb-code:XF:plain
  - bb-code:XF:quote
  - bb-code:XF:right
  - bb-code:XF:s
  - bb-code:XF:size
  - bb-code:XF:spoiler
  - bb-code:XF:table
  - bb-code:XF:td
  - bb-code:XF:th
  - bb-code:XF:tr
  - bb-code:XF:u
  - bb-code:XF:url
  - bb-code:XF:user
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[BB code](../concepts/content/bb-code.md) is how members format their messages. These are the BB codes built in to XenForo, for anyone who writes messages or supports people who do. Administrators add more at **Content > BB code > Custom BB codes** in the admin control panel.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Attachment insertion

**BB code:** `[ATTACH]`

Inserts an attachment at the specified point. If the attachment is an image, a thumbnail or full size version will be inserted. This will generally be inserted by clicking the appropriate button.

**Read more:** [Attach files and images](../using/editor/attach-files.md)

## Bold, italics, underline, and strike-through

**BB codes:** `[B]`, `[I]`, `[U]`, `[S]`

Makes the wrapped text bold, italic, underlined, or struck-through.

For example:

```text
This is [B]bold[/B] text.
This is [I]italic[/I] text.
This is [U]underlined[/U] text.
This is [S]struck-through[/S] text.
```

**Read more:** [BB code](../concepts/content/bb-code.md)

## Text alignment

**BB codes:** `[LEFT]`, `[CENTER]`, `[RIGHT]`

Changes the alignment of the wrapped text.

For example:

```text
[LEFT]Left-aligned[/LEFT]
[CENTER]Center-aligned[/CENTER]
[RIGHT]Right-aligned[/RIGHT]
```

## Programming code display

**BB code:** `[CODE]`

Displays text in one of several programming languages, highlighting the syntax where possible.

For example:

```text
General code:
[CODE]General
code[/CODE]

Rich code:
[CODE=rich][COLOR=red]Rich[/COLOR]
code[/CODE]

PHP code:
[CODE=php]echo $hello . ' world';[/CODE]

JS code:
[CODE=javascript]var hello = 'world';[/CODE]
```

**Read more:** [Add spoilers and code](../using/editor/spoilers-and-code.md)

## Text Color, Font, and Size

**BB codes:** `[COLOR=color]`, `[FONT=name]`, `[SIZE=size]`

Changes the color, font, or size of the wrapped text.

For example:

```text
This is [COLOR=red]red[/COLOR] and [COLOR=#0000cc]blue[/COLOR] text.
This is [FONT=Courier New]Courier New[/FONT] text.
This is [SIZE=1]small[/SIZE] and [SIZE=7]big[/SIZE] text.
```

## Linking

**BB codes:** `[URL]`, `[EMAIL]`

Creates a link using the wrapped text as the target.

For example:

```text
[URL]https://www.example.com[/URL]
[EMAIL]example@example.com[/EMAIL]
```

## Linking (Advanced)

**BB codes:** `[URL=link]`, `[EMAIL=address]`

Links the wrapped text to the specified web page or email address.

For example:

```text
[URL=https://www.example.com]Go to example.com[/URL]
[EMAIL=example@example.com]Email me[/EMAIL]
```

## Headings levels 1 to 3

**BB code:** `[HEADING=level]`

Marks text as a structured heading to facilitate machine readability.

For example:

```text
[HEADING=1]Major heading[/HEADING]
This text comes under a major heading, used to separate the primary sections of an article.

[HEADING=2]Minor heading[/HEADING]
When you need to subdivide the primary sections of an article, use a level 2 minor heading.

[HEADING=3]Subheading[/HEADING]
If you require additional subdivision, you may drop to level 3.
```

**Read more:** [Format text in the editor](../using/editor/format-text.md)

## Inline programming code display

**BB code:** `[ICODE]`

Allows you to display code inline among normal post content. Syntax will not be highlighted.

For example:

```text
Inline code sections [ICODE]are a convenient way[/ICODE] of displaying code inline.

Rich formatting within inline code sections [ICODE=rich]is [COLOR=red]also[/COLOR] [U]supported[/U][/ICODE].
```

**Read more:** [Add spoilers and code](../using/editor/spoilers-and-code.md)

## Image

**BB code:** `[IMG]`

Display an image, using the wrapped text as the URL.

For example:

```text
[IMG]https://www.example.com/image.png[/IMG]
```

**Read more:** [Attach files and images](../using/editor/attach-files.md)

## Text indent

**BB code:** `[INDENT]`

Indents the wrapped text. This can be nested for larger indentings.

For example:

```text
Regular text
[INDENT]Indented text[/INDENT]
[INDENT=2]More indented[/INDENT]
```

## Inline text containing spoilers

**BB code:** `[ISPOILER]`

Allows you to display text inline among normal content which hides text that may contain spoilers and must be clicked by the viewer to be seen.

For example:

```text
You have to click the following [ISPOILER]word[/ISPOILER] to see the content.
```

**Read more:** [Add spoilers and code](../using/editor/spoilers-and-code.md)

## Lists

**BB code:** `[LIST]`

Displays a bulleted or numbered list.

For example:

```text
[LIST]
[*]Bullet 1
[*]Bullet 2
[/LIST]
[LIST=1]
[*]Entry 1
[*]Entry 2
[/LIST]
```

**Read more:** [Format text in the editor](../using/editor/format-text.md)

## Embedded Media

**BB code:** `[MEDIA=site]`

Embeds media from approved sites into your message. It is recommended that you use the media button in the editor tool bar.

**Read more:** [Add a BB code media site](../running/forums-and-content/posting/add-a-media-site.md), [Embed media and links](../using/editor/embed-media.md), [Media embeds, oEmbed and URL unfurling](../concepts/content/media-embeds.md)

## Plain text

**BB code:** `[PLAIN]`

Disables BB code translation on the wrapped text.

For example:

```text
[PLAIN]This is not [B]bold[/B] text.[/PLAIN]
```

## Quoted text

**BB code:** `[QUOTE]`

Displays text that has been quoted from another source. You may also attribute the name of the source.

For example:

```text
[QUOTE]Quoted text[/QUOTE]
[QUOTE=A person]Something they said[/QUOTE]
```

**Read more:** [Quote posts](../using/editor/quote-posts.md)

## Text containing spoilers

**BB code:** `[SPOILER]`

Hides text that may contain spoilers so that it must be clicked by the viewer to be seen.

For example:

```text
[SPOILER]Simple spoiler[/SPOILER]
[SPOILER=Spoiler Title]Spoiler with a title[/SPOILER]
```

**Read more:** [Add spoilers and code](../using/editor/spoilers-and-code.md)

## Tables

**BB codes:** `[TABLE]`, `[TD]`, `[TH]`, `[TR]`

Special markup to display tables in your content.

For example:

```text
[TABLE]
[TR]
[TH]Header 1[/TH]
[TH]Header 2[/TH]
[/TR]
[TR]
[TD]Content 1[/TD]
[TD]Content 2[/TD]
[/TR]
[/TABLE]
```

**Read more:** [Format text in the editor](../using/editor/format-text.md)

## Profile Linking

**BB code:** `[USER=ID]`

Links to a user's profile. This is generally inserted automatically when mentioning a user.

For example:

```text
[USER=1]Username[/USER]
```

**Read more:** [Mention a member](../using/editor/mention-a-member.md)

## Other BB codes

XenForo also recognizes these BB codes, but its help page doesn't describe them:

- `[EMBED]`
- `[HR]`
- `[HTML]`
- `[JUSTIFY]`
- `[PHP]`

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Format text in the editor](../using/editor/format-text.md)
- [Add spoilers and code](../using/editor/spoilers-and-code.md)
- [Attach files and images](../using/editor/attach-files.md)
- [Embed media and links](../using/editor/embed-media.md)
- [BB code](../concepts/content/bb-code.md)
- [Add a BB code media site](../running/forums-and-content/posting/add-a-media-site.md)
- [Reference](./index.md)
