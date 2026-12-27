---
title: General permissions
description: The permissions in the General permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:avatar.allowed
  - permission:XF:general.bypassFloodCheck
  - permission:XF:general.bypassNofollowLinks
  - permission:XF:general.bypassSpamCheck
  - permission:XF:general.bypassUserTagLimit
  - permission:XF:general.changeUsername
  - permission:XF:general.changeUsernameNoApproval
  - permission:XF:general.createTag
  - permission:XF:general.editCustomTitle
  - permission:XF:general.editProfile
  - permission:XF:general.maxMentionedUsers
  - permission:XF:general.report
  - permission:XF:general.requireTfa
  - permission:XF:general.search
  - permission:XF:general.submitWithoutApproval
  - permission:XF:general.useContactForm
  - permission:XF:general.usePush
  - permission:XF:general.view
  - permission:XF:general.viewMemberList
  - permission:XF:general.viewNode
  - permission:XF:general.viewProfile
  - permission:XF:profileBanner.allowed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **General permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View | Yes, No or Never | `general.view` | |
| View node | Yes, No or Never | `general.viewNode` | [Read the forum list](../../using/forums/read-the-forum-list.md), [Make a forum private](../../running/members/groups-and-permissions/make-a-forum-private.md) |
| View member lists | Yes, No or Never | `general.viewMemberList` | [Browse the members list](../../using/profiles/members-list.md) |
| View member profiles | Yes, No or Never | `general.viewProfile` | [View a member's profile](../../using/profiles/view-a-profile.md) |
| Use push notifications | Yes, No or Never | `general.usePush` | [Get push notifications on your device](../../using/notifications/push-notifications.md), [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md) |
| Maximum mention alerts | Unlimited or a number | `general.maxMentionedUsers` | [Mention a member](../../using/editor/mention-a-member.md) |
| Search | Yes, No or Never | `general.search` | [Search the board](../../using/finding-content/search-the-board.md), [Search and the search index](../../concepts/system/search.md) |
| Create new content tag | Yes, No or Never | `general.createTag` | [Tag a thread](../../using/posting/tag-a-thread.md), [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md) |
| Bypass user content tag limit | Yes, No or Never | `general.bypassUserTagLimit` | |
| Upload an avatar | Yes, No or Never | `avatar.allowed` | [Set your avatar](../../using/profiles/set-your-avatar.md) |
| Upload a profile banner | Yes, No or Never | `profileBanner.allowed` | [Set your profile banner](../../using/profiles/set-your-profile-banner.md) |
| Edit profile | Yes, No or Never | `general.editProfile` | [Edit your account details](../../using/profiles/edit-your-account-details.md) |
| Edit custom title | Yes, No or Never | `general.editCustomTitle` | [Edit your account details](../../using/profiles/edit-your-account-details.md), [User titles](../../concepts/members/user-titles.md) |
| Require two-step verification | Yes, No or Never | `general.requireTfa` | [Set up two-step verification](../../using/account/two-step-verification.md), [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md) |
| Change username | Yes, No or Never | `general.changeUsername` | [Change your username](../../using/account/change-your-username.md) |
| Change username without approval | Yes, No or Never | `general.changeUsernameNoApproval` | [Change your username](../../using/account/change-your-username.md) |
| Submit content without approval | Yes, No or Never | `general.submitWithoutApproval` | [Content awaiting approval](../../using/posting/content-awaiting-approval.md), [Require approval for posts in a forum](../../running/forums-and-content/nodes/require-approval-in-a-forum.md) |
| Bypass flood check | Yes, No or Never | `general.bypassFloodCheck` | [You can't post or reply](../../using/posting/cant-post-or-reply.md) |
| Bypass spam check | Yes, No or Never | `general.bypassSpamCheck` | [Content awaiting approval](../../using/posting/content-awaiting-approval.md), [Set up spam checks](../../running/spam-and-safety/spam/set-up-spam-checks.md) |
| Bypass "nofollow" in submitted content links | Yes, No or Never | `general.bypassNofollowLinks` | |
| Report content | Yes, No or Never | `general.report` | [Reports](../../moderating/reports/index.md), [Report content or a member](../../using/posting/report-content.md) |
| Use contact form | Yes, No or Never | `general.useContactForm` | [Contact the board](../../using/getting-around/contact-the-board.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Change your username](../../using/account/change-your-username.md)
- [Edit your account details](../../using/profiles/edit-your-account-details.md)
- [Content awaiting approval](../../using/posting/content-awaiting-approval.md)
- [Require approval for posts in a forum](../../running/forums-and-content/nodes/require-approval-in-a-forum.md)
- [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
