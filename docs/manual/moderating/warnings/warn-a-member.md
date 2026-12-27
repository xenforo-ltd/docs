---
title: Warn a member from their profile
description: Issue a warning that is not tied to a piece of content.
type: how-to
covers:
  - mod-action:XF:warn-member
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [moderator](../concepts/moderators.md) can give a [warning](./index.md) to the member rather than for one thing they posted. Use it for a problem with the account itself, such as an offensive avatar, or for behavior across many posts. If one post is the problem, [warn the member for that content](./warn-for-content.md) instead, so that the warning links to it. You need the **Give users warnings directly** [permission](../../concepts/groups-and-permissions/permissions.md).

## Before you start

- You can't warn administrators or other moderators.
- Points can set off a penalty straight away, even a ban. Ask an administrator which totals do that on your board, and [check what the member already has](./view-warnings.md).

## Steps

1. Select the member's name or avatar, then their name on the card that appears, to [open their profile](../../using/profiles/view-a-profile.md).
2. At the top of the profile, open the **Moderator tools** menu and select **Warn**.
3. Under **Warning type**, select the type that fits, which fills in the rest of the form. If none fits, keep **Custom warning** and enter a title.
4. Change the **Warning points** and **Points expiry** if you need to. An administrator can fix these for a warning type, and then you can't change them.
5. In **Notes**, say what the member did, because the warning links only to their profile. The member isn't shown this.
6. Under **Member notification**, read the message if **Send a direct message to _name_** is selected. The types that come with XenForo are worded for a post: they refer to "your message" or "this message" and quote it, but here the quote is the member's name. Rewrite the message, or clear the option. See [Send a message with a warning](./send-a-message-with-a-warning.md).
7. Select **Warn** at the bottom of the form.

## Check that it worked

The warning is at the top of the list on the **Warnings** tab of the member's profile. You need the **View warning details** permission to see the tab.

## Undo the change

[Delete the warning](./expire-or-delete-a-warning.md). This takes the points away, but doesn't take back a message you sent.

## Related

- [Edit a member's profile](../members/edit-a-members-profile.md): remove an avatar or text that breaks the rules
- [Ban a member from their profile](../members/ban-a-member.md)
