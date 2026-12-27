---
title: Video and audio transcoding
description: How FFmpeg converts uploads to playable formats in the background and makes thumbnails and posters.
type: explanation
covers:
  - concept:XFMG:transcoding
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Transcoding means converting a video or audio file into another format. Browsers can't play every format, so the [XenForo Media Gallery](../index.md) can convert members' uploads into ones that play widely. It uses FFmpeg, a separate program that must be on the server. Administrators decide whether to turn it on. Members notice it as a wait between uploading a file and seeing it in the gallery.

:::note[XenForo Cloud]
On XenForo Cloud, the FFmpeg features are set up for you when your board is created, with **Transcode media** and **Force transcoding of all videos** turned on.
:::

## Which files are converted

XenForo looks at how a file is encoded, not only at its extension.

- **Video** is added as it is if it's an MP4, M4V or MOV file with H.264 video, and its sound, if any, is AAC or MP3. Any other video has to be converted, and becomes an MP4 file with H.264 video and AAC sound. The exception is sound that XenForo doesn't recognize, such as AC-3: an H.264 video with it is added as it is.
- **Audio** is added as it is if it's an MP3. Anything else, such as WAV or FLAC, has to be converted to MP3.

Images are never transcoded, and neither is media embedded from other sites.

If **Transcode media** is off, a file that needs converting is refused: "This file is not encoded in a supported format and cannot be transcoded. Please upload a different file." Some file types that the gallery allows by default, such as AVI, WebM, WMV, WAV and FLAC, always need converting. Without FFmpeg, members can't add them.

## What happens to an upload

A file that needs converting isn't in the gallery yet when the member saves it. They see a message that it needs to be processed first, and it joins a queue. A [background job](../../../concepts/system/background-jobs.md) takes files from the queue, oldest first, and starts FFmpeg for each one.

When FFmpeg finishes, XenForo adds the [media item](./media-types.md) to the category or album that the member chose, and sends them an [alert](../../../using/notifications/read-your-alerts.md). If the member's media [needs approval](../../../concepts/content/content-states.md), the item then [waits for a moderator](../moderating/approve-gallery-content.md). If the conversion fails, the alert says that the file couldn't be processed, and nothing is added.

The converted file replaces the one that was uploaded. XenForo doesn't keep the original.

## The settings that control it

The settings are under **Enable FFmpeg features** at **Setup > Options > XenForo Media Gallery**:

- **Transcode media** turns conversion on.
- **Transcode limit** is how many files can be converted at the same time, from 1 to 20. The default is 1, and the rest wait their turn.
- **Force transcoding of all videos** also converts videos that would already play. This can make files smaller and quicker to start, but every video then waits in the queue.

FFmpeg can also make [thumbnails and posters](./thumbnails-and-posters.md), the pictures that stand for a video or audio item. They have their own settings and work without transcoding.

## Related

- [Set up FFmpeg for video and audio](../running/set-up-ffmpeg.md)
- [FFmpeg requirements](../running/ffmpeg-requirements.md)
- [Video or audio uploads aren't processed](../running/video-uploads-fail.md)
- [Your upload isn't showing yet](../posting/upload-not-showing.md): for members
- [Media types](./media-types.md)
