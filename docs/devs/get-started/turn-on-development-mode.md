---
title: Turn on development mode
description: Add the development settings to config.php, so that you can create and export an add-on's templates, phrases, routes and other data.
type: how-to
covers:
  - extension-point:XF:development-mode
  - acp-navigation:XF:development
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. You can't turn on development mode on XenForo Cloud, because you can't edit `config.php` there. Develop on a [local board](./set-up-a-development-environment.md) instead.
:::

[Development mode](../concepts/add-ons/development-mode.md) lets you create the parts of an [add-on](../../manual/concepts/board/add-ons.md) that XenForo keeps in the database, such as [templates](../concepts/systems/templates.md), [phrases](../concepts/systems/phrases.md) and [routes](../concepts/architecture/routing.md). Turn it on for the board you develop on, before you create an add-on.

## Before you start

- [Set up a development environment](./set-up-a-development-environment.md). If you used the XenForo CLI, development mode is already on: go to [Check that it worked](#check-that-it-worked). To add any of the settings below, put them in `src/config.override.php`, not `src/config.php`.
- You need access to the board's files, and an administrator account.
- Don't turn on development mode on a live board. It also turns on debug mode, which shows details of errors to every visitor.
- Check that both your web server and your terminal account can write to `src/addons`. XenForo saves your work there.

## Steps

1. Open `src/config.php` in a text editor, and add this line at the end:

   ```php
   $config['development']['enabled'] = true;
   ```

2. If you work mostly on one add-on, add its ID as well. An add-on's ID is the name you give it when you create it, such as `Demo/Example`:

   ```php
   $config['development']['defaultAddOn'] = 'Demo/Example';
   ```

   Forms in the admin control panel then select that add-on for you when you create something.

3. Save the file.

### Other settings

Add either of these if you need it:

| Setting | What `true` does |
| --- | --- |
| `$config['development']['fullJs']` | Loads the full JavaScript files instead of the minified ones, including the source files in your add-on's `_files/js` directory. Use it when you [work on JavaScript](../guides/javascript/add-javascript.md). |
| `$config['development']['throwJobErrors']` | Stops with the error when a [job](../concepts/data/job-queue.md) (work that runs in the background) fails, instead of logging it. Use it when you debug a job. |

For the rest, see [Development settings in config.php](../guides/development-tools/config-settings.md).

## Check that it worked

Reload the admin control panel. The menu now has a **Development** section, where you manage the routes, permissions, navigation, [code event](../concepts/architecture/code-events.md) listeners and other parts of your add-on. [Development pages in the admin control panel](../reference/admin-control-panel-pages.md) lists every page in it.

You can also run this in the board's root directory:

```bash
php cmd.php xf-dev:info
```

Under **Development**, `enabled` should be `Yes`.

With development mode on:

- when you save a template, phrase or other item that belongs to your add-on, XenForo also writes it to the add-on's `_output` directory. See [Development output](../concepts/add-ons/development-output.md).
- the `xf-make` and `xf-dev` [commands](../reference/commands/index.md) work.
- you can't upgrade XenForo from the admin control panel. [Upgrade from the command line](../../manual/installing/upgrade/upgrade-from-command-line.md) instead.

## Undo the change

Change `true` to `false` in `$config['development']['enabled']`, or delete the line. The **Development** section disappears, and your add-on keeps working. XenForo no longer updates the add-on's `_output` directory, so anything you change in the meantime isn't saved there.

## Related

- [Build your first add-on](./build-your-first-add-on.md): the next step
- [Import and export development output](../guides/development-tools/import-and-export-development-output.md): when the files and the database differ
- [Edit config.php](../../manual/installing/config/edit-config-php.md): where the file is, and how to edit it safely
