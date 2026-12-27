---
title: Admin control panel URLs
description: The URLs of admin control panel pages.
type: reference
covers:
  - route:XF:admin:appearance
  - route:XF:admin:assets
  - route:XF:admin:button-manager/dropdown
  - route:XF:admin:communication
  - route:XF:admin:content
  - route:XF:admin:force-agreement
  - route:XF:admin:groups-permissions
  - route:XF:admin:misc
  - route:XF:admin:setup
  - route:XF:admin:tools/file-check
  - route:XF:admin:warnings/actions
  - route:XFMG:admin:media-gallery
  - route:XFMG:admin:media-gallery/batch-update
  - route:XFRM:admin:resource-manager
  - route:XFRM:admin:resource-manager/prefixes/group
replaces: []
verified: ""
sidebar_position: 4
---

These are routes of the admin control panel, for administrators who link to one of its pages. The URLs start from the folder XenForo is installed in. Replace each part in angle brackets with the value it names, such as the ID of an item.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## XenForo

| Route | URL |
| --- | --- |
| `appearance` | `admin.php?appearance/` |
| `assets` | `admin.php?assets/` |
| `button-manager/dropdown` | `admin.php?button-manager/dropdown/<cmd>/` |
| `communication` | `admin.php?communication/` |
| `content` | `admin.php?content/` |
| `force-agreement` | `admin.php?force-agreement/` |
| `groups-permissions` | `admin.php?groups-permissions/` |
| `misc` | `admin.php?misc/` |
| `setup` | `admin.php?setup/` |
| `tools/file-check` | `admin.php?tools/file-check/<check_id>/` |
| `warnings/actions` | `admin.php?warnings/actions/<warning_action_id>/` |

## Media Gallery

| Route | URL |
| --- | --- |
| `media-gallery` | `admin.php?media-gallery/` |
| `media-gallery/batch-update` | `admin.php?media-gallery/batch-update/` |

## Resource Manager

| Route | URL |
| --- | --- |
| `resource-manager` | `admin.php?resource-manager/` |
| `resource-manager/prefixes/group` | `admin.php?resource-manager/prefixes/group/<title>.<prefix_group_id>/` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md)
- [Board URLs](./index.md)
