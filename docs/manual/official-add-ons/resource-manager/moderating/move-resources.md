---
title: Move resources
description: Move one or more resources to another category, change their prefix, and choose who's told about it.
type: how-to
covers:
  - mod-action:XFRM:move-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Every resource in [XenForo Resource Manager](../index.md) belongs to a [category](../concepts/categories.md). [Moderators](../../../moderating/concepts/moderators.md) can move a resource to another one, for example when a member adds it in the wrong place. You need the **Edit any resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in the category the resource is in now.

## Before you start

- You can move a resource to any category you can view. To move it back, you need **Edit any resources** in that category too.
- To move several at once, you also need **Use inline moderation on resources**.

A move can also change these:

- **Who sees it:** members who can't view the new category can't open the resource any more, even if they own it.
- **Prefix:** a [prefix](../../../concepts/content/thread-prefixes.md), the label before the title, is removed if the new category doesn't offer it.
- **Extra details:** answers to [custom fields](../../../concepts/content/custom-fields.md) that the new category doesn't use are hidden. They come back if you move the resource back.
- **Featured status:** a resource moved into a category that [features new resources automatically](../running/auto-feature-a-category.md) is featured. One featured that way loses it when it moves to a category that doesn't.

The [discussion thread](../concepts/discussion-threads.md) stays in its forum. XenForo doesn't check that the new category allows the resource's [type](../concepts/resource-types.md), so check that yourself.

## Steps

### Move one resource

1. Open the resource, select the **•••** (**More options**) button above the description, then select **Move resource**.
2. Choose the **Destination category**.
3. Check the prefix beside the **Title**. The resource will have the prefix shown there. You can change the title too.
4. Clear **Notify members watching the destination category** if you don't want to tell them.
5. To tell the owner, keep **Notify author of this action.** selected, and enter a reason if you want to. The option isn't there for your own resource, one whose team you're on, or one that's deleted or waiting for approval.
6. Select **Save**.

### Move several resources

1. Select the checkbox on each resource, as in [Moderate several resources at once](./moderate-several-resources.md).
2. In the bar, choose **Move resources...** and select **Go**.
3. Choose the **Destination category**.
4. To give them all the same prefix, select **Apply prefix to selected resources** and choose it. Otherwise each one keeps its own, if the new category offers it.
5. Choose who to notify, as for one resource. For several, **Notify author of this action.** is clear at first.
6. Select **Move**.

## Check that it worked

After moving one resource, XenForo opens it, and the links above the title show its new category. After moving several, it opens the new category.

## Undo the change

Move the resource back the same way. If the move removed its prefix, choose it again.

## Related

- [Move threads](../../../moderating/threads/move-threads.md): move the discussion as well
- [Edit members' resources and updates](./edit-members-resources.md)
- [Reassign a resource to another member](./reassign-a-resource.md): change the owner, not the category
