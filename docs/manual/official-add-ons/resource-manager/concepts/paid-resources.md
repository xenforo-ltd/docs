---
title: Paid resources
description: "Resources sold on another site: XenForo shows the price and a purchase link and does not take the payment."
type: explanation
covers:
  - concept:XFRM:paid-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A paid resource is an item in the [XenForo Resource Manager](../index.md) that people buy on another site, such as the author's own store. On your board, it's an advertisement with a page of its own: it has a description, reviews, a price and a link to the seller. Authors create one by choosing **External purchase**, one of the four [resource types](./resource-types.md).

## What XenForo does and doesn't do

XenForo shows the price that the author typed, on a button such as **Buy for $20.00**. The button opens the seller's page in a new tab. To use it, people need the **Download resources** [permission](./permissions.md). Without it, they see "No permission to buy" and the price.

Everything after that happens on the other site. XenForo doesn't:

- take the payment, or a share of it
- deliver the item, or store a copy for buyers to download
- know who has bought it
- check that its price matches the seller's

A refund or a missing delivery is therefore between the buyer and the seller. Because XenForo can't tell who the buyers are, people can [review](./reviews-and-ratings.md) a paid resource without having bought it.

:::warning
If an author turns a free download into a paid resource, people with the **Download resources** permission can still get its earlier files or links from the resource's **History** tab, in [categories](./categories.md) that use version numbers. To prevent that, the author must [delete the old versions](../publishing/delete-an-old-version.md).
:::

## Where the price appears

The price is on the button and beside the resource's title in lists. Members can [filter a list](../using/filter-and-sort-resources.md) to see only **Free** or **Paid** resources.

If the resource has a [discussion thread](./discussion-threads.md), XenForo adds `[Paid]` to the end of the thread's title by default. Administrators can change that wording with **Paid resource thread title template**, in the [Resource Manager options](../reference/options.md).

## Currencies

Each price is in one currency, which the author picks from a list. By default, the list has US, Canadian and Australian dollars, British pounds and euros. Administrators change it with **Available resource currencies**, at **Setup > Options > XenForo Resource Manager**. The option takes one three-letter code on each line, such as `usd`. XenForo doesn't convert between them.

If you remove a currency, resources already priced in it keep it.

## Allow or prevent paid resources

Each [category](./categories.md) accepts paid resources unless you clear **External purchase** in its **Allowed resource types**. Paid resources already there stay on sale.

## Charge for access on your own board

Paid resources are for items sold somewhere else. To take payments through your board, use [user upgrades](../../../concepts/members/user-upgrades-and-payments.md): members pay to join a [user group](../../../concepts/groups-and-permissions/user-groups.md). If only that group has the **Download resources** permission in a category, only paying members can download from it.

## Related

- [Sell a resource through another site](../publishing/sell-a-resource.md)
- [Buy a paid resource](../using/buy-a-resource.md)
- [Set resource category permissions](../running/set-category-permissions.md)
