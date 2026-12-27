---
title: Release a new version
description: Replace the files, link or price of a resource you've published, with a new version number if the category uses them.
type: how-to
covers:
  - feature:XFRM:release-version
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

When the files, download link or price of your [resource](../index.md) change, release a new version. It becomes the one people get from the button at the top of the resource's page. The resource keeps its description, reviews and address. You can do this for a resource you own or help to maintain in a [resource team](../concepts/resource-teams.md), if you have the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

- Have every file ready, including those that haven't changed. A new version contains only what you attach to it.
- Some [categories](../concepts/categories.md) don't use version numbers. There, the form for a resource with a download has a **Replace download** checkbox instead of **Release a new version**. For one that's sold on another site, [edit the resource](./edit-a-resource.md) to change its link or price.
- A resource that's only a description has no versions. [Edit it](./edit-a-resource.md) instead.

## Steps

1. [Open your resource](../using/view-an-authors-resources.md) and select **Post an update** above the description. The button isn't there while the resource is [waiting for approval](../concepts/hidden-resources.md).
2. Tick **Release a new version** or **Replace download**. More fields appear.
3. If there's a **New version number** box, enter the number or name, such as `1.2`. If you leave it empty, XenForo uses today's date.
4. Enter what's changed:
   - **For a download:** under **New content**, select **Uploaded files** and then **Attach files** to add your files, or select **External download URL** and enter the link to a file on another site. You see only the choices that the category allows, plus the kind your resource already uses.
   - **For an item sold on another site:** change the **External purchase URL** or the **Price**.
5. Under **Post an update**, enter an **Update title** and an **Update message** that say what's different. People who [watch the resource](../using/watch-resources.md) are notified about the update, not about the version. If you don't want to tell anyone, clear the **Post an update** checkbox.
6. Select **Save**.

## Check that it worked

Open the resource's **Overview** tab. The number beside the title is the new one, and the button gives people the new file or link. In a category without version numbers, download the file to check it.

If the old number is still there, the version may be waiting for approval. It's listed on the **History** tab, and people keep getting the old version until a moderator approves it.

## Undo the change

- **Wrong number:** you can correct it for 24 hours. Open the **•••** (**More options**) menu above the description, select **Edit resource** and change the **Version number**.
- **Wrong link or price:** [edit the resource](./edit-a-resource.md) to correct it.
- **Wrong uploaded file:** you can't change or delete the current version. Release another one with the right files. If the category uses version numbers, then [delete the wrong one](./delete-an-old-version.md) from the **History** tab.

## Related

- [Versions and updates](../concepts/versions-and-updates.md): the difference between the two
- [Post a resource update](./post-an-update.md): share news without a new file
- [Change a resource's type](./change-a-resource-type.md): for example, from a download to an item for sale
