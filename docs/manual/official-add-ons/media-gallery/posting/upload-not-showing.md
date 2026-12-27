---
title: Your upload isn't showing yet
description: Find out whether your media is still being processed, awaiting approval or in a private album, and when others can see it.
type: troubleshooting
covers:
  - feature:XFMG:media-approval-and-processing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Media you add to the [Media Gallery](../index.md) can take a while to appear, for you or for other people. Usually it's being processed, or it's waiting for a [moderator](../../../moderating/concepts/moderators.md) to approve it. Uploading it again doesn't speed up either one, and can leave you with two copies.

## Before you start

Look for the item in your own media. Select **Media** in the navigation at the top of the page, then **Your media** in the **Navigation** list at the side. On a narrow screen, the top navigation is behind the button with three lines, and the list opens when you select **Navigation**.

- If a video or audio file isn't there, start with the first section below.
- If an image or an item from another site isn't there, or other people can't see an item that is, start with the second. An item awaiting approval leaves this list about an hour after you add it.

## Wait for a video or audio file to be processed

Some video and audio files have to be [converted](../concepts/transcoding.md) so that they play in every browser. If yours does, you see this message when you save: "One or more of your uploaded items needs to be processed before they can be added to the gallery."

Until that's finished, the item isn't anywhere in the gallery, even for you. Only a set number of files are converted at once, so a long video or a busy board means a longer wait. You can leave the page. XenForo keeps the title, description and tags you entered.

You get an [alert](../../../using/notifications/read-your-alerts.md) either way:

- **"Your media item … has finished processing and has now been added to the gallery."** Select the alert to open the item.
- **"Unfortunately, the media item you uploaded … could not be processed."** Convert the file on your own device to an MP4 video (H.264 video with AAC audio) or an MP3 audio file, then [upload it](./upload-media.md) again.

Images, and items added from another site, are never processed.

## Wait for a moderator to approve it

Open the item's page. If it says "Awaiting approval before being displayed publicly.", only you and moderators can see it. There are two common reasons:

- Your [user group](../../../concepts/groups-and-permissions/user-groups.md) needs approval for everything it adds, because it doesn't have the **Add media items without approval** [permission](../../../concepts/groups-and-permissions/permissions.md).
- The board's spam checks picked out something in the title or description. They check only members who haven't posted many messages yet.

You don't get an alert when a moderator decides, so check the item's page. When the message is gone, everyone who can view that category or album can see the item. If a moderator rejects it, its page no longer opens.

About an hour after you add it, an item awaiting approval also drops out of the gallery's lists for you, including **Your media**. It isn't lost: its own page still opens, so keep that page's address.

## Check who can see the album

If the item is in an [album](../concepts/albums.md), other people also need to be able to view the album:

- **A personal album** may be limited to you, to registered members or to people you chose. [Change who can view or add to an album](../albums/change-album-privacy.md) explains how to open it up.
- **The whole album may be awaiting approval.** Open the album and look for "Awaiting approval before being displayed publicly.".

Media in a [media category](../concepts/categories.md) shows only to people the board allows to view that category.

## If none of these fixed it

[Contact the board's staff](../../../using/getting-around/contact-the-board.md). Tell them the item's title, when you added it, the category or album, and the type of file. Do this too if you were told a file needs processing and neither alert has come after a day.

## Related

- [Upload media](./upload-media.md): the types of file that don't need converting
- [Content awaiting approval](../../../using/posting/content-awaiting-approval.md): how approval works for posts and threads
- [Approve gallery content](../moderating/approve-gallery-content.md): for moderators
- [Video or audio uploads aren't processed](../running/video-uploads-fail.md): for administrators
