---
title: Media Gallery options
description: The Media Gallery add-on's options, with what each one controls.
type: reference
covers:
  - option:XFMG:xfmgAlbumsPerPage
  - option:XFMG:xfmgAllowPersonalAlbums
  - option:XFMG:xfmgAudioExtensions
  - option:XFMG:xfmgCommentsPerPage
  - option:XFMG:xfmgDefaultViewPrivacy
  - option:XFMG:xfmgFfmpeg
  - option:XFMG:xfmgImageExtensions
  - option:XFMG:xfmgLightboxNavigation
  - option:XFMG:xfmgMaxDescriptionLength
  - option:XFMG:xfmgMaxTitleLength
  - option:XFMG:xfmgMediaIndexLimit
  - option:XFMG:xfmgMediaPerPage
  - option:XFMG:xfmgMinTagsPersonalAlbums
  - option:XFMG:xfmgOverrideStyle
  - option:XFMG:xfmgRequireComment
  - option:XFMG:xfmgThumbnailDimensions
  - option:XFMG:xfmgUnviewedCounter
  - option:XFMG:xfmgVideoExtensions
  - option:XFMG:xfmgWatermarking
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The XenForo Media Gallery add-on adds these [options](../../../concepts/board/options.md). Administrators change them in the admin control panel at **Setup > Options > XenForo Media Gallery**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable media list lightbox navigation {#xfmgLightboxNavigation}

If enabled, clicking on a media item in a list of media will open it in the lightbox where you can navigate through the list quickly and view information about and comment on the media.

- **Option ID:** `xfmgLightboxNavigation`
- **Type:** On or off
- **Default:** On
- **Read more:** [View a media item](../using/view-a-media-item.md), [Change how the gallery looks](../running/change-gallery-appearance.md)

## Maximum thumbnail dimensions {#xfmgThumbnailDimensions}

When adding media to the gallery, a thumbnail is created based on these dimensions. Album thumbnails are built to the same dimensions. If you change this value, you will need to rebuild the thumbnails (**Tools > Data maintenance > Rebuild caches**).

- **Option ID:** `xfmgThumbnailDimensions`
- **Type:** Several settings
- **Default:** Width: 300 pixels; Height: 300 pixels
- **Read more:** [Thumbnails and posters](../concepts/thumbnails-and-posters.md)

## Maximum media/album title length {#xfmgMaxTitleLength}

- **Option ID:** `xfmgMaxTitleLength`
- **Type:** A whole number from 30 to 65535, in characters
- **Default:** 150 characters
- **Read more:** [Upload media](../posting/upload-media.md)

## Maximum media/album description length {#xfmgMaxDescriptionLength}

- **Option ID:** `xfmgMaxDescriptionLength`
- **Type:** A whole number from 30 to 65535, in characters
- **Default:** 300 characters
- **Read more:** [Upload media](../posting/upload-media.md)

## Require comment when rating albums or media items {#xfmgRequireComment}

If checked all users who wish to rate an album or media item will be required to also write a comment.

- **Option ID:** `xfmgRequireComment`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Rate media and albums](../using/rate-media.md)

## Allow personal albums {#xfmgAllowPersonalAlbums}

If personal albums are disabled, albums can still be created inside album categories (if you create some). Personal albums allow the album owner to have granular control over privacy settings.

- **Option ID:** `xfmgAllowPersonalAlbums`
- **Type:** On or off
- **Default:** On
- **Read more:** [Turn on personal albums](../running/turn-on-personal-albums.md), [Albums and personal albums](../concepts/albums.md)

## Default personal album view privacy {#xfmgDefaultViewPrivacy}

This value will be used as the default view privacy value for any new personal albums being created.

- **Option ID:** `xfmgDefaultViewPrivacy`
- **Type:** One of: Album owner only; Registered members; Everyone
- **Default:** Everyone
- **Read more:** [Turn on personal albums](../running/turn-on-personal-albums.md), [Album privacy](../concepts/album-privacy.md)

## Minimum tags in personal albums {#xfmgMinTagsPersonalAlbums}

If you'd like for media items in personal albums to have a minimum number of tags, set that here. Set to 0 for no minimum.

- **Option ID:** `xfmgMinTagsPersonalAlbums`
- **Type:** A whole number, 0 or more
- **Default:** 0
- **Read more:** [Turn on personal albums](../running/turn-on-personal-albums.md), [Tag a media item](../posting/tag-media.md)

## Display unviewed media counter {#xfmgUnviewedCounter}

If enabled, the count of unviewed media will display above the "Media" navigation tab.

- **Option ID:** `xfmgUnviewedCounter`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Find new and unviewed media](../using/find-new-media.md)

## Override default style {#xfmgOverrideStyle}

The style selected here will be displayed on all Gallery pages instead of the default style.

- **Option ID:** `xfmgOverrideStyle`
- **Type:** One of your styles
- **Default:** None
- **Read more:** [Change how the gallery looks](../running/change-gallery-appearance.md)

## Only show media added within the last X days {#xfmgMediaIndexLimit}

If you have a large gallery, your media index or category view pages may load slowly. This option will mitigate that to only show media from the last X days. Set to 0 for unlimited. You can also control this on a per-category basis.

- **Option ID:** `xfmgMediaIndexLimit`
- **Type:** A whole number from 0 to 11000, in days
- **Default:** 0 days
- **Read more:** [Browse the media gallery](../using/browse-the-gallery.md)

## Allowed image extensions {#xfmgImageExtensions}

List the file extensions that are allowed to be uploaded for images. Use spaces or line breaks between extensions.

- **Option ID:** `xfmgImageExtensions`
- **Type:** Text, on several lines
- **Default:** `png`, `jpg`, `jpeg`, `jpe`, `gif`, `webp`
- **Read more:** [Set upload limits and storage quotas](../running/set-upload-limits.md), [Media types](../concepts/media-types.md)

## Enable image watermarks {#xfmgWatermarking}

To automatically watermark all uploaded images, enable watermarks and upload an appropriate image with a transparent background. Results will vary depending on the image chosen.

- **Option ID:** `xfmgWatermarking`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Add or remove a watermark on your media](../posting/watermark-your-media.md), [Set up watermarking](../running/set-up-watermarking.md), [Watermarks](../concepts/watermarks.md)

## Allowed video extensions {#xfmgVideoExtensions}

List the file extensions that are allowed to be uploaded for videos. Use spaces or line breaks between extensions.

- **Option ID:** `xfmgVideoExtensions`
- **Type:** Text, on several lines
- **Default:** `avi`, `m4v`, `mov`, `mp4`, `ogg`, `webm`, `wmv`
- **Read more:** [Media types](../concepts/media-types.md)

## Allowed audio extensions {#xfmgAudioExtensions}

List the file extensions that are allowed to be uploaded for audio. Use spaces or line breaks between extensions.

- **Option ID:** `xfmgAudioExtensions`
- **Type:** Text, on several lines
- **Default:** `wav`, `mp3`, `flac`
- **Read more:** [Media types](../concepts/media-types.md)

## Enable FFmpeg features {#xfmgFfmpeg}

- **Option ID:** `xfmgFfmpeg`
- **Type:** On or off, with more settings
- **Default:** Off
- **Read more:** [FFmpeg requirements](../running/ffmpeg-requirements.md), [Set up FFmpeg for video and audio](../running/set-up-ffmpeg.md), [Video or audio uploads aren't processed](../running/video-uploads-fail.md)

## Media items per page {#xfmgMediaPerPage}

The maximum number of media items to show per page.

- **Option ID:** `xfmgMediaPerPage`
- **Type:** A whole number from 5 to 100
- **Default:** 24
- **Read more:** [Browse the media gallery](../using/browse-the-gallery.md)

## Albums per page {#xfmgAlbumsPerPage}

The maximum number of albums to show per page.

- **Option ID:** `xfmgAlbumsPerPage`
- **Type:** A whole number from 5 to 100
- **Default:** 12

## Comments per page {#xfmgCommentsPerPage}

The maximum number of media or album comments to show per page.

- **Option ID:** `xfmgCommentsPerPage`
- **Type:** A whole number from 5 to 100
- **Default:** 10
- **Read more:** [Comment on media and albums](../using/comment-on-media.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Turn on personal albums](../running/turn-on-personal-albums.md)
- [Media types](../concepts/media-types.md)
- [Browse the media gallery](../using/browse-the-gallery.md)
- [Upload media](../posting/upload-media.md)
- [Change how the gallery looks](../running/change-gallery-appearance.md)
- [Options](../../../concepts/board/options.md)
- [Change an option](../../../running/system/admin-control-panel/change-an-option.md)
- [Media Gallery reference](./index.md)
