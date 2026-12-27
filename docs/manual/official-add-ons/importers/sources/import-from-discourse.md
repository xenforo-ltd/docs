---
title: Import from Discourse
description: Copy the members, categories, topics and messages of a Discourse 3.x site into XenForo.
type: how-to
covers:
  - acp-task:XFI:discourse
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

If you're moving from Discourse, the [XenForo Importers](../index.md) add-on can copy your Discourse 3.x site into a XenForo [board](../../../concepts/board/index.md). You need to be an administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and someone who can add extensions to PHP on your server.

XenForo marks this importer as beta, which means it could contain bugs. Do a full practice import on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) before the real one.

The import copies [user groups](../../../concepts/groups-and-permissions/user-groups.md) and custom user fields, members with their avatars, suspensions (as bans) and warnings, ignored users, categories, topics (XenForo calls them [threads](../../../concepts/content/threads-and-posts.md)), posts and their edit history, tags, uploads, likes and bookmarks. Private messages become [direct messages](../../../using/direct-messages/index.md). It doesn't copy polls.

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the add-on, [close your board](../../../running/system/logs-and-maintenance/close-the-board.md) and [back it up](../../../installing/back-up-and-move/back-up.md).
- PHP on your board's server needs three extensions: GMP, PostgreSQL (`pgsql`) and YAML (`yaml`). If you [run the import from the command line](../run-an-import-from-the-command-line.md), the PHP there needs them too. Your host can install them.
- Discourse keeps its data in PostgreSQL, a different database program from the one XenForo uses. Your board's server must be able to connect to it, or to a PostgreSQL server where you've restored a copy. Have the server, port, database name, username and password.
- The Discourse files folder, or a copy of it, must be on your board's server. This is the folder that contains `uploads`. Have its full path. Files that Discourse keeps in cloud storage instead aren't imported.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, select **Discourse 3.x (beta)**, then select **Continue...**. If a PHP extension is missing, a message at the top of the form names it.
3. Enter the **PostgreSQL server**, **PostgreSQL database name**, **PostgreSQL username**, **PostgreSQL password** and **PostgreSQL port**. The usual port is 5432.
4. In **Discourse files directory**, enter the full path of the folder that contains `uploads`, not of `uploads` itself. Select **Continue...**.
5. On the next page, leave everything under **Data to import** selected, unless there's something you don't want. **Retain content IDs**, if it's available, is selected by default. To decide whether to keep it, see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
6. Under **Users**, **Automatically merge users with the same email** is selected, so an old account with the same email address as a member of your board becomes part of that member's account. For the other choices, see [Imported users, merging and passwords](../imported-users-and-passwords.md).
7. Leave **PBKDF2 password iterations** and **PBKDF2 password algorithm** as they are, unless your Discourse configuration sets other values. They describe how Discourse scrambled its passwords, and XenForo needs them to recognize some of your members' old passwords. Select **Continue...**.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to your board since you made it.
:::

8. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
9. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).

## Check that it worked

- Go to **Forums > Nodes**. Each Discourse category is a forum, inside a new category called **Imported categories**. You can [rename or move them](../../../running/forums-and-content/nodes/edit-a-node.md).
- Open some threads with images, and compare the numbers that were under **Import totals** when you finalized with Discourse.
- Log in as an ordinary member, and check that private categories are still private.
- Ask a few members to log in with their old passwords. Anyone who can't can [reset their password](../../../using/account/reset-your-password.md).
- Go to **Groups & permissions > Staff > Administrators**. Every Discourse administrator is a super administrator, with full access.
- Members who were silenced in Discourse are in a user group called **Silenced**, which can't post or start direct messages. This doesn't end on its date: [take them out of the group](../../../running/members/groups-and-permissions/promote-or-demote-a-member.md) yourself.

When you're happy with the result, [redirect the old forum's links](../content-ids.md#redirect-old-links-from-other-software).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The importer only reads from Discourse, so you can correct the problem and import again.

## Related

- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move
- [Import requirements](../import-requirements.md)
- [An import stops or fails](../import-fails.md)
