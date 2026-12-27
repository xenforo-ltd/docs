---
title: Get a license validation token
description: Give a third party a token that proves your license is genuine, without sharing personal data.
type: how-to
covers:
  - customer-area:XF:license-validation-token
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A validation token is a code that proves you hold a genuine XenForo [license](./index.md). An [add-on](../../concepts/board/add-ons.md) developer, for example, might ask for one before they sell to you or help you. They enter it on xenforo.com to check the license, and see nothing that identifies you personally. You get the token from the [customer area](../customer-area/index.md) on xenforo.com, using the customer account that holds the license.

Whoever has the token can see:

- whether the license is genuine
- whether it can be transferred to someone else (licenses only)
- whether it's used on a particular domain, if they enter one to check
- two codes, one that stands for you as a customer and one for the license, so that they can recognize the same customer or license again

Give a token only to people you trust, and ask how they'll use it. Send the token, never your customer account password.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).

2. In the **Licenses** section, find the license. If it's shown as a single line, select the arrow at the end of the line to open it.

   :::note[XenForo Cloud]
   A XenForo Cloud subscription has a token too. Find your board under **Cloud sites** instead.
   :::

3. Select **Validation token** at the bottom of the box. XenForo creates a token the first time you do this, and shows the same one after that.

4. Copy the token and send it to the person who asked for it.

## Check that it worked

To see what the other person will see, open xenforo.com's [license validation page](https://xenforo.com/customer-api/). Enter the token in **Validation token** and your board's domain in **Check domain**, then select **Validate license / subscription**.

**License is valid** should say "Yes", even if your support and updates have expired. If **License matches domain** says "No", the license has a different site URL, or none: see [Set a license's site title and URL](./set-license-site-details.md). For a XenForo Cloud subscription, these labels start with "Subscription" instead of "License".

## Undo the change

To stop a token from working, select **Validation token** again, then **Regenerate token**. The old token fails straight away, so anyone who checks your license regularly needs the replacement.

## Related

- [Set a license's site title and URL](./set-license-site-details.md)
- [Transfer a license to someone else](./transfer-a-license.md)
- [Manage your Cloud subscription](../../xenforo-cloud/subscription/manage-your-subscription.md)
