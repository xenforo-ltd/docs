---
title: Upload limits and storage quotas
description: Per-group limits on file size, image dimensions and total storage, and how remaining quota is shown to members.
type: explanation
covers:
  - concept:XFMG:storage-quotas
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Upload limits decide how large a file a member can add to the [XenForo Media Gallery](../index.md). A storage quota decides how much one member can keep there in total. Administrators set both as [permissions](../../../concepts/groups-and-permissions/permissions.md), so each [user group](../../../concepts/groups-and-permissions/user-groups.md) can have its own: for example, 50 MB for most members and 500 MB for supporters.

A new installation sets no limits. Until you [set your own](../running/set-upload-limits.md), only your server's limit on the size of an upload applies.

## The four limits

The limits are under the heading **XFMG: Upload quotas** when you [set a group's permissions](../running/set-upload-limits.md). Each one is either **Unlimited** or a number.

| Permission | What it limits | What happens to an upload that's over |
| --- | --- | --- |
| **Maximum allowed storage (MB)** | Everything the member has uploaded to the gallery, added together | It's refused, and the message says how much space is left |
| **Maximum file size (MB)** | Each file | It's refused: "The uploaded file is too large." |
| **Maximum image width** | The width of each image, in pixels | The image is scaled down to fit |
| **Maximum image height** | The height of each image, in pixels | The image is scaled down to fit |

If an image is over the width or height limit and has too many pixels for the server to scale it down, it's refused: "The uploaded image is too big."

:::warning
**Maximum file size (MB)** doesn't apply to MP4, M4V, MOV or WebM videos, however large they are. For those files, only the storage quota and your server's own upload limit apply.
:::

When a member is in several groups, the highest number wins, and **Unlimited** beats any number. If the result is `0`, there's no limit. To stop a group uploading, take away its **Add media items** permission instead. That doesn't stop a member adding to an album that they already own in a category.

## Different limits in one category

File size, image width and image height can be different in a single [media category](./categories.md), through its [category permissions](../running/set-category-permissions.md). An [album](./albums.md) in a category follows that category's limits. A personal album, which isn't in a category, follows the member's gallery-wide ones.

The storage quota is always for the whole gallery.

## What counts towards the quota

A file counts towards the quota of the member who uploaded it, even in another member's album. If the gallery [converts a video or audio file](./transcoding.md), the size of the converted file counts.

These don't count:

- Media embedded from other sites, because there's no file on your server.
- Items that are deleted or [awaiting approval](../../../concepts/content/content-states.md). They count again if a moderator restores or approves them.
- Forum attachments that are [mirrored into the gallery](./attachment-mirroring.md).

When a whole album is [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md) (hidden, but still stored), its items keep counting. An administrator can correct the figures by [rebuilding the user media quotas](../running/rebuild-gallery-data.md).

If you lower a limit, files already in the gallery stay. A member who is over the new quota can't upload more until they've deleted enough.

## What members see

The page for adding media has a box that lists the limits that apply there, such as **Max. dimensions**, **Max. file size** and **Remaining storage**. Pointing at the remaining storage shows a message such as "Using 20 MB of your 50 MB quota." A limit that isn't set isn't listed.

The **XFMG: Gallery statistics** [widget](../../../concepts/board/widgets.md), a block that you can [add to gallery pages](../running/show-gallery-widgets.md), also shows each member how much they've stored, as **Your usage**.

## Related

- [Set upload limits and storage quotas](../running/set-upload-limits.md)
- [Media types](./media-types.md): which kinds of file the gallery accepts
- [About Media Gallery permissions](./permissions.md)
- [Upload media](../posting/upload-media.md): what members do
- [Media Gallery media and upload quota permissions](../reference/permissions/media-and-upload-quota.md)
