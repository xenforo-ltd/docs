---
title: Feature or unfeature resources
description: Add a resource to the board's featured content, change how it looks there, or take it out again.
type: how-to
covers:
  - mod-action:XFRM:feature-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Featuring a resource from [XenForo Resource Manager](../index.md) adds it to the board's [featured content](../../../using/finding-content/featured-content.md), a page that highlights the best or most important things on the board. It's a task for a [moderator](../../../moderating/concepts/moderators.md) with the **Feature / unfeature resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in the resource's [category](../concepts/categories.md).

## Before you start

- To feature or unfeature several resources at once, you also need the **Use inline moderation on resources** permission.

## Steps

### Feature a resource

1. Open the resource, select the **•••** (**More options**) button above the description, then select **Feature resource**.
2. To change how it looks in featured content, select **Customize** and fill in any of these. Whatever you leave blank comes from the resource.
   - **Feature title** replaces the resource's title.
   - **Feature snippet** replaces the text taken from its description.
   - **Feature image** replaces the image taken from the description, if it has one. Use one that's at least 640x640 pixels.
3. If guests can't see the resource, the form also has an **Always visible** checkbox. Leave it clear unless you want everyone to see the title, snippet and image, including people who aren't allowed to open the resource.
4. Select **Feature**.

To feature several, select them with [the checkboxes](./moderate-several-resources.md), choose **Feature resources** in the bar that opens, then select **Go**. They're featured with their own titles, text and images.

### Change how a featured resource looks

1. Open the resource, then select **•••** and **Manage feature**.
2. Under **Customize**, change the title, snippet or image. To move the resource up or down in featured content, change **Featured date**: the latest comes first.
3. Select **Save**.

## Check that it worked

Go to **What's new > Featured content**. The resource is at the top, unless you've since given it an earlier **Featured date**. It also has a **Featured** label under the title on its own page, and a **Featured** icon in the resource list.

## Undo the change

1. Open the resource, then select **•••** and **Manage feature**.
2. Select **Unfeature...**, then **Unfeature** to confirm.

For several, select them, choose **Unfeature resources** in the bar and select **Go**. The resources themselves don't change, but any title, snippet or image you gave the feature is deleted.

## Related

- [Feature new resources automatically](../running/auto-feature-a-category.md): how administrators feature everything added to a category
- [Filter and sort the resource list](../using/filter-and-sort-resources.md): show only featured resources
- [Feature or unfeature threads](../../../moderating/threads/feature-a-thread.md)
