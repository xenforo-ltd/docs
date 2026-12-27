---
title: Media Gallery template functions
description: The template syntax the Media Gallery add-on adds, with its arguments.
type: reference
covers:
  - template-function:XFMG:xfmg_allowed_media
  - template-function:XFMG:xfmg_thumbnail
  - template-function:XFMG:xfmg_watermark
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

These are template functions the XenForo Media Gallery add-on adds, for anyone who edits templates. You call one inside a template, such as `{{ count($items) }}`. An argument with `=` after it is optional, and `...` means the function takes any number of further arguments. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains where you can use them.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Function | Arguments |
| --- | --- |
| `xfmg_allowed_media` | `$type` |
| `xfmg_thumbnail` | `Entity $entity, $additionalClasses = '', $inline = false, $forceType = null` |
| `xfmg_watermark` | `$type` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Media Gallery reference](./index.md)
