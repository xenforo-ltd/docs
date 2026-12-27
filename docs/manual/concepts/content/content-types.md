---
title: Content types
description: What a content type is (thread, post, user and so on) and where administrators see them, such as in search, attachments and reports.
type: explanation
covers:
  - concept:XF:content-types-in-the-control-panel
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A content type is a kind of thing on your board, such as a [thread or a post](./threads-and-posts.md), a profile post or a user. XenForo uses content types to decide what can be done with each item: whether it can have files attached, be reported or appear in search. As an administrator, you meet them as a **Content type** list that narrows a page to one kind of content. Members and moderators see them in filters too.

## The main content types and what they support

The columns are [attachments](../system/attachments-and-file-storage.md), [reactions](./reactions.md), [reports](../../moderating/reports/index.md), [warnings](../../moderating/warnings/index.md), the [approval queue](../../moderating/approvals/index.md) and [search](../system/search.md). The rows include [direct messages](../../using/direct-messages/index.md), which members send to each other.

| Content type | Attachments | Reactions | Reports | Warnings | Approval queue | Search |
| --- | --- | --- | --- | --- | --- | --- |
| Thread | No | No | No | No | Yes | Yes |
| Post | Yes | Yes | Yes | Yes | Yes | Yes |
| Profile post | Yes | Yes | Yes | Yes | Yes | Yes |
| Profile post comment | Yes | Yes | Yes | Yes | Yes | Yes |
| Direct message | No | No | No | No | No | Yes |
| Direct message reply | Yes | Yes | Yes | No | No | Yes |
| User | No | No | Yes | Yes | Yes | No |

This only says what's possible. [Permissions](../groups-and-permissions/permissions.md) and options decide who can do it on your board.

Two names can mislead:

- **A thread and its first post are separate.** The thread is the title and the discussion as a whole. The message that starts it is a post. So when a member reports the opening message of a thread or attaches a file to it, the content type is post.
- **A direct message is the whole conversation.** Each message in it, including the first, is a direct message reply.

[Add-ons](../board/add-ons.md) can add content types. For example, XenForo Media Gallery adds media items and albums, and XenForo Resource Manager adds resources and resource updates. They then appear in the same lists.

## Where you see content types

In the admin control panel:

- **Content > Attachments** can show only the files attached to one content type. See [Find and delete attachments](../../running/forums-and-content/attachments/find-and-delete-attachments.md).
- **Tools > Data maintenance > Rebuild caches** can [rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md) for one content type, which takes less time than rebuilding it all.
- **Logs > Spam > Spam trigger log** names the content type of each item that the spam checks held or rejected.
- **Setup > Service providers > Webhooks** groups the events that a [webhook](../../running/communication-and-seo/integrations/create-a-webhook.md) can send by content type. The **Content type** field on the same form is something else: the format the data is sent in.

On the board, moderators can [filter the approval queue](../../moderating/approvals/filter-the-approval-queue.md) by content type. With XenForo Media Gallery or XenForo Resource Manager installed, members can also filter the [Featured content](../../using/finding-content/featured-content.md) page by content type.

## Content type IDs

Behind each name is a short ID that doesn't change with the board's language, such as `thread`, `post` or `profile_post`. You may see one where XenForo works with other software or stores a reference to an item. For example, a webhook sends the ID with each event, and a [post embedded in another message](../../using/editor/embed-board-content.md) is stored as `[EMBED content="post-123"]`, where 123 is the post's own number.

You don't add or change content types to run a board. That's part of building an add-on: see [Content types and content type handlers](../../../devs/concepts/data/content-types.md).

## Related

- [Threads and posts](./threads-and-posts.md)
- [Visible, moderated and deleted content](./content-states.md)
- [Search and the search index](../system/search.md)
- [Reports](../../moderating/reports/index.md)
