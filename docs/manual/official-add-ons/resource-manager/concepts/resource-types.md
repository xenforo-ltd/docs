---
title: Resource types
description: The difference between an uploaded file, an external download, an external purchase and a fileless resource.
type: explanation
covers:
  - concept:XFRM:resource-types
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Every resource in the [XenForo Resource Manager](../index.md) has a type, which decides how people get it: from your board, from another site, by buying it, or by reading it. The author chooses the type when they [add the resource](../publishing/add-a-resource.md). Administrators choose which types each [category](./categories.md) accepts.

The **Type** column gives the names that administrators see in a category's **Allowed resource types**.

| Type | On the author's form | Button on the resource's page |
| --- | --- | --- |
| **Uploaded file** | **Uploaded files** | **Download** |
| **External download** | **External download URL** | **Go to download** |
| **External purchase** | **External purchase** | **Buy for** and the price |
| **Fileless** | **Does not have a file** | None |

People need the **Download resources** [permission](./permissions.md) to use any of the buttons.

## Uploaded file

The files are stored on your board. By default, each version of a resource can have up to five files of 2,048 KB (2 MB) each, and only certain kinds, such as ZIP and PDF. Administrators can [change these limits](../running/control-file-uploads.md). If there are several files, the **Download** button opens a list to choose from.

The current file stays available for as long as the resource does.

## External download

The author gives a link to a file on another site, which suits files that are too large for your board or already published elsewhere. The button opens the link in a new tab. Your board's limits on size and kind don't apply, because it never handles the file.

XenForo counts downloads made with the button, but it can't tell whether the link still works. If the other site removes the file, the author has to [update the link](../publishing/edit-a-resource.md).

## External purchase

The author gives a price and a link to a page where the item is sold. XenForo doesn't take the payment or deliver the item. [Paid resources](./paid-resources.md) explains what that means for buyers, sellers and administrators.

## Fileless

The description is the whole resource, which suits a guide, a recipe or a tutorial. The author changes it by [editing](../publishing/edit-a-resource.md) it, and can post [updates](./versions-and-updates.md) about it, but there are no version numbers.

By default, people without the **Download resources** permission see only the first 250 characters. Administrators can change this with **Limit viewing of fileless resources without download permissions**, in the [Resource Manager options](../reference/options.md).

## Changing the type

An author can [change a resource's type](../publishing/change-a-resource-type.md) later if its category accepts more than one. For example, a file that becomes too large to upload can turn into an external download. The resource keeps its description, updates and reviews, and earlier files can still be downloaded from the **History** tab, if the new type isn't **Fileless** and the category uses [version numbers](./versions-and-updates.md).

## Related

- [Download a resource](../using/download-a-resource.md)
- [Create a resource category](../running/create-a-category.md): choose the types it accepts
- [The Resource Manager for members](../using/index.md)
