---
title: Feature new resources automatically
description: Mark everything posted in a category as featured.
type: how-to
covers:
  - acp-task:XFRM:auto-feature-category
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

[Featured content](../../../using/finding-content/featured-content.md) is a selection of items that your board shows off on its own page, **What's new > Featured content**. Moderators normally [choose what to feature](../moderating/feature-resources.md) one item at a time. For a [resource category](../concepts/categories.md) where everything belongs there, such as your own official downloads, [XenForo Resource Manager](../index.md) can feature each new resource for you. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Every new resource is featured, whoever adds it. To control what appears, [limit who can add resources](./set-category-permissions.md) to the category.

## Steps

1. In the admin control panel, go to **Resources > Resource categories**, then select the category.
2. Select **Automatically feature resources posted in this category**.
3. Select **Save**.

The setting affects resources in these ways:

- Resources that were already in the category aren't featured. A moderator can [feature them](../moderating/feature-resources.md).
- A resource that needs approval appears in featured content once it's approved.
- A resource moved into the category is featured. If a resource that was featured automatically is moved to a category without this setting, it stops being featured.
- Posting an update to an older resource doesn't feature it.
- Categories inside this one aren't affected. Each has its own setting.

## Check that it worked

[Add a resource](../publishing/add-a-resource.md) to the category, then go to **What's new > Featured content** on the board. The resource is at the top of the page, and its own page has a **Featured** label.

## Undo the change

Edit the category again, clear **Automatically feature resources posted in this category** and select **Save**. Resources that are already featured stay featured until a moderator [removes them](../moderating/feature-resources.md).

## Related

- [Feature new threads automatically](../../../running/forums-and-content/nodes/feature-new-threads-automatically.md): the same setting for a forum
- [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md): show featured content in other places, with the **Featured content** definition
- [Filter and sort the resource list](../using/filter-and-sort-resources.md): list only the featured resources
