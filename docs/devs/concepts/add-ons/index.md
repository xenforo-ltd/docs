---
title: Add-on concepts
description: How an add-on is structured, versioned, developed and debugged.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An [add-on](../../../manual/concepts/board/add-ons.md) is a package that extends XenForo. It has two halves: files, such as PHP classes, and records in the board's database, such as [options](../../../manual/concepts/board/options.md), [templates](../systems/templates.md) and [phrases](../systems/phrases.md). Most of what's particular to XenForo development comes from keeping those two in step. These pages explain how, for add-on developers. For the steps, see [Create, package and release add-ons](../../guides/add-ons/index.md).

## The add-on itself

- [Add-on directory structure](./add-on-structure.md): what each file and folder is for, and which ones are released
- [The add-on lifecycle and versioning](./add-on-lifecycle.md): what XenForo does when an add-on is installed, upgraded, rebuilt, disabled or uninstalled, and how to number versions

## Working on an add-on

- [Development mode](./development-mode.md): the setting that lets you create and edit an add-on's records
- [Development output](./development-output.md): how those records are also kept as files, for version control
- [Debug mode and error logging](./debugging.md): how to see queries and errors, and where XenForo records them

## Related

- [Build your first add-on](../../get-started/build-your-first-add-on.md)
- [Development tools](../../guides/development-tools/index.md): code generators, import and export, and settings
- [How XenForo runs](../architecture/index.md): the code your add-on connects to
