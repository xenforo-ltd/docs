---
title: Create a media category
description: Add a category, choose its type, place it in the tree and set tag and listing limits.
type: how-to
covers:
  - acp-task:XFMG:create-category
  - acp-navigation:XFMG:xfmgCategories
  - route:XFMG:admin:media-gallery/categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A media category is a section of the [Media Gallery](../index.md), such as "Landscapes" or "Club events". Create one for each subject you want members to add media to. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Decide what the category will hold. You can change its [type](../concepts/categories.md) later only while the category is empty.

| Category type | What it holds |
| --- | --- |
| **Media items only** | Media items: single images, videos, audio files or embeds (media from other sites), added straight to the category |
| **Albums only** | [Albums](../concepts/albums.md), which members create and fill with their own media |
| **Container only** | Nothing of its own. It groups other categories and shows what's in them. |

## Steps

1. In the admin control panel, go to **Media > Media categories**, then select **Add category**.
2. Enter a **Title**, up to 100 characters. You can add a **Description**, which can contain HTML.
3. To put the category inside another one, choose it in **Parent category**. The new category follows its parent's [permissions](./set-category-permissions.md), or the gallery's if it has no parent, unless you give it its own.
4. In **Display order**, enter a number. Categories with the same parent are listed from the lowest number to the highest.
5. In **Category type**, choose the type.
6. In **Allowed media types**, clear any type you don't want here. See [Choose a category's media types](./choose-allowed-media-types.md).
7. Fill in any of the optional settings:
   - **Minimum required tags**: how many [tags](../posting/tag-media.md) (keywords) a member must give each media item, up to 100. It applies only if [tagging is on](../../../running/forums-and-content/threads/turn-on-tagging.md) and the member is allowed to tag.
   - **Only show media added within the last X days**: helps if a category with a lot of media is slow to open. Select the checkbox and enter a number of days. Older media isn't deleted: visitors can still select **Show older items** at the end of the list. This replaces the gallery-wide option of the same name for this category, and 0 means no limit. It has no effect on lists of albums.
   - **Automatically feature media items**: see [Feature new media automatically](./auto-feature-a-category.md).
   - **Mirror attachments from forums**: see [Mirror attachments into the gallery](./mirror-forum-attachments.md).
8. Select **Save**.

[Custom media fields](./create-media-fields.md) you already have don't appear in the new category. To use one there, edit the field and add the category to it.

## Check that it worked

On the board, select the **Media** tab in the navigation at the top of the page (on a narrow screen, it's behind the button with three lines). The category is listed in the **Navigation** block at the side of the page. On a narrow screen, select the **Navigation** button near the top to open the block. Open the category: you should see an **Add media** button, or **Create album** in a category for albums. If the button is missing, check your own [gallery permissions](./set-up-gallery-permissions.md).

A container has no button for adding to that category. Create the categories that go inside it next.

## Undo the change

[Delete the category](./manage-categories.md). Deleting it also deletes any media or albums members have added to it.

## Related

- [Sort, edit and delete media categories](./manage-categories.md)
- [Set media category permissions](./set-category-permissions.md): choose who can view it or add to it
- [Media categories and category types](../concepts/categories.md)
