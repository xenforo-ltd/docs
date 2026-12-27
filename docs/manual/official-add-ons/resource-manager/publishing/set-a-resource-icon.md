---
title: Set a resource icon
description: Upload or remove the small image shown next to a resource.
type: how-to
covers:
  - feature:XFRM:resource-icon
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A resource icon is a small square picture that stands for a resource in [XenForo Resource Manager](../index.md), such as a logo. It appears beside the title in the list of resources and at the top of the resource's page. Without one, the resource has a standard icon. The author, and members of the resource's [team](../concepts/resource-teams.md), can set the icon as the resource is added, or add, replace or remove it later.

## Before you start

- Have a GIF, JPEG, PNG or WebP image, ideally at least 100x100 pixels. XenForo resizes it to 96x96 pixels and cuts the edges off an image that isn't square, so keep the subject in the middle.
- To change the icon of a resource you've already added, you need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default. Without it, you can still add an icon in the first three hours after you add the resource, if it doesn't have one.

An administrator can turn icons off for the whole board. The author's avatar appears instead, and the steps below aren't available.

## Steps

### Set the icon as you add the resource

1. At the bottom of the [**Add resource** form](./add-a-resource.md), find **Upload a new icon** and choose your image.
2. Finish the form and select **Save**.

The icon isn't kept in a [draft](./save-a-draft.md), so choose it just before you save.

### Add or replace an icon later

1. Open the resource.
2. Select the **•••** (**More options**) button above the description, then **Edit resource icon**.
3. Under **Upload a new icon**, choose your image. If the resource already has an icon, the label is **Upload a custom icon**.
4. Select **Save**.

You can also do this at the bottom of the form when you [edit the resource](./edit-a-resource.md).

### Remove an icon

1. Open the resource, then select **•••** and **Edit resource icon**.
2. Select **Delete the current icon**, then **Save**. The standard icon comes back.

## Check that it worked

Go to **Resources** and find yours in the list. The icon is beside its title. On a narrow screen, the resource's own page doesn't show the icon.

If you see "The uploaded file must be a valid image.", or "The new icon could not be applied. Please try again later." after saving the add or edit form, save the picture in one of the formats above and try again.

## Undo the change

XenForo doesn't keep the old icon when you replace or remove it. To go back, upload the old picture again.

## Related

- [Choose a resource prefix](./choose-a-prefix.md): add a label before the title
- [Resource Manager options](../reference/options.md): for administrators, turn icons on or off
