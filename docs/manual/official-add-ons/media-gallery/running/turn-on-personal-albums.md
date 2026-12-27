---
title: Turn on personal albums
description: Allow members to create albums outside categories and choose the default privacy and tag rules.
type: how-to
covers:
  - acp-task:XFMG:allow-personal-albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [personal album](../concepts/albums.md) is a member's own collection of images, video and audio in the [Media Gallery](../index.md). It doesn't belong to any gallery category, and its owner can choose who sees it. Personal albums are on when the add-on is installed. Use this page to turn them back on, or to change the privacy and [tag](../posting/tag-media.md) rules they start with. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and **Manage user groups** to choose who can create albums.

## Steps

1. In the admin control panel, go to **Setup > Options > XenForo Media Gallery**.

2. Select **Allow personal albums**, if it isn't selected.

3. In **Default personal album view privacy**, choose who can see a new personal album:

   - **Album owner only**
   - **Registered members**: everyone who is logged in
   - **Everyone**: guests too. This is the setting after installation.

4. In **Minimum tags in personal albums**, enter how many tags each item needs, or 0 for no minimum. The rule applies only to members who have permission to tag their media.

5. Select **Save**.

6. Go to **Groups & permissions > Permissions > User group permissions** and select a [user group](../../../concepts/groups-and-permissions/user-groups.md) that should be able to create albums.

7. Set these to **Yes**, then select **Save**:

   - **Add media items**, under **XFMG: Media permissions**
   - **Create new album**, under **XFMG: Album permissions**
   - At least one of **Upload image to album**, **Upload video to album**, **Upload audio to album** and **Embed media in album**, under **XFMG: Album permissions**
   - **Change privacy of own album**, under **XFMG: Album permissions**, if members may choose their own privacy. Without it, their albums get the default from step 3.

Repeat steps 6 and 7 for each group. When the add-on was installed, it gave **Create new album** and the upload and embed permissions to groups that could post threads.

The default privacy applies to new personal albums, and to albums moved out of a category to become personal. Other existing albums keep the privacy they have. Whatever the default, only the owner can add media to a new album until they [change that](../albums/change-album-privacy.md).

## Check that it worked

Log in to the board as a member of the group. Select **Media** in the navigation, then **Add media**. The page offers **Create personal album...**. If the group may change privacy, the form that opens has your default selected under **Can view media items**.

## Undo the change

Clear **Allow personal albums** and save. Personal albums and the media in them disappear for everyone, including their owners and moderators. Nothing is deleted: they come back if you turn the option on again. Albums inside categories aren't affected.

## Related

- [Create an album](../albums/create-an-album.md): what members do
- [Album privacy](../concepts/album-privacy.md): what each setting allows, and who can see private albums anyway
- [Create a media category](./create-a-category.md): the alternative, with albums in a category you control
- [Set up gallery permissions](./set-up-gallery-permissions.md)
