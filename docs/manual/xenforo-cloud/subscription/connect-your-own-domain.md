---
title: Connect your own domain to a Cloud site
description: Use an address you own for your XenForo Cloud board, check why it isn't connected yet, or change or disconnect it.
type: how-to
covers:
  - customer-area:XF:cloud-custom-domain
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [board](../../concepts/board/index.md) on XenForo Cloud starts at an address on one of XenForo's domains, such as `example.community.forum`. If you own a domain, you can use an address on it instead, such as `www.example.com` or `forum.example.com`. You connect it in the [customer area](../../account/customer-area/index.md) on xenforo.com, not in the board's [admin control panel](../../running/system/admin-control-panel/index.md). You need the customer account that holds the subscription, and access to the domain's DNS records. DNS records tell browsers which server a domain leads to, and are usually managed where you bought the domain.

If you entered your domain when you signed up, the email saying your board is ready lists the records to create. Create them, then go to [Check that it worked](#check-that-it-worked).

## Before you start

- Choose the address. If you already have a website at `example.com` and want to keep it there, use a subdomain such as `forum.example.com` for the board. Connecting an address sends its visitors to the board instead of the website. The domain can't have "xenforo" in its name.
- You don't need to move the domain to XenForo or change its name servers.
- Make sure you can log in to the board with your password. A [passkey](../../using/account/passkeys.md) works only on the domain it was created for. Tell your members too: they usually have to log in again at the new address.

## Steps

To replace a domain that's already connected, go to [Change to a different domain](#change-to-a-different-domain).

### Connect a domain

1. Log in to the [customer area](https://xenforo.com/customers/).
2. Under **Cloud sites**, select the tools icon beside your board's address, then select **Connect custom domain**. The item appears once the board has been set up.
3. In **Domain to connect**, enter the address without `https://`, then select **Continue...**. A table lists the DNS records you need.
4. In another browser tab, log in to the service that manages your DNS. Create or update each record with the **Host**, **Record type** and **Points to** values from the table:
   - For `example.com` or `www.example.com`, you set up both names. The one you entered becomes the board's address. A **Host** of `@` means the domain itself.
   - For a subdomain such as `forum.example.com`, you set up only that name.
   - For a longer name such as `forum.eu.example.com`, you see an IP address instead of a table. Create an A record that points the name to that address.
   - Remove any other A, AAAA or CNAME records for the same names. Leave the domain's other records, such as those for email, as they are.
5. Back in the customer area, select **Connect domain**.

### Change to a different domain

1. Under **Cloud sites**, open the tools menu beside the board's address and select **Update custom domain**.
2. Select **Connect a new domain:**, enter the address, then select **Continue...**.
3. Create the DNS records and select **Connect domain**, as above.

The old domain stays connected until the new one is verified. It's then disconnected automatically.

## Check that it worked

XenForo checks your records every 15 minutes. When they're right, it sets up HTTPS for the domain, makes it the board's address and sends you an email with the subject "XenForo - Cloud domain verified". Open your domain in a browser, and you should see your board.

DNS changes can take several days to reach everyone. To see what XenForo has found so far:

1. In the customer area, find your board under **Cloud sites**, find the message about your domain on its **Subscription** tab, then select **View status**.
2. Read the **Status** of each name. For **Needs changing**, do what the **What to change** column says.
3. Select **Check now** to check again.

The request expires after 5 days. If that happens, correct the records and connect the domain again.

Keep the records in place, and keep the domain registered. If the domain stops working, XenForo emails you what it found and a deadline. If the problem isn't fixed by then, XenForo disconnects the domain.

## Undo the change

- **Before the domain is verified:** select **View status**, then **Cancel connection with** followed by your domain.
- **After it's connected:** select **Update custom domain** in the tools menu, then the **Disconnect** option that ends with your domain. Select **Continue...**, then **Disconnect domain**. This usually takes less than a minute, and XenForo emails you when it's done. The board goes back to its XenForo address.

## Related

- [Sign up for XenForo Cloud](./sign-up.md)
- [Manage your Cloud subscription](./manage-your-subscription.md)
- [Configure a connected account provider](../../running/members/registration-and-login/configure-a-connected-account-provider.md): if members log in with another service, such as Google, give it the board's new address
