---
title: Embed a post or thread from the board
description: Show another thread, post or profile post inside your message by pasting its link.
type: how-to
covers:
  - feature:XF:embed-board-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

You can show a [thread or post](../../concepts/content/threads-and-posts.md) from the same board inside your message, so that readers see what you're referring to without leaving the page. You can do the same with a profile post, a message on a [member's profile](../profiles/post-on-profiles.md). Paste its link, and XenForo turns it into a box with the author, the date and the start of the text. Any member can do this in a post, a [direct message](../direct-messages/index.md), a profile post or a comment on one.

To answer someone in the same thread, [quote the post](./quote-posts.md) instead: a quote notifies its author and keeps a copy of the words.

## Before you start

- You need to be able to view the content yourself.
- An administrator can turn this off for the whole board, with the **Convert internal URL to embed** [option](../../reference/options/message.md). It's on unless they do.

## Steps

1. Copy the link:
   - **A post:** select the share icon (three joined dots) at the top of the post, then copy the address under **Copy link**. On the first post of a thread, this is the link to the whole thread. A phone may open its own [share menu](../posting/share-content.md) instead.
   - **A thread:** copy the address from your browser while you're reading the thread.
   - **A profile post:** right-click the date at the top of it (on a touchscreen, press and hold) and copy the link.
2. In the [editor](./index.md), paste the link on a line of its own, with nothing before or after it. In the middle of a sentence, it stays an ordinary link.
3. Post your message. The editor and its preview show only the link until then.

If the board has the official [Media Gallery](../../official-add-ons/media-gallery/index.md) or [Resource Manager](../../official-add-ons/resource-manager/index.md) [add-on](../../concepts/board/add-ons.md), links to media items, albums and resources work in the same way.

## Check that it worked

Look at your message after you post it. The link is now a box with the author, the title, the date and the start of the text. Selecting the box opens the original.

Readers who aren't allowed to view the original see an ordinary link in place of the box, so embedding something doesn't reveal it. The link's address can still contain the thread's title. The box always shows the original as it is now: if its author edits it, the box changes too, and if it's deleted, readers see a link.

## Undo the change

[Edit your post](../posting/edit-your-post.md) and delete the link. To keep an ordinary link, use **Insert link** on the editor's toolbar and give the link [text of its own](./embed-media.md#keep-an-ordinary-link).

## Related

- [Embed media and links](./embed-media.md): links to other websites
- [Share a thread or post](../posting/share-content.md)
- [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md): how XenForo decides what a link becomes
