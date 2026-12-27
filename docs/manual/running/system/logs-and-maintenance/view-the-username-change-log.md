---
title: View the username change log
description: See members' username changes with the reasons given, and hide a change so other members can't see the previous name.
type: how-to
covers:
  - acp-task:XF:view-the-username-change-log
  - acp-navigation:XF:usernameChangeLog
  - route:XF:admin:logs/username-change
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

The username change log lists every change of username on your board, including requests that are waiting for approval or were rejected. Look here to find out who used to have a name, or to hide a change that a member wants kept private. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

After a change, other members can see the previous name on the member's profile for 30 days by default. Hiding the change removes it from there.

## Steps

Find a change to see its details, and hide it if you need to.

### Find a change

1. In the admin control panel, go to **Logs > Users > Username change log**. The newest changes come first.
2. Find the change by its **Old username** or **New username**. The page has no filter, so on a busy board, [search the logs](./search-the-logs.md) for either name.
3. Select **View** to see the member's current username, the reason they gave, and who approved, rejected or made the change.

**Change state** says what happened:

| State | What it means |
| --- | --- |
| **Approved** | The name was changed. This includes changes that didn't need approval. |
| **Awaiting approval** | The member has asked for the name, and [someone must decide](../../../moderating/approvals/approve-username-changes.md). |
| **Rejected** | The request was turned down. |

### Hide a change from other members

1. Find the change in the log.
2. Turn off the switch on its row. Its label, **Toggle visibility**, appears when you point to it. The change saves straight away.

Hiding a change doesn't remove it from the log. The member can still see it in their own history, and so can anyone with the **Bypass user privacy** [permission](../../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../../../moderating/concepts/moderators.md).

## Check that it worked

Open the member's profile as someone other than that member, without the **Bypass user privacy** permission. The **Username changed** icon (a clock) beside their name is gone. If it's still there, select it: the member has another recent change that isn't hidden.

## Undo the change

Turn the switch back on. Other members can see the previous name again until the change is too old to show.

## Change how long previous names are shown

Go to **Setup > Options > Logging options** and set **Username change recent limit** to a number of days, or to 0 to never show previous names to other members. This needs the **Manage options** permission, and the option appears only when you [show advanced options](../admin-control-panel/show-advanced-options.md).

The log itself isn't affected. It keeps every change until the member's account is deleted.

## Related

- [See a member's previous usernames](../../../moderating/members/username-history.md): what moderators see on a profile
- [Edit a member](../../members/users/edit-a-member.md): change a username yourself, and hide the change as you do it
- [Change your username](../../../using/account/change-your-username.md): how members do it
