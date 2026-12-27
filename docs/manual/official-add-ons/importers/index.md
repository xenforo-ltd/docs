---
title: Imports from other forum software
description: What the XenForo Importers add-on can bring over, from which platforms, and what it cannot.
type: explanation
covers:
  - concept:XFI:importing
  - route:XF:admin:import
replaces:
  - /manual/importing
  - /manual/importing/notes
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An import copies the members, [forums](../../concepts/forums/index.md), [threads and posts](../../concepts/content/threads-and-posts.md) of an existing forum into your XenForo [board](../../concepts/board/index.md). The old forum can run other software, such as phpBB or vBulletin, or it can be another XenForo board that you want to merge into yours. The tools for this come in an official [add-on](../../concepts/board/add-ons.md), **XenForo Importers**. Administrators with the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md) use them at **Tools > Data maintenance > Import data**.

If you're moving a whole community, start with [Switch from other forum software](../../installing/back-up-and-move/switch-from-other-software.md). It covers the plan around the import: a practice run, closing the old forum and moving your address.

:::note[XenForo Cloud]
XenForo can import your old forum into a XenForo Cloud board for you. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## What you can import from

There are importers for Discourse, Invision Community, MyBB, phpBB, SMF, vBulletin and other XenForo boards. Your old forum must run a version its importer supports. [Forum software you can import from](./sources/index.md) lists the versions, compares the results and links to the guide for each one.

## What an import brings over

Every importer can copy:

- [user groups](../../concepts/groups-and-permissions/user-groups.md), [custom user fields](../../concepts/content/custom-fields.md) and members, with their avatars
- private messages, which become [direct messages](../../using/direct-messages/index.md)
- forums and their [moderators](../../moderating/concepts/moderators.md)
- threads and posts, with their attachments.

Most importers copy more, such as polls, tags or [reactions](../../concepts/content/reactions.md), and what they copy differs. Some don't copy who could see a private forum, so read the guide for your software first.

## What an import leaves behind

- **The old forum's design, plugins and settings.** You choose a [style](../../concepts/styles-and-languages/styles.md), add-ons and [options](../../concepts/board/options.md) for your board yourself.
- **Content its importer doesn't cover.** For example, polls aren't copied from Discourse. Read the guide for your software before you decide to move.
- **Galleries and resources.** The Media Gallery and Resource Manager add-ons have importers of their own, which run after the forum import. See [Media Gallery imports](../media-gallery/importing/index.md) and [Import from another Resource Manager](../resource-manager/running/import-from-another-resource-manager.md).

## How an import works

The importer reads the old forum's database and files, and writes copies into your board. It never changes the old forum, so you can practice as often as you like.

It works in steps, one for each kind of data: user groups, then members, then forums, and so on. XenForo saves its progress as it goes, so an import that's interrupted can [continue where it stopped](./resume-or-restart-an-import.md). Only one import can be in progress at a time.

You can import into an empty board or one that's already in use. In a board that's in use, the imported forums are added beside your own, and [members who are on both can be merged](./imported-users-and-passwords.md). Imported content normally gets new ID numbers, the numbers in its web addresses. Each old number and its new one are recorded in the [import log table](./import-log-table.md), which later imports and link redirects rely on. An empty board can [keep the old numbers](./content-ids.md) instead.

When everything is copied, you [finalize the import](./finalize-an-import.md) so that counts and [permissions](../../concepts/groups-and-permissions/permissions.md) are worked out again. There's no button to remove an import afterward. The way back is a backup made before you started.

## Where to go for each stage

Before you start, check the [import requirements](./import-requirements.md) and the guide for your software. [Prepare for an import](./prepare-for-an-import.md) comes first, then [Configure and run an import](./run-an-import.md), or [Run an import from the command line](./run-an-import-from-the-command-line.md) if the old forum is large. [Finalize an import](./finalize-an-import.md) covers the last stage. If something goes wrong, see [An import stops or fails](./import-fails.md).

## Related

- [vBulletin link redirects](../vbulletin-redirects/index.md): send visitors from old vBulletin links to the imported threads
- [Import a member from another board](../../running/spam-and-safety/terms-and-privacy/import-a-members-data.md): for one person's account details, without this add-on
