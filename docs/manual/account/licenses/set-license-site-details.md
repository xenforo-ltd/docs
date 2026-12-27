---
title: Set a license's site title and URL
description: Tell XenForo which site a license is used on.
type: how-to
covers:
  - customer-area:XF:license-details
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Each XenForo [license](./index.md) is for one [board](../../concepts/board/index.md) at one address, and the License Agreement asks you to keep that address up to date. Set it before your first download, and change it when your board moves. You do this in the [customer area](../customer-area/index.md) on xenforo.com, with the customer account that holds the license.

These details are only a record of where the license is used. They don't change your board's name or address. To do that, see [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md).

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).
2. Under **Licenses**, find the license. Select the tools icon in its box, then **Edit license information**.
3. In **Site title**, enter a name that helps you recognize the license. It's shown at the top of the license's box.
4. In **Site URL**, enter the full address of your board, including `https://`, such as `https://example.com/community`. Use the same address as the [**Board URL** option](../../reference/options/basic.md) on your board, which is in **Setup > Options > Basic options** in the admin control panel. If the domains don't match, the [upgrade check](../../installing/upgrade/check-for-upgrades.md) in your board's admin control panel reports it.
5. Select **Save**.

If you've changed the URL, remove XenForo from the old address. A license doesn't cover both. You don't need another license for a private copy that you use only for testing: keep the live board's address here, and see [Create a test copy of your board](../../installing/back-up-and-move/create-a-test-copy.md).

## Check that it worked

The license's box shows the title and URL you entered, and **Download...** is available. If you replaced an earlier URL, XenForo also sends you an email with the subject "XenForo - License URL changed". If you get that email and didn't make the change, [change your customer password](../customer-area/reset-your-password.md) and [contact support](../customer-area/contact-support.md) immediately.

## Undo the change

Follow the same steps and enter the previous title and URL. The email shows the old URL.

## Related

- [Download XenForo and add-ons](./download.md)
- [Update the URLs of many licenses](./update-license-urls-in-bulk.md)
- [Transfer a license to someone else](./transfer-a-license.md): when the board has a new owner
