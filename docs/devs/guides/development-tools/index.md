---
title: Development tools
description: Use development output, the xf-make code generators, IDE helpers and development settings while building add-ons.
type: explanation
covers: []
replaces:
  - /devs/development-tools
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo comes with tools for add-on developers: command line tools that write code and move data between the database and files, helpers for your code editor, and settings in `src/config.php`. This section is for developers who have a [development environment](../../get-started/set-up-a-development-environment.md) and are building an [add-on](../../../manual/concepts/board/add-ons.md). Most of the tools need [development mode](../../concepts/add-ons/development-mode.md), which you turn on in `config.php`: see [Turn on development mode](../../get-started/turn-on-development-mode.md).

## Write code faster

- [Generate code with xf-make](./generate-code-with-xf-make.md): create classes, routes, options, phrases and other add-on data with one command
- [Set up IDE helpers](./set-up-ide-helpers.md): give your editor the types of your entities and options
- [Install AI agent convention files](./install-ai-agent-files.md): tell AI coding agents how XenForo development works

## Keep files and the database in step

An add-on's [templates](../../../manual/concepts/styles-and-languages/templates.md), [phrases](../../../manual/concepts/styles-and-languages/phrases.md), [options](../../../manual/concepts/board/options.md) and similar data live in the database, with a copy in files that you can keep in version control. The copy is called [development output](../../concepts/add-ons/development-output.md). In development mode, XenForo writes the files as you save changes in the admin control panel. After you switch branches or edit the files yourself, [import or export the development output](./import-and-export-development-output.md).

## Find and fix problems

- [Debug an add-on](./debug-an-add-on.md): see errors, queries and the values of variables
- [Development settings in config.php](./config-settings.md): every setting for development, debugging and designing

## Related

- [Create, package and release add-ons](../add-ons/index.md): create an add-on, change its version and build its ZIP file
- [Development commands](../../reference/commands/index.md): every command, with its arguments and options
- [Development pages in the admin control panel](../../reference/admin-control-panel-pages.md)
