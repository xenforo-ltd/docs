---
title: Resource Manager template functions
description: The template syntax the Resource Manager add-on adds, with its arguments.
type: reference
covers:
  - template-function:XFRM:resource_icon
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

These are template functions the XenForo Resource Manager add-on adds, for anyone who edits templates. You call one inside a template, such as `{{ count($items) }}`. An argument with `=` after it is optional, and `...` means the function takes any number of further arguments. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains where you can use them.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Function | Arguments |
| --- | --- |
| `resource_icon` | `ResourceItem $resource, $size = 'm', $href = '', $attributes = []` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Resource Manager reference](./index.md)
