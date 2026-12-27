---
title: Import and export development output
description: Bring the database and the `_output` files back in sync with `xf-dev:import` and `xf-dev:export`, for all data or one type at a time.
type: how-to
covers:
  - extension-point:XF:sync-development-output
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

[Development output](../../concepts/add-ons/development-output.md) is the copy of an [add-on](../../../manual/concepts/board/add-ons.md)'s [templates](../../../manual/concepts/styles-and-languages/templates.md), [phrases](../../../manual/concepts/styles-and-languages/phrases.md), [options](../../../manual/concepts/board/options.md) and other data that XenForo keeps as files in the add-on's `_output` folder. When you save something in the admin control panel in [development mode](../../concepts/add-ons/development-mode.md), XenForo writes its file for you. As an add-on developer, you need these commands when the files and the database no longer match:

- **Import**, so that the files replace the database, after you edit files, pull changes or switch branches in version control.
- **Export**, so that the database replaces the files, after you change the data while development mode is off, or lose the files.

You don't need to import a template file you edited: XenForo imports it the next time a page uses the template.

## Before you start

- Commit the add-on's `_output` folder to version control, such as Git. Both directions overwrite data, and a commit lets you get the files back. If the database may hold data that has no file, [back up your board](../../../manual/installing/back-up-and-move/back-up.md) too.
- [Turn on development mode](../../get-started/turn-on-development-mode.md). Without it, the commands stop with "Development mode is not enabled".
- Install the add-on on this board. An import skips one that isn't installed.
- Check that the add-on isn't one XenForo skips. By default, XenForo's own data and every add-on whose ID starts with `XF` and has no slash are left out, without a message. The [`skipAddOns` setting](./config-settings.md#development-mode) controls this.

## Steps

Run the commands in the board's root directory, where `cmd.php` is. The examples use the add-on ID `Demo/Example`. Without `--addon`, a command covers every add-on on the board, apart from those it skips.

### Import files into the database

:::danger
An import deletes any of the add-on's data that's in the database but has no file, including the values administrators set for a deleted option. Check that nothing you need is only in the database.
:::

1. Import everything the add-on has, with this command:

   ```bash
   php cmd.php xf-dev:import --addon=Demo/Example
   ```

   The command lists each type of data as it goes, and ends with "All data imported."

   To save time, you can instead import only the type you changed, such as phrases:

   ```bash
   php cmd.php xf-dev:import-phrases --addon=Demo/Example
   ```

If a type's folder is missing, or has neither files nor a `_metadata.jsonl` file, the import leaves that type alone. This can happen when you pull a change that removed the type's last file. Delete its record in the admin control panel.

### Export the database to files

:::danger
An export overwrites the files with what's in the database. Any edit to a file that you haven't imported or committed is lost.
:::

1. Export everything the add-on has, with this command:

   ```bash
   php cmd.php xf-dev:export --addon=Demo/Example
   ```

   You can instead export only one type, such as templates:

   ```bash
   php cmd.php xf-dev:export-templates --addon=Demo/Example
   ```

An export doesn't remove files whose data is no longer in the database. Delete those yourself, or the next import brings the data back.

### Commands for one type

Each type has an import and an export command with the same ending, such as `xf-dev:import-routes` and `xf-dev:export-routes`. Three of them cover two folders:

| Command ending | Folders in `_output` |
| --- | --- |
| `-options` | `options` and `option_groups` |
| `-permissions` | `permissions` and `permission_interface_groups` |
| `-style-properties` | `style_properties` and `style_property_groups` |

For the rest, see [xf-dev import commands](../../reference/commands/xf-dev/import.md) and [xf-dev export commands](../../reference/commands/xf-dev/export.md).

## Check that it worked

After an import, open something you changed on the board or in the admin control panel. It should match the file.

After an export, look at the changes in version control. Only the data you expected should differ:

```bash
git status src/addons/Demo/Example/_output
```

## Undo the change

Restore the `_output` folder from version control, then import it. This brings back the files' version of the data. Data that was only in the database when you imported can't be recovered, unless you have a database backup.

## Related

- [Generate code with xf-make](./generate-code-with-xf-make.md): create data and its file together
- [Ship a template](../templates/add-a-template.md)
- [Build an add-on release](../add-ons/build-a-release.md): how the data gets into the ZIP file
