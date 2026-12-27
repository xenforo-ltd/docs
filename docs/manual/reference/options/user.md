---
title: User options
description: The options under Setup > Options > User options, with what each one controls.
type: reference
covers:
  - option:XF:disallowedCustomTitles
  - option:XF:dynamicAvatarEnable
  - option:XF:enableMemberList
  - option:XF:enableTrophies
  - option:XF:gravatarEnable
  - option:XF:loginLimit
  - option:XF:lostPasswordCaptcha
  - option:XF:membersPerPage
  - option:XF:onlineStatusTimeout
  - option:XF:userBanners
  - option:XF:userTitleLadderField
  - option:XF:usernameChangeRequireReason
  - option:XF:usernameChangeTimeLimit
  - option:XF:usernameReuseTimeLimit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 28
---

These [options](../../concepts/board/options.md) are in the **User options** group. Administrators change them in the admin control panel at **Setup > Options > User options**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable 'Registered members' list {#enableMemberList}

If enabled, people will be able to browse an alphabetical list of users. This can have performance implications with a large number of users.

- **Option ID:** `enableMemberList`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Browse the members list](../../using/profiles/members-list.md)

## Members to list per-page {#membersPerPage}

Limit the number of members to show on each page of the registered member list, and online members list.

- **Option ID:** `membersPerPage`
- **Type:** A whole number, 5 or more
- **Default:** 20
- **Read more:** [Browse the members list](../../using/profiles/members-list.md)

## Online status timeout {#onlineStatusTimeout}

After a user interacts with the system (by clicking a link etc.) they will be considered 'online'. They will be considered to be offline if they do not interact with the system again within the time specified here.

- **Option ID:** `onlineStatusTimeout`
- **Type:** A whole number from 1 to 60, in minutes
- **Default:** 15 minutes
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [See who is online](../../using/profiles/whos-online.md)

## Enable Gravatar support {#gravatarEnable}

If enabled, your users may source their avatars from [Gravatar](https://www.gravatar.com). When a new user registers, XenForo will automatically search for a Gravatar associated with their email address. If disabled, this will not remove Gravatars from users that already have them.

- **Option ID:** `gravatarEnable`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Set your avatar](../../using/profiles/set-your-avatar.md)

## Enable dynamic default avatars {#dynamicAvatarEnable}

If enabled, an avatar will be dynamically created for users without a custom avatar. This will include a letter and a color based on their username. If disabled, all users without an avatar will receive a default placeholder.

- **Option ID:** `dynamicAvatarEnable`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Set your avatar](../../using/profiles/set-your-avatar.md)

## Enable trophies {#enableTrophies}

If enabled, your users can be awarded trophies (**Users > User customization > Trophies**) for completing certain actions or reaching certain milestones. If disabled, the user title ladder (**Users > User customization > User title ladder**) will no longer be able to use trophy points.

- **Option ID:** `enableTrophies`
- **Type:** On or off
- **Default:** On
- **Read more:** [Reaction score, trophies and points](../../using/profiles/reaction-score-trophies-and-points.md), [Create a trophy](../../running/members/profiles-and-trophies/create-a-trophy.md), [Trophies and trophy points](../../concepts/members/trophies.md)

## User title ladder field {#userTitleLadderField}

The user title ladder (**Users > User customization > User title ladder**) will use this field to determine how people move up the ladder.

- **Option ID:** `userTitleLadderField`
- **Type:** One of: Trophy points; Messages; Reaction score
- **Default:** Trophy points
- **Read more:** [Reaction score, trophies and points](../../using/profiles/reaction-score-trophies-and-points.md), [Edit the user title ladder](../../running/members/profiles-and-trophies/edit-the-user-title-ladder.md), [User titles](../../concepts/members/user-titles.md)

## Require reason for username changes {#usernameChangeRequireReason}

If enabled, the user will be required to provide a reason when requesting a username change.

- **Option ID:** `usernameChangeRequireReason`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Change your username](../../using/account/change-your-username.md)

## Minimum time between username changes {#usernameChangeTimeLimit}

Users will need to wait this number of days between username changes. If this is set to 0 users can change their username as frequently as they like.

- **Option ID:** `usernameChangeTimeLimit`
- **Type:** A whole number from 0 to 36500, in days
- **Default:** 30 days
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Change your username](../../using/account/change-your-username.md)

## Username reuse time limit {#usernameReuseTimeLimit}

This controls how long a user must wait before they are able to pick a username that was recently used by another user. Set this to 0 to disable this feature.

- **Option ID:** `usernameReuseTimeLimit`
- **Type:** A whole number from 0 to 36500, in days
- **Default:** 0 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**

## Disallowed custom titles {#disallowedCustomTitles}

Enter the words or phrases that are disallowed in custom user titles. All censored words are automatically disallowed. Place each word or phrase on separate lines.

- **Option ID:** `disallowedCustomTitles`
- **Type:** Text, on several lines
- **Default:** `admin`, `moderator`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**

## Use CAPTCHA for lost password form {#lostPasswordCaptcha}

To prevent robots flooding your lost password form, you may add CAPTCHA protection to it.

- **Option ID:** `lostPasswordCaptcha`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Reset a lost password](../../using/account/reset-your-password.md), [Set up CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md)

## Login limit method {#loginLimit}

If a user fails to log in 4 or more times in a 15 minute period, this method will be used to prevent brute force attacks.

- **Option ID:** `loginLimit`
- **Type:** One of: CAPTCHA; Lock out
- **Default:** Lock out
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Log in and stay logged in](../../using/account/log-in.md)

## User banners {#userBanners}

- **Option ID:** `userBanners`
- **Type:** Several settings
- **Default:** see below
- **Read more:** [Style a user group's names and banners](../../running/members/groups-and-permissions/style-a-user-group.md)

The default is:

- Show staff banner: On
- Allow banner stacking: On
- Show staff and group banner: Off
- Hide standard user title: Off

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Shared IPs check limit](./spam-management.md#sharedIpsCheckLimit)
- [Image optimization](./attachment.md#imageOptimization)
- [Username change recent limit](./logging.md#usernameChangeRecentLimit)
- [Minimum time between lost password requests](./system-and-performance.md#lostPasswordTimeLimit)
- [Allow guests to use the rich text editor](./system-and-performance.md#allowGuestRte)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Change your username](../../using/account/change-your-username.md)
- [Set your avatar](../../using/profiles/set-your-avatar.md)
- [Reaction score, trophies and points](../../using/profiles/reaction-score-trophies-and-points.md)
- [Browse the members list](../../using/profiles/members-list.md)
- [Edit the user title ladder](../../running/members/profiles-and-trophies/edit-the-user-title-ladder.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
