---
title: Add-on directory structure
description: The files and folders in an add-on's directory, such as addon.json, Setup.php, _data and _output, and what each one is for.
type: explanation
covers:
  - concept:XF:addon-directory-structure
replaces:
  - /devs/add-on-structure
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Each [add-on](../../../manual/concepts/board/add-ons.md) has its own folder in `src/addons`, and XenForo gives some names in it a fixed meaning. As an add-on developer, you need to know which files you write, which ones XenForo creates, and which ones reach the people who install your add-on. They get them in a release, the ZIP file that you [build](../../guides/add-ons/build-a-release.md).

The folder's path is the add-on ID. The add-on `Demo/Example` is in `src/addons/Demo/Example`:

```text
src/addons/Demo/Example/
    addon.json
    build.json
    icon.png
    Setup.php
    Listener.php
    Entity/
    Pub/Controller/
    XF/
    _data/
    _files/
    _no_upload/
    _output/
    _releases/
```

XenForo treats a folder as an add-on when it contains `addon.json`, `_output` or `_data`, and doesn't look for other add-ons inside it. So `Demo` can't be an add-on if `Demo/Example` is one. [Create an add-on](../../guides/add-ons/create-an-add-on.md) has the other rules for add-on IDs.

## Files at the top level

Only `addon.json` is required.

| File | What it's for | In the release? |
| --- | --- | --- |
| `addon.json` | The add-on's title, version, developer and requirements. See [addon.json properties](../../guides/add-ons/addon-json.md). | Yes |
| `Setup.php` | Code that runs when the add-on is installed, upgraded or uninstalled. See [Write a Setup class](../../guides/add-ons/write-a-setup-class.md). | Yes |
| `build.json` | Instructions for the release, such as which files outside the folder to include and which JavaScript to minify. See [Build an add-on release](../../guides/add-ons/build-a-release.md). | No |
| `icon.png` | An image for the list of add-ons, used when the `icon` property in `addon.json` names it. See [addon.json properties](../../guides/add-ons/addon-json.md). | Yes |
| `hashes.json` | A list of the release's files, each with a hash of its contents. XenForo creates it when you build a release. | Yes |

XenForo uses `hashes.json` to check the files on the server before an install, upgrade or rebuild. A missing file stops the action, and a changed one gives a warning. It also uses the list for [file health checks](../../../manual/installing/maintenance/check-file-health.md), and to [delete an uninstalled add-on's files](../../../manual/running/system/add-ons/uninstall-an-add-on.md). Your development copy doesn't have the file.

## Folders that start with an underscore

These hold data and build files, not classes.

| Folder | What it's for | In the release? |
| --- | --- | --- |
| `_output` | Your [options](../../../manual/concepts/board/options.md), [templates](../systems/templates.md), [phrases](../systems/phrases.md), [routes](../architecture/routing.md) and other records as separate files, for version control. XenForo writes it in [development mode](./development-mode.md). See [Development output](./development-output.md). | No |
| `_data` | The same records as XML, with one file for each type. XenForo creates it from the database when you export or build, and imports it on other boards. | Yes |
| `_files` | Files that belong outside the add-on's folder, such as JavaScript in the board's `js` folder. `_files/js/demo/example/example.js` is released as `js/demo/example/example.js` if `additional_files` in `build.json` lists it. | In their final place |
| `_no_upload` | Files for the person who downloads the add-on, such as a readme or a license. They go in the ZIP file, beside the `upload` folder. | Beside `upload` |
| `_stubs` | Your own versions of the class templates that the [`xf-make` commands](../../guides/development-tools/generate-code-with-xf-make.md) use. | No |
| `_build` | A temporary copy of the release while XenForo builds it. | No |
| `_releases` | The finished ZIP files. | No |

Edit the records in the admin control panel or in `_output`, never in `_data`: the next export overwrites `_data`.

A release includes everything else in the add-on's folder, except files and folders whose names start with a dot. The exception is `.htaccess`, which is included. Keep notes, tests and source files you don't want to publish out of the folder, or in one of the folders marked "No" other than `_build`, which XenForo deletes at each build.

## Classes

Everything else is mostly PHP classes. XenForo loads a class from the path that matches its full name, so `Demo\Example\Entity\Item` must be in `src/addons/Demo/Example/Entity/Item.php`, with the same capital letters. You don't need to register the class or run Composer.

XenForo's own code sorts classes into folders by type, and add-ons follow it:

| Folder or file | What's in it |
| --- | --- |
| `Entity`, `Finder`, `Repository` | Classes that [read and write the database](../data/entities-finders-repositories.md) |
| `Service` | Larger operations, such as creating an item and notifying members |
| `Pub/Controller`, `Admin/Controller`, `Api/Controller` | [Controllers](../architecture/request-lifecycle.md) for the board, the admin control panel and the REST API |
| `Job`, `Cron` | Work in the background or on a schedule |
| `Cli/Command` | [Commands](../../reference/commands/index.md) that you run with `php cmd.php` |
| `Listener.php` | Methods that run on [code events](../architecture/code-events.md) |
| `XF` | [Class extensions](../architecture/class-extensions.md) of XenForo's classes, in the same folders as the originals. `XF/Entity/User.php` extends `XF\Entity\User`. |

Some of these names matter. XenForo looks for commands only in `Cli/Command`, and [short class names](../architecture/class-names.md) such as `Demo\Example:Item` depend on the folder for the type. The others are conventions that help other developers find their way around.

## Related

- [Create, package and release add-ons](../../guides/add-ons/index.md)
- [Bundle Composer dependencies](../../guides/add-ons/bundle-composer-dependencies.md): where PHP libraries go
- [Add JavaScript to an add-on](../../guides/javascript/add-javascript.md)
- [The add-on lifecycle and versioning](./add-on-lifecycle.md): when XenForo uses these files
