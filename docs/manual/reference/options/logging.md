---
title: Logging options
description: The options under Setup > Options > Logging options, with what each one controls.
type: reference
covers:
  - option:XF:activityLogLength
  - option:XF:changeLogLength
  - option:XF:cookieConsentLogLength
  - option:XF:editHistory
  - option:XF:editLogDisplay
  - option:XF:errorLogLength
  - option:XF:ipLogCleanUp
  - option:XF:moderatorLogLength
  - option:XF:oEmbedLogLength
  - option:XF:oEmbedRequestReferrer
  - option:XF:trendingContentHalfLife
  - option:XF:trendingContentWeights
  - option:XF:usernameChangeRecentLimit
  - option:XF:viewCounts
replaces: []
verified: ""
sidebar_position: 13
---

These [options](../../concepts/board/options.md) are in the **Logging options** group. Administrators change them in the admin control panel at **Setup > Options > Logging options**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Moderator log length {#moderatorLogLength}

The number of days that moderator log records will be kept for. Use 0 to keep the records permanently.

- **Option ID:** `moderatorLogLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 0 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [View a thread's moderator actions](../../moderating/threads/moderator-log.md), [View the moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md), [Logs](../../concepts/system/logs.md)

## Change log length {#changeLogLength}

Content change log data will be kept for this many days. Use 0 to keep change log data indefinitely.

- **Option ID:** `changeLogLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 60 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [View the user change log](../../running/system/logs-and-maintenance/view-the-user-change-log.md), [Logs](../../concepts/system/logs.md)

## Activity log length {#activityLogLength}

The number of days that content activity log records will be kept. The content activity log records various activities (views, etc.) that have taken place for a piece of content on a given day. Use 0 to disable recording content activity.

- **Option ID:** `activityLogLength`
- **Type:** A whole number from 0 to 365, in days
- **Default:** 30 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Add an activity log handler](../../../devs/guides/discovery/log-content-activity.md)

## Trending content weights {#trendingContentWeights}

The trending content weights determine how much each metric counts towards the total score.

- **Option ID:** `trendingContentWeights`
- **Type:** Several settings
- **Default:** see below
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Add a trending content handler](../../../devs/guides/discovery/add-a-trending-content-handler.md), [Browse trending content](../../using/finding-content/trending-content.md)

The default is:

- View count: 1 point
- Reply count: 50 points
- Reaction count: 0 points
- Reaction score: 20 points
- Vote count: 0 points
- Vote score: 0 points

## Trending content half life {#trendingContentHalfLife}

The trending content half-life determines the point at which logged activity counts for half as much as it would today.

- **Option ID:** `trendingContentHalfLife`
- **Type:** A whole number, 0 or more, in days
- **Default:** 14 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Browse trending content](../../using/finding-content/trending-content.md)

## Content view counts {#viewCounts}

These options affect how views are counted for content, such as threads. They do not affect how views are counted for page nodes, attachments, or proxied images.

- **Option ID:** `viewCounts`
- **Type:** Several settings
- **Default:** Count views by guests: On; Count views by robots: Off
- **Read more:** [Read a thread list](../../using/forums/read-a-thread-list.md)

## Username change recent limit {#usernameChangeRecentLimit}

When a username is changed, the change will be indicated on the user's profile and the previous username will be visible until the change is no longer "recent" based on this option. Note that moderators will be able to see full username change histories. Users will be able to see their own full username change history. Set this to 0 to disable displaying username changes publicly.

- **Option ID:** `usernameChangeRecentLimit`
- **Type:** A whole number from 0 to 36500, in days
- **Default:** 30 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > User options**
- **Read more:** [View the username change log](../../running/system/logs-and-maintenance/view-the-username-change-log.md)

## Error log length {#errorLogLength}

The number of days that server error log records will be kept for. Use 0 to keep the records permanently.

- **Option ID:** `errorLogLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 30 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md), [Logs](../../concepts/system/logs.md)

## Cookie consent log length {#cookieConsentLogLength}

The number of days that cookie consent log records will be kept for. Use 0 to keep the records permanently.

- **Option ID:** `cookieConsentLogLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 90 days
- **Read more:** [Set up cookie consent](../../running/spam-and-safety/terms-and-privacy/set-up-cookie-consent.md), [View the cookie consent log](../../running/spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md)

## Enable edit log display after: {#editLogDisplay}

If enabled, any edit after the delay will cause a "last edited" message to be displayed at the end of the message.

- **Option ID:** `editLogDisplay`
- **Type:** On or off, with a whole number, 0 or more, in minutes
- **Default:** On; 5 minutes
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Edit a post silently](../../moderating/posts/silent-edits.md), [View and compare edit history](../../moderating/posts/edit-history.md), [Edit your post](../../using/posting/edit-your-post.md)

## Enable edit history tracking and prune after: {#editHistory}

If enabled, moderators will be able to see historical versions of messages and compare changes between them. Historical data will be pruned after the specified number of days. Use 0 to keep the history forever.

- **Option ID:** `editHistory`
- **Type:** On or off, with a whole number, 0 or more, in days
- **Default:** On; 60 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Revert content to an earlier version](../../moderating/posts/revert-an-edit.md), [Revert a member's message edits](../../running/members/users/revert-a-members-message-edits.md), [View and compare edit history](../../moderating/posts/edit-history.md)

## Delete IP usage data after: {#ipLogCleanUp}

Old IP logs are rarely useful and simply take up space. They can be pruned after a specified amount of time if desired.

- **Option ID:** `ipLogCleanUp`
- **Type:** On or off, with a whole number, 1 or more, in days
- **Default:** On; 365 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [List a member's IP addresses](../../moderating/members/member-ip-addresses.md), [See the IP address used to post content](../../moderating/members/content-ip-address.md), [Find members by IP address](../../running/members/users/find-members-by-ip-address.md)

## oEmbed media log length {#oEmbedLogLength}

Controls how long oEmbed logs are retained after the most recent request for the referenced oEmbed data. Logs are only removed if the oEmbed data has expired and been pruned. Set this to 0 to disable log pruning.

- **Option ID:** `oEmbedLogLength`
- **Type:** A whole number, 0 or more
- **Default:** 90
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Media embedding**
- **Read more:** [View the oEmbed log](../../running/system/logs-and-maintenance/view-the-oembed-log.md)

## Log oEmbed request referrers for x days: {#oEmbedRequestReferrer}

If enabled, whenever oEmbed data is accessed, referrer information will be maintained. This can be viewed in the logs to determine where the embedded media has been mentioned. Use 0 to keep the referrer data forever.

- **Option ID:** `oEmbedRequestReferrer`
- **Type:** On or off, with a whole number, 0 or more, in days
- **Default:** On; 60 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Media embedding**

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Image and link proxy log length](./image-and-link-proxy.md#imageLinkProxyLogLength)
- [Log image and link proxy referrers for x days:](./image-and-link-proxy.md#imageLinkProxyReferrer)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Logs](../../concepts/system/logs.md)
- [View and compare edit history](../../moderating/posts/edit-history.md)
- [Browse trending content](../../using/finding-content/trending-content.md)
- [Find members by IP address](../../running/members/users/find-members-by-ip-address.md)
- [Revert a member's message edits](../../running/members/users/revert-a-members-message-edits.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
