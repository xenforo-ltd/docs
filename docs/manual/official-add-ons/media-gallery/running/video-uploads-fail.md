---
title: Video or audio uploads aren't processed
description: Diagnose videos with no thumbnails and uploads that are never processed or fail to transcode, including a missing or unsuitable FFmpeg.
type: troubleshooting
covers:
  - troubleshooting:XFMG:transcoding-failures
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

A video or audio file that a member uploads to the [Media Gallery](../index.md) is refused, never appears, or appears without a thumbnail (the small preview picture). The gallery uses FFmpeg, a separate program on your server, to [transcode](../concepts/transcoding.md) files (convert them to a format browsers can play) and to make their thumbnails. These problems usually mean that FFmpeg isn't set up properly, or that the board can't start it. An administrator can fix them, sometimes with help from whoever manages the server.

Start with the section that matches what the member sees:

| What happens | Go to |
| --- | --- |
| "This file is not encoded in a supported format and cannot be transcoded. Please upload a different file." | [Check the FFmpeg settings](#check-the-ffmpeg-settings) |
| An [alert](../../../using/notifications/read-your-alerts.md) says that the item "could not be processed" | [Find out why a file failed](#find-out-why-a-file-failed) |
| "One or more of your uploaded items needs to be processed before they can be added to the gallery.", then nothing | [Find out why processing never finishes](#find-out-why-processing-never-finishes) |
| The item is in the gallery, but has no thumbnail | [Turn on and rebuild thumbnails](#turn-on-and-rebuild-thumbnails) |

If the message is about the file's size or your [storage quota](../concepts/storage-quotas.md), see [Set upload limits and storage quotas](./set-upload-limits.md) instead.

## Before you start

You need the **Manage options**, **View logs** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md). To test PHP, you also need [access to the server's command line](../../../installing/command-line/use-the-command-line.md).

:::note[XenForo Cloud]
On XenForo Cloud, FFmpeg is set up for you. If ordinary videos aren't processed, [contact support](../../../account/customer-area/contact-support.md).
:::

## Check the FFmpeg settings

XenForo tests FFmpeg each time you save its settings, so saving them again shows what's wrong.

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Options > XenForo Media Gallery**.

2. Check that **Enable FFmpeg features** and **Transcode media** are selected. If they aren't, [set up FFmpeg](./set-up-ffmpeg.md).

3. Select **Save**, and look for one of these messages:

   | Message | What to do |
   | --- | --- |
   | "Could not find FFmpeg at the path specified." | Correct **FFmpeg binary path**. FFmpeg may have moved, or not be installed. |
   | "Could not execute FFmpeg at the path specified." | Check that the path leads to FFmpeg itself, and that the user PHP runs as for your website is allowed to run it. |
   | "This FFmpeg build does not meet the requirements. Please upgrade to a build with input format and protocol allowlist support." | Install a newer FFmpeg. Media Gallery 2.3.14 and later need this, so it can appear after an upgrade. |
   | A message that an encoder "is required" | Install an FFmpeg build that includes the encoder. See [FFmpeg requirements](./ffmpeg-requirements.md). |
   | "PHP binary path could not be verified." | Correct **PHP binary path**. |

If you get a general error instead, look in the [server error log](../../../running/system/logs-and-maintenance/review-server-error-log.md). An entry about an undefined function `exec()` means that your host has turned off the PHP function that starts FFmpeg. Ask them to allow it.

When the settings save without a message, upload the file again. To undo the fix, put the earlier path back.

## Find out why a file failed

1. Upload a different video that also needs converting, such as one that isn't H.264. If it works, the problem is the first file: it may be damaged, or in a format that FFmpeg can't read. Convert it on a computer to an MP4 file with H.264 video and AAC audio, or to MP3 for audio, and upload that.
2. If every file fails, go to **Logs > Errors > Server error log** and open the entry from the time of the upload:
   - "failed to be transcoded" means that FFmpeg ran but didn't produce a usable file. [Check the FFmpeg settings](#check-the-ffmpeg-settings).
   - "failed to be created" means that the file was converted, but couldn't be added. Check that the member can still add media to that [album](../concepts/albums.md) or [category](../concepts/categories.md).

A failed file isn't tried again. The member has to upload it again, and gets an alert when it's in the gallery.

## Find out why processing never finishes

Files wait in a queue, and a [background job](../../../concepts/system/background-jobs.md) starts converting them. A long video can take a while, so work through these checks only if nothing arrives.

1. Go to **Setup > Options > XenForo Media Gallery** and check that **Transcode media** is still selected. While it's off, files that are already in the queue wait.

2. Look for new entries in the server error log. For example, "Could not find FFmpeg at the path specified." can appear there with no alert to the member.

3. Check that background jobs run. See [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md).

4. On the server, in your board's folder, test the PHP program named in **PHP binary path**. Run it as the user PHP runs as for your website, such as `www-data`:

   ```bash
   sudo -u www-data <php-binary-path> src/addons/XFMG/Ffmpeg/transcoder.php
   ```

   It should say "No queue ID specified." Anything else means that this PHP can't run the conversion. The path must be for the command line version of PHP, not PHP-FPM or CGI. Ask your host for the right one, and enter it in **PHP binary path**.

5. If it all worked until recently, a conversion may have been cut off, for example by a server restart or by an error that you found in the log. It still counts toward **Transcode limit**, so with a limit of 1 it blocks every later file. Raise **Transcode limit** by one, and leave it there: the interrupted file goes on counting.

Then upload a short video that needs converting, such as one that isn't H.264. The member who uploads it should get an alert that it "has finished processing". A file that waited more than a day is dropped without an alert, and so is one that was cut off, so ask members to upload those again.

## Turn on and rebuild thumbnails

1. Go to **Setup > Options > XenForo Media Gallery**. Under **Enable FFmpeg features**, select **Generate thumbnails**, then **Save**.

2. Upload a video to check that it gets a thumbnail.

   If it doesn't, although FFmpeg passed XenForo's test, check your FFmpeg version. XenForo makes thumbnails with FFmpeg's `-vsync` option, which FFmpeg 9.1 no longer has, and no error appears. [Set up FFmpeg for video and audio](./set-up-ffmpeg.md) has a command that checks for it. If it's missing, use a different version of FFmpeg.

3. For items that are already in the gallery, run **Rebuild media thumbnails**. See [Rebuild gallery data](./rebuild-gallery-data.md).

An audio file gets a thumbnail only if it has a cover picture inside it. To give any item a picture of your choice, [change its thumbnail](../posting/change-a-thumbnail.md).

To undo the fix, clear **Generate thumbnails**. Existing thumbnails stay until the next rebuild.

## If none of these fixed it

Note your XenForo and Media Gallery versions, the FFmpeg version, the exact message and any entries from the server error log. Keep a file that fails. Then see [Get help with XenForo](../../../get-started/get-help.md).

## Related

- [Set up FFmpeg for video and audio](./set-up-ffmpeg.md)
- [Your upload isn't showing yet](../posting/upload-not-showing.md): for members
- [Uploads fail or files are too large](../../../troubleshooting/features/uploads-fail.md)
