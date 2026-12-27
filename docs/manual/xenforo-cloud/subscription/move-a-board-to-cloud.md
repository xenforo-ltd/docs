---
title: Move your board to XenForo Cloud
description: Ask XenForo to move the board you already run, with its content and members, to its hosted service.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If you run a [board](../../concepts/board/index.md) on your own server, XenForo can move it to XenForo Cloud, its hosted service, for a one-off fee. XenForo can also import a board that runs on [other forum software](../../installing/back-up-and-move/switch-from-other-software.md), and your members keep their existing passwords. The [customer area](../../account/customer-area/index.md) on xenforo.com has no self-service option for this. The board's owner or administrator arranges the move by contacting XenForo.

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), and keep the backup until you've checked the moved board. If you use other forum software, follow its own backup instructions.
- Look at the plans on [xenforo.com/purchase](https://xenforo.com/purchase/) and compare their monthly page views and data storage with what your board uses. Data storage counts your database and your uploaded files together.
- List the [add-ons](../../concepts/board/add-ons.md) your board needs. On XenForo Cloud, an add-on must be compatible and may need approval before it's installed. See [Add-on approval on XenForo Cloud](../add-on-approval.md).

## Steps

1. Contact XenForo. If you have a customer account, log in and [submit a support ticket](../../account/customer-area/contact-support.md). Otherwise, use the [contact form](https://xenforo.com/contact/).

2. In the message, say that you want to move to XenForo Cloud, and describe your board:
   - its address, and whether you want to keep that address
   - the forum software it runs, and its version
   - the size of its database and of its uploaded files
   - the add-ons and [styles](../../concepts/styles-and-languages/styles.md) you want to keep

   Don't include passwords.

3. Before you agree to the move, ask XenForo:
   - what it will cost, and what is included
   - whether to sign up for a plan first, or wait
   - what access or files XenForo needs from you
   - whether your board will be closed during the move, for how long, and what happens to anything posted in that time
   - which add-ons and styles can move with the board

4. Agree on a date with XenForo, and tell your members about it.

## Check that it worked

Open the moved board and compare it with your old one:

- Recent [threads and posts](../../concepts/content/threads-and-posts.md) are there, with their attachments and images.
- You and another member can log in with your existing passwords.
- If the board's address changed, a link to a thread at the old address takes you to the same thread at the new one. XenForo sets up these redirects as part of the move.

If something is missing, reply to your ticket, or to XenForo's answer to your message, before you shut down the old server.

## Undo the change

Until you've checked the moved board, keep your old server and its backup so that you can go back to them. Anything posted on XenForo Cloud after the move won't be on the old server.

To leave XenForo Cloud later, see [Move from Cloud to your own server](../../installing/back-up-and-move/move-off-cloud.md).

## Related

- [XenForo Cloud and self-hosted XenForo](../../get-started/cloud-or-self-hosted.md): what changes when XenForo hosts your board
- [Sign up for XenForo Cloud](./sign-up.md): start a new board instead
- [Connect your own domain to a Cloud site](./connect-your-own-domain.md)
- [Switch from other forum software](../../installing/back-up-and-move/switch-from-other-software.md)
