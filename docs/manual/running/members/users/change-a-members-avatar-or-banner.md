---
title: Change a member's avatar or banner
description: Upload, replace or remove a member's profile picture or profile banner from the admin control panel.
type: how-to
covers:
  - acp-task:XF:change-a-users-avatar-or-banner
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An avatar is the small picture shown beside a member's name, and a profile banner is the wide image across the top of their profile. Members normally [set their own](../../../using/profiles/set-your-avatar.md). An administrator can upload one for them, or remove one that breaks the board's rules. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Only a super administrator can change another super administrator's avatar or banner.

## Before you start

- To upload an image, have a GIF, JPEG or PNG file ready. An avatar can also be a WebP file. Aim for at least 400 x 400 pixels for an avatar, or 1280 x 300 for a banner.
- To be able to put the current image back, save your own copy. XenForo doesn't keep the old one.

## Steps

1. In the admin control panel, go to **Users > Search for users**, [find the member](./find-a-member.md) and open their account. It opens on the **User details** tab.
2. Select **Edit avatar** or **Edit profile banner**. A small window opens. If you've changed anything else on the page, save that first, because the page reloads when you finish.
3. To upload an image, choose the file under **Upload an avatar** or **Upload new profile banner**. It replaces the current one. To remove the image, select **Delete current avatar** or **Delete current banner**, which appears only if there is one.
4. Select **Save**.

XenForo shows the middle of an image that doesn't fit the space. The member can move it from their own account. If you delete an avatar, a default one takes its place, usually the first letter of the member's username.

XenForo doesn't tell the member about the change, and the member can upload the same image again. To prevent that, set **Upload an avatar** or **Upload a profile banner** to **Never** in their [permissions](../groups-and-permissions/set-permissions-for-one-member.md).

## Check that it worked

The member's page reloads with the message "Your changes have been saved." and shows the new image. To see their profile as it appears on the board, select **Actions** at the top of the page, then **View public profile**.

## Undo the change

Follow the steps again and upload your copy of the old image. Without a copy, it can't be restored.

## Related

- [Edit a member's profile](../../../moderating/members/edit-a-members-profile.md): how a moderator removes an avatar or banner from the board itself
- [Edit a member](./edit-a-member.md): the other details on the same page
- [Set your profile banner](../../../using/profiles/set-your-profile-banner.md): the steps for a member
