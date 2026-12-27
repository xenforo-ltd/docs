---
title: Choose a category's resource features
description: Choose which resource features a category offers and how many tags it requires.
type: how-to
covers:
  - acp-task:XFRM:configure-category-features
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Each [resource category](../concepts/categories.md) in the [Resource Manager](../index.md) has settings for version numbers, support links and required [tags](../publishing/tag-a-resource.md), the keywords that help people find a resource. Change them to suit what the category holds: software needs version numbers, for example, but photos may not. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

To require tags, first [turn on tagging](../../../running/forums-and-content/threads/turn-on-tagging.md) for your board. Members also need the **Tag own resource** [permission](./set-up-resource-permissions.md). Members who can't tag can still add resources, without any tags.

## Steps

1. In the admin control panel, go to **Resources > Resource categories**, then select the category.
2. Under **Resource features**, select or clear:
   - **Enable versioning**: authors can give each [version](../concepts/versions-and-updates.md) a number, which is shown beside the resource's title. A **History** tab lists all the versions. If an author leaves the number blank, XenForo uses the date.
   - **Enable support URL**: authors can enter an **Alternative support URL**, the address of a page where they give help. The resource's page then has a **Get support** button that opens it.
3. In **Minimum required tags**, enter how many tags each resource needs, up to 100. Enter 0 to require none.
4. Select **Save**.

Both features are on in a new category, and no tags are required. These settings apply to this category only, so set them for each category inside it too.

Without **Enable versioning**, authors can still replace a resource's file, but there's no version number or **History** tab. [Fileless resources](../concepts/resource-types.md) never have versions, whatever you choose.

Keep **Minimum required tags** no higher than your board's **Max content tags** option, under **Setup > Options > Content tagging** (unless it's 0, which means no limit), or members who can tag may be unable to add a resource. If **Max content tags per user** is lower than your minimum, members need only that many. Resources already in the category keep the tags they have, but must meet the minimum the next time someone changes their tags.

## Check that it worked

On the board, open the category and select **Add resource**. The form has a **Version number** box and an **Alternative support URL** box if you turned those features on. A category that allows only fileless resources has no **Version number** box. The text below **Tags** says how many tags are needed.

## Undo the change

Edit the category again and change the settings back. Version numbers and history reappear when you turn versioning on again. Support links reappear too, except on resources that were edited while the feature was off: saving the edit form removes the link.

## Related

- [Create a resource category](./create-a-category.md): the category's other settings
- [Release a new version](../publishing/release-a-new-version.md): what authors do
- [Add support and more information links](../publishing/add-support-links.md)
