---
title: Email members
description: Send an email to every user who matches criteria, respecting their choice about site mailings.
type: how-to
covers:
  - acp-task:XF:email-users
  - acp-navigation:XF:emailUsers
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

You can write one email and send it to every member who matches criteria you choose, such as everyone in a [user group](../../../concepts/groups-and-permissions/user-groups.md). Use it for news that members should get even if they don't visit the board. The same form can give you a list of addresses to use in another mailing service. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Check that your board can send email: [send a test message](../../../installing/email/test-outbound-email.md).
- Know who will get it. By default, the email goes only to members who chose **Receive news and update emails** in their preferences. On a new board, that's off for new members until they turn it on. To ask them when they register, see [Configure registration](../../members/registration-and-login/configure-registration.md).

## Steps

You can send the email from XenForo, or only collect the addresses.

### Send the email

1. In the admin control panel, go to **Communication > Contact users > Email users**.

2. Check **From name** and **From email**. They start with your board's usual sender details.

3. Enter an **Email title**, which is the subject line.

4. In **Email format**, choose **Plain text** or **HTML**.

5. Write the message in **Email body**. XenForo replaces `{name}` with the member's username, `{email}` with their address and `{id}` with their ID number. You can also use `{phrase:phrase_title}`, which becomes that phrase in each recipient's language, if the phrase's title has no dot in it.

6. Keep **Include default email wrapper** selected to add the header and footer that your board's other emails have.

7. Keep **Automatically include an unsubscribe link** selected, so that members can stop these emails. To place the link yourself, put `{unsub}` in the body, which becomes the address of the unsubscribe page.

8. Under **User criteria**, choose who gets the email. A member must match every field you fill in. The form starts with **Valid** accounts that aren't banned (see [User states](../../../concepts/members/user-states.md)). Keep **Only send to users opting to receive news and update emails** selected: without it, the email also goes to people who said no.

9. Select **Proceed...**. Nothing is sent yet.

10. Check **Number of users matching criteria**. Select **View full list** to see who they are.

11. Select **Send test** to send the email to your own address only. Read it in your inbox before you go on.

    :::danger
    The next step emails every matching member. You can't take back an email that's been sent.
    :::

12. Select **Send**. Keep the page open until it finishes: the emails are sent while it's open. **Cancel** stops the rest from being sent.

### Get a list of addresses instead

1. Go to **Communication > Contact users > Email users** and select **Only generate a list of email addresses**.
2. To download the list as a file for a spreadsheet app, also select **As downloadable CSV**.
3. Choose the members under **User criteria**. You can ignore the fields for the message.
4. Select **Proceed...**. The addresses and usernames appear on the page, or your browser downloads the file.

The list holds personal data, so store it somewhere private and delete it when you've finished with it.

## Check that it worked

XenForo shows "Your email was sent to", followed by the number of members who matched. It counts emails that failed too. To find the failures, go to **Logs > Errors > Server error log** and look for entries that start "Email to". Opening that log needs the **View logs** admin permission. XenForo doesn't try them again.

If you closed the page too early, [run the outstanding job](../../system/logs-and-maintenance/run-outstanding-jobs.md) to send the rest.

## Undo the change

There's no way to undo it. If the email had a mistake, all you can do is send a correction.

## Related

- [Export a list of members](../../members/users/export-a-member-list.md): a list with more than names and addresses
- [Set up the activity summary email](./set-up-the-activity-summary-email.md): automatic email for members who've been away
- [Email goes to spam](../../../troubleshooting/email/email-goes-to-spam.md)

