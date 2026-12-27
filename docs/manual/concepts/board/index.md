---
title: The board and the admin control panel
description: What the board and the admin control panel are, which tasks you do in each, and the ideas you meet throughout the admin control panel.
type: explanation
covers:
  - concept:XF:front-end-and-back-end
replaces:
  - /manual/common-concepts
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo has two sides. The board itself is the website that members and guests (visitors who aren't logged in) visit to read and write. The admin control panel is a separate area where administrators set that website up. If you run a board you work in both, so it helps to know which jobs belong where.

## The board

The board is everything your visitors see: the [forums](../forums/index.md), [threads](../content/threads-and-posts.md), member profiles, search and account pages. This side is sometimes called the front end.

[Moderation](../../moderating/index.md) happens here too. A [moderator](../../moderating/concepts/moderators.md) reads the same pages as everyone else, with extra controls for tasks such as moving threads, [handling reports](../../moderating/reports/index.md) and [warning members](../../moderating/warnings/index.md). Moderators don't need the admin control panel.

What each person can see and do on the board depends on their [permissions](../groups-and-permissions/permissions.md).

## The admin control panel

The admin control panel is where you create forums, manage members and [user groups](../groups-and-permissions/user-groups.md), change settings and appearance, and install [add-ons](./add-ons.md). It's at `admin.php` in your board's address, such as `https://example.com/community/admin.php`. Administrators also see an **Admin** link to it in the bar at the very top of the board.

Only [administrators](../groups-and-permissions/administrators.md) can open it, and each one sees only the areas their admin permissions allow. It has its own login: being logged in to the board doesn't log you in to the admin control panel, although you use the same account for both.

Being an administrator doesn't make you a moderator. The two roles are set up separately, and one person can have both.

## What you do where

| Task | Where |
| --- | --- |
| Post, react, and change your own account and preferences | The board |
| Edit, move or delete other people's threads and posts | The board |
| Handle the [approval queue](../../moderating/approvals/approval-queue.md) (content waiting for a moderator's approval), reports and warnings | The board |
| Ban a member | Either |
| Create forums and set who can use them | The admin control panel |
| Create user groups, moderators and administrators | The admin control panel |
| Change the board's settings, styles, wording and navigation | The admin control panel |
| Install add-ons, read logs and run maintenance tools | The admin control panel |

## Ideas used throughout the admin control panel

The same few ideas appear on many of its screens. Each has its own page:

- [Options](./options.md): the settings that apply to the whole board
- [Display order](./display-order.md): the number that decides what comes first in a list
- [User and page criteria](./criteria.md): rules that decide who or what something applies to
- [Public navigation](./public-navigation.md): the tabs and links at the top of the board
- [Widgets and widget positions](./widgets.md): blocks of content, such as new posts, that you place around the board
- [Add-ons](./add-ons.md): packages that add features to XenForo

## The words "board" and "forum"

People often call a whole community website a "forum". In XenForo, a forum is one section of the board, where members post threads on one subject. These docs always say "board" for the whole website and "forum" for a section of it.

## Related

- [Use the admin control panel](../../running/system/admin-control-panel/index.md): how it's laid out and how to find things in it
- [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md)
- [Moderator tools on the front end](../../moderating/concepts/moderator-tools.md)
- [The control panel on XenForo Cloud](../../xenforo-cloud/how-cloud-changes-the-admin-control-panel.md): what differs if XenForo hosts your board
