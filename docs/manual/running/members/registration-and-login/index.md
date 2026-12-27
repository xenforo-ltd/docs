---
title: Set up registration and logging in
description: Choose how people register and log in, including two-step verification and logging in with other services.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

People need an account to take part in most boards. The guides in this section are for administrators who want to decide who can register, what they must tell you, and how members prove who they are when they log in.

By default, a [board](../../../concepts/board/index.md) accepts registrations: anyone can sign up with a username, email address and password, and must confirm the email address. Members can also turn on [two-step verification](../../../concepts/members/two-step-verification.md), a second check after the password. You only need these guides to change that.

## Registration

- [Configure registration](./configure-registration.md): turn registration on or off, approve new members by hand, set a minimum age, and send a welcome message

If you're getting spam accounts, also [set up CAPTCHA](../../spam-and-safety/spam/set-up-captcha.md) (a test that tells people from bots) and [set up spam checks](../../spam-and-safety/spam/set-up-spam-checks.md).

## Two-step verification

- [Require two-step verification](./require-two-step-verification.md): make administrators, or chosen groups of members, use it
- [Configure two-step verification methods](./configure-two-step-verification-methods.md): change the order the methods are offered in

## Logging in with another service

A [connected account](../../../concepts/members/connected-accounts.md) lets someone register and log in with an account they already have elsewhere. None is set up by default. [Configure a connected account provider](./configure-a-connected-account-provider.md) covers the steps they share, including how to test one. Each service also has its own guide:

- [Apple](./log-in-with-apple.md)
- [Facebook](./log-in-with-facebook.md)
- [GitHub](./log-in-with-github.md)
- [Google](./log-in-with-google.md)
- [LinkedIn](./log-in-with-linkedin.md)
- [Microsoft](./log-in-with-microsoft.md)
- [X (Twitter)](./log-in-with-x.md)
- [Yahoo](./log-in-with-yahoo.md)
- [Another XenForo board](./log-in-with-xenforo.md)

## Related

- [Create a member account](../users/create-a-member.md): add someone yourself, even while registration is off
- [Register an account](../../../using/account/register.md): what a new member sees
- [You can't log in or stay logged in](../../../troubleshooting/access/cannot-stay-logged-in.md)
- [Two-step verification locks out an admin](../../../troubleshooting/access/admin-locked-out-two-step.md)
