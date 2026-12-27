---
title: Revert a navigation entry to its default
description: Undo your changes to a navigation entry that came with XenForo or an add-on.
type: how-to
covers:
  - acp-task:XF:restore-a-default-navigation-entry
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

If you've changed one of the tabs or links that came with XenForo or an [add-on](../../../concepts/board/add-ons.md), you can put back its original settings. Do this if a link you edited no longer works, or if you want an upgrade to be able to update the entry again. XenForo keeps your version of a changed [navigation entry](../../../concepts/board/public-navigation.md) when XenForo or the add-on is upgraded. This is a task for an administrator with the **Manage navigation** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Reverting restores what the entry links to, who sees it and which entry it's under:

- **Parent navigation entry**
- **Type**, and the settings that belong to it, such as **Link**, **Display condition** and **Extra attributes**

It doesn't change the **Display order**, the **Title** or whether the entry is **Enabled**.

XenForo doesn't keep your version. If you might want it again, copy its settings somewhere first.

## Steps

1. In the [admin control panel](../../../concepts/board/index.md), go to **Setup > Navigation > Public navigation**.
2. Select the title of the entry. If it's been changed, a message at the top says "This navigation entry has been customized."
3. Select **Revert** at the top of the page.
4. Select **Revert** again to confirm.

If there's no **Revert** button, the settings that reverting restores are already the original ones, or it's an entry you added yourself, which has no original to go back to.

To put back the rest:

- **Order or on/off:** [edit the entry](./add-a-navigation-entry.md), or [reorder the navigation](./reorder-the-navigation.md).
- **Title:** revert the [phrase](../../../concepts/styles-and-languages/phrases.md) you changed to rename it. See [Customize a phrase](../languages/customize-a-phrase.md).

## Check that it worked

Select the entry in the list again. The message and the **Revert** button are gone. On your board, the entry is under its original tab and opens its original page.

## Undo the change

There's no way to bring your version back. [Edit the entry](./add-a-navigation-entry.md) and enter your settings again.

## Related

- [Add or edit a navigation entry](./add-a-navigation-entry.md)
- [Reorder the navigation](./reorder-the-navigation.md)
