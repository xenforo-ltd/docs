---
title: Signature permissions
description: The permissions in the Signature permissions group, with the values and ID of each one.
type: reference
covers:
  - permission:XF:general.editSignature
  - permission:XF:signature.align
  - permission:XF:signature.basicText
  - permission:XF:signature.block
  - permission:XF:signature.extendedText
  - permission:XF:signature.image
  - permission:XF:signature.link
  - permission:XF:signature.list
  - permission:XF:signature.maxImages
  - permission:XF:signature.maxLines
  - permission:XF:signature.maxLinks
  - permission:XF:signature.maxPrintable
  - permission:XF:signature.maxSmilies
  - permission:XF:signature.maxTextSize
  - permission:XF:signature.media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

These [permissions](../../concepts/groups-and-permissions/permissions.md) are in XenForo's **Signature permissions** group. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md) explains what happens when a member's groups have different values.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Permission | Values | Permission ID | Read more |
| --- | --- | --- | --- |
| Edit signature | Yes, No or Never | `general.editSignature` | [Edit your signature](../../using/profiles/edit-your-signature.md) |
| Allow basic text formatting (bold, italic, etc) | Yes, No or Never | `signature.basicText` | |
| Allow extended text formatting (color, font, size) | Yes, No or Never | `signature.extendedText` | |
| Allow alignment changes | Yes, No or Never | `signature.align` | |
| Allow lists | Yes, No or Never | `signature.list` | |
| Allow images | Yes, No or Never | `signature.image` | |
| Allow links | Yes, No or Never | `signature.link` | [Edit your signature](../../using/profiles/edit-your-signature.md) |
| Allow embedded media | Yes, No or Never | `signature.media` | |
| Allow block tags (code, quote, etc) | Yes, No or Never | `signature.block` | |
| Maximum printable characters | Unlimited or a number | `signature.maxPrintable` | |
| Maximum lines | Unlimited or a number | `signature.maxLines` | [Edit your signature](../../using/profiles/edit-your-signature.md) |
| Maximum links | Unlimited or a number | `signature.maxLinks` | |
| Maximum images | Unlimited or a number | `signature.maxImages` | |
| Maximum smilies | Unlimited or a number | `signature.maxSmilies` | |
| Maximum text size (1 - 7) | Unlimited or a number | `signature.maxTextSize` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Edit your signature](../../using/profiles/edit-your-signature.md)
- [Permissions](../../concepts/groups-and-permissions/permissions.md)
- [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md)
- [Permissions by group](./index.md)
