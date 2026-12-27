---
title: Media Gallery criteria
description: The user and page criteria the Media Gallery add-on adds, with the rule name of each one.
type: reference
covers:
  - criteria:XFMG:page.xfmg_categories
  - criteria:XFMG:user.xfmg_album_count
  - criteria:XFMG:user.xfmg_media_count
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Criteria](../../../concepts/board/criteria.md) decide which members, or which pages, something applies to. Administrators choose them in the admin control panel when they edit a notice (**Communication > Notices**), a trophy (**Users > User customization > Trophies**) or a user group promotion (**Groups & permissions > User group promotions**). Only notices have page criteria. These are the criteria the XenForo Media Gallery add-on adds. The rule is the name XenForo stores the criterion under.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## User criteria

| Criterion | Rule |
| --- | --- |
| User has created at least X albums: | `xfmg_album_count` |
| User has added at least X media items: | `xfmg_media_count` |

## Page criteria

| Criterion | Rule |
| --- | --- |
| Page is within media categories: | `xfmg_categories` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [User and page criteria](../../../concepts/board/criteria.md)
- [Media Gallery reference](./index.md)
