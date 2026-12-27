---
title: Template tags N to Z
description: "The xf: template tags from N to Z, with the attributes each one requires."
type: reference
covers:
  - template-tag:XF:numberbox
  - template-tag:XF:numberboxrow
  - template-tag:XF:page
  - template-tag:XF:pageaction
  - template-tag:XF:pagenav
  - template-tag:XF:passwordbox
  - template-tag:XF:passwordboxrow
  - template-tag:XF:prefixinput
  - template-tag:XF:prefixinputrow
  - template-tag:XF:profilebanner
  - template-tag:XF:radio
  - template-tag:XF:radiorow
  - template-tag:XF:radiotabs
  - template-tag:XF:react
  - template-tag:XF:reaction
  - template-tag:XF:reactions
  - template-tag:XF:redirect
  - template-tag:XF:select
  - template-tag:XF:selectrow
  - template-tag:XF:set
  - template-tag:XF:showignored
  - template-tag:XF:sidebar
  - template-tag:XF:sidenav
  - template-tag:XF:submitrow
  - template-tag:XF:telbox
  - template-tag:XF:telboxrow
  - template-tag:XF:textarea
  - template-tag:XF:textarearow
  - template-tag:XF:textbox
  - template-tag:XF:textboxrow
  - template-tag:XF:timeinput
  - template-tag:XF:timeinputrow
  - template-tag:XF:title
  - template-tag:XF:tokeninput
  - template-tag:XF:tokeninputrow
  - template-tag:XF:trim
  - template-tag:XF:upload
  - template-tag:XF:uploadrow
  - template-tag:XF:useractivity
  - template-tag:XF:userbanners
  - template-tag:XF:userblurb
  - template-tag:XF:username
  - template-tag:XF:usertitle
  - template-tag:XF:widget
  - template-tag:XF:widgetpos
  - template-tag:XF:wrap
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

These are the template tags XenForo includes, for anyone who edits templates. You write one like an HTML tag, such as `<xf:avatar user="$user" size="m" />`. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains how they work.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

The second column lists only the attributes a tag always needs. Most tags take others as well, and a few need one of several, so a blank cell doesn't mean a tag has no attributes.

| Tag | Required attributes | Can have content |
| --- | --- | --- |
| `xf:numberbox` | | Yes |
| `xf:numberboxrow` | | Yes |
| `xf:page` | `option` | Yes |
| `xf:pageaction` | | Yes |
| `xf:pagenav` | `page`, `perpage`, `total`, `link` | Yes |
| `xf:passwordbox` | | Yes |
| `xf:passwordboxrow` | | Yes |
| `xf:prefixinput` | `prefixes`, `type` | No |
| `xf:prefixinputrow` | `prefixes`, `type` | No |
| `xf:profilebanner` | `user`, `size` | Yes |
| `xf:radio` | | Yes |
| `xf:radiorow` | | Yes |
| `xf:radiotabs` | | Yes |
| `xf:react` | `link`, `content` | Yes |
| `xf:reaction` | `id` | Yes |
| `xf:reactions` | | No |
| `xf:redirect` | | No |
| `xf:select` | | Yes |
| `xf:selectrow` | | Yes |
| `xf:set` | `var` | Yes |
| `xf:showignored` | | No |
| `xf:sidebar` | | Yes |
| `xf:sidenav` | | Yes |
| `xf:submitrow` | | Yes |
| `xf:telbox` | `dialcodename`, `intlnumbername` | Yes |
| `xf:telboxrow` | `dialcodename`, `intlnumbername` | Yes |
| `xf:textarea` | | Yes |
| `xf:textarearow` | | Yes |
| `xf:textbox` | | Yes |
| `xf:textboxrow` | | Yes |
| `xf:timeinput` | | Yes |
| `xf:timeinputrow` | | Yes |
| `xf:title` | | Yes |
| `xf:tokeninput` | | Yes |
| `xf:tokeninputrow` | | Yes |
| `xf:trim` | | Yes |
| `xf:upload` | | Yes |
| `xf:uploadrow` | | Yes |
| `xf:useractivity` | `user` | No |
| `xf:userbanners` | `user` | No |
| `xf:userblurb` | `user` | No |
| `xf:username` | `user` | No |
| `xf:usertitle` | `user` | No |
| `xf:widget` | | No |
| `xf:widgetpos` | `id` | No |
| `xf:wrap` | `template` | Yes |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template tags](./index.md)
