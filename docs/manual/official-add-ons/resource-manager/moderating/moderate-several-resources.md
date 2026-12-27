---
title: Moderate several resources at once
description: Select resources and apply one moderation action to all of them.
type: how-to
covers:
  - mod-action:XFRM:resource-inline-moderation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When several resources in [XenForo Resource Manager](../index.md) need the same treatment, such as ten in the wrong [category](../concepts/categories.md), you can select them all and act once. This is [inline moderation](../../../moderating/basics/inline-moderation.md), the same system of checkboxes that [moderators](../../../moderating/concepts/moderators.md) use for threads and posts. It works on whole resources only. Updates, versions and reviews have to be dealt with one at a time. You need the **Use inline moderation on resources** permission, and the permission for the action you choose.

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.
- You need two kinds of [permission](../../../concepts/groups-and-permissions/permissions.md): **Use inline moderation on resources**, which gives you the checkboxes, and the permission for the action itself, listed under [Actions](#actions).

## Steps

1. Select the checkbox on each resource:

   - **In a list**, such as the **Resources** page, a category or an author's resources, it's at the right of the resource's row.
   - **On the resource's own page**, it's **Select for moderation** at the bottom of the **•••** (**More options**) menu, near **Watch**.

2. A bar opens at the bottom of the page and shows how many resources you've selected. **Select all** adds every resource on the page. Your selection is kept when you go to other pages, so check the number before you act.

3. In the bar, open **Choose action...** and choose one of the actions below, then select **Go**. An action whose name ends in "..." opens a form. The others happen at once.

   :::danger
   If you choose **Permanently delete** in the delete form, every selected resource is erased for good, with its files, updates and reviews. Ratings and reviews of other resources can be erased too. This can't be undone.
   :::

4. If a form opened, fill it in and confirm.

### Actions

| Action | What it does | Permission |
| --- | --- | --- |
| **Delete resources...** | [Hides or erases them](./delete-and-restore-resources.md) | **Delete any resources** |
| **Undelete resources** | [Restores hidden ones](./delete-and-restore-resources.md) | **Undelete resources** and **View deleted resources** |
| **Approve resources**, **Unapprove resources** | [Shows held resources, or holds visible ones](./approve-resources.md) | **Approve / unapprove resources** |
| **Feature resources**, **Unfeature resources** | [Adds them to featured content, or takes them out](./feature-resources.md) | **Feature / unfeature resources** |
| **Reassign resources...** | [Gives them to another member](./reassign-a-resource.md) | **Reassign resources** |
| **Move resources...** | [Moves them to another category](./move-resources.md) | **Edit any resources** |
| **Apply prefix...** | [Sets or removes the label before the title](./apply-a-prefix-to-resources.md) | **Edit any resources** |

The list offers only the actions you're allowed to use on every selected resource, so one resource can make an action disappear. An action skips resources it doesn't apply to: **Approve resources**, for example, changes only the ones that are held.

## Check that it worked

The change shows on the resources, and nothing is selected any more.

## Undo the change

Select the same resources and choose the opposite action, such as **Undelete resources**. Resources you moved or reassigned have to be moved or reassigned back. Anything deleted permanently can't be restored from within XenForo.

## Related

- [Notify members about moderation actions](../../../moderating/basics/notify-members.md): the **Notify author of this action.** option in the forms
- [Delete and restore resource updates](./delete-and-restore-updates.md)
