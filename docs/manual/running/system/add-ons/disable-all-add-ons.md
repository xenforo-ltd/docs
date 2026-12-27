---
title: Disable all add-ons at once
description: Turn off every add-on together, for example to find whether one is causing a problem, and turn them back on later.
type: how-to
covers:
  - acp-task:XF:disable-all-add-ons
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

If something on your board goes wrong and you don't know why, turn off every [add-on](../../../concepts/board/add-ons.md), the packages that extend XenForo, and see whether the problem stops. Their settings and data are kept, and XenForo remembers which ones it turned off so that you can turn them back on together. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission.

## Before you start

- Every add-on's features stop for all your members until you enable it again. On a busy board, choose a quiet time, or [close the board](../logs-and-maintenance/close-the-board.md) while you work.
- If an add-on stops you opening the [admin control panel](../admin-control-panel/index.md), follow [An add-on has broken the board](../../../troubleshooting/add-ons/add-on-broke-the-board.md) instead.

## Steps

### Disable every add-on

1. In the admin control panel, go to **Add-ons > Add-ons**.
2. Select **Disable all** at the top of the page. XenForo asks you to confirm. XenForo may show a note that this will overwrite an earlier list. You can ignore it: it appears only when there's no earlier list to lose.
3. Select **Disable all**.

Every installed add-on is now faded, with its name crossed out.

### Find the add-on that causes the problem

1. Try to make the problem happen again. If it still happens, add-ons probably aren't the cause: [turn them back on](#undo-the-change) and look elsewhere.
2. If it has stopped, select the gear icon beside one add-on, then select **Enable**.
3. Try the problem again. Repeat with the next add-on until the problem comes back. The last one you enabled is involved.
4. [Disable that add-on](./enable-or-disable-an-add-on.md).
5. [Turn the others back on](#undo-the-change), and clear the box beside the add-on you disabled so that it stays off.
6. Report the problem to the add-on's developer.

Two add-ons can also cause a problem only when they're used together. To check, enable the last one without the others.

Don't select **Disable all** again until you've finished. XenForo would forget the first list and remember only the add-ons that were on at that moment.

## Check that it worked

With the add-on that caused the problem disabled and the others enabled, the problem no longer happens.

## Undo the change

1. Go to **Add-ons > Add-ons**, then select **Enable** at the top of the page. This button appears only after you've used **Disable all**.
2. Check the list that appears. The add-ons that **Disable all** turned off are selected. Any that were already off aren't. Clear the box beside an add-on you want to keep off.
3. Select **Enable**.

Clearing the box doesn't turn off an add-on that you've already enabled.

## Related

- [Enable or disable an add-on](./enable-or-disable-an-add-on.md)
- [Upgrade an add-on](./upgrade-an-add-on.md): a later version may fix the problem
- [Review the server error log](../logs-and-maintenance/review-server-error-log.md): an error there may name the add-on
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
