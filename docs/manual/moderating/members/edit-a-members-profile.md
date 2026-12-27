---
title: Edit a member's profile
description: Change a member's custom title, profile details and signature, or remove their avatar or banner.
type: how-to
covers:
  - mod-action:XF:edit-member-profile
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

If a member's profile breaks the board's rules, for example with an offensive avatar or advertising in their signature, you can correct it from the board. You need the **Edit basic user profiles** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md). To change a username, email address or password, an administrator has to [edit the member](../../running/members/users/edit-a-member.md) in the admin control panel.

## Before you start

- Keep a copy of anything you might want to put back, including the avatar and banner. You can't restore them from this page.
- You can't edit administrators, moderators or members shown as staff.

## Steps

1. Open the member's [profile](../../using/profiles/view-a-profile.md), for example by selecting their name beside one of their posts, then their name again on the card that appears.

2. At the top of the profile, select **Moderator tools**, then **Edit**. The **Edit member** page opens.

   If you're an administrator with the **Manage users and moderators** [admin permission](../../concepts/groups-and-permissions/administrators.md), the member's page in the admin control panel opens instead. Follow [Edit a member](../../running/members/users/edit-a-member.md) from there.

3. Change what you need to:

   | Field | What it is |
   | --- | --- |
   | **Delete current avatar** | Removes the picture beside the member's name. Shown only if they have one. |
   | **Delete current banner** | Removes the wide image across the top of their profile. Shown only if they have one. |
   | **Custom title** | The [title](../../concepts/members/user-titles.md) under their name, up to 50 characters. Clear it to go back to the title the board gives them. |
   | **Location** and **Website** | Details on the **About** tab of their profile |
   | **About you** | The text they wrote about themselves |
   | **Signature** | The text below their posts. You see its [BB code](../../concepts/content/bb-code.md), the tags that format it. |

   Below these are any [custom user fields](../../running/members/profiles-and-trophies/add-a-custom-user-field.md) your administrator lets moderators edit.

   :::danger
   **Delete current avatar** and **Delete current banner** delete the member's picture when you save. A deleted avatar or banner can't be restored.
   :::

4. Select **Save**.

## Check that it worked

Select the member's name above the form to go back to their profile. The avatar, banner and custom title are at the top, and the other details are on the **About** tab.

XenForo doesn't tell the member what you changed, and they can change it back. Explain why you changed it, or [warn them](../warnings/warn-a-member.md). If they keep doing it, an administrator can take away their [permission](../../running/members/groups-and-permissions/set-permissions-for-one-member.md) to edit their signature or custom title, or to upload an avatar or banner.

## Undo the change

Edit the profile again and put the old text back. If you didn't keep a copy, an administrator may find it in the [user change log](../../running/system/logs-and-maintenance/view-the-user-change-log.md). A deleted avatar or banner can't be restored. The member can upload it again, or an administrator can [upload one for them](../../running/members/users/change-a-members-avatar-or-banner.md).

## Related

- [Ban a member from their profile](./ban-a-member.md)
- [See a member's previous usernames](./username-history.md)
