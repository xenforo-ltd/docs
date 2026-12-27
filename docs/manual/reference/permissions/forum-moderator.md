---
title: Forum moderator permissions
description: The permissions in the Forum moderator permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:forum.approveUnapprove
  - permission:XF:forum.deleteAnyPost
  - permission:XF:forum.deleteAnyThread
  - permission:XF:forum.editAnyPost
  - permission:XF:forum.featureUnfeatureThread
  - permission:XF:forum.hardDeleteAnyPost
  - permission:XF:forum.hardDeleteAnyThread
  - permission:XF:forum.inlineMod
  - permission:XF:forum.lockUnlockThread
  - permission:XF:forum.manageAnyTag
  - permission:XF:forum.manageAnyThread
  - permission:XF:forum.manageIndexing
  - permission:XF:forum.markSolutionAnyThread
  - permission:XF:forum.stickUnstickThread
  - permission:XF:forum.threadReplyBan
  - permission:XF:forum.undelete
  - permission:XF:forum.viewDeleted
  - permission:XF:forum.viewModerated
  - permission:XF:forum.warn
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **Forum moderator permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set them for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Use inline moderation on threads / posts | Yes, No or Never | `forum.inlineMod` | [Use inline moderation](../../moderating/basics/inline-moderation.md), [Moderators](../../moderating/concepts/moderators.md) |
| Stick / unstick thread | Yes, No or Never | `forum.stickUnstickThread` | [Stick or unstick a thread](../../moderating/threads/stick-a-thread.md) |
| Lock / unlock threads | Yes, No or Never | `forum.lockUnlockThread` | [Lock or unlock a thread](../../moderating/threads/lock-a-thread.md) |
| Feature / unfeature threads | Yes, No or Never | `forum.featureUnfeatureThread` | [Feature or unfeature threads](../../moderating/threads/feature-a-thread.md), [Feature new threads automatically](../../running/forums-and-content/nodes/feature-new-threads-automatically.md) |
| Manage (move, merge, etc.) any thread | Yes, No or Never | `forum.manageAnyThread` | [Change a thread's type](../../moderating/threads/change-thread-type.md), [Change the prefix on several threads](../../moderating/threads/apply-a-prefix.md) |
| Delete any thread | Yes, No or Never | `forum.deleteAnyThread` | [Delete threads](../../moderating/threads/delete-threads.md) |
| Hard-delete any thread | Yes, No or Never | `forum.hardDeleteAnyThread` | [Delete threads](../../moderating/threads/delete-threads.md), [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md) |
| Ban users from replying to a thread | Yes, No or Never | `forum.threadReplyBan` | [Ban a member from replying to a thread](../../moderating/threads/reply-ban-a-member.md), [Review and remove thread reply bans](../../moderating/threads/manage-reply-bans.md) |
| Edit any post | Yes, No or Never | `forum.editAnyPost` | [Edit another member's post](../../moderating/posts/edit-a-post.md), [Edit a member's thread](../../moderating/threads/edit-a-thread.md) |
| Delete any post | Yes, No or Never | `forum.deleteAnyPost` | [Delete posts](../../moderating/posts/delete-posts.md) |
| Hard-delete any post | Yes, No or Never | `forum.hardDeleteAnyPost` | [Delete posts](../../moderating/posts/delete-posts.md), [Visible, moderated and deleted content](../../concepts/content/content-states.md) |
| Give warnings on posts | Yes, No or Never | `forum.warn` | [Delete or annotate warned content](../../moderating/warnings/delete-or-annotate-warned-content.md), [Warn a member for content](../../moderating/warnings/warn-for-content.md) |
| Manage any tags | Yes, No or Never | `forum.manageAnyTag` | [Edit or remove tags on any thread](../../moderating/threads/edit-thread-tags.md) |
| View deleted threads / posts | Yes, No or Never | `forum.viewDeleted` | [Visible, moderated and deleted content](../../concepts/content/content-states.md), [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md) |
| View unapproved threads / posts | Yes, No or Never | `forum.viewModerated` | [Visible, moderated and deleted content](../../concepts/content/content-states.md), [Approvals](../../moderating/approvals/index.md) |
| Undelete threads / posts | Yes, No or Never | `forum.undelete` | [Undelete threads and posts](../../moderating/threads/undelete.md), [Visible, moderated and deleted content](../../concepts/content/content-states.md) |
| Approve / unapprove threads / posts | Yes, No or Never | `forum.approveUnapprove` | [Approve or unapprove threads and posts](../../moderating/approvals/approve-threads-and-posts.md), [Work through the approval queue](../../moderating/approvals/approval-queue.md) |
| Mark post as solution to any question thread (when applicable) | Yes, No or Never | `forum.markSolutionAnyThread` | [Mark a solution as a moderator](../../moderating/threads/mark-a-solution.md), [Mark an answer as the solution](../../using/forums/mark-a-solution.md) |
| Manage thread search engine indexing | Yes, No or Never | `forum.manageIndexing` | [Control indexing of a thread](../../moderating/threads/search-engine-indexing.md), [Control indexing of a forum](../../running/communication-and-seo/search-engines/control-search-engine-indexing-for-a-forum.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Visible, moderated and deleted content](../../concepts/content/content-states.md)
- [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md)
- [Edit a member's thread](../../moderating/threads/edit-a-thread.md)
- [Delete threads](../../moderating/threads/delete-threads.md)
- [Delete posts](../../moderating/posts/delete-posts.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
