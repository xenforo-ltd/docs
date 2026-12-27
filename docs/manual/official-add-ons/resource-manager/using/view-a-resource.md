---
title: View a resource page
description: Read a resource's overview, extra tabs, fields and statistics.
type: how-to
covers:
  - feature:XFRM:view-resource
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Each resource in [XenForo Resource Manager](../index.md), such as a file to download or a guide, has its own page. It describes the resource, shows what other members think of it, and has the button to download or buy it. Anyone with the **View resources** [permission](../../../concepts/groups-and-permissions/permissions.md) for the resource's [category](../concepts/categories.md) can open it.

## Steps

1. Find the resource by [browsing](./browse-resources.md) or [searching](./find-new-resources.md), then select its title. The page opens on **Overview**, with the resource's description.
2. Check the top of the page. Under the title are the author, the date the resource was added and any [tags](../../../using/finding-content/browse-tags.md). After the title is the version number, if the resource has one. Beside the title, or below it on a narrow screen, is a button to [download](./download-a-resource.md) or [buy](./buy-a-resource.md) the resource. A resource with no button is an article or guide: the description is all there is.
3. Read the details beside the description. On a narrow screen, they're below it. The next section explains them.
4. Scroll down for the **Latest updates** and **Latest reviews**, if there are any. Select **Read more...** to see all of them.
5. Select a tab above the description to see more. A tab is there only if it has something in it.

| Tab | What it shows |
| --- | --- |
| **Extra info** | Extra details that the board asks authors for |
| **Updates** | [News from the author](./read-updates-and-versions.md) about the resource |
| **Reviews** | [Every review](./read-reviews.md) |
| **History** | [Each version](./read-updates-and-versions.md) of the resource, in categories that use version numbers |
| **Discussion** | Opens the resource's [discussion thread](./discuss-a-resource.md) in a forum |

A tab with any other name holds one more detail about the resource. The board's administrators choose these with [custom fields](../../../concepts/content/custom-fields.md), and can also put them above or below the description and beside it.

### What the details mean

- **Author**: the member who added the resource.
- **Downloads**: how many times it's been downloaded. A member counts once, however many times they download it. Only resources with something to download have this.
- **Views**: how many times the page has been opened. It never shows less than **Downloads**.
- **First release** and **Last update**: when it was added, and when an update was last posted.
- **Ratings**: the average number of stars, how many ratings there are, and the share that gave each number of stars. See [Ratings and reviews](../concepts/reviews-and-ratings.md).
- **Join the discussion**, **More information** and **Get support**: links to the discussion thread and to pages the author chose.
- **More resources from** and the author's name: [their other resources](./view-an-authors-resources.md).

### If you can't see everything

"You do not have permission to view the full content of this resource." means that you're seeing only the start of a guide or article. Reading all of it needs the **Download resources** permission. If you aren't logged in, select **Log in or register now.** beside the message. Otherwise, ask the board's administrators.

"No permission to download", or "No permission to buy" followed by the price, in place of the button means that you need the same permission.

## Check that it worked

The resource's title is at the top of the page, with its description below. If you see "Awaiting approval before being displayed publicly.", only its author, any [team](../concepts/resource-teams.md) members and moderators can see the resource until it's [approved](../concepts/hidden-resources.md).

## Related

- [Rate and review a resource](./review-a-resource.md)
- [Watch resources and categories](./watch-resources.md): hear about updates to the resource
- [Resource types](../concepts/resource-types.md): why some resources have files and others don't
