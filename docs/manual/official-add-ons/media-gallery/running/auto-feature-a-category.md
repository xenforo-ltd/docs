---
title: Feature new media automatically
description: Mark everything posted in a category as featured.
type: how-to
covers:
  - acp-task:XFMG:auto-feature-category
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

[Featured content](../../../using/finding-content/featured-content.md) is a selection of items that your board shows off on its own page, **What's new > Featured content**. [Moderators](../../../moderating/concepts/moderators.md) normally [choose what to feature](../moderating/feature-media.md) one item at a time. For a [media category](../concepts/categories.md) where everything belongs there, such as contest winners, the [Media Gallery](../index.md) can feature each new item for you. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Every new item is featured, whoever adds it. To control what appears, [limit who can add media](./set-category-permissions.md) to the category.

## Steps

1. In the admin control panel, go to **Media > Media categories**, then select the category.
2. Select **Automatically feature media items**.
3. Select **Save**.

The setting affects media in these ways:

- Media that was already in the category isn't featured. To feature it, [batch update the media](./batch-update-media.md).
- An item that needs approval appears in featured content once it's approved.
- In a category for albums, each new media item in an album is featured, not the album itself.
- A media item moved into the category is featured, but the items in a whole album moved there aren't. If an item that was featured automatically is moved to a category without this setting, it stops being featured.
- [Attachments mirrored from a forum](./mirror-forum-attachments.md) into the category are featured too.
- Categories inside this one aren't affected, because each has its own setting. For the same reason, the setting does nothing in a **Container only** category.

## Check that it worked

Add a media item to the category. Then select **What's new** in the navigation bar at the top of the page (on a narrow screen, the lightning bolt icon at the top right) and select **Featured content**. The item is at the top of the page, and its own page has a **Featured** label.

## Undo the change

Edit the category again, clear **Automatically feature media items** and select **Save**. Items that are already featured stay featured until a moderator [removes them](../moderating/feature-media.md) or you [batch update them](./batch-update-media.md).

## Related

- [Feature new threads automatically](../../../running/forums-and-content/nodes/feature-new-threads-automatically.md): the same setting for a forum
- [Set up a widget](../../../running/appearance/navigation-and-widgets/set-up-a-widget.md): show featured content in other places, with the **Featured content** definition
