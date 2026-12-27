---
title: Try a XenForo demo
description: Create, extend and delete a temporary demo board.
type: how-to
covers:
  - customer-area:XF:demo
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A demo is a free, temporary XenForo [board](../concepts/board/index.md) of your own on XenForo's servers. You're its administrator, so you can explore the full [admin control panel](../running/system/admin-control-panel/index.md), the area where a board is set up, as well as the board itself. It includes three of XenForo's [official add-ons](../official-add-ons/index.md): Media Gallery, Resource Manager and Enhanced Search. Anyone with a free customer account can create one, and you manage it in the [customer area](../account/customer-area/index.md) on xenforo.com.

## Before you start

- [Create a customer account](../account/customer-area/create-an-account.md) on xenforo.com. You don't have to buy anything.
- [Confirm its email address](../account/customer-area/confirm-your-email.md). You can't create a demo until you do.
- Don't start a real community on a demo. It expires after a number of days, and you can extend it only up to a limit.

## Steps

### Create a demo

1. Go to [xenforo.com/demo](https://xenforo.com/demo/). If you aren't logged in, select **Log in**. The page says how many days a demo lasts.
2. Select **Create your demo now**. Your demo opens, and you're already logged in to it as its administrator.

XenForo also emails you the demo's address, username and password.

If you already have a demo, the page shows **Open your demo** instead. You may also see **Create another demo**. If you don't, you've reached a limit. XenForo limits how many demos you can have at once, and how many you can create in 30 days. For the first limit, [delete the demo](#delete-a-demo) you have. For the second, wait: a deleted demo still counts.

### Open your demo again

1. Log in to the [customer area](https://xenforo.com/customers/) and go to the **Demos** section. It shows each demo's address, expiry date, username and password.
2. Select **Open** next to the demo. You're logged in to it automatically.

If a new version of XenForo comes out while you have a demo, XenForo may upgrade the demo and email you. What you've set up in it is kept.

### Extend a demo

You can extend a demo only when it's close to expiring. Until then, there's no **Extend** button.

1. In the **Demos** section of the [customer area](https://xenforo.com/customers/), select **Extend** next to the demo.
2. Check the new expiry date, then select **Extend demo**.

If the demo is about to expire and there's still no **Extend** button, it has reached the longest time a demo can last.

### Delete a demo

You don't have to delete a demo, because it expires by itself. Delete it if you want to start again with a new one.

1. In the **Demos** section of the [customer area](https://xenforo.com/customers/), select **Delete** next to the demo.

   :::danger
   Everything in the demo is permanently deleted. This can't be undone.
   :::

2. Select **Delete** to confirm.

## Check that it worked

Look at the **Demos** section of the [customer area](https://xenforo.com/customers/). A demo you can use has an **Open** button and an expiry date. After you extend it, the date is later. After you delete it, the section shows the date it was deleted, and the buttons are gone.

## Undo the change

To remove a demo you created, [delete it](#delete-a-demo). A deleted or expired demo can't be opened again, but you can create another, up to the limit for 30 days. Your customer account stays either way.

## Related

- [Set up your first board](./set-up-your-first-board.md): the main jobs on a new board, one step at a time
- [XenForo Cloud and self-hosted XenForo](./cloud-or-self-hosted.md): the two ways to get a board of your own
- [Buy a self-hosted license](../account/licenses/buy-a-license.md)
- [Sign up for XenForo Cloud](../xenforo-cloud/subscription/sign-up.md)
