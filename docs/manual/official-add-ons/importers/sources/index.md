---
title: Forum software you can import from
description: The forum software the XenForo Importers add-on supports, the guide for each one, and how the results differ.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The [XenForo Importers](../index.md) [add-on](../../../concepts/board/add-ons.md) has a separate importer for each forum program it supports. Each one copies the members and content of an old forum into your XenForo [board](../../../concepts/board/index.md), but they don't all copy the same things. This page is for administrators choosing the right importer and finding out what will need setting up by hand afterward.

## Supported software and versions

| Your old forum | Versions | Guide |
| --- | --- | --- |
| XenForo | 2.0, 2.1, 2.2, 2.3 | [Import or merge another XenForo forum](./import-from-xenforo.md) |
| phpBB | 3.2, 3.3 | [Import from phpBB](./import-from-phpbb.md) |
| MyBB | 1.8 | [Import from MyBB](./import-from-mybb.md) |
| SMF (Simple Machines Forum) | 2.1 | [Import from SMF](./import-from-smf.md) |
| Discourse | 3.x (beta importer) | [Import from Discourse](./import-from-discourse.md) |
| Invision Community | 4.x | [Import from Invision Community](./import-from-invision-community.md) |
| vBulletin | 3.6, 3.7, 3.8 | [Import from vBulletin 3](./import-from-vbulletin-3.md) |
| vBulletin | 4.x | [Import from vBulletin 4](./import-from-vbulletin-4.md) |
| vBulletin | 5.x, 6.x | [Import from vBulletin 5 or 6](./import-from-vbulletin-5-or-6.md) |
| vBulletin with vBulletin Blog | 3.7, 3.8, 4.x | [Import vBulletin with vBulletin Blog](./import-vbulletin-blog.md) |

If your version is older than these, upgrade the old forum first, following its own instructions.

## What every importer copies

Every importer copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), custom user fields, members with their avatars, private messages, forums, moderators, [threads and posts](../../../concepts/content/threads-and-posts.md), and attached files. Private messages become [direct messages](../../../using/direct-messages/index.md). All except the Discourse importer copy polls.

Most members can keep using their old passwords. See [Imported users, merging and passwords](../imported-users-and-passwords.md).

## How the results differ

The biggest difference is whether a private forum stays private. Where the importer doesn't copy who could see a forum, that forum starts with your board's normal permissions, so everyone who can read your other forums can read it too. Keep the board closed until you've [made those forums private](../../../running/members/groups-and-permissions/make-a-forum-private.md) again.

| Your old forum | Are private forums still private? | Also copied |
| --- | --- | --- |
| XenForo | Yes | Profile posts, likes or reactions, tags, thread prefixes, edit history and warnings, and more from later versions |
| phpBB | No | Watched threads |
| MyBB | Yes, by user group | Watched threads |
| SMF | No, not reliably | Watched threads |
| Discourse | Yes, by user group | Likes, tags, bookmarks, warnings, edit history, ignored users |
| Invision Community | No | Status updates, reactions, tags |
| vBulletin | Yes, by user group | Depends on the version: see the guide |

No importer copies the old forum's design, settings or plugins. You set those up with XenForo's own [styles](../../../concepts/styles-and-languages/styles.md), [options](../../../concepts/board/options.md) and add-ons.

## Galleries and resources

The importers for a gallery or a resource area come with other add-ons. See [Media Gallery imports](../../media-gallery/importing/index.md) and [Import from another Resource Manager](../../resource-manager/running/import-from-another-resource-manager.md). Import the forum first.

## Related

- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move
- [Import requirements](../import-requirements.md)
- [Prepare for an import](../prepare-for-an-import.md)
- [Configure and run an import](../run-an-import.md)
- [Import smilies after a vBulletin import](./import-vbulletin-smilies.md)
