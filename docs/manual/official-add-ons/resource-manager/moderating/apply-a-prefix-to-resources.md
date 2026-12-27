---
title: Apply a prefix to several resources
description: Set or remove the short label before the titles of several resources in one action.
type: how-to
covers:
  - mod-action:XFRM:apply-resource-prefix
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [prefix](../../../concepts/content/thread-prefixes.md) is a short label before a title, such as "Beta" or "Free". [XenForo Resource Manager](../index.md) has its own prefixes for resources. As a [moderator](../../../moderating/concepts/moderators.md), you can set the same one on a group of resources in one go, for example to mark several as "Outdated". You need two [permissions](../../../concepts/groups-and-permissions/permissions.md): **Use inline moderation on resources** and **Edit any resources**.

For one resource, [edit the resource](./edit-members-resources.md) instead.

## Steps

1. In a list of resources, select the checkbox at the right of each resource's row. A bar opens at the bottom of the page. See [Moderate several resources at once](./moderate-several-resources.md).

2. In the bar, open **Choose action...**, choose **Apply prefix...**, then select **Go**.

3. In **Prefix**, choose the prefix. It replaces any prefix the resources already have. To remove their prefixes, choose **(No prefix)**.

   The menu lists the prefixes offered by the [categories](../concepts/categories.md) that the resources are in. If you selected resources in different categories, a resource changes only if its own category offers the prefix. The others stay as they were.

4. Select **Confirm**.

If you see "No prefixes are available for the specified categories.", an administrator needs to [create a prefix or add one to the category](../running/create-resource-prefixes.md) first.

## Check that it worked

The prefix appears before each title in the list. In a category, select a prefix to list only the resources that have it. XenForo doesn't tell the authors.

## Undo the change

If the resources all had the same prefix before, or none, follow the steps again and choose that. Otherwise, set each one back by [editing the resource](./edit-members-resources.md). If you're set up as a moderator, an administrator can look up the old prefixes in the [moderator log](../../../running/system/logs-and-maintenance/view-the-moderator-log.md).

## Related

- [Choose a resource prefix](../publishing/choose-a-prefix.md): how authors set one themselves
- [Move resources](./move-resources.md): you can set a prefix as you move them
