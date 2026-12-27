---
title: View gallery moderator actions
description: See what moderators have done to a media item or album and its comments, who did it and when.
type: how-to
covers:
  - mod-action:XFMG:gallery-moderator-log
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

XenForo keeps a list of what [moderators](../../../moderating/concepts/moderators.md) have done to each media item and [album](../concepts/albums.md) in the Media Gallery, and to the comments on it. Look at it to find out who changed or deleted something, or what has already been done before you step in.

For a media item, you need the **Edit any media items** or **Delete any media items** [permission](../../../concepts/groups-and-permissions/permissions.md). For an album, you need **Edit any album** or **Delete any album**.

## Steps

1. Open the media item or album.
2. Open the **•••** menu beside the **Watch** button. This is below the title and description for a media item, and above the list of media for an album.
3. Select **Moderator actions**.
4. Read the list, which starts with the newest action. **Moderator** is who did it, **Action** is what they did, and **Date** is when. A deletion includes the reason, if one was given.
5. For older actions, select **Continue...** below the list. It appears when there are more than 20.

### What the list includes

| Page | Actions |
| --- | --- |
| Media item | Changes to the title or description, approving, unapproving, deleting and undeleting, [featuring](./feature-media.md), and warnings |
| Album | Changes to the title or description, approving, unapproving, deleting and undeleting, warnings, media moved into it, and media moved from it to another album |
| Both | Editing, approving, unapproving, deleting and undeleting comments, and warnings for them |

An album's list doesn't include what was done to the media in it. Open the media item for that.

### What isn't in the list

- **Some changes to the content**: moving an album, moving media to a [category](../concepts/categories.md), and changes to [album privacy](./change-members-album-privacy.md), [tags](./edit-media-tags.md), [notes](./manage-image-notes.md), [watermarks](./watermark-members-media.md) or the image itself.
- **Content removed by the [spam cleaner](./check-ips-and-clean-spam.md).**
- **Actions by people who aren't moderators.** This includes administrators who haven't also been made moderators.
- **Old actions**, if an administrator has [set a limit on how long they're kept](../../../running/system/logs-and-maintenance/view-the-moderator-log.md). XenForo keeps them forever by default.

If the item has been permanently deleted, you can't open its list. An administrator can still find the actions in the [moderator log](../../../running/system/logs-and-maintenance/view-the-moderator-log.md), which covers the whole board.

## Check that it worked

The list opens. If there's nothing to show, you see "No moderator actions have been logged."

## Related

- [View a thread's moderator actions](../../../moderating/threads/moderator-log.md)
- [Delete and restore media and albums](./delete-and-restore-media.md)
