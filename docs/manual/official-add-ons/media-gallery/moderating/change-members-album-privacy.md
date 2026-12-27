---
title: Change the privacy of members' albums
description: Set who can view a member's personal album, and who can add media to it.
type: how-to
covers:
  - mod-action:XFMG:change-album-privacy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Each personal [album](../concepts/albums.md) in the Media Gallery has two [privacy settings](../concepts/album-privacy.md): who can view it and who can add media to it. As a [moderator](../../../moderating/concepts/moderators.md), you can change them on another member's album, for example to hide it while you sort out a complaint, or to stop other members adding to it. You need the **Change privacy of any album** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

- This is for personal albums only. An album in a [category](../concepts/categories.md) takes its privacy from the category, so it has no **Change privacy** button.
- To open an album that its owner hasn't shared with you, you also need **Bypass album privacy (view all albums and contents)**. Without it, you lock yourself out if you choose a setting that leaves you out.
- Note the settings the album has now, including any names. XenForo doesn't keep the old ones.

## Steps

1. Open the album and find the **Album privacy** block beside the comments. On a narrower screen, it's below them.
2. Select **Change privacy**.
3. Under **Can view media items**, choose who can see the album and everything in it:
   - **Album owner only**
   - **Registered members**: anyone who is logged in
   - **Everyone**: also guests, visitors who aren't logged in
   - **Specific members**: the people you name in the box below it. The owner is always included.
4. Under **Can add media items**, choose who can add to it, from the same four choices. Someone who can't view the album can't add to it, whatever you choose here.
5. To tell the owner, select **Notify author of this action** and enter a reason. Apart from your reason, the [alert](../../../using/notifications/read-your-alerts.md) says only that the album was edited, so say what you changed.
6. Select **Save**.

Anyone you add under **Specific members** who can view the album gets an alert saying that the owner has shared the album with them. It doesn't mention you.

To change several albums at once, see [Moderate several gallery items at once](./moderate-several-items.md). There, if you change only one of the two settings, the names under **Specific members** for the other one are removed. Select both and enter the names again.

## Check that it worked

The **Album privacy** block shows the new settings.

## Undo the change

Select **Change privacy** again and put back the settings you noted. If you moved a setting away from **Specific members**, you have to enter the names again.

## Related

- [Change who can view or add to an album](../albums/change-album-privacy.md): how members do this on their own albums
- [Hidden gallery content](../concepts/hidden-gallery-content.md)
- [Delete and restore media and albums](./delete-and-restore-media.md): when the album breaks the rules
