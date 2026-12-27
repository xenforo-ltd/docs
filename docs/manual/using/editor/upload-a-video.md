---
title: Upload a video
description: Attach video and audio files that play inside a post.
type: how-to
covers:
  - feature:XF:upload-video
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Upload a video or audio file of your own to play it inside your message. You can do this in [posts](../../concepts/content/threads-and-posts.md), [direct messages](../direct-messages/index.md), [profile posts](../profiles/post-on-profiles.md) (messages on a member's profile) and comments on them, if the board's administrators allow it. For a video that's already on a site such as YouTube, [paste its link](./embed-media.md) instead.

## Before you start

- Video and audio uploads are off on a new board. An administrator turns them on, chooses the largest size (audio files must also fit the size limit for other attachments), and gives members a separate [permission](../../concepts/groups-and-permissions/permissions.md) for posts, profile posts and direct messages. See [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md).
- XenForo accepts these types:
  - **Video:** `.mp4`, `.m4v`, `.mp4v`, `.mov`, `.mpg`, `.mpeg`, `.ogv` and `.webm`
  - **Audio:** `.mp3`, `.ogg`, `.opus` and `.wav`

XenForo doesn't convert the file, so whether it plays can depend on the reader's browser.

## Steps

1. Start your message, or [edit a post](../posting/edit-your-post.md) you've already made.
2. Select **Attach files**, below the [editor](./index.md), and choose the file. It appears in a list with its upload progress.
3. When the upload finishes, place the cursor where you want the player.
4. In the list, select **Insert** on the file. The player appears in the editor.
5. Post your message.

For a video, you can also use **Insert video** on the editor's toolbar, which uploads and places it in one go. In most cases it's behind a **More options...** button (three dots). If you can't find it, use **Attach files** as above.

If you skip step 4, the file is listed under your message, below the heading **Attachments**, and readers open it from there.

## Check that it worked

Play the file in your posted message. Readers who don't have permission to view attachments see a link in place of the player.

If the file is refused, the reason appears in its place in the list:

- **"The file is too large to be uploaded."** or **"The uploaded file is too large."**: make the file smaller or shorter, or put it on a video site and paste the link.
- **"The uploaded file does not have an allowed extension."**, followed by the types you can use: you can't upload that type of file, or can't upload video and audio there.

## Undo the change

To delete the file, [edit your post](../posting/edit-your-post.md) and select the trash can icon on the file in the list. The file is deleted straight away, even if you don't save the edit, so keep your own copy.

To remove only the player and leave the file under your message, delete the player in the editor and save.

## Related

- [Attach files and images](./attach-files.md)
- [Embed media and links](./embed-media.md)
- [Uploads fail or files are too large](../../troubleshooting/features/uploads-fail.md): for administrators
