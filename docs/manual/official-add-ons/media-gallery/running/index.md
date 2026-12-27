---
title: Media Gallery administration
description: Set up Media Gallery categories, permissions, upload limits, watermarks and video processing.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[XenForo Media Gallery](../index.md) is an [add-on](../../../concepts/board/add-ons.md) that gives your board a place for members' images, videos and audio. These pages are for administrators who set it up and look after it. You need the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md) for most of them.

The gallery's own pages are in the **Media** section of the [admin control panel](../../../running/system/admin-control-panel/index.md). Its options are under **Setup > Options > XenForo Media Gallery**, and what members can do in it is set with your other [permissions](../../../concepts/groups-and-permissions/permissions.md).

A new gallery works as soon as you install it. It has one category, called "Example category", and logged-in members can upload to it. Before you announce the gallery, rename that category or replace it, and check the permissions and upload limits.

## Build the categories

A [media category](../concepts/categories.md) is a section of the gallery. It holds either media items (single images, videos and the like) or [albums](../concepts/albums.md), or it groups other categories.

- [Create a media category](./create-a-category.md)
- [Sort, edit and delete media categories](./manage-categories.md)
- [Choose a category's media types](./choose-allowed-media-types.md): images, videos, audio files or embeds
- [Feature new media automatically](./auto-feature-a-category.md): show everything added to a category in your board's [featured content](../../../using/finding-content/featured-content.md)

## Decide what members can do

- [Set up gallery permissions](./set-up-gallery-permissions.md): for the whole gallery
- [Set media category permissions](./set-category-permissions.md): for one category, including making it private
- [Set upload limits and storage quotas](./set-upload-limits.md): a new gallery has none of its own
- [Turn on personal albums](./turn-on-personal-albums.md): albums that belong to a member, not to a category

## Add to what the gallery does

- [Create custom media fields](./create-media-fields.md): ask for extra details, such as the camera used
- [Set up watermarking](./set-up-watermarking.md): stamp your logo on images
- [Mirror attachments into the gallery](./mirror-forum-attachments.md): copy files posted in your forums

## Process video and audio

FFmpeg is a separate program that converts videos and audio into formats the gallery can play. Without it, the gallery refuses files that need converting.

:::note[XenForo Cloud]
On XenForo Cloud, FFmpeg is set up for you.
:::

- [FFmpeg requirements](./ffmpeg-requirements.md)
- [Set up FFmpeg for video and audio](./set-up-ffmpeg.md)
- [Video or audio uploads aren't processed](./video-uploads-fail.md)

## Show the gallery around your board

- [Show gallery content in widgets](./show-gallery-widgets.md)
- [Add the gallery to activity summaries](./add-gallery-to-activity-summary.md): the emails sent to members who haven't visited for a while
- [Change how the gallery looks](./change-gallery-appearance.md)

## Maintain the gallery

- [Batch update media and albums](./batch-update-media.md): change or delete many at once
- [Rebuild gallery data](./rebuild-gallery-data.md): fix wrong counts or missing thumbnails

## Related

- [Media Gallery concepts](../concepts/index.md): how albums, categories and media types fit together
- [Media Gallery moderation](../moderating/index.md): deal with what members upload
- [Media Gallery imports](../importing/index.md): bring in a gallery from other software
- [Media Gallery reference](../reference/index.md): every option, permission and widget
