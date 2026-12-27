---
title: Set up FFmpeg for video and audio
description: Point XenForo at FFmpeg and PHP, turn on thumbnails, posters and transcoding and set the process limit.
type: how-to
covers:
  - acp-task:XFMG:set-up-ffmpeg
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it: FFmpeg is set up when your board is created.
:::

FFmpeg is a separate program that lets the [Media Gallery](../index.md) make [thumbnails and posters](../concepts/thumbnails-and-posters.md) (preview images) for video and audio, and [transcode](../concepts/transcoding.md) files, which means converting them to a format that browsers can play. Without it, the gallery refuses many videos. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and **Rebuild caches** to make images for existing media.

## Before you start

- Install FFmpeg on the server that runs your board, or ask your host to. The [FFmpeg website](https://ffmpeg.org/download.html) links to builds for each system. Not every build works: see [FFmpeg requirements](./ffmpeg-requirements.md).
- Get terminal access to the server. If you don't have it, ask your host for the paths in the first two steps, and send them the requirements page.

## Steps

1. In a terminal on the server, find the paths to FFmpeg and PHP:

   ```bash
   which ffmpeg
   which php
   ```

   Each command prints a path, such as `/usr/bin/ffmpeg` and `/usr/bin/php`.

2. Check that this PHP runs from the command line:

   ```bash
   <php-path> -v
   ```

   The first line should include `(cli)` and a PHP version that [XenForo supports](../../../installing/install/server-requirements.md). XenForo doesn't make this check for you.

3. Check that FFmpeg has the encoders it needs:

   ```bash
   <ffmpeg-path> -hide_banner -encoders | grep -E " (png|libx264|aac|libmp3lame) "
   ```

   You should see a line for each of the four:

   ```text
    V....D libx264              libx264 H.264 / AVC / MPEG-4 AVC / MPEG-4 part 10 (codec h264)
    VF...D png                  PNG (Portable Network Graphics) image
    A....D aac                  AAC (Advanced Audio Coding)
    A....D libmp3lame           libmp3lame MP3 (MPEG audio layer 3) (codec mp3)
   ```

   A build with the `libvo_aacenc` encoder instead of `aac` also works, but this command doesn't list it.

4. Check that it has the options XenForo uses:

   ```bash
   <ffmpeg-path> -hide_banner -h full | grep -E "^ *-(format_whitelist|protocol_whitelist|vsync)"
   ```

   All three names should appear at least once. If one is missing, use a different FFmpeg version.

5. In the admin control panel, go to **Setup > Options > XenForo Media Gallery** and select **Enable FFmpeg features**.

6. In **FFmpeg binary path**, enter the path to FFmpeg.

7. Select **Generate thumbnails** for a small preview image in lists, and **Generate posters** for the larger image shown before a video or audio file starts playing.

8. To convert files, select **Transcode media**, then:

   - In **PHP binary path**, enter the path to PHP.
   - In **Transcode limit**, enter how many files can be converted at the same time, from 1 to 20. Converting video uses a lot of the server's processor, so start with 1. Other files wait their turn.
   - Select **Force transcoding of all videos** if you also want to convert videos that would already play. The files are often smaller, but every video then waits to be processed before it appears.

9. Select **Save**. XenForo tests FFmpeg. If it shows an error, look the message up in [FFmpeg requirements](./ffmpeg-requirements.md#requirements-checked-when-you-save).

10. If the gallery already has video or audio, make their images. Go to **Tools > Data maintenance > Rebuild caches**, and select **Rebuild now** under **XFMG: Rebuild media thumbnails**. When it finishes, do the same under **XFMG: Rebuild media posters**.

## Check that it worked

1. On the board, select **Media**, then **Add media**, and upload a short WebM video. A preview image appears with the message "This media needs to be processed before it can be added to the gallery. You will receive an alert once processing is finished."
2. Save the form. When the conversion finishes, you get an alert that the item "has finished processing and has now been added to the gallery."

If you left **Transcode media** off, upload an MP4 file with H.264 video instead. It needs no processing, so look only for the preview image.

If there's no preview image, or no alert after several minutes, see [Video or audio uploads aren't processed](./video-uploads-fail.md).

## Undo the change

Clear **Enable FFmpeg features** and save. Media that's already in the gallery stays as it is. XenForo forgets the paths and the other FFmpeg settings, so write them down if you might want them again. Uploads still waiting to be converted stay in the queue until you turn transcoding back on.

## Related

- [Set upload limits and storage quotas](./set-upload-limits.md): the video and audio extensions members can upload
- [Background jobs and the job queue](../../../concepts/system/background-jobs.md): what starts each conversion
- [Rebuild gallery data](./rebuild-gallery-data.md)
