---
title: Soft deletion and permanent deletion
description: The difference between soft deletion and permanent deletion, and how soft-deleted content appears to moderators.
type: explanation
covers:
  - concept:XF:soft-and-hard-deletion
  - concept:XF:view-deleted-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

XenForo has two ways to delete a [thread, post](./threads-and-posts.md), profile post or profile post comment. Soft deletion hides it but keeps it, so a moderator can bring it back. Permanent deletion removes it for good. Moderators choose between them each time they delete something, and administrators decide who has that choice.

## The two kinds of deletion

| | Soft deletion | Permanent deletion |
| --- | --- | --- |
| Name in the delete window | **Remove from public view** | **Permanently delete** |
| Name in permissions | Delete | Hard-delete |
| What happens to the content | Hidden from members and guests | Removed from the database, with its attachments, reactions and edit history |
| Record of who deleted it, when and why | Shown with the content | Not shown on the board. A moderator's deletion is in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md) |
| Can it be undone? | Yes, by [undeleting it](../../moderating/threads/undelete.md) | No |

Soft deletion is the safer choice for almost everything. It also keeps the evidence if a member questions a decision. Permanent deletion is for content you mustn't keep, such as somebody's private details.

XenForo doesn't clear out soft-deleted content after a time. It stays, and its attachments keep using disk space, until somebody deletes it permanently.

Deleting the first post of a thread deletes the whole thread, with either kind of deletion.

## Who can delete what

- **Members** can soft-delete their own content, if their [permissions](../groups-and-permissions/permissions.md) allow it. There can be a time limit for posts and threads. They can't bring the content back themselves.
- **Moderators** can soft-delete other people's content with permissions such as **Delete any post** and **Delete any thread**.
- **Permanent deletion** also needs a hard-delete permission, such as **Hard-delete any post**. Someone without it isn't offered the choice: the delete window asks for a reason instead.
- **Bringing content back** needs an undelete permission, such as **Undelete threads / posts**, as well as the permission to see deleted content.

The [spam cleaner](../../running/spam-and-safety/spam/index.md), the tool moderators use to [clean up a spammer](../../moderating/members/clean-up-a-spammer.md), soft-deletes a spammer's threads and messages unless you [change its settings](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md).

Some things have no soft deletion at all. Deleting a [forum](../forums/index.md) or a member in the admin control panel is always permanent.

## How deleted content appears

Members and guests see nothing where deleted content used to be. If they follow an old link to a deleted thread, they get the message "The requested thread could not be found." The author sees the same.

Moderators with the **View deleted threads / posts** permission, or **View deleted profile posts** for profile posts, still see it in its place:

- **In a thread list**, a deleted thread is faded and its title is crossed out. Under the title is who deleted it, when, and the reason if one was given.
- **Inside a deleted thread**, the same details are in the status box, and the posts can be read as usual.
- **In a thread or on a profile**, a deleted post or profile post shrinks to one line with those details. Selecting **Show...** opens the full message.

The reason can be up to 100 characters. Only people who can see the deleted content see it there. The author sees a reason only if the moderator chooses to [notify the author](../../moderating/basics/notify-members.md) and writes one in the notification.

## Related

- [Visible, moderated and deleted content](./content-states.md): all three states, and what hiding content changes
- [Delete threads](../../moderating/threads/delete-threads.md)
- [Delete posts](../../moderating/posts/delete-posts.md)
- [Undelete threads and posts](../../moderating/threads/undelete.md)
- [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md)
- [Delete your post or thread](../../using/posting/delete-your-post.md): for members
