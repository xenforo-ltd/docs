---
title: Resource categories
description: How the category tree works and how each category controls allowed types, moderation and features.
type: explanation
covers:
  - concept:XFRM:categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Resource categories are the sections of the [XenForo Resource Manager](../index.md). Administrators create them, and authors choose one when they add a resource. Each category has its own rules about what can be added and whether a [moderator](../../../moderating/concepts/moderators.md) checks it first. Resource categories are separate from the categories in your [forum list](../../../concepts/forums/index.md).

They're under **Resources > Resource categories** in the [admin control panel](../../../running/system/admin-control-panel/index.md). A new Resource Manager starts with one, called "Example category".

## The category tree

Any category can go inside another. You set this with **Parent category**, and [display order](../../../concepts/board/display-order.md) sorts the categories that share a parent.

A category's page lists its own resources and those in every category below it that the visitor can view. For example, a board about a game might have a category called "Maps", with "Racing" and "Battle" inside it. Opening "Maps" shows every map, and opening "Racing" shows only the racing ones.

A category inside another takes on its [permissions](./permissions.md), unless it sets its own, and nobody can see it unless they can also see every category above it. It doesn't take on any other settings, so set those for each category.

## The types it accepts

**Allowed resource types** decides which of the four [resource types](./resource-types.md) authors can choose. A new category accepts all of them.

If you select none, nobody can add resources to the category, and it only groups the ones below it. In the example, you could do this to "Maps" so that every map goes in "Racing" or "Battle".

If you later stop accepting a type, resources of that type already in the category stay there, and their authors can still release new versions. A moderator can also move a resource into a category that doesn't accept its type.

## Whether a moderator checks first

Two settings hold content until a moderator [approves it](./hidden-resources.md):

- **Always moderate resources posted in this category** holds new resources.
- **Always moderate resource updates posted in this category** holds [updates and new versions](./versions-and-updates.md) of existing ones. It doesn't hold edits.

Both are off in a new category. Neither affects people who have permission to approve resources in the category. When they're off, a member's content still waits if the member doesn't have the board's **Submit content without approval** permission.

## What authors fill in

Other settings change the form that authors use, and what the resource's page shows:

- **Enable versioning** gives resources version numbers and a **History** tab. It's on in a new category.
- **Enable support URL** lets authors add a [link to where they give support](../publishing/add-support-links.md). It's also on in a new category.
- **Minimum required tags** sets how many [tags](../../../using/posting/tag-a-thread.md), or keywords, a resource needs.
- **Available fields** and **Available prefixes** are the [custom fields](../../../concepts/content/custom-fields.md) and [prefixes](../../../concepts/content/thread-prefixes.md) authors can use. You [create the fields](../running/create-resource-fields.md) and [prefixes](../running/create-resource-prefixes.md) first, then choose them for each category.

## What happens to each new resource

A category can also act on resources as they're added. It can start a [discussion thread](./discussion-threads.md) for each one in a forum you choose, and it can [feature](../running/auto-feature-a-category.md) each one, which highlights it on the board. Both are off in a new category.

## Related

- [Create a resource category](../running/create-a-category.md)
- [Manage resource categories](../running/manage-categories.md): read this before you delete one, because its resources are deleted with it
- [Choose a category's resource features](../running/choose-category-features.md)
- [Set resource category permissions](../running/set-category-permissions.md)
- [Hold resources for approval](../running/hold-resources-for-approval.md)
