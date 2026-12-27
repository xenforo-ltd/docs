---
title: Protect the board from spam and abuse
description: Stop spam, ban, discourage and warn members, and publish your terms, privacy policy and cookie consent.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Any [board](../../concepts/board/index.md) that lets people register attracts some who post advertising, break the rules or start arguments. These pages are for administrators, who decide how the board keeps those people out, what happens to members who misbehave, and what everyone agrees to when they join. You do this work in the [admin control panel](../system/admin-control-panel/index.md). If a menu or page is missing there, your administrator account may not have [permission to use it](../../concepts/groups-and-permissions/administrators.md).

[Moderators](../../moderating/concepts/moderators.md) deal with individual [posts](../../concepts/content/threads-and-posts.md) and members, on the board itself. If a spammer is posting right now, go straight to [Clean up a spammer](../../moderating/members/clean-up-a-spammer.md), which can ban the member and remove what they posted in one step. It needs the moderator permission **Use the spam cleaner**, and by default it works only on [recently registered members with little activity](./spam/index.md).

## Stop spam

A new board already has some protection. Guests must pass a CAPTCHA, a test that tells people from automated programs, before they can register. XenForo also looks up each new registration in Stop Forum Spam, a service that lists known spammers, and refuses it or holds it for a moderator if it matches closely enough. XenForo doesn't check what new members write for spam until you add a list of spam phrases or connect the Akismet service.

- [Stop spam](./spam/index.md): how the tools fit together, and all the guides
- [Set up spam checks](./spam/set-up-spam-checks.md): check registrations, and the first messages members post
- [Set up CAPTCHA](./spam/set-up-captcha.md)
- [Configure the spam cleaner](./spam/configure-the-spam-cleaner.md): choose what happens when a moderator cleans up a spammer
- [View the spam trigger log](./spam/view-the-spam-trigger-log.md): find out why someone was held or refused

Most of the settings are in **Setup > Options > [Spam management](../../reference/options/spam-management.md)**, and the logs are in **Logs > Spam**.

## Deal with members who break the rules

There are three ways to respond to a member, from mildest to strongest:

- **A warning** records what the member did wrong and can give them warning points. Moderators give warnings, and can send the member a message with one. You choose the types of warning they can pick from, and they can also write their own.
- **Discouragement** makes the board slow and unreliable for the member, without telling them why. The aim is that they give up and leave.
- **A ban** stops the member using the board, until a date you choose or permanently. They see a message saying that they're banned.

A new board has four warning types, but warning points don't lead to a penalty until you add a warning action. A warning action bans a member, discourages them or adds them to a [user group](../../concepts/groups-and-permissions/user-groups.md) when their points reach a number you set.

- [Ban, discourage and warn members](./bans-and-warnings/index.md): how to choose between them, and all the guides
- [Ban a member in the control panel](./bans-and-warnings/ban-a-member.md)
- [Ban an email address](./bans-and-warnings/ban-an-email-address.md) or [ban an IP address](./bans-and-warnings/ban-an-ip-address.md): keep out someone who might come back with another account
- [Discourage a member](./bans-and-warnings/discourage-a-member.md) or [discourage an IP address](./bans-and-warnings/discourage-an-ip-address.md)
- [Create a warning type](./bans-and-warnings/create-a-warning-type.md) and [create a warning action](./bans-and-warnings/create-a-warning-action.md)

Most of these tools are in **Users > User discipline** in the admin control panel. To discourage one member, you change their account instead.

## Publish your terms and protect members' data

A new board has a terms page and a privacy policy page with general text, and people must agree to both when they register. Read them, and change anything that doesn't match how you run your board. No message about cookies is shown until you turn one on.

- [Set up terms, privacy and cookie consent](./terms-and-privacy/index.md): all the guides
- [Set the terms and privacy policy](./terms-and-privacy/set-terms-and-privacy-policy.md)
- [Require acceptance of new terms](./terms-and-privacy/make-members-accept-updated-terms.md) or [require acceptance of a privacy policy](./terms-and-privacy/make-members-accept-an-updated-privacy-policy.md): after you change one
- [Set up cookie consent](./terms-and-privacy/set-up-cookie-consent.md): choose what visitors are asked about cookies
- [Export a member's data](./terms-and-privacy/export-a-members-data.md): answer a member who asks for a copy of their data

To change the wording of the two pages, go to **Appearance > Languages & phrases > Languages**. To use pages of your own instead, or to set up cookie consent, go to **Setup > Options > [Basic options](../../reference/options/basic.md)**. You ask members to accept a changed version under **Communication > Help**, and export a member's data under **Users > Data portability**. [Privacy and GDPR tools](../../concepts/members/privacy-tools.md) explains what these tools do and don't cover.

## Related

- [Configure registration](../members/registration-and-login/configure-registration.md): approve every new member by hand, or turn registration off
- [Require approval for posts in a forum](../forums-and-content/nodes/require-approval-in-a-forum.md): check what members post before others see it
- [Work through the approval queue](../../moderating/approvals/approval-queue.md): deal with the registrations and posts that are held
- [Reports](../../moderating/reports/index.md): how members tell moderators about a problem
