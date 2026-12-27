---
title: Close the board for maintenance
description: Stop everyone except administrators from using the board, show visitors a message, and open the board again.
type: how-to
covers:
  - acp-task:XF:close-board
replaces:
  - /manual/configuration/closing
  - /manual/configuration/options-list/closing
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

Closing the board stops visitors and members from reading or posting, and shows them a message instead. [Administrators](../../../concepts/groups-and-permissions/administrators.md) can still use it as normal. Do it before work that members shouldn't interrupt, such as moving to another server, or while you set up a new board. You need to be an administrator with the **Manage options** admin permission.

You don't need to close the board to [upgrade XenForo](../../../installing/upgrade/index.md): an upgrade takes it offline by itself.

## Before you start

- Tell your members when you plan to close the board and for how long, for example with a [notice](../../communication-and-seo/communication/create-a-notice.md).
- [Moderators](../../../moderating/basics/index.md) who aren't also administrators are locked out too.

## Steps

1. In the admin control panel, go to **Setup > Options > Board active**.
2. In **Inactive board message**, write what visitors should see, such as why the board is closed and when it will be back. You can use HTML. If you leave the message as it is, visitors see "Sorry, we're currently unavailable. Please check back later."
3. Clear **Board is active**, then select **Save**.

## Check that it worked

Open the board in a private browser window, where you're not logged in. You see your message in place of the board. If you use [guest page caching](../../../installing/server/set-up-guest-page-caching.md), guests can still get stored copies of pages for a few minutes.

In your normal window, the board opens with this notice at the top: "The forum is currently closed. Only administrators may access the forum."

## Undo the change

To open the board again, select **Reopen via admin control panel** in the notice at the top of the board, or go to **Setup > Options > Board active**. Select **Board is active**, then select **Save**. Visitors who left the message open get the board back within about a minute, because the page reloads itself.

## What still works while the board is closed

- **Logging in.** The login and lost password pages stay open, so an administrator who is logged out can get back in. Members can log in too, but then see the message.
- **Help pages**, including your terms and privacy policy if they're help pages.
- **Scheduled tasks and emails.** XenForo keeps running them. If nothing must change in the database, for example while you copy it to another server, also pause any [server cron job](../../../installing/server/set-up-cron-job.md) that runs XenForo's jobs.

Search engines get a status code (503) that says the board is temporarily unavailable.

## Related

- [Visitors see that the board is closed](../../../troubleshooting/access/board-closed.md)
- [Board active options](../../../reference/options/board-active.md)
- [Move your board to a new server](../../../installing/back-up-and-move/move-server.md)
