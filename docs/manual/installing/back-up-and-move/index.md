---
title: Backups and moving your board
description: Back up and restore a self-hosted board, move it to a new server or address, make a test copy, or switch from other forum software.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A backup is a copy of your [board](../../concepts/board/index.md) that you can put back if something goes wrong. The same copy is what you use to move the board to another server, or to make a private copy for testing. These pages are for administrators who run XenForo on their own server, and for anyone moving to or from one.

:::note[XenForo Cloud]
XenForo Cloud, XenForo's hosted service, backs up your board for you. See [XenForo Cloud backups](../../xenforo-cloud/backups/index.md).
:::

## What makes up a board

A self-hosted board has two parts, and a backup needs both:

- **The database** holds almost everything people see and do: [threads and posts](../../concepts/content/threads-and-posts.md), members, [permissions](../../concepts/groups-and-permissions/index.md), [styles](../../concepts/styles-and-languages/styles.md) and settings.
- **The files** are XenForo itself, your [add-ons](../../concepts/board/add-ons.md), and what members upload. Uploads are in the `data` and `internal_data` folders, and the board's connection to its database is in `src/config.php`.

The two parts refer to each other. The database knows that a post has an attachment, but the attachment itself is a file. That's why you back up, restore and move them together.

XenForo has no backup tool of its own. You use your web host's tools, or commands on the server.

## Back up and restore

- [Back up your board](./back-up.md): do this regularly, and before every upgrade or large change
- [Restore your board from a backup](./restore.md)

## Move or copy your board

- [Move your board to a new server](./move-server.md): the address stays the same
- [Change your board's domain or folder](./change-url.md): the address changes
- [Create a test copy of your board](./create-a-test-copy.md): try an upgrade or a change where members can't see it

If both the server and the address are changing, move the server first. When that works, change the address.

## Move to XenForo or change hosting

- [Switch from other forum software](./switch-from-other-software.md): bring your members and posts to XenForo
- [Move from Cloud to your own server](./move-off-cloud.md)
- [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md)

## Related

- [Upgrades](../upgrade/index.md)
- [Server setup](../server/index.md)
- [The config.php file](../config/index.md)
