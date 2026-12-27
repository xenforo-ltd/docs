---
title: Create resource prefixes
description: Add labels, group them, assign them to categories and require one if wanted.
type: how-to
covers:
  - acp-task:XFRM:prefixes
  - acp-navigation:XFRM:xfrmPrefixes
  - route:XFRM:admin:resource-manager/prefixes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A resource prefix is a short label before a resource's title, such as "Beta" or "Free". Authors choose one from the list you create, and anyone can list only the resources that have it. A resource can have one prefix at a time. Resource prefixes work like [thread prefixes](../../../concepts/content/thread-prefixes.md), but [XenForo Resource Manager](../index.md) keeps its own list, so a prefix made for threads can't be used here. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Create the resource categories](./create-a-category.md) first. You choose which ones offer each prefix.

## Steps

If you want your prefixes grouped, create a group before the prefixes that go in it. If you have only a few, go straight to [Create the prefix](#create-the-prefix).

### Create a prefix group

A prefix group is a heading that keeps related prefixes together in the list authors choose from.

1. In the admin control panel, go to **Resources > Resource prefixes**.
2. Select **Add prefix group**.
3. Enter a **Title**, such as "Status". Authors see it.
4. Set **Display order**. Groups with [lower numbers come first](../../../concepts/board/display-order.md).
5. Select **Save**.

### Create the prefix

1. In the admin control panel, go to **Resources > Resource prefixes**, then select **Add prefix**.
2. Enter a **Title**. This is the text of the label.
3. If the label needs explaining, fill in one or both of these. You can use HTML in them.
   - **Description** appears near the top of every resource that has the prefix.
   - **Prefix usage help** appears to an author who picks the prefix.
4. In **Display styling**, choose how the label looks. The first choice is plain text with no color. To use your own CSS classes, select **Other** and enter their names.
5. Choose a **Prefix group**, or leave it as **(None)**.
6. Set **Display order**, which places the prefix within its group.
7. In **Usable by user groups**, leave **All user groups** selected, or choose **Selected user groups** and select the [groups](../../../concepts/groups-and-permissions/user-groups.md) that can put this prefix on a resource. Everyone can still see it.
8. In **Applicable categories**, select the categories that offer the prefix. To select more than one, hold Ctrl (Command on a Mac) while you select, or select **Select all**. While this is **(None)**, authors can't use the prefix anywhere.
9. Select **Save**.

To change several prefixes together, select their checkboxes in the **Resource prefixes** list, then select **Quick set**. It works as it does [for thread prefixes](../../../running/forums-and-content/threads/make-prefixes-available-in-forums.md), with **Apply category options** in place of the forum options.

### Require a prefix in a category

Include at least one prefix that suits any resource, such as "Other". An author who can't use any of the category's prefixes isn't made to choose one.

1. Go to **Resources > Resource categories**, then select the category.
2. Under **Available prefixes**, check that the right prefixes are selected.
3. Select **Require users to select a prefix**, then select **Save**.

Authors of existing resources without a prefix have to choose one the next time they edit the resource. Moderators have to choose a prefix when they add a resource, like everyone else. When they edit one, they don't have to if they have the **Edit any resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Check that it worked

On the board, open one of the categories you chose and select **Add resource**. Your prefix is in the menu in front of the **Title** box, which reads **(No prefix)** at first. If you required a prefix, saving the form without one shows "Please select a prefix."

## Undo the change

To stop requiring a prefix, clear **Require users to select a prefix** in the category.

To stop authors using a prefix but keep it on the resources that have it, edit the prefix and set **Usable by user groups** to **Selected user groups** with no groups selected. Don't clear **Applicable categories** for this: a resource whose category no longer offers its prefix loses the prefix the next time someone edits it.

To delete the prefix:

1. In the **Resource prefixes** list, select the delete icon next to it.

   :::danger
   Deleting a prefix removes it from every resource that has it. This can't be undone: a new prefix with the same title isn't put back on those resources.
   :::

2. Select **Delete**.

Deleting a prefix group doesn't delete its prefixes. They become ungrouped.

## Related

- [Choose a resource prefix](../publishing/choose-a-prefix.md): what authors do
- [Filter and sort the resource list](../using/filter-and-sort-resources.md): list the resources with one prefix
- [Apply a prefix to several resources](../moderating/apply-a-prefix-to-resources.md): label resources that already exist
