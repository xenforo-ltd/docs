---
title: Template tags
description: "The xf: tags you can use in XenForo templates, with the attributes each one requires."
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Template tags, such as `<xf:if>` and `<xf:avatar>`, add logic and ready-made parts of a page to a template. These pages list the tags XenForo includes, in alphabetical order, for anyone who edits templates. The tags that only work inside another tag, such as `<xf:else>`, are in a list of their own after the links. [Template syntax](../../../concepts/styles-and-languages/template-syntax.md) explains how they work.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

- [Template tags A to M](./tags-a-to-m.md): The xf: template tags from A to M, with the attributes each one requires.
- [Template tags N to Z](./tags-n-to-z.md): The xf: template tags from N to Z, with the attributes each one requires.

## Tags that go inside other tags {#nested-tags}

These tags only work inside the tags in the second column, so the pages above don't list them.

| Tag | Goes inside |
| --- | --- |
| `xf:action` | `xf:datarow` |
| `xf:afterhint` | `xf:option` |
| `xf:afterhtml` | `xf:option` |
| `xf:cell` | `xf:datarow` |
| `xf:contentcheck` | `xf:if` |
| `xf:delete` | `xf:datarow` |
| `xf:dependent` | `xf:option` |
| `xf:else` | `xf:foreach`, `xf:if` |
| `xf:elseif` | `xf:if` |
| `xf:explain` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:datarow`; `xf:main`; `xf:radiotabs` |
| `xf:extract` | `xf:wrap` |
| `xf:finalhtml` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:radiotabs` |
| `xf:hint` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:datarow`; `xf:main`; `xf:option`; `xf:radiotabs` |
| `xf:html` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:option`; `xf:radiotabs` |
| `xf:initialhtml` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:radiotabs` |
| `xf:label` | The tags for form inputs, such as `xf:textbox` and `xf:textboxrow`; `xf:datarow`; `xf:main`; `xf:option`; `xf:radiotabs` |
| `xf:main` | `xf:datarow` |
| `xf:map` | `xf:include`, `xf:wrap` |
| `xf:menu` | `xf:button` |
| `xf:optgroup` | `xf:checkbox`, `xf:checkboxrow`, `xf:radio`, `xf:radiorow`, `xf:radiotabs`, `xf:select`, `xf:selectrow` |
| `xf:option` | `xf:checkbox`, `xf:checkboxrow`, `xf:radio`, `xf:radiorow`, `xf:radiotabs`, `xf:select`, `xf:selectrow` |
| `xf:options` | `xf:checkbox`, `xf:checkboxrow`, `xf:radio`, `xf:radiorow`, `xf:radiotabs`, `xf:select`, `xf:selectrow` |
| `xf:popup` | `xf:datarow` |
| `xf:toggle` | `xf:datarow` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md)
- [Template functions, filters and tags](../index.md)
