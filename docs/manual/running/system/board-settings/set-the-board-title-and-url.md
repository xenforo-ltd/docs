---
title: Set the board title and URL
description: Set your board's name, description and address, the email addresses it uses, and the links to your website and contact page.
type: how-to
covers:
  - acp-task:XF:set-the-board-title-and-url
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Tell XenForo what your [board](../../../concepts/board/index.md) is called, where it is and how people can contact you. An administrator does this when setting up a board, or when one of these details changes. You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If you're changing details that are already set, keep a copy of the old ones, because XenForo can't bring them back.
- To move the board to a new domain or folder, follow [Change your board's domain or folder](../../../installing/back-up-and-move/change-url.md) instead. Changing **Board URL** doesn't move anything.

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Setup > Options > Basic options**.

2. Set the board's name and description:
   - **Board title**: the name shown on browser tabs and in emails.
   - **Board short title**: a shorter name, ideally 12 characters or fewer, for places with little room, such as under the icon when someone [adds the board to their phone](./make-the-board-installable.md).
   - **Board meta description**: a sentence or two for search engines, in plain text. It describes the forum list. The original text describes XenForo, so replace it with your own.

3. Check **Board URL**. This is the board's full address, such as `https://example.com/community`, without a `/` or a file name at the end. XenForo uses it for links in emails, for example. The text under the field suggests the address you're using now.

   :::note[XenForo Cloud]
   On XenForo Cloud, a message replaces this field. You change the address in the customer area on xenforo.com: see [Connect your own domain to a Cloud site](../../../xenforo-cloud/subscription/connect-your-own-domain.md).
   :::

4. Set the email addresses:
   - **Default email address**: the address the board's emails come from. It must be one that your server or email service is allowed to send from. See [Set up outgoing email](../../../installing/email/set-up-outgoing-email.md).
   - **Contact email address**: where you receive messages from the board's contact form. If it's empty, they go to the default address.

5. If you have a main website that's separate from the board, enter its address in **Home page URL**. This adds a **Home** tab to the board and, by default, makes the logo link to that website.

6. In **Contact URL**, choose what the **Contact us** link at the bottom of the board opens:
   - **Default URL** opens XenForo's own contact form.
   - **Custom URL** opens a page of yours. Enter its full address.
   - **No contact URL** removes the link.

7. Select **Save**.

The title doesn't replace the XenForo logo at the top of the board. That's an image: see [Change the logo and favicon](../../appearance/styles/change-the-logo.md).

## Check that it worked

Open the board. The title is on the browser tab. If you set a home page, the **Home** tab opens it. **Contact us**, at the bottom of the page, opens the page you chose.

To check the email addresses, [send a test email](../../../installing/email/test-outbound-email.md).

## Undo the change

Enter the old details again and save. If a wrong **Board URL** stops the board from opening, you can still reach the admin control panel at `admin.php` in the board's address, and correct it there. See [The board redirects to the wrong address](../../../troubleshooting/access/wrong-board-url.md).

## Related

- [Choose the board's index page](./choose-the-index-page.md): what people see first
- [Basic options](../../../reference/options/basic.md): the other options on the same page
