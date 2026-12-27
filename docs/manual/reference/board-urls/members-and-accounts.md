---
title: Member and account URLs
description: The URLs of the board's account, login, profile and message pages.
type: reference
covers:
  - route:XF:public:account
  - route:XF:public:account-confirmation
  - route:XF:public:account/connected-accounts
  - route:XF:public:account/passkeys
  - route:XF:public:account/two-step
  - route:XF:public:conversations
  - route:XF:public:conversations/messages
  - route:XF:public:direct-messages
  - route:XF:public:direct-messages/replies
  - route:XF:public:email-stop
  - route:XF:public:login
  - route:XF:public:logout
  - route:XF:public:lost-password
  - route:XF:public:members
  - route:XF:public:members/followers
  - route:XF:public:members/following
  - route:XF:public:members/list
  - route:XF:public:oauth2
  - route:XF:public:online
  - route:XF:public:profile-posts
  - route:XF:public:profile-posts/comments
  - route:XF:public:purchase
  - route:XF:public:register
  - route:XF:public:register/connected-accounts
  - route:XF:public:security-lock
  - route:XF:public:warnings
  - route:XF:public:watched
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

This list has every route of the public side of your board for members, accounts and messages, for administrators who write route filters, menu links or redirects. It includes a few that only answer requests from XenForo's own pages. The URLs start from your board's own URL. Replace each part in angle brackets with the value it names, such as the title or ID of a thread. Many pages have an action after that, such as `threads/<title>.<thread_id>/reply`. Without [friendly URLs](../../installing/server/set-up-friendly-urls.md), `index.php?` comes before the route, and XenForo leaves titles out when [Include content title in URLs](../options/basic.md#includeTitleInUrls) is off.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Route | URL | Read more |
| --- | --- | --- |
| `account` | `account/` | |
| `account-confirmation` | `account-confirmation/<username>.<user_id>/` | |
| `account/applications` | `account/applications/<client_id>/` | [Authorize and revoke applications](../../using/account/authorized-applications.md) |
| `account/connected-accounts` | `account/connected-accounts/<provider_id>/` | |
| `account/passkeys` | `account/passkeys/<passkey_id>/` | |
| `account/two-step` | `account/two-step/<provider_id>/` | |
| `conversations` | `conversations/<title>.<conversation_id>/` | |
| `conversations/messages` | `conversations/messages/<message_id>/` | |
| `direct-messages` | `direct-messages/<title>.<conversation_id>/` | |
| `direct-messages/replies` | `direct-messages/replies/<message_id>/` | |
| `email-stop` | `email-stop/<user_id>/` | |
| `login` | `login/` | |
| `logout` | `logout/` | |
| `lost-password` | `lost-password/<username>.<user_id>/` | |
| `members` | `members/<username>.<user_id>/` | |
| `members/followers` | `members/<username>.<user_id>/followers/` | |
| `members/following` | `members/<username>.<user_id>/following/` | |
| `members/list` | `members/list/` | |
| `oauth2` | `oauth2/` | |
| `online` | `online/` | |
| `profile-posts` | `profile-posts/<profile_post_id>/` | |
| `profile-posts/comments` | `profile-posts/comments/<profile_post_comment_id>/` | |
| `purchase` | `purchase/<purchasable_type_id>/` | |
| `register` | `register/` | |
| `register/connected-accounts` | `register/connected-accounts/<provider_id>/` | |
| `security-lock` | `security-lock/<user_id>/` | |
| `warnings` | `warnings/<warning_id>/` | |
| `watched` | `watched/` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md)
- [Board URLs](./index.md)
