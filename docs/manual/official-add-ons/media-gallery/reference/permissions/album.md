---
title: Media Gallery album permissions
description: The Media Gallery album permissions, with the values and ID of each one.
type: reference
covers:
  - permission:XFMG:xfmg.addAudio
  - permission:XFMG:xfmg.addEmbed
  - permission:XFMG:xfmg.addImage
  - permission:XFMG:xfmg.addVideo
  - permission:XFMG:xfmg.approveUnapproveAlbum
  - permission:XFMG:xfmg.bypassPrivacy
  - permission:XFMG:xfmg.changePrivacyAnyAlbum
  - permission:XFMG:xfmg.changePrivacyOwnAlbum
  - permission:XFMG:xfmg.createAlbum
  - permission:XFMG:xfmg.deleteAnyAlbum
  - permission:XFMG:xfmg.deleteOwnAlbum
  - permission:XFMG:xfmg.editAnyAlbum
  - permission:XFMG:xfmg.editOwnAlbum
  - permission:XFMG:xfmg.editOwnAlbumTimeLimit
  - permission:XFMG:xfmg.hardDeleteAnyAlbum
  - permission:XFMG:xfmg.inlineModAlbum
  - permission:XFMG:xfmg.moveAnyAlbum
  - permission:XFMG:xfmg.moveOwnAlbum
  - permission:XFMG:xfmg.rateAlbum
  - permission:XFMG:xfmg.reactAlbum
  - permission:XFMG:xfmg.undeleteAlbum
  - permission:XFMG:xfmg.viewDeletedAlbums
  - permission:XFMG:xfmg.viewModeratedAlbums
  - permission:XFMG:xfmg.warnAlbum
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The XenForo Media Gallery add-on adds these [permissions](../../../../concepts/groups-and-permissions/permissions.md). Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. They also set those in the moderator groups for each moderator at **Groups & permissions > Staff > Moderators**. [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## XFMG: Album moderator permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Bypass album privacy (view all albums and contents) | Yes, No or Never | `xfmg.bypassPrivacy` | [Change the privacy of members' albums](../../moderating/change-members-album-privacy.md), [Album privacy](../../concepts/album-privacy.md) |
| Use inline moderation on albums | Yes, No or Never | `xfmg.inlineModAlbum` | [Moderate several gallery items at once](../../moderating/moderate-several-items.md) |
| View deleted albums | Yes, No or Never | `xfmg.viewDeletedAlbums` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| View unapproved albums | Yes, No or Never | `xfmg.viewModeratedAlbums` | [Hidden gallery content](../../concepts/hidden-gallery-content.md) |
| Undelete albums | Yes, No or Never | `xfmg.undeleteAlbum` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Approve / unapprove albums | Yes, No or Never | `xfmg.approveUnapproveAlbum` | [Approve gallery content](../../moderating/approve-gallery-content.md) |
| Delete any album | Yes, No or Never | `xfmg.deleteAnyAlbum` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Hard delete any album | Yes, No or Never | `xfmg.hardDeleteAnyAlbum` | [Delete and restore media and albums](../../moderating/delete-and-restore-media.md) |
| Edit any album | Yes, No or Never | `xfmg.editAnyAlbum` | [Edit members' media and albums](../../moderating/edit-members-media.md) |
| Move any album | Yes, No or Never | `xfmg.moveAnyAlbum` | [Move media and albums](../../moderating/move-media-and-albums.md) |
| Change privacy of any album | Yes, No or Never | `xfmg.changePrivacyAnyAlbum` | [Change the privacy of members' albums](../../moderating/change-members-album-privacy.md) |
| Give warnings on albums | Yes, No or Never | `xfmg.warnAlbum` | [Handle reported gallery content](../../moderating/warn-and-handle-reports.md) |

## XFMG: Album permissions

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Create new album | Yes, No or Never | `xfmg.createAlbum` | [Create an album](../../albums/create-an-album.md), [Albums and personal albums](../../concepts/albums.md) |
| Upload image to album | Yes, No or Never | `xfmg.addImage` | [Upload media](../../posting/upload-media.md), [Media types](../../concepts/media-types.md) |
| Upload video to album | Yes, No or Never | `xfmg.addVideo` | [Upload media](../../posting/upload-media.md), [Media types](../../concepts/media-types.md) |
| Upload audio to album | Yes, No or Never | `xfmg.addAudio` | [Upload media](../../posting/upload-media.md), [Media types](../../concepts/media-types.md) |
| Embed media in album | Yes, No or Never | `xfmg.addEmbed` | [Add media from another site](../../posting/embed-media-from-another-site.md), [Media types](../../concepts/media-types.md) |
| Delete own album | Yes, No or Never | `xfmg.deleteOwnAlbum` | [Edit or delete your album](../../albums/edit-or-delete-an-album.md) |
| Edit own album | Yes, No or Never | `xfmg.editOwnAlbum` | [Edit or delete your album](../../albums/edit-or-delete-an-album.md) |
| Time limit on editing/deleting own albums (minutes) | Unlimited or a number | `xfmg.editOwnAlbumTimeLimit` | [Edit or delete your album](../../albums/edit-or-delete-an-album.md) |
| Move own album | Yes, No or Never | `xfmg.moveOwnAlbum` | [Move your album to another category](../../albums/move-an-album.md) |
| Change privacy of own album | Yes, No or Never | `xfmg.changePrivacyOwnAlbum` | [Change who can view or add to an album](../../albums/change-album-privacy.md), [Album privacy](../../concepts/album-privacy.md) |
| React to albums | Yes, No or Never | `xfmg.reactAlbum` | [React to media, albums and comments](../../using/react-to-media.md) |
| Rate album | Yes, No or Never | `xfmg.rateAlbum` | [Rate media and albums](../../using/rate-media.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Media types](../../concepts/media-types.md)
- [Upload media](../../posting/upload-media.md)
- [Edit or delete your album](../../albums/edit-or-delete-an-album.md)
- [Delete and restore media and albums](../../moderating/delete-and-restore-media.md)
- [About Media Gallery permissions](../../concepts/permissions.md)
- [Permissions](../../../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../../../concepts/groups-and-permissions/permission-values.md)
- [Media Gallery permissions](./index.md)
