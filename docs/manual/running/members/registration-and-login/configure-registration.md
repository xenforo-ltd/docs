---
title: Configure registration
description: "Turn registration on or off, choose what new members must provide, and set their default preferences and welcome message."
type: how-to
covers:
  - acp-task:XF:configure-registration
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Registration is how visitors create an account on your board. You can turn it off, choose what new members must provide, approve each one by hand, set their starting preferences and send them a welcome message. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

New accounts are confirmed by email by default, so make sure your board can [send email](../../../installing/email/test-outbound-email.md).

## Steps

All these settings are on one page, with one **Save** button for all of them.

### Choose who can register

1. In the admin control panel, go to **Setup > Options > User registration**.

2. Under **Registration setup**, select or clear each setting:

   | Setting | What it does | Default |
   | --- | --- | --- |
   | **Enable registration** | Lets visitors create accounts. When it's off, existing members can still log in, and you can still [create accounts yourself](../users/create-a-member.md). Nobody can register with a connected account either. | On |
   | **Enable email confirmation** | New members must follow a link in an email before their account is in full use. | On |
   | **Enable manual approval** | Each new account waits until someone [approves it](../../../moderating/approvals/approve-new-members.md). With email confirmation also on, the account waits for approval after the email is confirmed. | Off |
   | **Require date of birth** | Adds a required date of birth to the form. | Off |
   | **Minimum age** | Refuses anyone younger. XenForo can check this only if **Require date of birth** is also on. XenForo's standard terms page states this age too. | 13 years |
   | **Require site email preference** | Adds a checkbox where people choose whether to receive news and updates from you by email. | Off |
   | **Require location** | Adds a required location to the form. | Off |

3. In **Username length limit**, set the shortest and longest username you allow.

To ask for anything else, [add a custom user field](../profiles-and-trophies/add-a-custom-user-field.md). To block certain words in usernames, [show advanced options](../../system/admin-control-panel/show-advanced-options.md) and use **Username validation**.

### Set starting preferences

Under **Default registration values**, choose the privacy, email and [watching](../../../using/notifications/index.md) settings that new accounts start with. Members can change their own later. Existing members aren't affected.

### Send a welcome message

XenForo sends the welcome once the account is confirmed and, if you require it, approved.

1. Under **New user welcome**, select **Send welcome direct message on registration**, **Send welcome email on registration**, or both.
2. For a [direct message](../../../using/direct-messages/index.md), enter the sender's username in **Other participants**. If you enter more than one, the first is the sender.
3. Enter a title and body: **Direct message title** and **Direct message body**, or **Email title** and **Email body**. `{name}` is replaced with the new member's username.

### Let guests write before they register

Under **Writing before registering setup**, select **Enable writing before registering**. Guests can then write a post, and XenForo asks them to register before it's published. Leave **Inherit permissions from** set to **Registered** unless new members join a different [user group](../../../concepts/groups-and-permissions/user-groups.md). See [Post before registering](../../../using/account/post-before-registering.md).

### Save your changes

Select **Save** when you've changed everything you need.

## Check that it worked

Open your board in a private browser window and select **Register** at the top of the page. The form asks for what you chose. If you turned registration off, the **Register** link is gone.

## Undo the change

Change the settings back and save. To return to XenForo's defaults, see [User registration options](../../../reference/options/user-registration.md).

Turning off **Enable email confirmation** or **Enable manual approval** doesn't release accounts that are already waiting. They keep waiting.

## Related

- [User states](../../../concepts/members/user-states.md): what an account can do while it waits
- [Set up spam checks](../../spam-and-safety/spam/set-up-spam-checks.md)
- [Set up CAPTCHA](../../spam-and-safety/spam/set-up-captcha.md)
- [Set the terms and privacy policy](../../spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md): what people agree to when they register
