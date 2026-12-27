---
title: Connected accounts
description: How members register and log in with an account from another site, and what XenForo stores about it.
type: explanation
covers:
  - concept:XF:connected-accounts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A connected account is an account on another site, such as Google or Facebook, that a member has linked to their account on your board. They can then log in with it instead of a password. No provider is on by default: an administrator sets up each one they want to offer.

XenForo supports Apple, Facebook, GitHub, Google, LinkedIn, Microsoft, X, Yahoo and other XenForo boards. For each one, you register your board with the provider and enter the details it gives you. See [Configure a connected account provider](../../running/members/registration-and-login/configure-a-connected-account-provider.md).

## Logging in and registering

Once a provider is set up, its button appears on the login and registration forms. Selecting it sends the person to the provider's own site to log in and agree to share their details, so your board never receives their password for that site. What happens when they come back depends on whether the account is already linked:

- **Linked to a member**: they're logged in as that member. If the member uses [two-step verification](./two-step-verification.md), XenForo still asks for the second step.
- **Not linked**: they can create an account on your board, linked from the start.
- **Not linked, but its email address belongs to a member of your board**: XenForo refuses, and asks them to log in to that member's account and link the two from there. An email address that matches isn't enough proof that both accounts belong to the same person.

Registering this way still follows your registration rules. Spam checks and manual approval apply, and so does [email confirmation](./user-states.md), unless the provider vouches for the address. Among the built-in providers, Apple does, and Google does for Gmail addresses and for organizations' addresses that it hosts. The others don't.

## Linking and unlinking

Members link and unlink accounts on the **Connected accounts** page of their account, which appears when at least one provider is set up. A member can link one account from each provider, and each of those can be linked to only one member of your board.

Someone who registered through a provider starts with no password on your board. If they unlink their only connected account before setting one, XenForo creates a password for them and emails them a link to choose their own. If you stop offering the provider they use, they need to [reset their password](../../using/account/reset-your-password.md) before they can log in, so warn those members first.

## What XenForo stores

For each linked account, XenForo stores:

- the account's ID at the provider, which is how it recognizes the account at the next login;
- an access token, a key the provider issues that lets your board read the account's basic details.

It uses the token to show the account's name or picture on the member's **Connected accounts** page, and to administrators on the **Extra** tab when they [edit the member](../../running/members/users/edit-a-member.md). Other members don't see which accounts someone has linked.

When someone registers, XenForo also copies what the provider shares into their new account: the email address and, from some providers, location, date of birth and picture. The picture becomes their avatar if they're allowed to have one. These are then ordinary account details, which don't change when the details at the provider do, and which stay after the account is unlinked. Unlinking deletes the stored ID and token.

## Related

- [Log in with a connected account](../../using/account/log-in-with-a-connected-account.md): the steps for a member
- [Set up login with another XenForo board](../../running/members/registration-and-login/log-in-with-xenforo.md)
- [Configure registration](../../running/members/registration-and-login/configure-registration.md)
- [User and page criteria](../board/criteria.md): target members who use a chosen provider
