---
title: Media Gallery comment and note permissions
description: The Media Gallery comment and note permissions, with the values and ID of each one.
type: reference
covers:
  - permission:XFMG:xfmg.addComment
  - permission:XFMG:xfmg.addNoteAny
  - permission:XFMG:xfmg.addNoteOwn
  - permission:XFMG:xfmg.approveUnapproveComment
  - permission:XFMG:xfmg.deleteAnyComment
  - permission:XFMG:xfmg.deleteAnyNote
  - permission:XFMG:xfmg.deleteComment
  - permission:XFMG:xfmg.deleteOwnNote
  - permission:XFMG:xfmg.deleteTagSelf
  - permission:XFMG:xfmg.editAnyComment
  - permission:XFMG:xfmg.editComment
  - permission:XFMG:xfmg.editNoteAny
  - permission:XFMG:xfmg.editOwnCommentTimeLimit
  - permission:XFMG:xfmg.hardDeleteAnyComment
  - permission:XFMG:xfmg.inlineModComment
  - permission:XFMG:xfmg.reactComment
  - permission:XFMG:xfmg.tagSelf
  - permission:XFMG:xfmg.tagWithoutApproval
  - permission:XFMG:xfmg.undeleteComment
  - permission:XFMG:xfmg.viewComments
  - permission:XFMG:xfmg.viewDeletedComments
  - permission:XFMG:xfmg.viewModeratedComments
  - permission:XFMG:xfmg.viewNote
  - permission:XFMG:xfmg.viewPendingNote
  - permission:XFMG:xfmg.warnComment
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The XenForo Media Gallery add-on adds these [permissions](../../../../concepts/groups-and-permissions/permissions.md). Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set those in the moderator groups for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## XFMG: Comment moderator permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Use inline moderation on comments | Yes, No or Never | `xfmg.inlineModComment` | [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| View deleted comments | Yes, No or Never | `xfmg.viewDeletedComments` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| View unapproved comments | Yes, No or Never | `xfmg.viewModeratedComments` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| Undelete comments | Yes, No or Never | `xfmg.undeleteComment` | [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| Approve / unapprove comments | Yes, No or Never | `xfmg.approveUnapproveComment` | [Approve gallery content](../../moderating/approve-gallery-content.md), [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| Delete any comment | Yes, No or Never | `xfmg.deleteAnyComment` | [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| Hard delete any comment | Yes, No or Never | `xfmg.hardDeleteAnyComment` | |
| Edit any comment | Yes, No or Never | `xfmg.editAnyComment` | [Edit members' gallery comments](../../moderating/edit-gallery-comments.md) |
| Give warnings on comments | Yes, No or Never | `xfmg.warnComment` | [Handle reported gallery content](../../moderating/warn-and-handle-reports.md) |

## XFMG: Comment permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View comments | Yes, No or Never | `xfmg.viewComments` | |
| Add comment | Yes, No or Never | `xfmg.addComment` | [Set up gallery permissions](../../running/set-up-gallery-permissions.md), [Comment on media and albums](../../using/comment-on-media.md) |
| Delete own comment | Yes, No or Never | `xfmg.deleteComment` | [Comment on media and albums](../../using/comment-on-media.md) |
| Edit own comment | Yes, No or Never | `xfmg.editComment` | [Comment on media and albums](../../using/comment-on-media.md) |
| Time limit on editing/deleting own comments (minutes) | Unlimited or a number | `xfmg.editOwnCommentTimeLimit` | [Comment on media and albums](../../using/comment-on-media.md) |
| React to comments | Yes, No or Never | `xfmg.reactComment` | [React to media, albums and comments](../../using/react-to-media.md) |

## XFMG: Note moderator permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View any pending image note | Yes, No or Never | `xfmg.viewPendingNote` | [Manage image notes and member tags](../../moderating/manage-image-notes.md) |
| Edit note on any image | Yes, No or Never | `xfmg.editNoteAny` | [Manage image notes and member tags](../../moderating/manage-image-notes.md) |
| Delete note from any image | Yes, No or Never | `xfmg.deleteAnyNote` | [Manage image notes and member tags](../../moderating/manage-image-notes.md) |
| Add tag of others without approval | Yes, No or Never | `xfmg.tagWithoutApproval` | [Manage image notes and member tags](../../moderating/manage-image-notes.md), [Tag a member in an image](../../posting/tag-a-member-in-an-image.md) |

## XFMG: Note permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View image notes | Yes, No or Never | `xfmg.viewNote` | [Add a note to an image](../../posting/add-a-note-to-an-image.md) |
| Add / edit tag of yourself on any image | Yes, No or Never | `xfmg.tagSelf` | [Tag a member in an image](../../posting/tag-a-member-in-an-image.md) |
| Add / edit note on own image | Yes, No or Never | `xfmg.addNoteOwn` | [Add a note to an image](../../posting/add-a-note-to-an-image.md), [Tag a member in an image](../../posting/tag-a-member-in-an-image.md) |
| Add note on any image | Yes, No or Never | `xfmg.addNoteAny` | [Add a note to an image](../../posting/add-a-note-to-an-image.md) |
| Delete tag of yourself on any image | Yes, No or Never | `xfmg.deleteTagSelf` | [Tag a member in an image](../../posting/tag-a-member-in-an-image.md) |
| Delete note from own image | Yes, No or Never | `xfmg.deleteOwnNote` | [Tag a member in an image](../../posting/tag-a-member-in-an-image.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Tag a member in an image](../../posting/tag-a-member-in-an-image.md)
- [Comment on media and albums](../../using/comment-on-media.md)
- [Moderate several gallery items at once](../../moderating/moderate-several-items.md)
- [Manage image notes and member tags](../../moderating/manage-image-notes.md)
- [About Media Gallery permissions](../../concepts/permissions.md)
- [Permissions](../../../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md)
- [Media Gallery permissions](./index.md)
