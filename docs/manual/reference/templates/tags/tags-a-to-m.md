---
title: Template tags A to M
description: "The xf: template tags from A to M, with the attributes each one requires."
type: reference
covers:
  - template-tag:XF:ad
  - template-tag:XF:assetupload
  - template-tag:XF:assetuploadrow
  - template-tag:XF:avatar
  - template-tag:XF:breadcrumb
  - template-tag:XF:button
  - template-tag:XF:callback
  - template-tag:XF:captcha
  - template-tag:XF:captcharow
  - template-tag:XF:checkbox
  - template-tag:XF:checkboxrow
  - template-tag:XF:codeeditor
  - template-tag:XF:codeeditorrow
  - template-tag:XF:copyright
  - template-tag:XF:corejs
  - template-tag:XF:csrf
  - template-tag:XF:css
  - template-tag:XF:datalist
  - template-tag:XF:datarow
  - template-tag:XF:date
  - template-tag:XF:dateinput
  - template-tag:XF:dateinputrow
  - template-tag:XF:datetimeinput
  - template-tag:XF:datetimeinputrow
  - template-tag:XF:description
  - template-tag:XF:editor
  - template-tag:XF:editorrow
  - template-tag:XF:extends
  - template-tag:XF:extension
  - template-tag:XF:extensionparent
  - template-tag:XF:extensionvalue
  - template-tag:XF:fa
  - template-tag:XF:foreach
  - template-tag:XF:form
  - template-tag:XF:formrow
  - template-tag:XF:h1
  - template-tag:XF:head
  - template-tag:XF:hiddenval
  - template-tag:XF:if
  - template-tag:XF:include
  - template-tag:XF:inforow
  - template-tag:XF:js
  - template-tag:XF:likes
  - template-tag:XF:macro
  - template-tag:XF:mustache
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

These are the template tags XenForo includes, for anyone who edits templates. You write one like an HTML tag, such as `<xf:avatar user="$user" size="m" />`. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains how they work.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

The second column lists only the attributes a tag always needs. Most tags take others as well, and a few need one of several, so a blank cell doesn't mean a tag has no attributes.

| Tag | Required attributes | Can have content |
| --- | --- | --- |
| `xf:ad` | `position` | Yes |
| `xf:assetupload` | `asset` | Yes |
| `xf:assetuploadrow` | `asset` | Yes |
| `xf:avatar` | `user`, `size` | No |
| `xf:breadcrumb` | `href` | Yes |
| `xf:button` | | Yes |
| `xf:callback` | `class`, `method` | Yes |
| `xf:captcha` | | No |
| `xf:captcharow` | | Yes |
| `xf:checkbox` | | Yes |
| `xf:checkboxrow` | | Yes |
| `xf:codeeditor` | | Yes |
| `xf:codeeditorrow` | | Yes |
| `xf:copyright` | | No |
| `xf:corejs` | | No |
| `xf:csrf` | | No |
| `xf:css` | | Yes |
| `xf:datalist` | | Yes |
| `xf:datarow` | | Yes |
| `xf:date` | `time` | No |
| `xf:dateinput` | | Yes |
| `xf:dateinputrow` | | Yes |
| `xf:datetimeinput` | | Yes |
| `xf:datetimeinputrow` | | Yes |
| `xf:description` | | Yes |
| `xf:editor` | | Yes |
| `xf:editorrow` | | Yes |
| `xf:extends` | `template` | No |
| `xf:extension` | `id` | Yes |
| `xf:extensionparent` | | No |
| `xf:extensionvalue` | `id` | No |
| `xf:fa` | `icon` | No |
| `xf:foreach` | `loop`, `value` | Yes |
| `xf:form` | | Yes |
| `xf:formrow` | | Yes |
| `xf:h1` | | Yes |
| `xf:head` | `option` | Yes |
| `xf:hiddenval` | `name` | Yes |
| `xf:if` | | Yes |
| `xf:include` | `template` | Yes |
| `xf:inforow` | | Yes |
| `xf:js` | | Yes |
| `xf:likes` | `url` | No |
| `xf:macro` | `id` | Yes |
| `xf:mustache` | `name` | Yes |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template tags](./index.md)
