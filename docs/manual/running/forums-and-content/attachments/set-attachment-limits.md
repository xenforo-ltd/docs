---
title: Set attachment limits
description: Choose which file extensions members may upload, the maximum size and dimensions, and how many attachments a message can have.
type: how-to
covers:
  - acp-task:XF:set-attachment-limits
replaces: []
verified: ""
sidebar_position: 2
---

An attachment is a file that a member uploads with a message, such as a photo in a [post](../../../concepts/content/threads-and-posts.md). Attachment limits decide which types of file the [board](../../../concepts/board/index.md) accepts, how large they can be, and how many go in one message. On a new board, each file can be up to 1,024 KB (1 MB), which is smaller than many phone photos. To change the limits, you need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The limits apply to posts, direct messages and profile posts, and to everyone, including administrators. They can't differ by forum or [user group](../../../concepts/groups-and-permissions/user-groups.md). What you can set for each forum and group is [who can attach files](#choose-who-can-attach-files).

## Before you start

Your server has its own maximum, and you can't set a file size above it. The text under **Maximum attachment file size** shows the figure in KB. On a self-hosted board, raise it through PHP's `upload_max_filesize` and `post_max_size` settings, or ask your host to: the lower of the two applies.

## Steps

1. In the admin control panel, go to **Setup > Options > Attachments**.
2. In **Maximum attachment file size**, enter the largest size in KB. 1 MB is 1,024 KB, so enter `5120` for 5 MB.
3. To accept video and audio, select **Allow video/audio uploads with maximum file size** and enter a size in KB for those files. The text under the option lists the extensions this adds. Audio files must also be within **Maximum attachment file size**.
4. In **Maximum attachments per message**, enter a number. `0` means no limit.
5. In **Allowed attachment file extensions**, list the types of file to accept, such as `pdf`. Put each on its own line or leave a space between them, and leave out the dot. Keep `webp` in the list if your board [optimizes images](./optimize-images.md): images are converted to that format as they're uploaded, and refused if it isn't allowed.
6. In **Maximum attachment image dimensions**, enter the largest width and height in pixels, or leave them blank for no limit. XenForo scales a larger image down to fit.
7. Select **Save**.

Setting dimensions helps members who post photos. XenForo scales an image down before it checks the file size, so with a limit such as 2,000 by 2,000 pixels, a photo that would have been too large is often accepted.

## Choose who can attach files

[Permissions](../../../concepts/groups-and-permissions/permissions.md) control who can attach files. For posts, they're **View attachments to posts**, **Upload attachments to posts** and **Upload video/audio to posts**. Direct messages and profile posts have their own upload permissions.

On a new board, the **Registered** group, which every member is in, can attach files, including any video and audio you allow, to posts and profile posts. Only the **Administrative** and **Moderating** groups can attach them to direct messages. Guests can't attach files anywhere.

To change this, see [Set user group permissions](../../members/groups-and-permissions/set-user-group-permissions.md), or [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md) to change it for a single forum.

## Check that it worked

On the board, start a reply, select **Attach files** under the editor, and choose a file that the old limits refused. It should appear in a list under the editor. A file over the size limit gets the message "The uploaded file is too large."

Files that were already attached stay as they are, even if they break the new limits.

## Related

- [Uploads fail or files are too large](../../../troubleshooting/features/uploads-fail.md)
- [Attach files and images](../../../using/editor/attach-files.md) and [Upload a video](../../../using/editor/upload-a-video.md): what members do
- [Attachment options](../../../reference/options/attachment.md): every option, with its default
- [Set upload limits and storage quotas](../../../official-add-ons/media-gallery/running/set-upload-limits.md): the Media Gallery add-on's own limits
- [Control which files can be uploaded](../../../official-add-ons/resource-manager/running/control-file-uploads.md): the Resource Manager add-on's own limits
