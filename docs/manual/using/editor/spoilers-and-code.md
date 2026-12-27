---
title: Add spoilers and code
description: Hide text behind a spoiler and post code with syntax highlighting.
type: how-to
covers:
  - feature:XF:spoilers-code
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A spoiler hides part of your message until the reader chooses to see it, for example the ending of a film or the answer to a puzzle. A code block shows program code, commands or log output exactly as you typed it, and can color the code to make it easier to read. Anyone who can write in the [message editor](./index.md) can add both.

Each one is a button on the editor's toolbar. If you don't see it, select each **More options...** button (three dots): in most cases, these buttons are behind one.

## Steps

The editor marks spoilers and code blocks with [BB code](../../concepts/content/bb-code.md), tags in square brackets such as `[SPOILER]`. The tags disappear when you post your message. Until then, keep both the opening tag and the closing one, which has a slash.

### Hide a paragraph or more

1. Select the text you want to hide. It can include images and quotes.
2. On the toolbar, select **Spoiler**, the crossed-out eye.
3. In **Enter spoiler title**, say what's hidden, such as `Ending of episode 3`. Readers see it on the button. You can leave it empty.
4. Select **Continue**. Your text is now between `[SPOILER]` and `[/SPOILER]`.

Readers see a **Spoiler** button, and select it to show or hide the text.

### Hide words within a sentence

1. Select the words.
2. On the toolbar, select **Inline spoiler**, the mask. The words are now between `[ISPOILER]` and `[/ISPOILER]`.

Readers see blurred text, and select it to read it.

### Add a code block

1. Place the cursor where you want the code, or select code that's already in your message.
2. On the toolbar, select **Code**, the icon with angle brackets.
3. In **Language**, choose the programming language, so that XenForo colors the code to match. For anything else, leave **General code**.
4. Type or paste your code in the box, then select **Continue**.

**Rich (BB code)** in the **Language** list shows formatting inside the code, such as a line in bold. Use it to point something out.

### Show code within a sentence

1. Select the text, such as a file name or a short command.
2. On the toolbar, select **Inline code**, the icon of a command prompt. Select it again to turn it off.

Inline code isn't colored.

## Check that it worked

Select **Preview**, the icon at the right end of the toolbar, or post your message. If the rest of your message is hidden or shown as code too, the closing tag is missing or misspelled. If you see a closing tag, such as `[/SPOILER]`, the opening one is missing or misspelled.

A spoiler only covers the text on the page. Anyone who can read your message can open it, so don't use one for private information. Emails about your message say "Spoiler content hidden." in its place.

## Undo the change

Delete the opening and closing tags and keep the text between them. For inline code, select the text and select **Inline code** again. If you've already posted the message, [edit your post](../posting/edit-your-post.md) first.

## Related

- [Format text in the editor](./format-text.md)
- [Built-in BB codes](../../reference/bb-codes.md): every tag you can type yourself
- [Quote posts](./quote-posts.md)
