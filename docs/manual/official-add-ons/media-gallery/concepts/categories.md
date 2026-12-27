---
title: Media categories and category types
description: How the category tree works and the difference between container, album and media item categories.
type: explanation
covers:
  - concept:XFMG:categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Media categories are the sections of the [Media Gallery](../index.md). Administrators create them, and members choose one when they add media, unless they add it to a [personal album](./albums.md), which is in no category. Each category has a type, which decides whether members can put single media items in it, put whole [albums](./albums.md) in it, or neither. Media categories are separate from the categories in your [forum list](../../../concepts/forums/index.md).

They're under **Media > Media categories** in the [admin control panel](../../../concepts/board/index.md). A new gallery starts with one, called "Example category".

## Category types

The **Category type** setting has three choices:

- **Container only** groups other categories. Nobody can add anything to it directly.
- **Albums only** holds albums. Each member who adds media here creates an album for it, and only they can add more to that album.
- **Media items only** holds single images, videos, audio files and embeds (media from other sites), from any member. [Media types](./media-types.md) describes each. This is the type a new category starts with.

A photography board might have a container called "Photos". Inside it, a **Media items only** category called "Photo of the week" collects one picture from each member, and an **Albums only** category called "Portfolios" gives each member space for a set of their own.

You can change the type only while the category is empty. [Deleted](../../../concepts/content/soft-and-permanent-deletion.md) items and items [awaiting approval](../../../concepts/content/content-states.md) still count, even though members can't see them, so a category can look empty and still refuse the change.

## The category tree

Any category can go inside another, whatever its type. You set this with **Parent category**, and [display order](../../../concepts/board/display-order.md) sorts the categories that share a parent.

A category inside another takes on its [permissions](./permissions.md) unless you give it its own, and nobody can see it unless they can also see every category above it. It doesn't take on any other settings.

An **Albums only** or **Media items only** category's page shows what is in that category alone. A container has nothing of its own, so its page lists its child categories, then shows the media items, including those in albums, from all the categories below it that the visitor can view. If every category below that can hold content is **Albums only**, the page shows albums instead.

## Settings for each category

Categories that hold albums or media items also have their own rules for what's added:

- The [media types](./media-types.md) it accepts. A category for wallpapers could accept images only.
- The fewest [tags](../posting/tag-media.md) (keywords) each item must have.
- The [custom fields](../../../concepts/content/custom-fields.md) members fill in.
- Whether new items are [featured automatically](../running/auto-feature-a-category.md).

If you later stop accepting a media type, items of that type already in the category stay there. New uploads of that type are refused, as is moving a single item of it in, but moving several items at once, or a whole album, can still bring more in.

## Related

- [Create a media category](../running/create-a-category.md)
- [Sort, edit and delete media categories](../running/manage-categories.md): read this before you delete one, because its albums and media are deleted with it
- [Choose a category's media types](../running/choose-allowed-media-types.md)
- [Set media category permissions](../running/set-category-permissions.md)
