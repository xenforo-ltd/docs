---
title: Template functions A to D
description: The template functions from A to D, with their arguments.
type: reference
covers:
  - template-function:XF:alert_reaction
  - template-function:XF:anchor_target
  - template-function:XF:anon_referer
  - template-function:XF:array_diff
  - template-function:XF:array_first
  - template-function:XF:array_is_list
  - template-function:XF:array_keys
  - template-function:XF:array_last
  - template-function:XF:array_merge
  - template-function:XF:array_reverse
  - template-function:XF:array_sum
  - template-function:XF:array_values
  - template-function:XF:asset
  - template-function:XF:asset_display
  - template-function:XF:attributes
  - template-function:XF:avatar
  - template-function:XF:base_url
  - template-function:XF:bb_code
  - template-function:XF:bb_code_snippet
  - template-function:XF:bb_code_type
  - template-function:XF:bb_code_type_snippet
  - template-function:XF:button_icon
  - template-function:XF:cache_key
  - template-function:XF:call_macro
  - template-function:XF:callable
  - template-function:XF:captcha
  - template-function:XF:captcha_options
  - template-function:XF:ceil
  - template-function:XF:contains
  - template-function:XF:copyright
  - template-function:XF:core_js
  - template-function:XF:count
  - template-function:XF:csrf_input
  - template-function:XF:csrf_token
  - template-function:XF:css_url
  - template-function:XF:date
  - template-function:XF:date_dynamic
  - template-function:XF:date_from_format
  - template-function:XF:date_time
  - template-function:XF:debug_url
  - template-function:XF:display_totals
  - template-function:XF:dump
  - template-function:XF:dump_simple
  - template-function:XF:duration
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

These are template functions XenForo includes, for anyone who edits templates. You call one inside a template, such as `{{ count($items) }}`. An argument with `=` after it is optional, and `...` means the function takes any number of further arguments. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains where you can use them.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Function | Arguments | Notes |
| --- | --- | --- |
| `alert_reaction` | `$reactionId, $size = 'small'` | |
| `anchor_target` | `$hash` | |
| `anon_referer` | `$url` | Deprecated: please use rel="noreferrer noopener" on your anchor tags |
| `array_diff` | `$array, ...` | |
| `array_first` | `$array` | |
| `array_is_list` | `$array` | |
| `array_keys` | `$array, $searchValue = null, $strict = null` | |
| `array_last` | `$array` | |
| `array_merge` | `$array, ...` | |
| `array_reverse` | `$array, $preserveKeys = false` | |
| `array_sum` | `$array` | |
| `array_values` | `$array` | |
| `asset` | `$key, $suffix = '', $fallback = null, $withPath = true` | |
| `asset_display` | `$entity, string $fieldName, ?string $variant = null` | |
| `attributes` | `$attributes, array $skipAttrs = []` | |
| `avatar` | `$user, $size, $canonical = false, $attributes = []` | |
| `base_url` | `$url = null, $full = false` | |
| `bb_code` | `$bbCode, $context, $content, array $options = [], $type = 'html'` | |
| `bb_code_snippet` | `$bbCode, $context, $content, $maxLength, array $options = [], $type = 'html'` | |
| `bb_code_type` | `$type, $bbCode, $context, $content, array $options = []` | |
| `bb_code_type_snippet` | `$type, $bbCode, $context, $content, $maxLength, array $options = []` | |
| `button_icon` | `$icon` | |
| `cache_key` | None | |
| `call_macro` | `$template, $name, array $arguments = []` | |
| `callable` | `$var, $fn` | |
| `captcha` | `$force = false, $forceVisible = false` | |
| `captcha_options` | `array $options = []` | |
| `ceil` | `$value` | |
| `contains` | `$haystack, $needle` | |
| `copyright` | None | |
| `core_js` | None | |
| `count` | `$value` | |
| `csrf_input` | None | |
| `csrf_token` | None | |
| `css_url` | `array $templates, $includeValidation = true` | |
| `date` | `$date, $format = null` | |
| `date_dynamic` | `$dateTime, array $attributes = []` | |
| `date_from_format` | `$format, $dateString, $timeZone = null` | |
| `date_time` | `$date` | |
| `debug_url` | `$url = null` | |
| `display_totals` | `$count, $total = null` | |
| `dump` | `$value` | |
| `dump_simple` | `$value` | |
| `duration` | `$number, $units` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template functions](./index.md)
