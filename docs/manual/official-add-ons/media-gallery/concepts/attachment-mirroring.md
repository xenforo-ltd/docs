---
title: Attachment mirroring
description: How images and video attached to forum posts can be copied into a gallery category automatically.
type: explanation
covers:
  - concept:XFMG:attachment-mirroring
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Attachment mirroring adds the images, videos and audio files that members attach to forum [posts](../../../concepts/content/threads-and-posts.md) to the [XenForo Media Gallery](../index.md) as well. A photo posted in a "Show us your garden" [forum](../../../concepts/forums/index.md), for example, can also appear in a "Gardens" [media category](./categories.md), without the member uploading it twice. It's off until an administrator [sets it up](../running/mirror-forum-attachments.md) for a forum.

:::warning
Everyone who can view the media category can see the mirrored files, even if they can't view the forum. Don't mirror a private forum into a category that more people can see.
:::

## How forums and categories are linked

Each forum can be mirrored into one category, and a category can collect from several forums. The category's type must be **Media items only**, so you can't mirror into albums.

From then on, each new attachment in the forum becomes a media item if:

- it's a type of media the category accepts, with a file extension the gallery allows;
- it already plays in a browser, because mirroring doesn't [convert video or audio](./transcoding.md);
- the member who wrote the post uploaded it. A file that a moderator adds to somebody else's post isn't mirrored.

Links to videos on other sites aren't attachments, so they aren't mirrored.

## What the media item is like

The item belongs to the member who wrote the post, and its title is the file's name. It has its own comments, ratings and [reactions](../../../concepts/content/reactions.md), separate from the post's. Its page says "Originally posted in" with a link to the thread, for people who can view the thread.

The member doesn't need permission to add media, and the file doesn't count towards their [storage quota](./storage-quotas.md). If they have neither **Add media items without approval** nor **Approve / unapprove media items** in that category, the item [waits for approval](../moderating/approve-gallery-content.md). It also waits if the post does, and approving the post doesn't approve the item.

The post and the item share one stored file. Cropping, rotating or [watermarking](./watermarks.md) the image in the gallery changes the picture in the post too.

## What happens when something changes

[Soft deletion](../../../concepts/content/soft-and-permanent-deletion.md) hides something but keeps it, so a moderator can bring it back. Changes to a mirrored post affect its media item like this:

| Change in the forum | What happens to the media item |
| --- | --- |
| The post or thread is soft-deleted or [unapproved](../../../concepts/content/content-states.md) | It's soft-deleted. Restoring the post doesn't restore it |
| The attachment, post or thread is permanently deleted | It's permanently deleted, with its comments and ratings |
| The thread moves to a forum mirrored into another category | It moves to that category |
| The thread moves to a forum that isn't mirrored | It's permanently deleted, with its comments and ratings |

It doesn't work the other way: deleting the media item leaves the post and its attachment as they are.

## Existing attachments

Changing which forums are mirrored affects only later attachments. To bring existing ones into line, an administrator runs the **XFMG: Sync attachment media mirroring** tool. It adds items for older attachments, moves items whose category has changed, and permanently deletes items from forums that are no longer mirrored, with their comments and ratings. Unlike new attachments, older ones are left out if their author has neither of those permissions in the category. See [Mirror attachments into the gallery](../running/mirror-forum-attachments.md).

## Related

- [Mirror attachments into the gallery](../running/mirror-forum-attachments.md)
- [Set media category permissions](../running/set-category-permissions.md): control who can view the category
- [Media types](./media-types.md)
- [Attachments and file storage](../../../concepts/system/attachments-and-file-storage.md)
