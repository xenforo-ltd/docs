---
title: Upload media
description: Add images, video or audio files to a category or album with titles and descriptions.
type: how-to
covers:
  - feature:XFMG:upload-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Members with the **Add media items** [permission](../../../concepts/groups-and-permissions/permissions.md) can add image, video and audio files from their devices to the [Media Gallery](../index.md), up to 100 at a time. Each file becomes a [media item](../concepts/media-types.md) with its own page, in a [media category](../concepts/categories.md) or an [album](../concepts/albums.md). For a video that's already on a site such as YouTube, [add it from that site](./embed-media-from-another-site.md) instead.

## Before you start

- You need to be logged in. To add to a personal album, you also need permission for the type of file, such as **Upload image to album**.
- Choose files the gallery accepts. Unless an administrator has changed the list, these are:
  - images: PNG, JPEG, GIF and WebP
  - videos: MP4, M4V, MOV, AVI, OGG, WebM and WMV
  - audio: MP3, WAV and FLAC
- MP4 videos (H.264 video with AAC or MP3 audio) and MP3 audio files are the safest choices. Other formats have to be [converted](../concepts/transcoding.md), which not every board is set up to do.

## Steps

1. Select **Media** in the navigation at the top of the page. On a narrow screen, select the button with three lines at the left of the navigation bar first.
2. Select **Add media...**. A window lists the places you can add media to.
3. Select a category, or **Add media to existing album...** to choose an album. To start a new one, see [Create an album](../albums/create-an-album.md).
4. Select **Upload file** and choose one or more files. If the button isn't there, this place doesn't accept uploads from you.
5. Check each item's **Title**, which starts as the file name. Add a **Description** if you like, and fill in any other boxes the board has added. If there's a **Tags** box, separate the keywords with commas. If the form also asks for an **Album title**, the category you chose holds albums, and saving creates a new one.
6. To leave a file out, select **Delete** beside it.
7. When every file has finished uploading, select **Save**.

The form also shows your limits, such as **Allowed types** and, if your board sets them, **Max. file size** and **Remaining storage**. An image larger than the maximum dimensions is made smaller to fit.

If a file is refused, the message says why:

- **"The uploaded file is too large."** Make the file smaller, or shorten the video.
- **"The uploaded file does not have an allowed extension."** Save the file as one of the types the message lists.
- **"This file is not encoded in a supported format and cannot be transcoded."** Convert the file on your own device, to MP4 or MP3, and upload that.
- **A message that the file "exceeds your storage quota"**: [delete media](./edit-or-delete-media.md) you no longer need, or choose a smaller file. See [Upload limits and storage quotas](../concepts/storage-quotas.md).

## Check that it worked

The page of the first item you added opens. If any of your files has to be converted, the category or album opens instead, with a message that you'll get an [alert](../../../using/notifications/read-your-alerts.md) when each one is ready.

If something is missing, see [Your upload isn't showing yet](./upload-not-showing.md) before you upload it again.

## Undo the change

[Delete the media item](./edit-or-delete-media.md), or [move it](./move-your-media.md) if it's in the wrong place.

## Related

- [Tag a media item](./tag-media.md): change the tags later
- [Change who can view or add to an album](../albums/change-album-privacy.md)
- [Set upload limits and storage quotas](../running/set-upload-limits.md): for administrators
