---
title: Sell a resource through another site
description: Create a resource with a price, currency and purchase URL.
type: how-to
covers:
  - feature:XFRM:add-paid-resource
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

You can list something you sell elsewhere, such as in your own online store, as a resource in [XenForo Resource Manager](../index.md). Its page shows the price and a button that opens the page where people can buy it. XenForo doesn't take the payment, deliver the item or know who has bought it: the other site does all of that. See [Paid resources](../concepts/paid-resources.md).

You need the **Create resources** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default, in a [category](../concepts/categories.md) that allows external purchases.

## Before you start

- Set the item up for sale on the other site, and copy the address of its page there.
- Check the board's rules on selling.

## Steps

1. Select **Resources** in the navigation at the top of the page. On a narrow screen, it's in the [menu](../../../using/getting-around/get-around-the-board.md).
2. Select **Add resource...**, then choose a category in the **Post resource in...** window.
3. Enter a **Title** and a **Tag line**, a one-line description.
4. Under **Type**, select **External purchase**. If it isn't there, the category doesn't allow it.
5. Fill in the three boxes. All of them are required:
   - **External purchase URL**: the address where people can buy the item.
   - **Price**: a number above zero, such as `1250` or `9.99`. Use a point for the decimals, and leave out currency symbols and commas: XenForo ignores a comma and everything after it, so `1,250` becomes `1`.
   - The currency, in the menu beside the price. By default, the choices are USD, CAD, AUD, GBP and EUR.
6. Write the **Description** and fill in any other fields you need, as in [Add a resource](./add-a-resource.md). Say what the buyer gets and how it's delivered. You can't attach the item itself, because this type has no files on the board.
7. Select **Save**. "Please complete all commercial resource related fields." means that the address or the price is missing, or that XenForo couldn't read the price as a number.

## Check that it worked

The resource's page has a **Buy for** button that shows your price. Select it: your sales page opens in a new tab. The price is also beside the title in the list of resources.

Other people need the **Download resources** permission to use the button. By default, guests (visitors who aren't logged in) don't have it, and see "No permission to buy" with the price instead.

If the page says "Awaiting approval before being displayed publicly.", a moderator has to [approve the resource](../concepts/hidden-resources.md) before others can see it.

## Undo the change

To change the price, currency or address, [edit the resource](./edit-a-resource.md). XenForo doesn't follow changes on the other site, so do this each time your price changes there. To stop selling, [change its type](./change-a-resource-type.md) or [delete it](./delete-a-resource.md).

## Related

- [Buy a paid resource](../using/buy-a-resource.md): what your buyers do
- [Add support and more information links](./add-support-links.md): tell buyers where to get help
- [Resource Manager options](../reference/options.md): for administrators, choose the currencies that authors can use
