---
title: Template functions P to Z
description: The template functions from P to Z, with their arguments.
type: reference
covers:
  - template-function:XF:page_description
  - template-function:XF:page_h1
  - template-function:XF:page_nav
  - template-function:XF:page_param
  - template-function:XF:page_title
  - template-function:XF:parens
  - template-function:XF:parse_less_color
  - template-function:XF:passkey_icon
  - template-function:XF:phrase
  - template-function:XF:phrase_dynamic
  - template-function:XF:preescaped
  - template-function:XF:prefix
  - template-function:XF:prefix_description
  - template-function:XF:prefix_group
  - template-function:XF:prefix_title
  - template-function:XF:prefix_usage_help
  - template-function:XF:profile_banner
  - template-function:XF:property
  - template-function:XF:property_variation
  - template-function:XF:rand
  - template-function:XF:range
  - template-function:XF:react
  - template-function:XF:reaction
  - template-function:XF:reaction_title
  - template-function:XF:reactions
  - template-function:XF:reactions_summary
  - template-function:XF:redirect_input
  - template-function:XF:repeat
  - template-function:XF:repeat_raw
  - template-function:XF:short_to_emoji
  - template-function:XF:show_ignored
  - template-function:XF:smilie
  - template-function:XF:snippet
  - template-function:XF:sprintf
  - template-function:XF:strlen
  - template-function:XF:structured_text
  - template-function:XF:templater
  - template-function:XF:time
  - template-function:XF:transparent_img
  - template-function:XF:trim
  - template-function:XF:unique_id
  - template-function:XF:user_activity
  - template-function:XF:user_banners
  - template-function:XF:user_blurb
  - template-function:XF:user_title
  - template-function:XF:username_link
  - template-function:XF:username_link_email
  - template-function:XF:vars
  - template-function:XF:widget_data
  - template-function:XF:x_logo
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

These are template functions XenForo includes, for anyone who edits templates. You call one inside a template, such as `{{ count($items) }}`. An argument with `=` after it is optional, and `...` means the function takes any number of further arguments. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains where you can use them.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

The template compiler handles some of these functions itself, so the arguments they take aren't listed. Their rows say so.

| Function | Arguments | Notes |
| --- | --- | --- |
| `page_description` | None | |
| `page_h1` | `$fallback = ''` | |
| `page_nav` | `array $config` | |
| `page_param` | `string $name` | |
| `page_title` | `$formatter = null, $fallback = '', $page = null` | |
| `parens` | `$value` | |
| `parse_less_color` | `$value` | |
| `passkey_icon` | `string $class = ''` | Deprecated: use fab fa-passkey as an icon as usual instead |
| `phrase` | Handled by the template compiler | |
| `phrase_dynamic` | `$phraseName, array $params = []` | |
| `preescaped` | Handled by the template compiler | |
| `prefix` | `$contentType, $prefixId, $format = 'html', $append = null` | |
| `prefix_description` | `$contentType, $prefixId` | |
| `prefix_group` | `$contentType, $groupId` | |
| `prefix_title` | `$contentType, $prefixId` | |
| `prefix_usage_help` | `$contentType, $prefixId` | |
| `profile_banner` | `$user, $sizeCode, $canonical = false, $attributes = [], $contentHtml = ''` | |
| `property` | `$name, $fallback = null` | |
| `property_variation` | `$name, $variation, $fallback = null` | |
| `rand` | `$min = 0, $max = 999` | |
| `range` | `$start, $end, $step = 1` | |
| `react` | `array $config` | |
| `reaction` | `array $config` | |
| `reaction_title` | `$reactionId` | |
| `reactions` | `$content, $link, array $linkParams = []` | |
| `reactions_summary` | `$reactions` | |
| `redirect_input` | `$url = null, $fallbackUrl = null, $useReferrer = true` | |
| `repeat` | `$string, $count` | |
| `repeat_raw` | `$string, $count` | |
| `short_to_emoji` | `$string, $forceStyle = null, $forceCdn = false` | |
| `show_ignored` | `array $attributes = []` | |
| `smilie` | `$smilieString, $format = null` | |
| `snippet` | `$string, $maxLength = 0, array $options = []` | |
| `sprintf` | `$string, ...$args` | |
| `strlen` | `$string` | |
| `structured_text` | `$string, $nl2br = true` | |
| `templater` | None | |
| `time` | `$time, $format = null` | |
| `transparent_img` | None | |
| `trim` | `$str, $charlist = " \t\n\r\0\x0B"` | |
| `unique_id` | `$baseValue = null` | |
| `user_activity` | `$user` | |
| `user_banners` | `$user, $attributes = []` | |
| `user_blurb` | `$user, $attributes = []` | |
| `user_title` | `$user, $withBanner = false, $attributes = []` | |
| `username_link` | `$user, $rich = false, $attributes = []` | |
| `username_link_email` | `$user, $defaultName = '', array $attributes = []` | |
| `vars` | Handled by the template compiler | |
| `widget_data` | `$widgetData, $asArray = false` | |
| `x_logo` | `$class = ''` | Deprecated: use fab fa-x as an icon as usual instead |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template functions](./index.md)
