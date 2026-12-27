---
title: Criteria
description: Each user and page criterion XenForo offers, and what it matches.
type: reference
covers:
  - criteria:XF:page.after
  - criteria:XF:page.before
  - criteria:XF:page.controller
  - criteria:XF:page.nodes
  - criteria:XF:page.style
  - criteria:XF:page.tab
  - criteria:XF:page.template
  - criteria:XF:page.view
  - criteria:XF:user.activity_summary_disabled
  - criteria:XF:user.activity_summary_enabled
  - criteria:XF:user.birthday
  - criteria:XF:user.connected_accounts
  - criteria:XF:user.email_search
  - criteria:XF:user.has_avatar
  - criteria:XF:user.has_highdpi_avatar
  - criteria:XF:user.inactive_days
  - criteria:XF:user.is_admin
  - criteria:XF:user.is_banned
  - criteria:XF:user.is_guest
  - criteria:XF:user.is_logged_in
  - criteria:XF:user.is_moderator
  - criteria:XF:user.language
  - criteria:XF:user.messages_maximum
  - criteria:XF:user.messages_posted
  - criteria:XF:user.no_avatar
  - criteria:XF:user.no_highdpi_avatar
  - criteria:XF:user.not_user_groups
  - criteria:XF:user.questions_solved_max
  - criteria:XF:user.questions_solved_min
  - criteria:XF:user.reaction_ratio
  - criteria:XF:user.reaction_score
  - criteria:XF:user.registered_days
  - criteria:XF:user.trophy_points
  - criteria:XF:user.user_groups
  - criteria:XF:user.user_id
  - criteria:XF:user.user_state
  - criteria:XF:user.username
  - criteria:XF:user.username_search
  - criteria:XF:user.with_tfa
  - criteria:XF:user.without_tfa
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Criteria](../concepts/board/criteria.md) decide which members, or which pages, something applies to. Administrators choose them in the admin control panel when they edit a notice (**Communication > Notices**), a trophy (**Users > User customization > Trophies**) or a user group promotion (**Groups & permissions > User group promotions**). Only notices have page criteria. Your custom user fields have criteria too, which this list doesn't include. The rule is the name XenForo stores the criterion under.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## User criteria

| Criterion | Rule | Read more |
| --- | --- | --- |
| User has activity summary emails disabled | `activity_summary_disabled` | [Set up the activity summary email](../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) |
| User has activity summary emails enabled | `activity_summary_enabled` | [Set up the activity summary email](../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) |
| User's birthday is today | `birthday` | |
| User is associated with any of the selected connected account providers: | `connected_accounts` | [Configure a connected account provider](../running/members/registration-and-login/configure-a-connected-account-provider.md) |
| User's email address contains: | `email_search` | |
| User has an avatar | `has_avatar` | |
| User has a high-resolution (retina) avatar | `has_highdpi_avatar` | |
| User has not visited for at least X days: | `inactive_days` | |
| User is an administrator | `is_admin` | |
| User is banned | `is_banned` | [User states](../concepts/members/user-states.md) |
| User is a guest | `is_guest` | |
| User is logged in | `is_logged_in` | |
| User is a moderator | `is_moderator` | |
| User is browsing with the following language: | `language` | |
| User has posted no more than X messages: | `messages_maximum` | |
| User has posted at least X messages: | `messages_posted` | [User and page criteria](../concepts/board/criteria.md), [Promote members automatically](../running/members/groups-and-permissions/promote-members-automatically.md) |
| User has no avatar | `no_avatar` | |
| User has no high-resolution (retina) avatar | `no_highdpi_avatar` | |
| User is NOT a member of any of the selected user groups: | `not_user_groups` | |
| User has solved no more than X questions: | `questions_solved_max` | |
| User has solved at least X questions: | `questions_solved_min` | [Question forums](../concepts/forums/question-forums.md) |
| User reaction score to messages ratio is at least: | `reaction_ratio` | [Reactions and reaction score](../concepts/content/reactions.md) |
| User has received a reaction score of at least X: | `reaction_score` | [Reactions and reaction score](../concepts/content/reactions.md), [Promote members automatically](../running/members/groups-and-permissions/promote-members-automatically.md) |
| User has been registered for at least X days: | `registered_days` | [Promote members automatically](../running/members/groups-and-permissions/promote-members-automatically.md) |
| User has at least X trophy points: | `trophy_points` | [Trophies and trophy points](../concepts/members/trophies.md) |
| User is a member of any of the selected user groups: | `user_groups` | [User and page criteria](../concepts/board/criteria.md) |
| User ID matches expression: | `user_id` | |
| User state is: | `user_state` | [User states](../concepts/members/user-states.md) |
| Username is: | `username` | |
| Username contains: | `username_search` | |
| User has enabled two-step verification | `with_tfa` | [Two-step verification](../concepts/members/two-step-verification.md) |
| User has not enabled two-step verification | `without_tfa` | [Two-step verification](../concepts/members/two-step-verification.md) |

## Page criteria

| Criterion | Rule | Read more |
| --- | --- | --- |
| Current date and time is after: | `after` | |
| Current date and time is before: | `before` | |
| Controller and action is: | `controller` | [User and page criteria](../concepts/board/criteria.md) |
| Page is within nodes: | `nodes` | [User and page criteria](../concepts/board/criteria.md) |
| User is browsing with the following style: | `style` | |
| Selected navigation tab is: | `tab` | |
| Content template is: | `template` | |
| View class is: | `view` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [User and page criteria](../concepts/board/criteria.md)
- [Promote members automatically](../running/members/groups-and-permissions/promote-members-automatically.md)
- [Set up the activity summary email](../running/communication-and-seo/communication/set-up-the-activity-summary-email.md)
- [Reactions and reaction score](../concepts/content/reactions.md)
- [User states](../concepts/members/user-states.md)
- [Two-step verification](../concepts/members/two-step-verification.md)
- [Reference](./index.md)
