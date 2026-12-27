---
title: BB code
description: What BB code is, how the editor creates it, and how custom BB codes add new tags.
type: explanation
covers:
  - concept:XF:bb-code
replaces:
  - /manual/content/bbcode
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

BB code (bulletin board code) is the way XenForo stores formatting in messages: short tags in square brackets, such as `[B]` for bold. Members rarely need to type it, because the [message editor](../../using/editor/index.md) writes it for them. Administrators meet it when they add tags of their own, and anyone may see it when a tag goes wrong and shows up in a message as text.

## How BB code is written

Most tags come in pairs, with the text they apply to in between. The closing tag has a slash:

```text
This word is [B]bold[/B].
```

Some tags also take an option, a value after an equals sign that says how the tag should behave. Here it's the address a link goes to:

```text
[URL=https://www.example.com]Visit our website[/URL]
```

Tags aren't only for formatting. Quotes, lists, tables, spoilers, [attachments](../system/attachments-and-file-storage.md), mentions of members and [embedded media](./media-embeds.md) are all stored as BB code. [Built-in BB codes](../../reference/bb-codes.md) lists every tag that XenForo comes with.

Upper and lower case are the same: `[b]` works like `[B]`. If XenForo doesn't recognize a tag, or the tag's option isn't valid, it shows the tag as text, exactly as it was typed. To show a tag on purpose, for example to explain it to someone, put it between `[PLAIN]` and `[/PLAIN]`.

Messages can't contain HTML. XenForo shows any HTML that a member types as text.

## How the editor creates BB code

The editor shows a message much as it will look when it's posted. When the member posts it, XenForo converts it to BB code and saves that. **Toggle BB code**, the button with square brackets on the editor's toolbar, switches between the formatted message and its BB code, so a member can check or correct the tags by hand.

XenForo also converts some Markdown, another way to format text by typing symbols. For example, text between two pairs of asterisks, such as `**this**`, becomes bold when the message is posted.

Members can look up the tags on the **BB codes** help page. **Help**, at the bottom of every page, leads to it and to the other [help pages](../../using/getting-around/help-pages.md).

## Custom BB codes

A custom BB code is a tag that you or an [add-on](../board/add-ons.md) adds to the board. You choose the tag's name and the HTML that replaces it. In that HTML, `{text}` stands for what the member puts between the tags, and `{option}` for the tag's option. For example, you could add a `[BOX]` tag that puts a border around a paragraph. A custom BB code can have its own toolbar button, and you decide whether members can use it in their [signatures](../../using/profiles/edit-your-signature.md).

When plain replacement isn't enough, a custom BB code can run PHP code instead. That's a job for a developer: see [BB code guides](../../../devs/guides/bb-code/index.md).

Custom BB codes are at **Content > BB code > Custom BB codes** in the admin control panel. [Create a custom BB code](../../running/forums-and-content/posting/create-a-custom-bb-code.md) has the steps.

## Changes to a tag affect old messages

XenForo saves the BB code, not the finished HTML, and works out the HTML each time it shows the message. So when you change a custom BB code, every message that already uses it changes too. If you turn off or delete a custom BB code, its tags appear as text in those messages. The text between them isn't lost, and the formatting comes back if you turn the tag on again or add one with the same name.

## Related

- [Built-in BB codes](../../reference/bb-codes.md)
- [Create a custom BB code](../../running/forums-and-content/posting/create-a-custom-bb-code.md)
- [Media embeds, oEmbed and URL unfurling](./media-embeds.md): what happens to links in messages
- [Format text in the editor](../../using/editor/format-text.md)
- [Customize the editor toolbar](../../running/forums-and-content/posting/customize-the-editor-toolbar.md)
