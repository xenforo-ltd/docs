---
title: Users and logging in
description: Add two-step verification and connected account providers, guest actions and member stats.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo handles registration and logging in itself, and leaves places where an [add-on](../../../manual/concepts/board/add-ons.md) can join in. This section is for add-on developers who want to add a way to prove who a member is, let guests (visitors who aren't logged in) take part before they have an account, or put members on the members page.

## Logging in

Two kinds of provider add something to the login form:

| Provider | What it does | Example |
| --- | --- | --- |
| [Two-step verification](../../../manual/concepts/members/two-step-verification.md) provider | Asks for a second proof after the password | A code sent by text message |
| [Connected account](../../../manual/concepts/members/connected-accounts.md) provider | Replaces the password with an account on another site | Your company's own login service |

They combine: a member who logs in with a connected account is still asked for their second step.

Each provider is a class, plus a row in a database table that names it. No page in the admin control panel creates that row, and XenForo doesn't export it with your add-on's data. Your [Setup class](../add-ons/write-a-setup-class.md) has to add it, and remove it when the add-on is uninstalled. Disabling your add-on doesn't remove the row, so members can still use the provider.

- [Add a two-step verification provider](./add-a-two-step-verification-provider.md)
- [Add a connected account provider](./add-a-connected-account-provider.md)

## Guests who haven't registered yet

A board can let guests write a post first and register afterward. XenForo keeps what they wrote, and posts it once the account is ready. A handler gives your add-on's content the same behavior.

- [Support actions before registration](./support-guest-actions.md)

## The members page

The members page shows lists such as **Most messages**. Your add-on can ship one of its own, ordered by something that only your add-on counts.

- [Add a member statistic to your add-on](./add-a-member-stat.md)

## Related

- [Handle user renames and deletions](../extending/handle-user-changes.md): keep your own tables right when a member is renamed, merged or deleted
- [Extend an entity](../extending/extend-an-entity.md): store something of your own for each member
- [The visitor and acting as another user](../../concepts/architecture/visitor.md)
- [Add a password authentication scheme](../importers/add-an-authentication-scheme.md): accept passwords from other forum software
