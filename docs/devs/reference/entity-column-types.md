---
title: Entity column types
description: The column types an entity structure can use, with the value of each constant.
type: reference
covers:
  - entity-column-type:XF:BINARY
  - entity-column-type:XF:BOOL
  - entity-column-type:XF:FLOAT
  - entity-column-type:XF:INT
  - entity-column-type:XF:JSON
  - entity-column-type:XF:JSON_ARRAY
  - entity-column-type:XF:LIST_ARRAY
  - entity-column-type:XF:LIST_COMMA
  - entity-column-type:XF:LIST_LINES
  - entity-column-type:XF:SERIALIZED
  - entity-column-type:XF:SERIALIZED_ARRAY
  - entity-column-type:XF:STR
  - entity-column-type:XF:UINT
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Add-on developers give each column of an [entity](../concepts/data/entities-finders-repositories.md) one of these types, in the `columns` array that its `getStructure()` method sets up. For example, `'title' => ['type' => self::STR]` is a column that holds text. They're constants of the `XF\Mvc\Entity\Entity` class.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Type | Value | Notes |
| --- | --- | --- |
| `self::BINARY` | `6` | |
| `self::BOOL` | `65540` | |
| `self::FLOAT` | `3` | |
| `self::INT` | `1` | |
| `self::JSON` | `65545` | |
| `self::JSON_ARRAY` | `65552` | |
| `self::LIST_ARRAY` | `65555` | This is a general purpose list. This isn't directly applicable to entities as it does not define an encoding or decoding process. It can be used by the value formatter/array validator system which uses these types. |
| `self::LIST_COMMA` | `65554` | |
| `self::LIST_LINES` | `65553` | |
| `self::SERIALIZED` | `65543` | |
| `self::SERIALIZED_ARRAY` | `65544` | Deprecated: use `JSON_ARRAY` instead |
| `self::STR` | `5` | |
| `self::UINT` | `2` | |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Entities, finders and repositories](../concepts/data/entities-finders-repositories.md)
- [Developer reference](./index.md)
