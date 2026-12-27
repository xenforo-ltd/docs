---
title: Set up gallery permissions
description: Decide who can view, upload, create albums, comment, rate and add notes, and review the defaults after installing.
type: how-to
covers:
  - acp-task:XFMG:set-up-group-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Gallery [permissions](../../../concepts/groups-and-permissions/permissions.md) decide who can view the [Media Gallery](../index.md), upload to it, create [albums](../concepts/albums.md), comment, rate and add [notes](../posting/add-a-note-to-an-image.md) (short text attached to part of an image). You set them for each [user group](../../../concepts/groups-and-permissions/user-groups.md), a named set of members. Review them after you install the gallery, because it gives members most of these permissions straight away. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## What a new gallery allows

When you install it, the gallery copies its permissions from similar ones your board already has. A group with **Post new thread**, for example, gets **Add media items**, **Create new album** and **Add comment**. With XenForo's standard permissions, the result is:

- **Unregistered / Unconfirmed** (guests) can view the gallery, its comments and its image notes.
- **Registered** (members whose accounts are confirmed and approved) can also add media without approval, create albums, comment, [react](../../../concepts/content/reactions.md), rate, add notes and [member tags](../posting/tag-a-member-in-an-image.md) to their own images, and edit, move and delete their own media and albums.

Staff who had a forum [moderator](../../../moderating/concepts/moderators.md) permission across the whole board, such as **Edit any post**, get the matching gallery ones.

The install doesn't set any upload quotas, so the gallery limits neither the size of a file nor each member's total storage until you [set upload limits](./set-upload-limits.md).

## Before you start

Write down any values you're about to change. XenForo doesn't keep the old ones.

## Steps

1. In the admin control panel, go to **Groups & permissions > Permissions > User group permissions**, then select the group.
2. Scroll down to the gallery's sections. Their headings all start with **XFMG**, short for XenForo Media Gallery.
3. Choose **Yes**, **No** or **Never** for each permission you want to change. See [Permission values](../../../concepts/groups-and-permissions/permission-values.md) for how they combine when a member is in several groups.
4. Select **Save**.

These are the permissions to check first:

| To decide who can | Section | Permission |
| --- | --- | --- |
| Open the gallery at all | **XFMG: Media permissions** | **View media gallery** |
| Upload or embed media | **XFMG: Media permissions** | **Add media items** |
| Publish without a moderator's approval | **XFMG: Media permissions** | **Add media items without approval** |
| Create albums | **XFMG: Album permissions** | **Create new album** |
| Comment on media and albums | **XFMG: Comment permissions** | **Add comment** |
| Rate media | **XFMG: Media permissions** | **Rate media items** |
| Rate albums | **XFMG: Album permissions** | **Rate album** |
| Add notes to images | **XFMG: Note permissions** | **Add / edit note on own image**, **Add note on any image** |

To create an album, a member needs all of these:

- **Add media items**
- **Create new album**
- at least one of **Upload image to album**, **Upload video to album**, **Upload audio to album** and **Embed media in album**. In a [personal album](./turn-on-personal-albums.md), these four also decide what it can hold.

Guests can't add media or create albums, whatever you set. The sections with "moderator" in their heading let people change other members' content, so set those for staff groups only.

## Check that it worked

[Analyze the permissions](../../../running/members/groups-and-permissions/analyze-permissions.md) of a member of the group, on the **Global permissions** tab. The gallery's sections show the final result for each permission. This needs the **Manage users and moderators** admin permission.

## Undo the change

Open the same group, set the permissions back to the values you wrote down and select **Save**.

## Related

- [Set media category permissions](./set-category-permissions.md): different rules for one category
- [About Media Gallery permissions](../concepts/permissions.md)
- [Media Gallery permissions](../reference/permissions/index.md): every permission and what it does
- [Set permissions for one member](../../../running/members/groups-and-permissions/set-permissions-for-one-member.md)
- [Approve gallery content](../moderating/approve-gallery-content.md)
