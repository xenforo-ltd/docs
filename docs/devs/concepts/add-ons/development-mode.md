---
title: Development mode
description: What development mode is, why the Development section and some controls only appear with it, and why it shouldn't be on for a live forum.
type: explanation
covers:
  - concept:XF:development-mode
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Development mode is a setting in `src/config.php` that turns a board into a workspace for building [add-ons](../../../manual/concepts/board/add-ons.md). It lets you create and edit the records that belong to an add-on, such as [routes](../architecture/routing.md), [permissions](../systems/permissions.md) and [options](../../../manual/concepts/board/options.md), and it saves them as files. As an add-on developer, you [turn it on](../../get-started/turn-on-development-mode.md) on the board you develop on, and nowhere else.

It's a setting for the whole board, not for one administrator. Everyone who visits the board is affected.

## Why XenForo hides development controls

Most of XenForo's features are records in the database: each option, route, permission and phrase is one, and belongs to XenForo or to an add-on. When that add-on is upgraded, XenForo overwrites its records with the ones in the new version. An administrator who changed a record's definition would lose the change at the next upgrade.

So without development mode, XenForo shows administrators the parts that are theirs to change, and hides or locks the definitions. They can set an option's value, but not its default or format. With development mode on, XenForo assumes that you're the author and will ship your changes in the add-on.

## What changes in the admin control panel

- **The Development menu appears.** It has the pages for class extensions, code events, routes, permissions and other parts that only developers define. [Development pages in the admin control panel](../../reference/admin-control-panel-pages.md) lists them. Without development mode, opening most of their addresses shows "This page is only available when development mode is enabled."
- **A development button appears** in the header, with a menu of shortcuts for adding templates, phrases, routes and similar records.
- **Forms get an Add-on field**, which says which add-on a new record belongs to. The `defaultAddOn` [setting in `config.php`](../../guides/development-tools/config-settings.md) chooses the add-on selected at first.
- **Definitions become editable.** You can add and edit options, and edit an add-on's cron entries, BB codes, help pages, navigation entries and template modifications.
- **The Master style and Master language appear.** They hold the original templates, style properties and phrases, which an add-on ships. Changes in any other style or language are that board's own.

## What else it does

- Saves each record you change to the add-on's `_output` folder, and loads template files you edit. See [Development output](./development-output.md).
- Allows the [`xf-make` and `xf-dev` commands](../../reference/commands/index.md) to run.
- Turns on [debug mode](./debugging.md), which shows errors, queries and timings on the page.
- Blocks upgrading XenForo from the admin control panel.

## Why not on a live board

- **Debug mode shows internal details to every visitor**: file names, database queries and the full text of errors.
- **Some errors that would otherwise only be logged stop the page**, such as a PHP notice in an add-on.
- **It's easy to change an original by mistake.** The template and phrase lists open at the master version, unless you've chosen a style or language. Editing XenForo's or another developer's original there works until the next upgrade, which overwrites it.
- **Pages are slower**, because XenForo checks template files for changes and doesn't use its normal CSS cache.

If you need to change a live board, make the change in an add-on on your development board, then release and install it. To find a fault on a live board, start with the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md), which needs neither mode.

:::note[XenForo Cloud]
On XenForo Cloud, you can't turn on development mode, because you can't edit `config.php`.
:::

## Development, debug and designer mode

[Debug mode](./debugging.md) is part of development mode, but you can turn it on alone. It shows more information, without the Development menu or development output. Designer mode is separate. It keeps a style's own templates and style properties as files, for people who design styles rather than add-ons. [Development settings in config.php](../../guides/development-tools/config-settings.md) has the settings for all three.

## Related

- [Set up a development environment](../../get-started/set-up-a-development-environment.md)
- [Development tools](../../guides/development-tools/index.md)
- [Templates](../../../manual/concepts/styles-and-languages/templates.md): how master templates and customized ones relate
