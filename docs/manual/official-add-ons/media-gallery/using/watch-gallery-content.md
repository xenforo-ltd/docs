---
title: Watch media, albums and categories
description: Get alerts or emails about new media and comments in items, albums and categories, and stop them later.
type: how-to
covers:
  - feature:XFMG:watch-media-and-albums
  - feature:XFMG:watch-category
  - feature:XFMG:manage-watched
  - route:XFMG:public:media/categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

When you watch something in the [media gallery](../index.md), XenForo tells you about activity in it with an [alert](../../../using/notifications/read-your-alerts.md) (a notice on the board), an email, or both. You can watch a media item (a picture, video or audio clip), an [album](../concepts/albums.md) or a [media category](../concepts/categories.md). Any [logged-in](../../../using/account/log-in.md) member can watch anything they can open.

| If you watch | You can be told about |
| --- | --- |
| A media item | New comments on it |
| An album | New media in it, new comments on the album itself, or both |
| A category | New media in it and, if you want, in its sub-categories |

You may already be watching media and albums you added or commented on, because XenForo can [watch content automatically](../../../using/notifications/watch-content-automatically.md).

## Steps

### Start watching

Only categories that hold media items directly have a **Watch** button. In a category that holds albums, watch the albums you're interested in. Watching a category doesn't tell you about media in albums, even with sub-categories included.

1. Open the media item, album or category. In a list of media, select the item's title, because the picture opens the [lightbox](./view-a-media-item.md) (the viewer that opens over the list) instead. With a mouse, point at the picture to see the title.
2. Select **Watch**. For a media item, it's below the title and description. For an album or category, it's above the list of media.
3. Under **Send notifications for**, choose what you want to hear about. **Don't send notifications** only adds the item to your watched list, as a kind of favorite.
4. Under **Send notifications via**, select **Alerts**, **Emails** or both.
5. For a category, clear **Include notifications for content in sub-categories** if you want only the category itself.
6. Select **Watch**.

You aren't told about your own media and comments, or those of members you [ignore](../../../using/profiles/ignore-a-member.md).

### Review or change what you watch

1. Select **Media** in the navigation at the top of the page.
2. In the row of links below it, select the arrow beside **Watched**. On a narrow screen, open the menu with the button at the left of the navigation bar instead. **Watched media**, **Watched albums** and **Watched categories** are listed directly under **Media**.
3. Select **Watched media**, **Watched albums** or **Watched categories**. Each entry shows what you're told about and how, such as **New comment** and **Alerts**.
4. Select the checkbox on each entry you want to change, or **Select all** for the whole page.
5. In the **With selected...** menu at the bottom, choose an action, such as **Disable email notification** or **Stop watching**, then select **Go**.

To change all your watched media or albums at once, select **Manage watched media** or **Manage watched albums** at the top of the page, choose an action, then select **Confirm**. Once you stop watching everything, you can't get the list back.

Except for a category's sub-categories, the list can't change what you hear about, only how. To hear about comments as well as media in an album, or to start getting notifications after choosing **Don't send notifications**, unwatch the item and watch it again.

## Check that it worked

The button now says **Unwatch**, and the item is in your watched list.

If alerts don't arrive, look under [your alert preferences](../../../using/notifications/alert-preferences.md). **Comments on a watched media item or album** and **Adds a new media item to a watched album or category** each need **Alert** selected.

## Undo the change

Open the media item, album or category, select **Unwatch**, then select **Unwatch** again to confirm. If you comment on it later, XenForo may start watching it for you again, depending on your preferences.

## Related

- [Find new and unviewed media](./find-new-media.md): check for new media yourself
- [Follow the gallery by RSS](./follow-the-gallery-by-rss.md): use a feed reader instead
- [Manage watched threads and forums](../../../using/notifications/manage-watched-content.md)
