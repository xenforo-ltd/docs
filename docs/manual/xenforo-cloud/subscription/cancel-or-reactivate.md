---
title: Cancel your Cloud subscription
description: Stop your XenForo Cloud subscription from renewing, save your data before it's deleted, or reverse a cancellation in time.
type: how-to
covers:
  - customer-area:XF:cloud-cancel
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Canceling a XenForo Cloud subscription stops it from renewing. Your [board](../../concepts/board/index.md) keeps running until the end of the period you've paid for, and then it's shut down and its data is deleted. Until that date you can change your mind. You cancel in the [customer area](../../account/customer-area/index.md) on xenforo.com, with the customer account that holds the subscription.

## Before you start

- [Download a backup](../backups/download-a-backup.md) if you want to keep anything from the board. Do this while the board is still running.
- If you're moving the board to your own server, finish and check the move first. See [Move from Cloud to your own server](../../installing/back-up-and-move/move-off-cloud.md).
- Check when the paid period ends: it's the **Next renewal** date on the **Subscription** tab of your board's box, under **Cloud sites** in the customer area. You don't get a refund for the unused part of the period.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).

2. Under **Cloud sites**, select the tools icon beside your board's address, then select **Cancel subscription...**. If the item is gray, [contact support](../../account/customer-area/contact-support.md) to cancel.

3. Check the date your subscription will end, then choose a **Cancellation reason**. **Additional comments** is optional.

4. Select the checkbox to confirm that you understand your data will be deleted on that date.

   :::danger
   When the subscription ends, everything on the board is deleted, including its members, posts and uploaded files. This can't be undone after that date.
   :::

5. Select **Cancel subscription**.

## Check that it worked

The **Subscription** tab in your board's box says "Your subscription will be canceled on" and the date. You also get an email with the subject "XenForo - Cloud subscription cancellation requested".

When the subscription has ended, the box is marked **Canceled**.

## Undo the change

You can reactivate the subscription at any time before it ends:

1. In the customer area, select **Reactivate subscription** in the message on your board's **Subscription** tab.
2. Read when the next payment will be taken, then select **Reactivate subscription**.

The message disappears, and the subscription renews as before until you cancel it again.

Once the subscription has ended, you can't reactivate it. If it ended by mistake, or you still need a copy of your data, [contact support](../../account/customer-area/contact-support.md) immediately. The [Cloud Service Agreement](https://xenforo.com/cloud-service-agreement/) says how long after the end you can ask for a copy.

## Related

- [Manage your Cloud subscription](./manage-your-subscription.md)
- [XenForo Cloud backups](../backups/index.md)
- [XenForo Cloud and self-hosted XenForo](../../get-started/cloud-or-self-hosted.md)
