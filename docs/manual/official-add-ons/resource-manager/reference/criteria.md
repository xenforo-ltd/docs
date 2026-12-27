---
title: Resource Manager criteria
description: The user and page criteria the Resource Manager add-on adds, with the rule name of each one.
type: reference
covers:
  - criteria:XFRM:page.xfrm_categories
  - criteria:XFRM:user.resource_count
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Criteria](../../../concepts/board/criteria.md) decide which members, or which pages, something applies to. Administrators choose them in the admin control panel when they edit a notice (**Communication > Notices**), a trophy (**Users > User customization > Trophies**) or a user group promotion (**Groups & permissions > User group promotions**). Only notices have page criteria. These are the criteria the XenForo Resource Manager add-on adds. The rule is the name XenForo stores the criterion under.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## User criteria

| Criterion | Rule |
| --- | --- |
| User has submitted at least X resources: | `resource_count` |

## Page criteria

| Criterion | Rule |
| --- | --- |
| Page is within resource categories: | `xfrm_categories` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [User and page criteria](../../../concepts/board/criteria.md)
- [Resource Manager reference](./index.md)
