---
title: User discouragement and discipline options
description: The options under Setup > Options > User discouragement and discipline, with what each one controls.
type: reference
covers:
  - option:XF:addBanUserGroup
  - option:XF:discourageBlankChance
  - option:XF:discourageDelay
  - option:XF:discourageFloodMultiplier
  - option:XF:discourageRedirectChance
  - option:XF:discourageRedirectUrl
  - option:XF:discourageSearchChance
  - option:XF:preventDiscouragedRegistration
  - option:XF:reportIntoForumId
replaces: []
verified: ""
sidebar_position: 27
---

These [options](../../concepts/board/options.md) are in the **User discouragement and discipline** group. Administrators change them in the admin control panel at **Setup > Options > User discouragement and discipline**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Loading delay {#discourageDelay}

Discouraged users will be subjected to a page loading delay of a random period between the two values provided here.

- **Option ID:** `discourageDelay`
- **Type:** Its own control, saved as several values
- **Default:** `min`: `5`; `max`: `20`
- **Read more:** [Discourage a member](../../running/spam-and-safety/bans-and-warnings/discourage-a-member.md), [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md), [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md)

## Blank page chance {#discourageBlankChance}

You may present discouraged users with a blank page from time to time. Enter the percentage chance of this happening.

- **Option ID:** `discourageBlankChance`
- **Type:** A whole number from 0 to 100, as a percentage
- **Default:** 15%
- **Read more:** [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md), [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md)

## Flood time multiplier {#discourageFloodMultiplier}

The standard minimum time between messages can be multiplied to make discouraged users wait longer between posting. Enter a multiplier here.

- **Option ID:** `discourageFloodMultiplier`
- **Type:** A whole number, 1 or more
- **Default:** 10
- **Read more:** [Discourage a member](../../running/spam-and-safety/bans-and-warnings/discourage-a-member.md)

## Search disabled chance {#discourageSearchChance}

When discouraged users attempt to search, this option defines the percentage chance that they will find it disabled. (0 = never, 100 = always)

- **Option ID:** `discourageSearchChance`
- **Type:** A whole number from 0 to 100, as a percentage
- **Default:** 40%
- **Read more:** [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md)

## Redirection chance {#discourageRedirectChance}

Enter the percentage chance that a discouraged user will be redirected to the redirection page.

- **Option ID:** `discourageRedirectChance`
- **Type:** A whole number from 0 to 100, as a percentage
- **Default:** 15%
- **Read more:** [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md), [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md)

## Redirection page URL {#discourageRedirectUrl}

You may randomly redirect discouraged users to a different page. Leave this blank to redirect to the forum home page.

- **Option ID:** `discourageRedirectUrl`
- **Type:** Text
- **Default:** Empty

## Prevent discouraged IP addresses from registering {#preventDiscouragedRegistration}

You may prevent any visitors browsing from discouraged IP addresses from registering new accounts. They will be informed that registration is currently disabled.

- **Option ID:** `preventDiscouragedRegistration`
- **Type:** Its own control, saved as on or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User registration**
- **Read more:** [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md)

## Add user group on ban {#addBanUserGroup}

When a user is banned, they can be added to a specific user group while the ban is active. This allows overrides to their user group styling, for example.

- **Option ID:** `addBanUserGroup`
- **Type:** Its own control, saved as a whole number
- **Default:** 0
- **Read more:** [Ban a member from their profile](../../moderating/members/ban-a-member.md), [Ban a member in the control panel](../../running/spam-and-safety/bans-and-warnings/ban-a-member.md)

## Send reports into forum {#reportIntoForumId}

If a forum is selected here, the report center will be disabled and a thread will be posted whenever content is reported.

- **Option ID:** `reportIntoForumId`
- **Type:** Its own control, saved as a whole number
- **Default:** 0
- **Read more:** [Use the staff bar](../../moderating/basics/staff-bar.md), [Find and review reports](../../moderating/reports/review-reports.md), [Handle reports as threads in a forum](../../moderating/reports/reports-in-a-forum.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Discourage an IP address](../../running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md)
- [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md)
- [Discourage a member](../../running/spam-and-safety/bans-and-warnings/discourage-a-member.md)
- [Ban a member in the control panel](../../running/spam-and-safety/bans-and-warnings/ban-a-member.md)
- [Use the staff bar](../../moderating/basics/staff-bar.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
