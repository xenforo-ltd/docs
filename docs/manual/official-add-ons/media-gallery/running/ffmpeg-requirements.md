---
title: FFmpeg requirements
description: The FFmpeg build and encoders needed for thumbnails and transcoding, and the need to run PHP from the command line.
type: reference
covers:
  - requirement:XFMG:ffmpeg
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

[FFmpeg](https://ffmpeg.org/) is a free program that reads and converts video and audio. The [Media Gallery](../index.md) uses it to make [thumbnails and posters](../concepts/thumbnails-and-posters.md) for video and audio, and for [transcoding](../concepts/transcoding.md): converting files to a format that browsers can play. It isn't part of XenForo, so you or your host must install it on the server. These are the requirements for the settings under **Enable FFmpeg features**, in **Setup > Options > XenForo Media Gallery**.

FFmpeg is optional. Without it, the gallery still accepts H.264 video with AAC or MP3 sound in an MP4-style file, and MP3 audio, but doesn't make thumbnails for them. It refuses other video and audio.

## Requirements checked when you save

XenForo runs FFmpeg when you save the options, and shows one of these messages if a requirement isn't met. An encoder is the part of FFmpeg that writes one format, and each build of FFmpeg has its own set.

| Requirement | Needed for | Message if it's missing |
| --- | --- | --- |
| FFmpeg exists at the path you entered | Everything | "Could not find FFmpeg at the path specified." |
| PHP can run FFmpeg | Everything | "Could not execute FFmpeg at the path specified." |
| The `-format_whitelist` and `-protocol_whitelist` options, and a release from 2013 or later | Everything | "This FFmpeg build does not meet the requirements. Please upgrade to a build with input format and protocol allowlist support." |
| The `png` encoder | Everything | "The 'png' encoder is required for generating thumbnails." |
| The `aac` or `libvo_aacenc` encoder | Everything, even if you don't use transcoding | "The 'aac' or 'libvo_aacenc' encoder is required for transcoding audio." |
| The `libx264` encoder | **Transcode media** | "The 'libx264' encoder is required for transcoding video." |
| PHP exists at the path you entered | **Transcode media** | "PHP binary path could not be verified." |

## Requirements that aren't checked

XenForo accepts a build without these, but the feature then fails.

| Requirement | Needed for | Notes |
| --- | --- | --- |
| An MP3 encoder, such as `libmp3lame` | Converting audio | Converted audio is always MP3. |
| The `-vsync` option | **Generate thumbnails**, **Generate posters** | FFmpeg 9.1 no longer has this option, so XenForo can't make thumbnails or posters with it. |

## PHP requirements

| Requirement | Needed for |
| --- | --- |
| PHP's `exec` function. Some hosts turn it off with the `disable_functions` setting in `php.ini`. | Everything |
| A PHP program that runs from the command line, on the same server | **Transcode media** |

Transcoding runs in the background as a separate PHP process, so that a long conversion doesn't hold up the website. That's why XenForo asks for a **PHP binary path**.

## Formats that can be converted

XenForo lets FFmpeg read only these types of file. Adding another extension to the [gallery's lists](./set-upload-limits.md) doesn't make it work.

| Type of file | Common extensions |
| --- | --- |
| MP4 and QuickTime | `mp4`, `m4v`, `mov` |
| Matroska and WebM | `mkv`, `webm` |
| AVI | `avi` |
| Windows Media | `wmv`, `asf`, `wma` |
| Ogg | `ogg`, `ogv` |
| MP3 | `mp3` |
| WAV | `wav` |
| FLAC | `flac` |

Video is converted to MP4, with H.264 video and AAC sound. Audio is converted to MP3.

## Related

- [Set up FFmpeg for video and audio](./set-up-ffmpeg.md): install, check and turn it on
- [Video or audio uploads aren't processed](./video-uploads-fail.md)
- [Server requirements](../../../installing/install/server-requirements.md): what XenForo itself needs
