---
title: Edit a member
description: Change a member's username, email, user groups, user state, profile, preferences and privacy settings.
type: how-to
covers:
  - acp-task:XF:edit-a-user
replaces:
  - /manual/users/user-profile
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can change almost anything on a member's account from the admin control panel: their username, email address, [user groups](../../../concepts/groups-and-permissions/user-groups.md), profile, preferences and privacy settings. Do this when a member can't make the change themselves, or when you need to control what the account can do. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Only a super administrator can edit another super administrator, and has to enter their own password in **Your password** at the top of the form.
- XenForo doesn't tell the member what you changed. If you change their username or email address, let them know, because they log in with one of them.

## Steps

1. In the admin control panel, [find the member](./find-a-member.md) and open their account. The **User details** tab opens.
2. Change the fields you need. [What you can change](#what-you-can-change) says what they do.
3. Select **Save**.

### What you can change

These fields are at the top of the **User details** tab:

- **Username**: XenForo also updates the name on the member's existing posts, but not where other people have quoted or mentioned the old one. Select **Do not display username change publicly (if changed)** to keep the change out of the list of previous usernames that other members can see.
- **Email**: the new address works straight away. XenForo doesn't ask the member to confirm it, so check it for mistakes.
- **Password**: see [Change a member's password](./change-a-members-password.md).
- **Two-step verification**: see [Turn off two-step for a member](./turn-off-two-step-verification.md).
- **User group** and **Secondary user groups**: the groups that decide what the member can do. Leave **User group** as **Registered** and add others as secondary groups. Some secondary groups may come from a [promotion](../../../concepts/groups-and-permissions/user-group-promotions.md), a [paid upgrade](../../../concepts/members/user-upgrades-and-payments.md) or a staff role. If you clear one of those, the member loses the group even though the promotion, upgrade or role continues.
- **Display user as staff**: lists the member publicly as staff. It doesn't give them any permissions. To do that, [add them as an administrator or moderator](../staff/index.md).
- **User state**: whether the account is in full use, waiting or closed. See [User states](../../../concepts/members/user-states.md).
- **Security lock**: makes the member choose a new password. See [Account security locks](../../../concepts/members/security-locks.md).
- **Discouraged**: makes the board slow and unreliable for this member. See [Discourage a member](../../spam-and-safety/bans-and-warnings/discourage-a-member.md).

Below them are these sections:

| Section | What it holds |
| --- | --- |
| **Personal details** | Date of birth, location, website and the text about the member |
| **Profile info** | [Custom title](../../../concepts/members/user-titles.md), signature, and the counts of messages, [reaction](../../../concepts/content/reactions.md) score and [trophy points](../../../concepts/members/trophies.md) |
| **Additional contact** | [Custom user fields](../profiles-and-trophies/add-a-custom-user-field.md) for contact details, if your board has any |
| **Preferences** | Style, language, time zone, and which emails the member gets |
| **Privacy** | Who can see the member's profile and activity, and who can contact them |

The preferences and privacy settings are the member's own choices, so ask before you change them.

Two other tabs also help you look after the account. **Extra** shows the member's active [upgrades](../../../concepts/members/user-upgrades-and-payments.md), [connected accounts](../../../concepts/members/connected-accounts.md) and [authorized applications](./revoke-a-members-authorized-applications.md). **Permissions** [sets permissions for this member alone](../groups-and-permissions/set-permissions-for-one-member.md).

## Check that it worked

The **Search for users** page opens with **Changes saved** at the top. Below that message is a link made of **Edit**, the member's name and **again**. Select it to open the account again. The **Change log** tab lists what you changed, with the old and new values.

## Undo the change

Copy the old value from the **Change log** tab back into the form, then save. XenForo keeps most entries for [60 days by default](../../../reference/options/logging.md). The log doesn't record changes to **Style**, **Language**, **Messages**, **Reaction score** or **Trophy points**. Note those before you change them. An old password can't be brought back.

## Related

- [Change a member's avatar or banner](./change-a-members-avatar-or-banner.md)
- [Batch update members](./batch-update-members.md): make the same change to many accounts
- [Edit a member's profile](../../../moderating/members/edit-a-members-profile.md): what moderators can change from the board
- [View the user change log](../../system/logs-and-maintenance/view-the-user-change-log.md): changes to every account
