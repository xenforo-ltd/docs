---
title: Media types
description: The four kinds of media the gallery accepts and how each is shown.
type: explanation
covers:
  - concept:XFMG:media-types
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Every item in the [Media Gallery](../index.md) is an image, a video, an audio file or an embed. The type decides how the item is shown and what members can do with it. Administrators choose which types each part of the gallery accepts, so a category for wallpapers can refuse videos.

Members upload the first three as files, and the gallery uses the file extension, such as `.jpg`, to tell which type a file is. The [options](../reference/options.md) list the extensions allowed for each. An embed is a link to media on another site.

## Images

An image is shown in full on its own page. If the file holds details from the camera, such as the exposure, the page can [show those too](../using/view-media-information.md).

Some features work only with images: members can [crop, rotate or flip](../posting/crop-rotate-or-flip-an-image.md) them, [add notes](../posting/add-a-note-to-an-image.md) to part of the picture and [tag the people in it](../posting/tag-a-member-in-an-image.md). [Watermarks](./watermarks.md) also apply only to images, and not to GIFs.

## Videos and audio files

Videos and audio files play in a player on the item's page.

Browsers can't play every format. The gallery accepts MP3 audio as it is, and MP4 video if it uses the H.264 format with AAC or MP3 sound, as most does. Other files must be converted first, which is called [transcoding](./transcoding.md) and needs a program called [FFmpeg](../running/set-up-ffmpeg.md) on the server. Without it, the gallery refuses them, so a member can upload an MP3 but not a WAV or FLAC file.

:::note[XenForo Cloud]
On XenForo Cloud, FFmpeg is already set up.
:::

## Embeds

An embed shows media from another site, such as a YouTube video, in that site's own player. The file stays on the other site, so it uses none of the member's [storage quota](./storage-quotas.md). If it's removed there, it stops working in your gallery.

Embeds work with the sites in your board's [list of media sites](../../../running/forums-and-content/posting/add-a-media-site.md), the same list used for [media in posts](../../../concepts/content/media-embeds.md).

## In lists

In the gallery's lists, every item is a [thumbnail](./thumbnails-and-posters.md) with an icon for its type. An item with no thumbnail, such as a song without cover art, shows a larger icon instead. Members can [filter a list](../using/filter-and-sort-media.md) to see one type only.

## Which types a member can add

In a [category](./categories.md), and in the [albums](./albums.md) inside it, the category's **Allowed media types** setting decides, with one exception: while creating an album in a category, a member with the **Embed media in album** permission can add embeds even if the category doesn't accept them. In a personal album, four [permissions](./permissions.md) decide, one for each type, such as **Upload image to album**. If a member can't add a type that others can, check which of the two applies.

## Related

- [Choose a category's media types](../running/choose-allowed-media-types.md)
- [Upload media](../posting/upload-media.md)
- [Add media from another site](../posting/embed-media-from-another-site.md)
- [Video or audio uploads aren't processed](../running/video-uploads-fail.md)
