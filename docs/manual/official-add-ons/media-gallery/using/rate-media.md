---
title: Rate media and albums
description: Give a star rating, with a comment if the board requires one, change it later, and see who rated.
type: how-to
covers:
  - feature:XFMG:rate
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A rating is a score from one to five stars that you give a media item (an image, video, audio file or embed) or an [album](../concepts/albums.md) in the [Media Gallery](../index.md). The gallery shows the average to everyone who can view the item or album. Logged-in members can rate if they have the **Rate media items** or **Rate album** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

## Before you start

- You can't rate your own media or albums.
- Ratings aren't anonymous. The owner can get an [alert](../../../using/notifications/read-your-alerts.md) with your name.
- You can't remove a rating once you've given it, but you can change it.

## Steps

1. [Open the item](./view-a-media-item.md) or the album.
2. Select **Leave a rating**. For a media item, it's under the description. For an album, it's above the media.
3. Select a star. The words run from **Terrible**, for one star, to **Excellent**, for five.
4. Under **Leave a comment**, say why if you want to. If the box is marked **Required**, you have to write something. Everyone who can see the comments can read it, with your stars beside your name.
5. Select **Submit rating**.

If there's no comment box, you don't have permission to [comment](./comment-on-media.md) there, but you can still rate.

### Change your rating

Follow the same steps again. The window says "This rating will replace your previous rating." If you wrote a comment with the first rating, it stays as an ordinary comment, without the stars. [Delete it](./comment-on-media.md#delete-your-comment) if you don't want both.

### See who rated

Members who left a comment with their rating have stars beside their name in the comments.

XenForo has a list of everyone who rated, but no link to it. To open it, you need the number at the end of the address of the item or album, such as `123` in `my-photo.123`. Then enter one of these addresses in your browser, with your board's address in place of `<board-url>`:

- **A media item:** `<board-url>/media/media-ratings/123/ratings`
- **An album:** `<board-url>/media/album-ratings/123/ratings`

If your board's addresses contain `index.php?`, put it before `media`, as in `<board-url>/index.php?media/media-ratings/123/ratings`.

## Check that it worked

The page reloads. Under **Media information**, or **Album information** for an album, **Rating** shows the average in stars and the number of ratings, now including yours. If you wrote a comment, it's in the list with your stars.

## Undo the change

You can't remove a rating. To give a different score, [change your rating](#change-your-rating).

## Related

- [React to media, albums and comments](./react-to-media.md): a quicker response, without a score
- [Filter and sort media and albums](./filter-and-sort-media.md): put the highest rated first
- [Media Gallery options](../reference/options.md): for administrators, how to require a comment
