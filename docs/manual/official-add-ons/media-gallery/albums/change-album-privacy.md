---
title: Change who can view or add to an album
description: Choose who can see your album and which members can add media to it.
type: how-to
covers:
  - feature:XFMG:set-album-privacy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The owner of a [personal album](../concepts/albums.md) can choose who sees it and, separately, who can add media to it. Use this to keep an album to yourself, share it with a few members, or open it to everyone. You need the **Change privacy of own album** [permission](../../../concepts/groups-and-permissions/permissions.md).

An album in a [category](../concepts/categories.md) has no privacy settings of its own: anyone who can view the category can view the album, and only the owner can add to it. To control who sees it, [move it out of the category](./move-an-album.md) first.

## Steps

1. Open your album: select **Media** in the navigation at the top of the page, then **Your albums** in the **Navigation** list at the side, and select the album. On a narrow screen, the top navigation is behind the button with three lines, and the list opens when you select **Navigation**.

2. Scroll down to the **Album privacy** box, beside or below the album's comments, and select **Change privacy**.

3. Under **Can view media items**, choose who can see the album and everything in it:

   - **Album owner only**: you.
   - **Registered members**: anyone who is logged in.
   - **Everyone**: guests (visitors who aren't logged in) too.
   - **Specific members**: you and the members whose names you enter.

4. Under **Can add media items**, choose who can add to the album. The choices are the same, but guests can never add media, so **Everyone** works like **Registered members**.

5. Select **Save**.

Anyone who adds media must also be able to view the album. If you name someone under **Can add media items**, make sure your choice under **Can view media items** includes them. They also need permission to add media: see [Album privacy](../concepts/album-privacy.md).

XenForo sends an [alert](../../../using/notifications/read-your-alerts.md) to each member you add by name who can view the album.

Some [moderators](../../../moderating/concepts/moderators.md) and administrators can see every album, whatever you choose. See [Album privacy](../concepts/album-privacy.md).

## Check that it worked

The **Album privacy** box shows your new choices, with the avatars of any members you named.

## Undo the change

Select **Change privacy** again and choose the earlier settings. If you switched away from **Specific members**, the list of names is gone, so enter them again. Media that others have already added stays in the album when you stop them adding more.

## Related

- [Contribute to an album shared with you](./contribute-to-a-shared-album.md): what the members you choose can do
- [Edit or delete your album](./edit-or-delete-an-album.md)
- [Change the privacy of members' albums](../moderating/change-members-album-privacy.md): for moderators
