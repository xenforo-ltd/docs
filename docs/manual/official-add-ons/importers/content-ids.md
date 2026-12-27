---
title: Keeping content IDs during an import
description: Keeping the source forum's ID numbers, when that is possible and why it needs an empty XenForo install.
type: explanation
covers:
  - concept:XFI:content-ids
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Every member, [forum](../../concepts/forums/index.md), [thread and post](../../concepts/content/threads-and-posts.md) has a number, its ID. In the XenForo address `/threads/welcome.1520/`, the ID is 1520. When you [import from other forum software](./index.md), the **Retain content IDs** setting decides whether items keep the numbers they had in the old forum or get new ones. The administrator who [sets up the import](./run-an-import.md) has to decide this before it starts, because it can't be changed afterwards.

## What keeping the IDs is good for

The main use is old links. If thread 1520 is still thread 1520, a redirect from the old address to the new one is easier to write. See [Redirect old links from other software](#redirect-old-links-from-other-software).

If the old forum also ran XenForo, links can keep working with no redirect at all, as long as the board's address stays the same. Other software builds its addresses differently, so old links still need a redirect even when the numbers match. For vBulletin, the [vBulletin link redirects](../vbulletin-redirects/index.md) add-on does this whether or not you kept the IDs.

If you don't keep them, nothing is lost. The [import log table](./import-log-table.md) records which new ID each old one became, and a redirect can look it up there.

## Why it needs an empty board

Two threads can't both be number 1520. If your board already has content, an old ID could belong to something else, so XenForo offers the setting only on a board that's as good as new. The board can't have:

- any member except the first, the administrator created when XenForo was installed
- any [user group](../../concepts/groups-and-permissions/user-groups.md) except the four [built-in ones](../../concepts/groups-and-permissions/built-in-user-groups.md)
- any thread, post or [direct message](../../using/direct-messages/index.md), including [soft-deleted](../../concepts/content/soft-and-permanent-deletion.md) ones, which are only hidden
- any category, forum, page or link forum except **Main category** and **Main forum**, which XenForo is installed with.

Otherwise, **Retain content IDs** is grayed out. You can still import: everything gets a new ID and is added beside what you have. That's the only way to merge an old forum into a board that's in use. If you only made a few test items, permanently deleting them makes the setting available again.

XenForo doesn't check for changed options, styles or add-ons, so you can set those up first.

## What happens to the first items on your board

When the setting is available, it's selected by default. It has two effects on what's already there:

- **Main category** and **Main forum** are deleted when you finish setting up the import, because the old forum needs their numbers.
- **Member 1 of the old forum is merged into member 1 of your board**, usually you. The account takes the old member's username and profile. It keeps the email address, password and administrator access you set up in XenForo, so you can't be locked out.

If you weren't member 1 of the old forum, your old account is imported separately. Before you start, give your XenForo account a username and email address that nobody used on the old forum, so that it isn't mixed up with another member. See [Imported users, merging and passwords](./imported-users-and-passwords.md).

## What gets a new ID anyway

A few things can't keep their numbers, because XenForo stores them differently. Examples are the answers in a poll, and thread [prefixes](../../concepts/content/thread-prefixes.md) and blog posts from vBulletin.

## Redirect old links from other software

XenForo has a redirect add-on only for [vBulletin](../vbulletin-redirects/index.md). For links from MyBB, phpBB and other software, what you can do depends on the IDs:

- **You kept the IDs.** Rules on your web server can turn each old address into the new one, as below.
- **You didn't keep them.** A rule can't work out the new number. A script or add-on has to look it up in the [import log table](./import-log-table.md), and XenForo doesn't include one. Ask a developer, or [the XenForo community](../../get-started/get-help.md), and keep the table until it's in place.

These rules are for Apache and LiteSpeed. They're for a board that has replaced the old forum at the same address, with no folder in it, and that has [friendly URLs](../../installing/server/set-up-friendly-urls.md) on. If the old forum's files are still in the board's main folder, move them to a folder that visitors can't open, and keep them until you're sure you won't need them. Then add the lines for your software to the `.htaccess` file in the board's main folder, directly below `RewriteEngine On`. Save a copy of the file first.

```apacheconf
# MyBB threads
RewriteCond %{QUERY_STRING} (?:^|&)tid=(\d+)
RewriteRule ^showthread\.php$ /threads/%1/? [R=301,L]
RewriteRule ^thread-(\d+)(-[^/]*)?\.html$ /threads/$1/? [R=301,L]

# phpBB posts and topics
RewriteCond %{QUERY_STRING} (?:^|&)p=(\d+)
RewriteRule ^viewtopic\.php$ /posts/%1/? [R=301,L]
RewriteCond %{QUERY_STRING} (?:^|&)t=(\d+)
RewriteRule ^viewtopic\.php$ /threads/%1/? [R=301,L]
```

Open an old link, such as `<board-url>/showthread.php?tid=12`. The thread it used to show opens, at its new address. Keep a copy of your rules. XenForo's full download has its own `.htaccess` file, which replaces yours if you upload it. To upgrade, use the [upgrade package](../../account/licenses/download.md), which leaves that file out.

For nginx, another folder or domain, or other software, ask your host for rules that do the same. Links to forums and members need rules of their own. XenForo's addresses for them are `/forums/<id>/` and `/members/<id>/`.

On XenForo Cloud, you can't add web server rules. If XenForo moves your forum there for you, it [sets up the redirects](../../xenforo-cloud/subscription/move-a-board-to-cloud.md) for links to threads.

## Gallery and resource imports

The [Media Gallery](../media-gallery/importing/index.md) and [Resource Manager](../resource-manager/running/import-from-another-resource-manager.md) importers have the same setting, with their own test. The gallery must have no media, albums or comments, and no category except the installed one. The Resource Manager must have no resources. The rest of the board can be in use. Keeping the IDs deletes the first category that the add-on was installed with.

## Related

- [Prepare for an import](./prepare-for-an-import.md)
- [Configure and run an import](./run-an-import.md): where the setting is
- [Import or merge another XenForo forum](./sources/import-from-xenforo.md)
