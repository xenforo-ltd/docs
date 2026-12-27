---
title: Forum permissions
description: The permissions in the Forum permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:forum.contentVote
  - permission:XF:forum.deleteOwnPost
  - permission:XF:forum.deleteOwnThread
  - permission:XF:forum.editOwnPost
  - permission:XF:forum.editOwnPostTimeLimit
  - permission:XF:forum.editOwnThreadTitle
  - permission:XF:forum.manageOthersTagsOwnThread
  - permission:XF:forum.markSolution
  - permission:XF:forum.postReply
  - permission:XF:forum.postThread
  - permission:XF:forum.react
  - permission:XF:forum.tagAnyThread
  - permission:XF:forum.tagOwnThread
  - permission:XF:forum.uploadAttachment
  - permission:XF:forum.uploadVideo
  - permission:XF:forum.viewAttachment
  - permission:XF:forum.viewContent
  - permission:XF:forum.viewOthers
  - permission:XF:forum.votePoll
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **Forum permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. [Set node permissions](../../running/members/groups-and-permissions/set-node-permissions.md) explains how to give a group or member different values in one forum. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View threads by others | Yes, No or Never | `forum.viewOthers` | [Read a thread](../../using/forums/read-a-thread.md) |
| View thread content | Yes, No or Never | `forum.viewContent` | [Make a forum private](../../running/members/groups-and-permissions/make-a-forum-private.md), [Read a thread](../../using/forums/read-a-thread.md) |
| React to posts | Yes, No or Never | `forum.react` | [React to content](../../using/posting/react-to-content.md), [Reactions and reaction score](../../concepts/content/reactions.md) |
| Vote on threads/posts (when applicable) | Yes, No or Never | `forum.contentVote` | [Vote on answers and suggestions](../../using/forums/vote-on-content.md), [Content voting](../../concepts/content/content-voting.md) |
| Mark post as solution to own question thread (when applicable) | Yes, No or Never | `forum.markSolution` | [Mark an answer as the solution](../../using/forums/mark-a-solution.md), [Question forums](../../concepts/forums/question-forums.md) |
| Post new thread | Yes, No or Never | `forum.postThread` | [Start a new thread](../../using/posting/start-a-thread.md), [Threads and posts](../../concepts/content/threads-and-posts.md) |
| Post replies | Yes, No or Never | `forum.postReply` | [Reply to a thread](../../using/posting/reply-to-a-thread.md), [Threads and posts](../../concepts/content/threads-and-posts.md) |
| Delete own post | Yes, No or Never | `forum.deleteOwnPost` | [Delete your post or thread](../../using/posting/delete-your-post.md) |
| Edit own post | Yes, No or Never | `forum.editOwnPost` | [Edit your post](../../using/posting/edit-your-post.md) |
| Time limit on editing/deleting own posts (minutes) | Unlimited or a number | `forum.editOwnPostTimeLimit` | [Edit your post](../../using/posting/edit-your-post.md) |
| Edit own thread (requires edit own post) | Yes, No or Never | `forum.editOwnThreadTitle` | [Edit your thread title and settings](../../using/posting/edit-your-thread.md) |
| Delete own thread | Yes, No or Never | `forum.deleteOwnThread` | [Delete your post or thread](../../using/posting/delete-your-post.md) |
| View attachments to posts | Yes, No or Never | `forum.viewAttachment` | [Attach files and images](../../using/editor/attach-files.md) |
| Upload attachments to posts | Yes, No or Never | `forum.uploadAttachment` | [Attach files and images](../../using/editor/attach-files.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md) |
| Upload video/audio to posts | Yes, No or Never | `forum.uploadVideo` | [Upload a video](../../using/editor/upload-a-video.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md) |
| Tag own thread | Yes, No or Never | `forum.tagOwnThread` | [Tag a thread](../../using/posting/tag-a-thread.md), [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md) |
| Tag any thread | Yes, No or Never | `forum.tagAnyThread` | [Edit or remove tags on any thread](../../moderating/threads/edit-thread-tags.md), [Tag a thread](../../using/posting/tag-a-thread.md) |
| Manage tags by others in own thread | Yes, No or Never | `forum.manageOthersTagsOwnThread` | [Tag a thread](../../using/posting/tag-a-thread.md) |
| Vote on polls | Yes, No or Never | `forum.votePoll` | [Vote in a poll](../../using/posting/vote-in-a-poll.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Tag a thread](../../using/posting/tag-a-thread.md)
- [Turn on and configure tagging](../../running/forums-and-content/threads/turn-on-tagging.md)
- [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)
- [Read a thread](../../using/forums/read-a-thread.md)
- [Edit your post](../../using/posting/edit-your-post.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
