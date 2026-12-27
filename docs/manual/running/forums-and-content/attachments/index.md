---
title: Set up attachments
description: Choose which files members can attach and how large they can be, optimize images, and clean up old attachments.
type: explanation
covers: []
replaces:
  - /manual/content/attachments
  - /manual/content/embeds/attachments
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An attachment is a file that a member uploads with something they write, such as a photo in a [post](../../../concepts/content/threads-and-posts.md). A new [board](../../../concepts/board/index.md) accepts common images, text files, PDFs and ZIP files. These pages are for administrators who want to change what members can attach, or look after the files already on the board.

If you're setting up a board, start with the limits. The starting maximum, 1,024 KB (1 MB) for each file, is smaller than many phone photos.

## Decide what members can attach

- [Set attachment limits](./set-attachment-limits.md): the types of file, their size, and how many go in one message. The limits apply to the whole board.

## Who can attach files

[Permissions](../../../concepts/groups-and-permissions/permissions.md) control who can attach files. For posts, they're **Upload attachments to posts** and **Upload video/audio to posts**, and **View attachments to posts** controls who can view the files. Direct messages and profile posts have their own upload permissions.

On a new board, the **Registered** [user group](../../../concepts/groups-and-permissions/user-groups.md), which every member is in, can attach files, including any video and audio you allow, to posts and profile posts. Only the **Administrative** and **Moderating** groups can attach files to direct messages, and only **Administrative** can attach video or audio there. Guests can't attach files anywhere.

To change this for a whole group, see [Set user group permissions](../../members/groups-and-permissions/set-user-group-permissions.md). To change it for a single [forum or category](../../../concepts/forums/index.md), see [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md).

## Look after uploaded files

- [Find and delete attachments](./find-and-delete-attachments.md): see which files take the most space or what one member uploaded, and remove files
- [Optimize uploaded images](./optimize-images.md): convert images to the WebP format, and remake thumbnails (the small previews of attached images) after you change their size

## Fix a problem

- [Uploads fail or files are too large](../../../troubleshooting/features/uploads-fail.md)
- [Images can't be processed](../../../troubleshooting/features/images-not-processed.md)

## Related

- [Attachments and file storage](../../../concepts/system/attachments-and-file-storage.md): where the files are kept, and who can open them
- [Attach files and images](../../../using/editor/attach-files.md): what members do
- [Attachment options](../../../reference/options/attachment.md): every option, with its default
- [Set upload limits and storage quotas](../../../official-add-ons/media-gallery/running/set-upload-limits.md): the Media Gallery add-on has its own limits
