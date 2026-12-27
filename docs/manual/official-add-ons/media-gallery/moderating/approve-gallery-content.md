---
title: Approve gallery content
description: Approve or unapprove held media, albums and comments, in place or from the approval queue.
type: how-to
covers:
  - mod-action:XFMG:approve-gallery-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

[XenForo Media Gallery](../index.md) can hold a member's media, [albums](../concepts/albums.md) and comments until a [moderator](../../../moderating/concepts/moderators.md) has checked them. Approving something shows it to everyone who can view that part of the gallery. Unapproving does the opposite: it hides something that's already visible until someone approves it. You need permission to view and approve that type of content.

Content is held for different reasons:

- **Media** is held if the member doesn't have the **Add media items without approval** [permission](../../../concepts/groups-and-permissions/permissions.md).
- **Comments** are held if the member doesn't have the **Submit content without approval** permission, which also covers forum [posts](../../../concepts/content/threads-and-posts.md).
- **Any of the three** can be held by a [spam check](../../../running/spam-and-safety/spam/set-up-spam-checks.md), or by a moderator who unapproved it.

## Before you start

You need both permissions for the type of content:

| Content | Permissions |
| --- | --- |
| Media | **View unapproved media items** and **Approve / unapprove media items** |
| Albums | **View unapproved albums** and **Approve / unapprove albums** |
| Comments | **View unapproved comments** and **Approve / unapprove comments** |

To use the checkboxes, you also need the inline moderation permission for that type, such as **Use inline moderation on media items**.

## Steps

### Approve from the approval queue

The [approval queue](../../../moderating/approvals/approval-queue.md) lists everything that's waiting, from the gallery and the rest of the board. Only people set up as moderators can open it.

1. Select **Approval queue** in the [staff bar](../../../moderating/basics/staff-bar.md) at the top of the page.
2. Find the gallery content. Each entry says whether it's a **Media item**, an **Album** or a **Media comment**.
3. Select **Approve** beside each one you accept, or **Delete** to hide it from members.
4. Select **Save** at the bottom of the page.

### Approve one media item or album

1. Open the media item or album. A held one says "Awaiting approval before being displayed publicly."
2. Select **Approve**, near **Watch**.
3. Select **Save** to confirm.

A comment has no **Approve** button of its own. Use the queue or the checkboxes.

### Approve or unapprove with the checkboxes

This is the only way for a moderator to unapprove something.

1. Select the checkbox on each media item, album or comment. [Moderate several gallery items at once](./moderate-several-items.md) says where to find it.
2. In the bar that opens, open **Choose action...** and choose the action, such as **Approve media items** or **Unapprove comments**.
3. Select **Go**. The change happens at once.

## Check that it worked

The notice about approval is gone from content you approved. Content you unapproved has the notice, and it's in the approval queue. The author isn't told in either case.

Whether members who [watch](../using/watch-gallery-content.md) the album, category or media item are notified depends on how you approve:

| Content | Watchers are notified if you use |
| --- | --- |
| Media | The **Approve** button on its page |
| Comments | The approval queue, if nobody has commented since |
| Albums | Neither |

## Undo the change

Use the opposite action. [Alerts](../../../using/notifications/read-your-alerts.md) that members had about something you unapproved don't come back when you approve it again.

## Related

- [Hidden gallery content](../concepts/hidden-gallery-content.md): who can see content that's held
- [Your upload isn't showing yet](../posting/upload-not-showing.md): what the member sees while they wait
- [Set up gallery permissions](../running/set-up-gallery-permissions.md): for administrators, choose whose media is held
