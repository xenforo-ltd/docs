---
title: Resource Manager permissions
description: The permissions the Resource Manager add-on adds, with the values and ID of each one.
type: reference
covers:
  - permission:XFRM:resource.add
  - permission:XFRM:resource.approveUnapprove
  - permission:XFRM:resource.contentVote
  - permission:XFRM:resource.deleteAny
  - permission:XFRM:resource.deleteAnyReview
  - permission:XFRM:resource.deleteOwn
  - permission:XFRM:resource.download
  - permission:XFRM:resource.editAny
  - permission:XFRM:resource.featureUnfeature
  - permission:XFRM:resource.hardDeleteAny
  - permission:XFRM:resource.inlineMod
  - permission:XFRM:resource.manageAnyTag
  - permission:XFRM:resource.manageOthersTagsOwnRes
  - permission:XFRM:resource.manageOwnTeam
  - permission:XFRM:resource.rate
  - permission:XFRM:resource.react
  - permission:XFRM:resource.reassign
  - permission:XFRM:resource.reviewReply
  - permission:XFRM:resource.tagAnyResource
  - permission:XFRM:resource.tagOwnResource
  - permission:XFRM:resource.undelete
  - permission:XFRM:resource.updateOwn
  - permission:XFRM:resource.uploadUpdateAttach
  - permission:XFRM:resource.uploadUpdateVideo
  - permission:XFRM:resource.view
  - permission:XFRM:resource.viewDeleted
  - permission:XFRM:resource.viewModerated
  - permission:XFRM:resource.viewUpdateAttach
  - permission:XFRM:resource.warn
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The XenForo Resource Manager add-on adds these [permissions](../../../concepts/groups-and-permissions/permissions.md). Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set those in the moderator groups for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Resource moderator permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Use inline moderation on resources | Yes, No or Never | `resource.inlineMod` | [Moderate several resources at once](../moderating/moderate-several-resources.md) |
| View deleted resources | Yes, No or Never | `resource.viewDeleted` | [Deleted and unapproved resources](../concepts/hidden-resources.md) |
| Delete any resources | Yes, No or Never | `resource.deleteAny` | [Delete and restore resource updates](../moderating/delete-and-restore-updates.md), [Delete and restore resources](../moderating/delete-and-restore-resources.md) |
| Undelete resources | Yes, No or Never | `resource.undelete` | [Delete and restore resource updates](../moderating/delete-and-restore-updates.md), [Delete and restore resources](../moderating/delete-and-restore-resources.md) |
| Hard-delete any resources | Yes, No or Never | `resource.hardDeleteAny` | [Delete and restore resources](../moderating/delete-and-restore-resources.md) |
| Delete any resource reviews | Yes, No or Never | `resource.deleteAnyReview` | [Moderate resource reviews](../moderating/moderate-reviews.md) |
| Edit any resources | Yes, No or Never | `resource.editAny` | [Edit members' resources and updates](../moderating/edit-members-resources.md), [Change a resource's discussion thread](../moderating/change-the-discussion-thread.md) |
| Reassign resources | Yes, No or Never | `resource.reassign` | [Reassign a resource to another member](../moderating/reassign-a-resource.md) |
| Manage any tags | Yes, No or Never | `resource.manageAnyTag` | [Manage resource tags and teams](../moderating/manage-tags-and-teams.md) |
| View unapproved resources | Yes, No or Never | `resource.viewModerated` | [Deleted and unapproved resources](../concepts/hidden-resources.md) |
| Approve / unapprove resources | Yes, No or Never | `resource.approveUnapprove` | [Approve resources, updates and versions](../moderating/approve-resources.md), [Hold resources for approval](../running/hold-resources-for-approval.md) |
| Feature / unfeature resources | Yes, No or Never | `resource.featureUnfeature` | [Feature or unfeature resources](../moderating/feature-resources.md) |
| Give warnings on resources | Yes, No or Never | `resource.warn` | [Handle reported resources](../moderating/warn-and-handle-reports.md), [Moderate resource reviews](../moderating/moderate-reviews.md) |

## Resource permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View resources | Yes, No or Never | `resource.view` | [View a resource page](../using/view-a-resource.md), [Set up resource permissions](../running/set-up-resource-permissions.md) |
| View resource images | Yes, No or Never | `resource.viewUpdateAttach` | [Read updates and version history](../using/read-updates-and-versions.md) |
| Download resources | Yes, No or Never | `resource.download` | [Buy a paid resource](../using/buy-a-resource.md), [Download a resource](../using/download-a-resource.md) |
| React to resources/updates | Yes, No or Never | `resource.react` | [React to a resource or update](../using/react-to-a-resource.md) |
| Rate resources | Yes, No or Never | `resource.rate` | [Rate and review a resource](../using/review-a-resource.md), [Set up resource permissions](../running/set-up-resource-permissions.md) |
| Vote on resource reviews | Yes, No or Never | `resource.contentVote` | [Vote a review helpful or unhelpful](../using/vote-on-reviews.md) |
| Create resources | Yes, No or Never | `resource.add` | [Save a resource draft](../publishing/save-a-draft.md), [Add support and more information links](../publishing/add-support-links.md) |
| Upload images with updates/resources | Yes, No or Never | `resource.uploadUpdateAttach` | [Post a resource update](../publishing/post-an-update.md) |
| Upload video/audio with updates/resources | Yes, No or Never | `resource.uploadUpdateVideo` | [Post a resource update](../publishing/post-an-update.md) |
| Update/edit own resources | Yes, No or Never | `resource.updateOwn` | [Edit your resource](../publishing/edit-a-resource.md), [Edit or delete a resource update](../publishing/edit-or-delete-an-update.md) |
| Tag own resource | Yes, No or Never | `resource.tagOwnResource` | [Tag a resource](../publishing/tag-a-resource.md) |
| Tag any resource | Yes, No or Never | `resource.tagAnyResource` | [Tag a resource](../publishing/tag-a-resource.md) |
| Manage tags by others in own resource | Yes, No or Never | `resource.manageOthersTagsOwnRes` | [Tag a resource](../publishing/tag-a-resource.md) |
| Can reply to reviews for own resources | Yes, No or Never | `resource.reviewReply` | [Reply to a review of your resource](../publishing/reply-to-a-review.md) |
| Delete own resources | Yes, No or Never | `resource.deleteOwn` | [Delete your resource](../publishing/delete-a-resource.md) |
| Manage team for own resources | Yes, No or Never | `resource.manageOwnTeam` | [Add or remove resource team members](../publishing/manage-a-resource-team.md), [Resource teams](../concepts/resource-teams.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up resource permissions](../running/set-up-resource-permissions.md)
- [Tag a resource](../publishing/tag-a-resource.md)
- [Post a resource update](../publishing/post-an-update.md)
- [Delete and restore resources](../moderating/delete-and-restore-resources.md)
- [About Resource Manager permissions](../concepts/permissions.md)
- [Permissions](../../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
- [Resource Manager reference](./index.md)
