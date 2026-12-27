---
title: Change a resource's type
description: Switch your resource between uploaded files, a download link, a purchase link and no file.
type: how-to
covers:
  - feature:XFRM:change-resource-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A resource's [type](../concepts/resource-types.md) decides how people get it: from files on the board, from a link to a download, by buying it on another site, or by reading the description. Change the type when the way people get it changes, for example when you move a download to your own website or start to charge for it. The resource keeps its page, reviews and updates.

Only the author and members of the resource's [team](../concepts/resource-teams.md) can do this, with the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md). Registered members have it by default.

## Before you start

- The resource's [category](../concepts/categories.md) must allow more than one type. If it doesn't, or if the resource is still waiting for approval, **Change resource type** isn't in the menu.
- Have the new files, or the address of the download or sales page, ready.
- Changing from **External purchase** to another type deletes the price and purchase address. Copy them if you might change back.
- If you change from a download to **External purchase**, the earlier files or links stay on the **History** tab, in categories that use version numbers. Anyone who can download resources can get them there for free. To prevent that, [delete the old versions](./delete-an-old-version.md) after you change the type.

## Steps

1. Open the resource. The [**Your resources**](../using/view-an-authors-resources.md) page lists yours.

2. Select the **•••** (**More options**) button above the description, then **Change resource type**.

3. Under **Type**, choose the new type and fill in what it needs:

   | Type | What to fill in |
   | --- | --- |
   | **Uploaded files** | Select **Attach files** and choose the files |
   | **External download URL** | The address of the download on another site |
   | **External purchase** | The address of the sales page, the price and the currency. See [Sell a resource through another site](./sell-a-resource.md) |
   | **Does not have a file** | Nothing. The description becomes the whole resource |

4. If there's a **Version number** box, enter one, such as `2.0`. XenForo adds a new version to the resource when you change its type. If you leave the box empty, it uses today's date.

5. Select **Save**.

6. If you chose **Does not have a file**, [edit the description](./edit-a-resource.md) so that it holds everything the reader needs. By default, people without the **Download resources** permission see only its first 250 characters.

Changing the type doesn't send alerts. To tell people who watch the resource, [post an update](./post-an-update.md).

## Check that it worked

Look at the button beside the resource's title. It's **Download** for uploaded files, **Go to download** for a link, or **Buy for** with the price. A resource without a file has no button.

## Undo the change

Change the type again. You have to attach the files or enter the address again, and XenForo adds another version.

## Related

- [Release a new version](./release-a-new-version.md): replace the files or link and keep the type
- [Paid resources](../concepts/paid-resources.md)
- [Choose a category's resource features](../running/choose-category-features.md): for administrators, set the types that a category allows
