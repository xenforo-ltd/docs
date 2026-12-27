---
title: Profile post moderator permissions
description: The permissions in the Profile post moderator permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:profilePost.approveUnapprove
  - permission:XF:profilePost.deleteAny
  - permission:XF:profilePost.editAny
  - permission:XF:profilePost.hardDeleteAny
  - permission:XF:profilePost.inlineMod
  - permission:XF:profilePost.undelete
  - permission:XF:profilePost.viewDeleted
  - permission:XF:profilePost.viewModerated
  - permission:XF:profilePost.warn
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **Profile post moderator permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set them for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Can use inline moderation on profile posts | Yes, No or Never | `profilePost.inlineMod` | [Use inline moderation](../../moderating/basics/inline-moderation.md), [Moderate several profile posts at once](../../moderating/profile-posts-and-messages/moderate-several-profile-posts.md) |
| Edit any profile posts | Yes, No or Never | `profilePost.editAny` | [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md) |
| Delete any profile posts | Yes, No or Never | `profilePost.deleteAny` | [Moderate several profile posts at once](../../moderating/profile-posts-and-messages/moderate-several-profile-posts.md), [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md) |
| Hard-delete any profile posts | Yes, No or Never | `profilePost.hardDeleteAny` | [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md) |
| Give warnings on profile posts | Yes, No or Never | `profilePost.warn` | [Warn a member for content](../../moderating/warnings/warn-for-content.md) |
| View deleted profile posts | Yes, No or Never | `profilePost.viewDeleted` | [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md) |
| View unapproved profile posts | Yes, No or Never | `profilePost.viewModerated` | [Approvals](../../moderating/approvals/index.md) |
| Undelete profile posts | Yes, No or Never | `profilePost.undelete` | [Moderate several profile posts at once](../../moderating/profile-posts-and-messages/moderate-several-profile-posts.md), [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md) |
| Approve / unapprove profile posts | Yes, No or Never | `profilePost.approveUnapprove` | [Work through the approval queue](../../moderating/approvals/approval-queue.md), [Moderate several profile posts at once](../../moderating/profile-posts-and-messages/moderate-several-profile-posts.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Moderate profile posts](../../moderating/profile-posts-and-messages/moderate-profile-posts.md)
- [Moderate several profile posts at once](../../moderating/profile-posts-and-messages/moderate-several-profile-posts.md)
- [Use inline moderation](../../moderating/basics/inline-moderation.md)
- [Approvals](../../moderating/approvals/index.md)
- [Work through the approval queue](../../moderating/approvals/approval-queue.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
