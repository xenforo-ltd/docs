---
title: User registration options
description: The options under Setup > Options > User registration, with what each one controls.
type: reference
covers:
  - option:XF:preRegAction
  - option:XF:registrationDefaults
  - option:XF:registrationSetup
  - option:XF:registrationWelcome
  - option:XF:usernameLength
  - option:XF:usernameValidation
replaces: []
verified: ""
sidebar_position: 29
---

These [options](../../concepts/board/options.md) are in the **User registration** group. Administrators change them in the admin control panel at **Setup > Options > User registration**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Registration setup {#registrationSetup}

These basic options set the foundation for new registrations to your forum.

- **Option ID:** `registrationSetup`
- **Type:** Its own control, saved as several values
- **Default:** On; `emailConfirmation`: `1`; `requireDob`: `0`; `minimumAge`: `13`
- **Read more:** [Register an account](../../using/account/register.md), [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## Writing before registering setup {#preRegAction}

If enabled, guests will be able to write supported content but asked to register before it is submitted and publicly viewable. In most circumstances, the permissions should be inherited from the group or groups that a newly registered user would be placed into. By default, this is the "Registered" group.

- **Option ID:** `preRegAction`
- **Type:** Its own control, saved as several values
- **Default:** Off; `userGroups`: `[2]`
- **Read more:** [Post before registering](../../using/account/post-before-registering.md), [Support actions before registration](../../../devs/guides/users/support-guest-actions.md), [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## New user welcome {#registrationWelcome}

- **Option ID:** `registrationWelcome`
- **Type:** Its own control, saved as several values
- **Default:** Empty
- **Read more:** [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## Default registration values {#registrationDefaults}

In order to keep the registration form short, many preferences are not shown. This option allows you to set the default values for newly registered users.

- **Option ID:** `registrationDefaults`
- **Type:** Its own control, saved as several values
- **Default:** `visible`: `1`; `activity_visible`: `1`; `content_show_signature`: `1`; `show_dob_date`: `1`; `show_dob_year`: `0`; `receive_admin_email`: `0`; `email_on_conversation`: `1`; `push_on_conversation`: `1`; `creation_watch_state`: `watch_email`; `interaction_watch_state`: `watch_email`; `allow_view_profile`: `everyone`; `allow_post_profile`: `members`; `allow_receive_news_feed`: `everyone`; `allow_send_personal_conversation`: `members`; `allow_view_identities`: `everyone`
- **Read more:** [Register an account](../../using/account/register.md), [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## Username length limit {#usernameLength}

This controls the minimum and maximum length of usernames. Use 0 to disable a limit. Usernames may never be longer than 50 characters.

- **Option ID:** `usernameLength`
- **Type:** Its own control, saved as several values
- **Default:** `min`: `3`; `max`: `25`
- **Read more:** [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## Username validation {#usernameValidation}

- **Option ID:** `usernameValidation`
- **Type:** Its own control, saved as several values
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Configure registration](../../running/members/registration-and-login/configure-registration.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Enable dynamic default avatars](./user.md#dynamicAvatarEnable)
- [Enable Gravatar support](./user.md#gravatarEnable)
- [Guests' time zone](./basic.md#guestTimeZone)
- [Minimum time between username changes](./user.md#usernameChangeTimeLimit)
- [Username reuse time limit](./user.md#usernameReuseTimeLimit)
- [Disallowed custom titles](./user.md#disallowedCustomTitles)
- [Enable CAPTCHA for guests](./basic.md#captcha)
- [Stop Forum Spam](./spam-management.md#stopForumSpam)
- [DNS Blacklist & Project Honey Pot](./spam-management.md#registrationCheckDnsBl)
- [Registration timer](./spam-management.md#registrationTimer)
- [Manually approve registration if user shares IP used by a banned or rejected user in last:](./spam-management.md#approveSharedBannedRejectedIp)
- [Prevent discouraged IP addresses from registering](./user-discouragement-and-discipline.md#preventDiscouragedRegistration)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Configure registration](../../running/members/registration-and-login/configure-registration.md)
- [Register an account](../../using/account/register.md)
- [Post before registering](../../using/account/post-before-registering.md)
- [Support actions before registration](../../../devs/guides/users/support-guest-actions.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
