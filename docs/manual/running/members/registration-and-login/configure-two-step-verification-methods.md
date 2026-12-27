---
title: Configure two-step verification methods
description: Change the order in which members are offered passkeys, app codes, email codes and backup codes at the second login step.
type: how-to
covers:
  - acp-task:XF:configure-two-step-verification-methods
  - acp-navigation:XF:twoStepProviders
  - route:XF:admin:two-step
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

[Two-step verification](../../../concepts/members/two-step-verification.md) asks for a second proof of identity after the password, such as a code from a phone app. XenForo calls each kind of proof a provider. As an administrator, you can change the order they're offered in: members see them in that order on their own **Two-step verification** page, and at login XenForo opens the first one that the member has set up. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

You can't turn a method off. Every method under **Active providers** is available to all members.

## Steps

1. In the admin control panel, go to **Setup > Service providers > Two-step verification**.

2. Select the method you want to move. A message says that only a limited number of fields can be edited, which is normal.

3. Change **Display order**. Lower numbers come first. The methods start with these numbers:

   | Method | Display order |
   | --- | --- |
   | **Passkeys** | 3 |
   | **Verification via Authy app** | 5 |
   | **Verification code via app** | 10 |
   | **Email confirmation** | 900 |
   | **Backup codes** | 1000 |

4. Select **Save**.

Keep **Email confirmation** and **Backup codes** near the end. Email is the weakest method, and backup codes are for emergencies.

### The Authy method

**Verification via Authy app** is under **Inactive providers** until you enter an **Authy API key** on its page. XenForo marks this method as deprecated, which means it may be removed or stop working, so don't set it up on a board that doesn't already use it. For codes from an app, members can use **Verification code via app** instead, which needs no setup from you.

:::warning
If your board uses Authy, ask members to set up another method before you remove the key. Once the key is removed, members who had only Authy and backup codes log in with their password alone.
:::

## Check that it worked

The list under **Active providers** is in the new order.

## Undo the change

Enter the original numbers from the table and save.

## Related

- [Require two-step verification](./require-two-step-verification.md)
- [Set up two-step verification](../../../using/account/two-step-verification.md): the steps for a member
- [Turn off two-step for a member](../users/turn-off-two-step-verification.md)
- [Add a two-step verification provider](../../../../devs/guides/users/add-a-two-step-verification-provider.md): for add-on developers
