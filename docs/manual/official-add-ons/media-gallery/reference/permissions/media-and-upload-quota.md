---
title: Media Gallery media and upload quota permissions
description: The Media Gallery media and upload quota permissions, with the values and ID of each one.
type: reference
covers:
  - permission:XFMG:xfmg.add
  - permission:XFMG:xfmg.addWithoutApproval
  - permission:XFMG:xfmg.addWithoutWatermark
  - permission:XFMG:xfmg.approveUnapprove
  - permission:XFMG:xfmg.deleteAny
  - permission:XFMG:xfmg.deleteOwn
  - permission:XFMG:xfmg.editAny
  - permission:XFMG:xfmg.editOwn
  - permission:XFMG:xfmg.editOwnMediaTimeLimit
  - permission:XFMG:xfmg.featureUnfeature
  - permission:XFMG:xfmg.hardDeleteAny
  - permission:XFMG:xfmg.inlineMod
  - permission:XFMG:xfmg.manageAnyTag
  - permission:XFMG:xfmg.manageOthersTagsOwnMedia
  - permission:XFMG:xfmg.maxFileSize
  - permission:XFMG:xfmg.maxImageHeight
  - permission:XFMG:xfmg.maxImageWidth
  - permission:XFMG:xfmg.moveAny
  - permission:XFMG:xfmg.moveOwn
  - permission:XFMG:xfmg.rate
  - permission:XFMG:xfmg.react
  - permission:XFMG:xfmg.tagAnyMedia
  - permission:XFMG:xfmg.tagOwnMedia
  - permission:XFMG:xfmg.undelete
  - permission:XFMG:xfmg.view
  - permission:XFMG:xfmg.viewDeleted
  - permission:XFMG:xfmg.viewModerated
  - permission:XFMG:xfmg.warn
  - permission:XFMG:xfmg.watermarkAny
  - permission:XFMG:xfmg.watermarkOwn
  - permission:XFMG:xfmgStorage.maxAllowedStorage
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The XenForo Media Gallery add-on adds these [permissions](../../../../concepts/groups-and-permissions/permissions.md). Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set those in the moderator groups for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## XFMG: Media moderator permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Use inline moderation on media items | Yes, No or Never | `xfmg.inlineMod` | [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| View deleted media items | Yes, No or Never | `xfmg.viewDeleted` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| View unapproved media items | Yes, No or Never | `xfmg.viewModerated` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| Feature / unfeature media items | Yes, No or Never | `xfmg.featureUnfeature` | [Feature or unfeature media items](../../moderating/feature-media.md) |
| Undelete media items | Yes, No or Never | `xfmg.undelete` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Approve / unapprove media items | Yes, No or Never | `xfmg.approveUnapprove` | [Approve gallery content](../../moderating/approve-gallery-content.md) |
| Delete any media items | Yes, No or Never | `xfmg.deleteAny` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Hard delete any media items | Yes, No or Never | `xfmg.hardDeleteAny` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Edit any media items | Yes, No or Never | `xfmg.editAny` | [Edit members' media and albums](../../moderating/edit-members-media.md) |
| Move any media items | Yes, No or Never | `xfmg.moveAny` | [Move media and albums](../../moderating/move-media-and-albums.md) |
| Manage any tags | Yes, No or Never | `xfmg.manageAnyTag` | [Edit tags on members' media](../../moderating/edit-media-tags.md) |
| Give warnings on media items | Yes, No or Never | `xfmg.warn` | [Handle reported gallery content](../../moderating/warn-and-handle-reports.md) |
| Add/remove watermark from any media items | Yes, No or Never | `xfmg.watermarkAny` | [Watermark members' media](../../moderating/watermark-members-media.md), [Watermarks](../../concepts/watermarks.md) |

## XFMG: Media permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| View media gallery | Yes, No or Never | `xfmg.view` | [Use a gallery image as your avatar](../../using/use-an-image-as-your-avatar.md), [Attachment mirroring](../../concepts/attachment-mirroring.md) |
| Add media items | Yes, No or Never | `xfmg.add` | [Set up gallery permissions](../../running/set-up-gallery-permissions.md), [About Media Gallery permissions](../../concepts/permissions.md) |
| Add media items without approval | Yes, No or Never | `xfmg.addWithoutApproval` | [Your upload isn't showing yet](../../posting/upload-not-showing.md) |
| Delete own media items | Yes, No or Never | `xfmg.deleteOwn` | [Edit or delete your media](../../posting/edit-or-delete-media.md) |
| Edit own media items | Yes, No or Never | `xfmg.editOwn` | [Change a media item's thumbnail](../../posting/change-a-thumbnail.md), [Crop, rotate or flip an image](../../posting/crop-rotate-or-flip-an-image.md) |
| Time limit on editing/deleting own media items (minutes) | Unlimited or a number | `xfmg.editOwnMediaTimeLimit` | [Edit or delete your media](../../posting/edit-or-delete-media.md) |
| Move own media items | Yes, No or Never | `xfmg.moveOwn` | [Move your media](../../posting/move-your-media.md) |
| React to media items | Yes, No or Never | `xfmg.react` | [React to media, albums and comments](../../using/react-to-media.md) |
| Rate media items | Yes, No or Never | `xfmg.rate` | [Rate media and albums](../../using/rate-media.md) |
| Tag own media items | Yes, No or Never | `xfmg.tagOwnMedia` | [Tag a media item](../../posting/tag-media.md) |
| Tag any media items | Yes, No or Never | `xfmg.tagAnyMedia` | [Tag a media item](../../posting/tag-media.md) |
| Manage tags by others on own media items | Yes, No or Never | `xfmg.manageOthersTagsOwnMedia` | [Tag a media item](../../posting/tag-media.md) |
| Add media items without watermark | Yes, No or Never | `xfmg.addWithoutWatermark` | [Set up watermarking](../../running/set-up-watermarking.md), [Watermarks](../../concepts/watermarks.md) |
| Add/remove watermark from own media items | Yes, No or Never | `xfmg.watermarkOwn` | [Add or remove a watermark on your media](../../posting/watermark-your-media.md), [Watermarks](../../concepts/watermarks.md) |

## XFMG: Upload quotas

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Maximum allowed storage (MB) | Unlimited or a number | `xfmgStorage.maxAllowedStorage` | [Set upload limits and storage quotas](../../running/set-upload-limits.md), [Upload limits and storage quotas](../../concepts/storage-quotas.md) |
| Maximum file size (MB) | Unlimited or a number | `xfmg.maxFileSize` | [Set upload limits and storage quotas](../../running/set-upload-limits.md), [Upload limits and storage quotas](../../concepts/storage-quotas.md) |
| Maximum image width | Unlimited or a number | `xfmg.maxImageWidth` | [Upload limits and storage quotas](../../concepts/storage-quotas.md) |
| Maximum image height | Unlimited or a number | `xfmg.maxImageHeight` | [Upload limits and storage quotas](../../concepts/storage-quotas.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Upload limits and storage quotas](../../concepts/storage-quotas.md)
- [Edit or delete your media](../../posting/edit-or-delete-media.md)
- [Tag a media item](../../posting/tag-media.md)
- [Delete and restore media and albums](../../moderating/delete-and-restore-media.md)
- [About Media Gallery permissions](../../concepts/permissions.md)
- [Permissions](../../../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md)
- [Media Gallery permissions](./index.md)
