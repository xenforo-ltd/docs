---
title: Choose a category's media types
description: Restrict a category to images, video, audio or embeds.
type: how-to
covers:
  - acp-task:XFMG:choose-allowed-media-types
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Each [media category](../concepts/categories.md) in the [Media Gallery](../index.md) accepts the [media types](../concepts/media-types.md) you choose. Limit them when a category has one purpose, such as a photo contest that takes only images. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

If the category will take videos or audio, [set up FFmpeg](./set-up-ffmpeg.md), a program that converts them. Without it, the gallery refuses any file that isn't already in a format it can play, such as MP3 for audio.

## Steps

1. In the admin control panel, go to **Media > Media categories**, then select the category.
2. In **Allowed media types**, select the types to accept and clear the others:
   - **Images**, **Videos** and **Audio files** are files that members upload.
   - **Embeds** are links to media on other sites, such as a YouTube video, which play in the gallery.
3. Select **Save**.

A category must accept at least one type. The setting does nothing in a **Container only** category, which holds no media itself.

In an **Albums only** category, the setting applies to every [album](../concepts/albums.md) in it, with one exception: while creating an album there, a member with the **Embed media in album** [permission](../../../concepts/groups-and-permissions/permissions.md) can add embeds even if you clear **Embeds**. Personal albums aren't in a category, so [permissions](./set-up-gallery-permissions.md) decide what goes in those.

Media that's already in the category stays, even if you no longer accept its type.

To change which file extensions count as an image, a video or audio, go to **Setup > Options > XenForo Media Gallery** and edit **Allowed image extensions**, **Allowed video extensions** or **Allowed audio extensions**. Those lists apply to the whole gallery.

## Check that it worked

On the board, select the **Media** tab in the navigation at the top of the page (on a narrow screen, it's behind the button with three lines). Open the category and select **Add media**, or **Create album** in a category for albums. **Allowed types** beside the form shows an icon for each type you chose. In a category for media items, the **Embed media** button is there only if you allow embeds, and **Upload file** only if you allow at least one of the other types.

## Undo the change

Edit the category again, select the types you cleared and select **Save**.

## Related

- [Set upload limits and storage quotas](./set-upload-limits.md): limit the size of files
- [Create a media category](./create-a-category.md): the category's other settings
- [Upload media](../posting/upload-media.md): what members do
