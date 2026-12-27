---
title: Embed media and links
description: Paste a video, social post or page link to show it as an embedded player or preview card.
type: how-to
covers:
  - feature:XF:embed-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

When you paste a link into a message, XenForo can show what it leads to. A link to a video, song or social media post becomes an embed: the content itself, such as a player, inside your message. A link to another web page becomes a preview card with the page's title, description and picture. Anyone who can write in the [message editor](./index.md) can do this, for example in a [post](../../concepts/content/threads-and-posts.md) or a [direct message](../direct-messages/index.md).

## Before you start

The board's administrators choose which websites can be embedded, and can turn embeds and preview cards off. XenForo comes with 18 sites, including YouTube, Spotify, Instagram, TikTok and X. [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md) explains how each kind works.

## Steps

Pasting the link is enough for both embeds and preview cards. The **Media** button is another way to add an embed.

### Paste a link

1. Copy the address of the video, social media post or web page.
2. In the editor, paste it on a line of its own. An embed also works in the middle of a sentence, but a preview card doesn't.
3. Post your message. Until then, the editor shows only the address.

### Use the Media button

1. On the editor's toolbar, select **Media**, the icon of a photo and a video. If you don't see it, select each **More options...** button (three dots) on the toolbar: in a narrow editor, some buttons move there.
2. Check that the website is listed under **Approved sites**.
3. Paste the address into **Enter media URL**, then select **Continue**. XenForo adds a `[MEDIA]` tag to your message ([BB code](../../concepts/content/bb-code.md), a tag in square brackets), which becomes the embed when you post it.

If you see "The specified URL cannot be embedded as media.", the site isn't approved, or the address isn't for a single item. Copy the address from the page of the video, song or post itself.

### Keep an ordinary link

To stop a link from becoming an embed or a card, give it text of its own:

1. On the toolbar, select **Insert link**.
2. Enter the address in **URL** and your words in **Text**.
3. Select **Insert**.

## Check that it worked

Look at your message after you post it. A preview card can show a loading symbol for a moment while XenForo reads the page. If the board asks you to accept third-party cookies, you may need to select **Accept third party cookies** to see an embed.

If you see an ordinary link instead, or a preview card where you expected a player:

- **A video, song or social media post:** the site may not be approved, or your message may have too many embeds. The limit is 5 in each message, unless an administrator has changed it.
- **A web page:** check that the address is on its own line. If it is, see [Link previews don't appear](../../troubleshooting/features/link-previews-missing.md).

## Undo the change

[Edit your post](../posting/edit-your-post.md) and delete the address or the `[MEDIA]` tag. To keep a link without the embed or card, add it again as [an ordinary link](#keep-an-ordinary-link).

## Related

- [Embed a post or thread from the board](./embed-board-content.md): what happens to links to your own board
- [Upload a video](./upload-a-video.md): add a video file of your own
- [Attach files and images](./attach-files.md)
