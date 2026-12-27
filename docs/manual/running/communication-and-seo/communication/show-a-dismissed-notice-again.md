---
title: Show a dismissed notice again
description: Reset a notice so users who dismissed it see it again.
type: how-to
covers:
  - acp-task:XF:reset-a-dismissed-notice
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When someone closes a [notice](./create-a-notice.md), a message shown on the board's pages, XenForo remembers and stops showing it to them. Reset the notice to show it again to every member it's meant for, for example after you change its message. You need to be an administrator with the **Manage notices** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

A reset works only for members. When a guest (a visitor who isn't logged in) dismisses a notice, their own browser remembers it, for one month. To show the message to those guests too, [create a new notice](./create-a-notice.md) with the same text and delete the old one, instead of resetting it.

## Steps

1. In the admin control panel, go to **Communication > Notices**.
2. Select the notice's title.
3. At the top of the page, select **Reset**. XenForo asks you to confirm.
4. Select **Reset** again.

## Check that it worked

If you had dismissed the notice yourself, open a page on the board where it should appear. It's there again. Other members see it the next time they load a page, as long as they still match the notice's [criteria](../../../concepts/board/criteria.md).

## Undo the change

You can't restore the record of who had dismissed the notice. Members can dismiss it again. To stop showing it to everyone, turn off its switch in the list of notices.

## Related

- [Change your preferences](../../../using/settings/change-your-preferences.md): where a member can restore every notice they've dismissed
- [Read and dismiss notices](../../../using/getting-around/dismiss-notices.md)

