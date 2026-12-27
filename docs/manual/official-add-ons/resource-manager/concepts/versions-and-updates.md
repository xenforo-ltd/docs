---
title: Versions and updates
description: The difference between releasing a new version, posting an update and editing the resource.
type: explanation
covers:
  - concept:XFRM:versions-and-updates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The author of a resource in the [XenForo Resource Manager](../index.md) can change it in three ways after publishing it: edit it, post an update, or release a new version. An update is a message with news. A version is what people download or buy. Which one the author uses decides who hears about the change and what stays on record.

| | Edit | Update | New version |
| --- | --- | --- | --- |
| Use it to | Correct the title, description or other details | Tell people what's new | Give people a new file, link or price |
| Where it shows | On the resource's page, in place of the old text | On the **Updates** tab, and under **Latest updates** | On the download or purchase button, and on the **History** tab |
| Tells people who [watch the resource](../using/watch-resources.md) | No | Yes | No |
| Changes the **Last update** date | No | Yes | No |
| Posts in the [discussion thread](./discussion-threads.md) | No | Yes | No |

Lists of resources put the latest **Last update** first by default, so an update also moves the resource to the top.

## A version with an update

A new version on its own is silent: the file changes, but nobody is told. That's why the form behind the **Post an update** button, above the resource's description, does both jobs. The **Post an update** checkbox is already selected, and the author also selects **Release a new version** to add the file.

For example, the author of a game map who fixes a fault would release version 1.1 and post an update titled "Fixed the broken bridge". To mention a video about the map, they'd post an update alone. To correct a spelling mistake in the description, they'd edit it.

Editing can also change a download link or a price, but it leaves no record of the old one. Uploaded files can only be replaced with a new version.

## What a version keeps

Each version on the **History** tab has its number, release date, number of downloads and average [rating](./reviews-and-ratings.md). Earlier versions can still be downloaded until someone [deletes them](../publishing/delete-an-old-version.md).

A version number can be any text up to 50 characters, such as `1.1` or `Spring edition`. If the author leaves it empty, XenForo uses the date. The author can correct the current version's number for 24 hours after its release.

## Resources without version numbers

Some resources have no version numbers and no **History** tab:

- **The [category](./categories.md) doesn't use versions.** Authors of downloads see **Replace download** instead of **Release a new version**. The new file or link takes the place of the old one. For a [paid resource](./paid-resources.md), they change the price or link by editing.
- **The resource is [fileless](./resource-types.md).** There's nothing to download, so authors edit it and post updates.

## Who can make changes

Authors need the **Update/edit own resources** [permission](./permissions.md) for all three. Members of a [resource team](./resource-teams.md) can make the same changes to resources they share. [Moderators](../../../moderating/concepts/moderators.md) can edit other members' resources, but only the author and team can post updates and release versions.

A category can hold updates and new versions until a moderator [approves them](./hidden-resources.md). Until then, a download button still gives people the version before.

## Related

- [Release a new version](../publishing/release-a-new-version.md)
- [Post a resource update](../publishing/post-an-update.md)
- [Edit your resource](../publishing/edit-a-resource.md)
- [Read updates and version history](../using/read-updates-and-versions.md): for members who use the resource
