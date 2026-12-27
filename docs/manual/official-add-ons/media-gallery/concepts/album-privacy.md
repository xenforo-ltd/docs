---
title: Album privacy
description: "Who can view and add to an album: everyone, registered members, the owner only, specific members or inherited from the category."
type: explanation
covers:
  - concept:XFMG:album-privacy
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Album privacy lets a member decide who sees their [personal album](./albums.md) in the [Media Gallery](../index.md), and who can add to it. A member could keep an album to themselves, share it with a few friends, or let the whole board add photos from a meetup. It covers the album and everything in it, including the comments.

Albums inside a [media category](./categories.md) have no choices of their own. Their privacy is always **Inherited from category**: anyone who can view the category can view the album, and only its owner can add to it.

## The two settings

A personal album has one setting for viewing, **Can view media items**, and one for adding, **Can add media items**. Both have the same choices:

- **Album owner only**
- **Registered members**: anyone who is logged in.
- **Everyone**: for viewing, this includes guests, who are visitors without an account or who aren't logged in. Guests can never add media, so for adding it means the same as **Registered members**.
- **Specific members**: the owner and the members they name. Each new name who can view the album gets an [alert](../../../using/notifications/read-your-alerts.md) that the album has been shared with them.

The settings are separate, but nobody can add to an album they can't view. For the meetup album, you could set viewing to **Everyone** and adding to **Specific members**, and name the people who took photos.

## Where an album starts

The option **Default personal album view privacy** sets who can view a new personal album. An administrator sets it under **Setup > Options > XenForo Media Gallery** in the [admin control panel](../../../concepts/board/index.md). It's **Everyone** unless they change it, and the member can choose something else as they create the album. An album created while moving media into it starts as **Album owner only** instead. Adding always starts as **Album owner only**, and the owner can change it once the album exists.

A member needs the **Change privacy of own album** [permission](../../../concepts/groups-and-permissions/permissions.md) to choose. Without it, their albums keep the board's default.

## What privacy doesn't change

Privacy can only narrow what [gallery permissions](./permissions.md) allow. **Everyone** doesn't let guests in if they don't have **View media gallery**, and a member you name still needs **Add media items**, and the permission for the type of media, such as **Upload image to album**, to add anything.

A private album isn't hidden from everyone who runs the board. The **Bypass album privacy (view all albums and contents)** permission lets someone view every personal album, though not add to it. **Change privacy of any album** lets someone change the settings on other members' personal albums. Both are meant for moderators and administrators.

## Related

- [Change who can view or add to an album](../albums/change-album-privacy.md)
- [Contribute to an album shared with you](../albums/contribute-to-a-shared-album.md)
- [Change the privacy of members' albums](../moderating/change-members-album-privacy.md): for moderators
- [Album permissions](../reference/permissions/album.md)
