---
title: vBulletin link redirects
description: How old vBulletin URLs are permanently redirected to imported content, and which URL styles are recognized.
type: explanation
covers:
  - concept:XF301VB:vbulletin-redirects
replaces:
  - /manual/importing/import-redirection
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

After you [import a vBulletin forum](../importers/index.md) into XenForo, other websites, search engines and bookmarks still link to the old vBulletin addresses. XenForo Redirects for vBulletin is an official [add-on](../../concepts/board/add-ons.md) that sends anyone who opens one of those links to the same content on your [board](../../concepts/board/index.md). An administrator sets it up once, after the import.

:::note[XenForo Cloud]
When XenForo moves a forum to XenForo Cloud, its hosted service, it [sets up the redirects as part of the move](../../xenforo-cloud/subscription/move-a-board-to-cloud.md). The setup guides below are for self-hosted boards.
:::

## How an old link finds its new page

Imported content can have a different ID number in XenForo. The import records each old number and its new one in a database table, the [import log table](../importers/import-log-table.md). For example, someone opens `https://example.com/showthread.php?t=1234`, a link to a [thread](../../concepts/content/threads-and-posts.md). The add-on looks up vBulletin thread 1234 in that table, finds that it became thread 987, and redirects the visitor to `https://example.com/threads/welcome.987/`.

The redirect is permanent (HTTP status 301), which tells search engines that the page has moved for good.

This has a few consequences:

- **The table must stay in your database** for as long as you want old links to work. The add-on needs it even if the import kept the old ID numbers.
- **The add-on uses one log table.** If you imported several vBulletin forums, only the links from one of them can be redirected.
- **[Permissions](../../concepts/groups-and-permissions/permissions.md) still apply.** Someone who can't view a private thread isn't redirected to it. They see a login page or an error.
- **Old addresses must reach XenForo.** If the board has the same address as the old forum, your web server needs the rewrite rules for [friendly URLs](../../installing/server/set-up-friendly-urls.md), which are page addresses without `index.php?` in them. If the old forum had a different address, you also need to put two files in its folder.

## Addresses the add-on recognizes

:::warning[Unconfirmed]
Links to vBulletin 5 and 6 forums, such as `forum/main-category/general`, may show a "not found" error after some imports. Links to threads aren't affected. Test a few forum links on your own board.
:::

The add-on recognizes the main address styles of vBulletin 3 and 4, including the ones with titles in them, and those of vBulletin 5 and 6:

| Old link to | vBulletin 3 and 4 | vBulletin 5 and 6 |
| --- | --- | --- |
| A thread | `showthread.php?t=12`, `showthread.php?12-title`, `showthread.php/12-title`, `threads/12-title` | `forum/main-category/general/12-title` |
| A post | `showthread.php?p=34`, `showpost.php?p=34` | None |
| A [forum](../../concepts/forums/index.md) | `forumdisplay.php?f=2`, `forums/2-title` | `forum/main-category/general` |
| A member | `member.php?u=5`, `members/5-name` | `member/5-name` |
| An attachment | `attachment.php?attachmentid=7` | `filedata/fetch?id=7` |
| A [tag](../../using/finding-content/browse-tags.md) | `tags.php?tag=news` | A search link for the tag |
| A blog or blog entry | `blog.php?u=5`, `blog.php?b=8`, `entries/8-title` | `blogs/name/8-title` |
| A forum's RSS feed | `external.php?forumids=2` | None |
| The text-only archive | `archive/index.php/t-12.html` | None |

Page numbers in thread links are kept. A blog link works only if the blogs were imported too, which needs [an importer that includes vBulletin Blog](../importers/sources/import-vbulletin-blog.md) for vBulletin 3 and 4.

Some general pages lead to their XenForo equivalents, without using the log table. They include `register.php`, `login.php`, `memberlist.php`, `search.php`, `online.php` and `faq.php`.

An address of a type the add-on doesn't recognize, such as `calendar.php`, shows "The requested page could not be found." So does a link to something that wasn't imported, or that has been permanently deleted since.

## Set up the redirects

- [Set up vBulletin redirects](./set-up-redirects.md): install the add-on and choose the log table. Start here. If your board has the same address as the old forum, this is all you need.
- [Redirect from an old vBulletin address](./redirect-from-an-old-address.md): the extra steps if the old forum was in another folder or on another domain.
- [Old vBulletin links don't redirect](./redirects-not-working.md): find out what's wrong.

## Related

- [vBulletin redirect options](./options.md)
- [Keeping content IDs during an import](../importers/content-ids.md)
- [Switch from other forum software](../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move
