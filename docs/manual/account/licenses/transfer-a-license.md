---
title: Transfer a license to someone else
description: Ask support to transfer a license, confirm it by email, and have the new owner accept it.
type: how-to
covers:
  - customer-area:XF:transfer-license
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Transferring a [license](./index.md) moves it, and every [add-on](../../concepts/board/add-ons.md) bought for it, from your xenforo.com customer account to another person's. You might do this when you sell your board or no longer need the license. XenForo's support team starts the transfer when you ask, then you and the new owner each confirm it by email.

:::note[XenForo Cloud]
A XenForo Cloud board has a subscription instead of a license. [Contact support](../customer-area/contact-support.md) before you hand your board to someone else.
:::

## Before you start

Check that the license meets the conditions in the [License Agreement](https://xenforo.com/license-agreement/#transfers):

- At least 90 days have passed since the license was bought or last transferred.
- Its support and updates haven't expired. If they have, [renew them](./renew-support-and-updates.md) first.
- You can delete every copy of XenForo you still have under this license. Once the license is transferred, you no longer have the right to keep them.

You can't keep the license's add-ons, such as XenForo Media Gallery, or transfer them separately.

To see whether a license is ready, [get its validation token](./get-a-validation-token.md) and enter it on the [license validation page](https://xenforo.com/customer-api/). **License can be transferred** should say "Yes".

You also need the new owner's email address.

## Steps

### Transfer your license

1. [Submit a support ticket](../customer-area/contact-support.md) from the customer account that holds the license. Ask for a transfer, and give the license key and the new owner's email address.

2. Wait for an email with the subject "XenForo - Confirm license transfer". It goes to the address on your customer account.

3. Check that the email lists the right license and the right email address for the new owner, then select **Confirm transfer** in it within 3 days. Log in to your customer account if you're asked to.

   :::danger
   Once you confirm and the new owner accepts, the transfer can't be undone.
   :::

4. On the page that opens, select **Confirm transfer**. XenForo then emails the new owner.

If you miss the 3 days, ask support to start again. If you get this email without having asked for a transfer, don't confirm it, and [contact XenForo](https://xenforo.com/contact/) immediately.

### Accept a license

The new owner does these steps:

1. Open the email with the subject "XenForo - Confirm license transfer" and select **Complete transfer** within 3 days.
2. Choose the customer account that will hold the license. If you're already logged in, check the account beside **New license owner**. If you have an account but aren't logged in, select **Login**. If you don't have one, fill in your details to create it: it uses the address that the email was sent to.
3. Read the License Agreement and select the checkbox to accept it.
4. Select **Complete transfer**.

If the page says "You are logged in as the current license owner. Transfer cannot continue.", the old owner's account is logged in on this browser. Log out of it, then open the link again.

## Check that it worked

- **The old owner** gets an email with the subject "XenForo - License transfer complete", and the license is no longer in their customer area.
- **The new owner** sees the license in the **Licenses** section of their customer area. Its old site details are normally cleared, so they need to [set the site URL](./set-license-site-details.md) before they can [download XenForo](./download.md).

## Undo the change

A completed transfer can't be undone. To get the license back, the new owner would have to transfer it to you, under the same conditions. If you change your mind before you confirm, don't select **Confirm transfer**: the request expires after 3 days. If you've confirmed but the new owner hasn't accepted yet, you can't cancel the transfer yourself: [contact support](../customer-area/contact-support.md) immediately.

## Related

- [Contact support](../customer-area/contact-support.md)
- [Licenses](./index.md)
- [Assign a Media Gallery license](./assign-a-media-gallery-license.md)
