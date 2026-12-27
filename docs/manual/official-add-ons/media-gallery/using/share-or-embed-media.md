---
title: Share media or embed it in a post
description: Copy links and BB code, or insert gallery items into a post with the editor's gallery button.
type: how-to
covers:
  - feature:XFMG:share-and-embed
  - route:XFMG:public:media/dialog
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

You can send someone a link to a media item (a picture, video or audio clip) or an [album](../concepts/albums.md) in the [media gallery](../index.md), or show it inside a [post](../../../concepts/content/threads-and-posts.md) on the same board. Anyone who can open an item can share it. To insert gallery content with the button in the message editor, you need to be [logged in](../../../using/account/log-in.md).

Sharing doesn't give anyone extra access. People who aren't allowed to view an item, for example because of the [album's privacy](../concepts/album-privacy.md), still can't see it.

## Steps

### Share a link, or copy a code for a post

1. Open the media item or album. In a list of media, select the item's title, because the picture opens the [lightbox](./view-a-media-item.md) (the viewer that opens over the list) instead. With a mouse, point at the picture to see the title.
2. Find **Share this media** or **Share this album**. It's in the column at the side of the page or, on a narrow screen, near the bottom.
3. Choose how to share:
   - **Send a link:** select a service, or the link icon to copy the page's address. A phone may show one **Share** button, which opens its own share menu.
   - **Copy a code or image address:** select the copy icon beside one of the fields in the table below. If there's no icon, select the field and copy the text yourself.
4. If you copied a code, paste it into your message.

Most of the fields hold codes. The codes are [BB code](../../../concepts/content/bb-code.md), short tags in square brackets that XenForo turns into formatting.

| Field | What it gives you | Shown for |
| --- | --- | --- |
| **Copy image link** | The address of the picture alone, without its page | Images |
| **Copy image BB code** | The full-size picture in your message | Images |
| **Copy MEDIA BB code** | The player from the original website | Media added from another site |
| **Copy URL BB code with thumbnail** | A small picture that links to the item or album | Anything with a thumbnail |
| **Copy GALLERY BB code** | A box with the item, its title, its owner and the date | All media and albums |

For an album, the box from **Copy GALLERY BB code** has up to 10 thumbnails.

### Insert gallery content from the editor

This needs a button that isn't on the [editor's](../../../using/editor/index.md) toolbar until an administrator [adds it](../../../running/forums-and-content/posting/customize-the-editor-toolbar.md). If you don't have it, copy the GALLERY BB code instead.

1. In the editor, place the cursor where you want the media.
2. Select **Gallery embed**, the button with a camera icon. It may be behind **More options...** (three vertical dots). A window titled **Embed media** opens.
3. Select a tab: **Your media**, **Your albums** (only if you have one), **Other's media** or **Other's albums**.
4. Select each item you want. You can choose several, from more than one tab. If something isn't listed, even after you select **More...**, use **Copy GALLERY BB code** on its own page.
5. Select **Continue**. The editor shows a `[GALLERY]` tag for each item. The tags become boxes when you post the message.

Each `[GALLERY]` tag counts as an image towards the board's limit on images in a message.

## Check that it worked

Post the message, or preview it first. The media or album appears in a box, and its title links to the gallery. Someone who can't view it sees a plain link instead, such as "View media item 12".

To check a link, open it in a private browser window, where you aren't logged in. You see what a guest sees.

## Undo the change

To take media out of a message, [edit your post](../../../using/posting/edit-your-post.md) and delete its code or `[GALLERY]` tag. The item stays in the gallery.

## Related

- [Embed a post or thread from the board](../../../using/editor/embed-board-content.md): a gallery link pasted on its own line becomes a box too
- [Change who can view or add to an album](../albums/change-album-privacy.md)
- [Sharing options](../../../reference/options/sharing.md): for administrators, which services appear
