---
title: About Media Gallery permissions
description: How global user group permissions and per-category permissions decide who can view, upload, comment and rate.
type: explanation
covers:
  - concept:XFMG:permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

The [Media Gallery](../index.md) adds its own [permissions](../../../concepts/groups-and-permissions/permissions.md) to your board. They decide who can view the gallery, add media, comment and rate. You set them for a [user group](../../../concepts/groups-and-permissions/user-groups.md) or one member, either for the whole gallery or for one category. Administrators need to know how the two levels fit together, because a setting on a category can't always undo a global one.

## Global permissions

Global permissions are the starting point for every [media category](./categories.md). They're set in the same place as the rest of the board's, under **Groups & permissions > Permissions** in the [admin control panel](../../../concepts/board/index.md). They're also the only permissions that apply to [personal albums](./albums.md), which aren't in a category.

**View media gallery** opens the gallery itself. Someone who doesn't have it globally can't open any gallery page, even if a category says **Yes** for them. This is different from forums, where you can let a group into one forum and nothing else.

## Category permissions

Under **Groups & permissions > Permissions > Media category permissions**, you can change the result for one category. These work like [node permissions](../../../concepts/groups-and-permissions/node-permissions.md) in forums: **Yes** or **No** replaces the global result, a global [**Never**](../../../concepts/groups-and-permissions/permission-values.md) can't be changed, and categories inside take on the new result.

If you select **Private category** there, nobody can view the category, including administrators, unless **View media gallery** is **Yes** on it for them or one of their groups. To make a gallery section for paying members, for example, leave **View media gallery** as **Yes** globally, make the section's category private, and set **Yes** on it for their group.

## What members need

- **To add media:** **Add media items**, though adding to your own album in a category doesn't check it. In a category, the category must also accept that [type of media](./media-types.md). In a personal album, the member also needs the permission for the type, such as **Upload image to album**.
- **To create an album:** **Add media items** and **Create new album**, and at least one of **Upload image to album**, **Upload video to album**, **Upload audio to album** and **Embed media in album** set globally, even if the album goes in a category.
- **To comment:** **Add comment**. **View comments** is separate, and lets someone read them.
- **To rate:** **Rate media items** and **Rate album**. Nobody can rate their own.

Without **Add media items without approval**, a member's new media waits for a [moderator](../../../moderating/concepts/moderators.md) to approve it.

## Permissions that work at one level only

**Maximum allowed storage (MB)** can only be set globally, because a member has one [storage quota](./storage-quotas.md) for the whole gallery.

Some permissions appear on a category but do nothing there, because they're about personal albums. These are the four for types of media, **Change privacy of own album**, **Change privacy of any album** and **Bypass album privacy (view all albums and contents)**. Set them globally, and set the permissions for seeing [deleted and unapproved content](./hidden-gallery-content.md) globally too. [Album privacy](./album-privacy.md) can narrow what permissions allow, but never adds to it.

## Related

- [Set up gallery permissions](../running/set-up-gallery-permissions.md)
- [Set media category permissions](../running/set-category-permissions.md)
- [Analyze a member's permissions](../../../running/members/groups-and-permissions/analyze-permissions.md)
- [Media Gallery permissions](../reference/permissions/index.md): what every permission does
