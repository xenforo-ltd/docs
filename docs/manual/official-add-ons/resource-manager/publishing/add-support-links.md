---
title: Add support and more information links
description: Add buttons to your resource that open your own website or the place where you answer questions.
type: how-to
covers:
  - feature:XFRM:support-and-info-links
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A resource in [XenForo Resource Manager](../index.md) can have two buttons that lead to pages you choose: **More information**, for example for your own website or a manual, and **Get support**, for the place where you answer questions. Both are optional. You can set them when you [add a resource](./add-a-resource.md). To change them later, you need the **Update/edit own resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

## Before you start

- Copy the full address of each page, starting with `https://`.
- Every [category](../concepts/categories.md) allows the **More information** link. An administrator [chooses which categories](../running/choose-category-features.md) allow the **Get support** link.

## Steps

1. Open the form for your resource:
   - **A new resource:** select **Resources** at the top of the page, then **Add resource...**, and choose a category. [Add a resource](./add-a-resource.md) covers the rest of the form.
   - **One you've already added:** open it (the [**Your resources**](../using/view-an-authors-resources.md) page lists yours), select the **•••** (**More options**) button above the description, then select **Edit resource**.
2. Near the bottom of the form, fill in one or both boxes:
   - **Additional information URL**: the address for the **More information** button.
   - **Alternative support URL**: the address for the **Get support** button. If this box isn't there, the category doesn't allow it.
3. Select **Save**. On a new resource, fill in the rest of the form first.

To remove a button, empty its box and save.

## Check that it worked

Open the resource's **Overview** tab. The buttons are beside the description, below the ratings. On a narrow screen, they're below the description. Select each one to check that it opens the right page.

If a button is missing, edit the resource again. An empty box means that XenForo didn't accept the address, for example because it had a space in it. There's no error message when this happens.

## Related

- [Edit your resource](./edit-a-resource.md): change the other details
- [Resource discussion threads](../concepts/discussion-threads.md): answer questions in a forum on the board instead
- [View a resource page](../using/view-a-resource.md): what readers see
