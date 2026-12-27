---
title: Template functions E to O
description: The template functions from E to O, with their arguments.
type: reference
covers:
  - template-function:XF:empty
  - template-function:XF:extension_value
  - template-function:XF:fa_weight
  - template-function:XF:file_size
  - template-function:XF:floor
  - template-function:XF:gravatar_url
  - template-function:XF:highlight
  - template-function:XF:icon_url
  - template-function:XF:in_array
  - template-function:XF:include
  - template-function:XF:is_addon_active
  - template-function:XF:is_array
  - template-function:XF:is_changed
  - template-function:XF:is_editor_capable
  - template-function:XF:is_phrase
  - template-function:XF:is_scalar
  - template-function:XF:is_toggled
  - template-function:XF:js_mt
  - template-function:XF:js_url
  - template-function:XF:key_exists
  - template-function:XF:last_pages
  - template-function:XF:likes
  - template-function:XF:likes_content
  - template-function:XF:link
  - template-function:XF:link_type
  - template-function:XF:max
  - template-function:XF:max_length
  - template-function:XF:media_sites
  - template-function:XF:method_exists
  - template-function:XF:min
  - template-function:XF:mustache
  - template-function:XF:named_colors
  - template-function:XF:number
  - template-function:XF:number_short
  - template-function:XF:oembed_hash
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

These are template functions XenForo includes, for anyone who edits templates. You call one inside a template, such as `{{ count($items) }}`. An argument with `=` after it is optional, and `...` means the function takes any number of further arguments. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains where you can use them.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

The template compiler handles some of these functions itself, so the arguments they take aren't listed. Their rows say so.

| Function | Arguments |
| --- | --- |
| `empty` | `$value` |
| `extension_value` | Handled by the template compiler |
| `fa_weight` | None |
| `file_size` | `$number` |
| `floor` | `$value` |
| `gravatar_url` | `$user, $size` |
| `highlight` | `$string, $term, $class = 'textHighlight'` |
| `icon_url` | `?string $variant, string $name, bool $standalone = false` |
| `in_array` | `$needle, $haystack, $strict = false` |
| `include` | Handled by the template compiler |
| `is_addon_active` | `$addOnId, $versionId = null, $operator = '>='` |
| `is_array` | `$array` |
| `is_changed` | `$entity, $key` |
| `is_editor_capable` | None |
| `is_phrase` | `$value` |
| `is_scalar` | `$value` |
| `is_toggled` | `$storageKey, $storageContainer = 'toggle'` |
| `js_mt` | None |
| `js_url` | `$file` |
| `key_exists` | `$array, $key` |
| `last_pages` | `$total, $perPage, $max = 2` |
| `likes` | `$count, $users, $liked, $url, array $attributes = []` |
| `likes_content` | `$content, $url, array $attributes = []` |
| `link` | `$link, $data = null, array $params = [], $hash = null` |
| `link_type` | `$type, $link, $data = null, array $params = [], $hash = null` |
| `max` | `...$args` |
| `max_length` | `$entity, $column` |
| `media_sites` | None |
| `method_exists` | `$object, $method` |
| `min` | `...$args` |
| `mustache` | `$name, $inner = null` |
| `named_colors` | None |
| `number` | `$number, $precision = 0` |
| `number_short` | `$number, $precision = 0` |
| `oembed_hash` | `$mediaSiteId, $mediaId` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template functions](./index.md)
