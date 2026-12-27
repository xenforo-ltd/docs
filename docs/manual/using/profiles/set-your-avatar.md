---
title: Set your avatar
description: Upload and crop a profile picture or use Gravatar.
type: how-to
covers:
  - feature:XF:avatar
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Your avatar is the small picture shown beside your name on the board. Any member whose [user group](../../concepts/groups-and-permissions/user-groups.md) has the **Upload an avatar** [permission](../../concepts/groups-and-permissions/permissions.md) can set one.

## Before you start

- You need to be logged in, with the **Upload an avatar** permission.
- To upload a picture, have a GIF, JPEG, PNG or WebP image ready, ideally at least 400 x 400 pixels.

## Steps

1. Select your username (on a narrow screen, your avatar) at the top of the page to open the [account menu](../getting-around/account-menu.md).
2. In the menu, select **Edit** on your current avatar. With a mouse, it appears when you point at the avatar. A window opens.
3. Follow one of the two forms below.

### Upload a picture

1. Select **Use a custom avatar**.
2. Under **Upload new custom avatar:**, choose your image file. It uploads straight away and replaces any picture you uploaded before, so keep your own copy of the old one if you might want it again.
3. Drag the preview to choose which part of the picture to keep.
4. Select **Okay**.

### Use Gravatar

[Gravatar](https://gravatar.com) is an outside service that links a picture to your email address. **Use Gravatar** appears only if the board's administrators have turned Gravatar support on.

1. Select **Use Gravatar**.
2. Enter the email address of your Gravatar. The field holds your account's email address, or a different one if you saved one before.
3. Select **Test** to preview the picture.
4. Select **Okay**.

## Check that it worked

Your new avatar appears at the top of the page and beside your [posts](../../concepts/content/threads-and-posts.md).

## If you can't upload a picture

| What you see | What to do |
| --- | --- |
| No **Edit** on your avatar | You don't have permission. If a notice says that your account is awaiting confirmation or approval, [deal with that first](../posting/cant-post-or-reply.md#check-for-a-notice-about-your-account). Otherwise, [ask the board](../getting-around/contact-the-board.md). |
| "The uploaded file is too large for the server to process." | The file is too big. Make the picture smaller, for example 400 x 400 pixels, and save it as a JPEG. |
| "The uploaded image is too big." | The picture has too many pixels. Make its width and height smaller. |
| "The uploaded file must be a valid image." or "The new avatar could not be processed. Please try another image." | The board can't read the file. Open it in an image editor and save a copy as a JPEG or PNG. Renaming the file doesn't convert it. |
| "The uploaded image contains invalid content. Please upload a different image." | Save a new copy from an image editor, or use another picture. |

If every picture fails, tell the board's administrators, who can follow [Images can't be processed](../../troubleshooting/features/images-not-processed.md).

## Undo the change

To remove your avatar, open the window again (steps 1 and 2) and select **Delete**. This removes your uploaded picture from the board, so you need your own copy to use it again. It also stops using Gravatar. XenForo then shows a default avatar, usually the first letter of your username.

If you use Gravatar and have no uploaded picture, there may be no **Delete** button. Clear the email address under **Use Gravatar** and select **Okay** instead.

To switch from Gravatar back to a picture you uploaded, open the window, select **Use a custom avatar**, then **Okay**.

## Related

- [Set your profile banner](./set-your-profile-banner.md)
- [Edit your account details](./edit-your-account-details.md)
- [Use a gallery image as your avatar](../../official-add-ons/media-gallery/using/use-an-image-as-your-avatar.md): on boards with the Media Gallery add-on
