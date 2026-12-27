---
title: Albums and personal albums
description: The difference between albums inside a category and members' personal albums with no category.
type: explanation
covers:
  - concept:XFMG:albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An album is a collection of media that one member creates and owns in the [Media Gallery](../index.md), such as the photos from one trip. An album is either inside a [media category](./categories.md) or a personal album, which is in no category. This decides who controls it: in a category, the administrators' rules apply. For a personal album, the owner chooses who can see it.

## Albums in a category

Only categories with the type **Albums only** can hold albums. Everyone who can view the category can view the albums in it, and only an album's owner can add media to it. The owner can't make it private.

The category also sets what the album can contain, such as which [media types](./media-types.md) it accepts and which [custom fields](../../../concepts/content/custom-fields.md) members fill in.

This suits albums that are meant for everyone. On a car club's board, a "Members' cars" category could hold one album for each member's car.

## Personal albums

A personal album doesn't appear in any category. Members find it under **Browse albums** in the **Navigation** list at the side of the gallery, and its media is included in the latest media on the gallery's main page, but only for people the owner allows to view it. The owner can also let other members add media. [Album privacy](./album-privacy.md) describes the choices.

With no category to set the rules, a personal album follows settings for the whole gallery:

- The member's [global permissions](./permissions.md) decide which types of media they can add.
- The option **Minimum tags in personal albums** sets how many [tags](../posting/tag-media.md) (keywords) each item needs.
- Custom fields appear if they have **Field can be used in personal albums** selected.

Personal albums are allowed on a new gallery. Administrators can stop them by clearing the option **Allow personal albums**, under **Setup > Options > XenForo Media Gallery** in the [admin control panel](../../../concepts/board/index.md). That hides every existing personal album and its media from everyone, including the owner and [moderators](../../../moderating/concepts/moderators.md). Nothing is deleted, and it all comes back if the option is turned on again.

## Moving between the two

An album can [move from one kind to the other](../albums/move-an-album.md), and its privacy changes when it does. In a category, a private album becomes visible to everyone who can view that category. An album moved out of a category gets the board's default privacy, which lets everyone view it unless an administrator has changed that.

## Who owns the media

Each item in an album belongs to the member who added it, not to the album's owner. If a friend adds photos to your personal album, those photos stay theirs to edit or delete, if their permissions allow it. The files count toward their [storage quota](./storage-quotas.md), not yours. Deleting the album still deletes everything in it, whoever added it.

## Related

- [Create an album](../albums/create-an-album.md)
- [Move your album to another category](../albums/move-an-album.md)
- [Turn on personal albums](../running/turn-on-personal-albums.md): for administrators
- [Create a media category](../running/create-a-category.md): for administrators
