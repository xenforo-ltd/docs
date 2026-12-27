---
title: Template filters
description: The filters you can apply to values in XenForo templates, with their arguments.
type: reference
covers:
  - template-filter:XF:censor
  - template-filter:XF:count
  - template-filter:XF:currency
  - template-filter:XF:de_camel
  - template-filter:XF:default
  - template-filter:XF:email_display
  - template-filter:XF:email_mask
  - template-filter:XF:emoji
  - template-filter:XF:escape
  - template-filter:XF:file_size
  - template-filter:XF:first
  - template-filter:XF:for_attr
  - template-filter:XF:format
  - template-filter:XF:hex
  - template-filter:XF:host
  - template-filter:XF:htmlspecialchars
  - template-filter:XF:ip
  - template-filter:XF:join
  - template-filter:XF:json
  - template-filter:XF:last
  - template-filter:XF:nl2br
  - template-filter:XF:nl2nl
  - template-filter:XF:number
  - template-filter:XF:number_short
  - template-filter:XF:numeric_keys_only
  - template-filter:XF:pad
  - template-filter:XF:parens
  - template-filter:XF:pluck
  - template-filter:XF:preescaped
  - template-filter:XF:raw
  - template-filter:XF:replace
  - template-filter:XF:split
  - template-filter:XF:split_long
  - template-filter:XF:strip_tags
  - template-filter:XF:substr
  - template-filter:XF:to_lower
  - template-filter:XF:to_upper
  - template-filter:XF:url
  - template-filter:XF:url_display
  - template-filter:XF:urlencode
  - template-filter:XF:zerofill
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A filter changes a value as a template prints it, such as `{$name|to_upper}`. These are the filters XenForo includes, for anyone who edits templates. An argument with `=` after it is optional. [Template syntax](../../concepts/styles-and-languages/template-syntax.md) explains how to apply one.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Filter | Arguments |
| --- | --- |
| `censor` | `$censorChar = null` |
| `count` | None |
| `currency` | `$code = '', $format = null, $showZero = true` |
| `de_camel` | `$glue = ' '` |
| `default` | `$defaultValue` |
| `email_display` | None |
| `email_mask` | None |
| `emoji` | None |
| `escape` | `$type = true` |
| `file_size` | None |
| `first` | None |
| `for_attr` | None |
| `format` | `...$args` |
| `hex` | None |
| `host` | None |
| `htmlspecialchars` | None |
| `ip` | None |
| `join` | `$join = ','` |
| `json` | `$prettyPrint = false` |
| `last` | None |
| `nl2br` | None |
| `nl2nl` | None |
| `number` | `$precision = 0` |
| `number_short` | `$precision = 0` |
| `numeric_keys_only` | None |
| `pad` | `$padChar, $length, $postPad = false` |
| `parens` | None |
| `pluck` | `$valueField, $keyField = null` |
| `preescaped` | `$type = 'html'` |
| `raw` | None |
| `replace` | `$from, $to = null` |
| `split` | `$delimiter = ',', $limit = PHP_INT_MAX` |
| `split_long` | `$breakLength, $inserter = null` |
| `strip_tags` | `$allowableTags = null` |
| `substr` | `$start = null, $length = null` |
| `to_lower` | `$type = 'strtolower'` |
| `to_upper` | `$type = 'strtoupper'` |
| `url` | `$component = null, $fallback = ''` |
| `url_display` | `$component = null, $fallback = ''` |
| `urlencode` | None |
| `zerofill` | `$length = 3` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../concepts/styles-and-languages/template-syntax.md)
- [Template functions, filters and tags](./index.md)
