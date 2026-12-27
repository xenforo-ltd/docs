---
title: Development output
description: How development mode writes an add-on's phrases, templates, options and routes to files in _output, and imports them back.
type: explanation
covers:
  - concept:XF:development-output
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

XenForo reads an [add-on](../../../manual/concepts/board/add-ons.md)'s [templates](../systems/templates.md), [phrases](../systems/phrases.md), [options](../../../manual/concepts/board/options.md), [routes](../architecture/routing.md) and similar records from the database. A database is hard to keep in version control, so in [development mode](./development-mode.md) XenForo also saves each record as a file in the add-on's `_output` folder. These files are called development output. As an add-on developer, you commit them, review changes to them and share them with other developers.

## What's in the folder

`src/addons/Demo/Example/_output` has a folder for each type of data, with one file for each record:

```text
_output/
    extension_hint.php
    class_extensions/
        _metadata.jsonl
        XF-Entity-User_Demo-Example-XF-Entity-User.json
    options/
        _metadata.jsonl
        demoExamplePerPage.json
    phrases/
        _metadata.jsonl
        demo_example_items.txt
    templates/
        _metadata.jsonl
        public/
            demo_example.less
            demo_example_list.html
```

- **Phrases** are `.txt` files that hold the text and nothing else.
- **Templates** are in a folder for their type: `public`, `admin` or `email`. They're `.html` files, unless the template's own name has an extension such as `.less`.
- **Everything else** is JSON.

XenForo also writes a `_metadata.jsonl` file for each type. It has a line for each file, with a hash of the contents. For templates and phrases it also has the add-on version that last changed them. That version goes into `_data` too, where it tells other boards when [a customized copy is outdated](../../../manual/concepts/styles-and-languages/outdated-templates-and-phrases.md). Commit these files too.

An add-on that was started on an older version of XenForo may have `_metadata.json` instead. XenForo keeps the format it finds, until you convert it with [`xf-dev:metadata-migrate`](../../reference/commands/xf-dev/other.md).

Files such as `extension_hint.php` and `option_hint.php` are for your code editor. XenForo writes them, but doesn't import them.

## From the database to the files

When you save a record that belongs to your add-on, in the admin control panel or with an [`xf-make` command](../../guides/development-tools/generate-code-with-xf-make.md), XenForo writes its file at the same time. Renaming the record renames the file, and deleting it deletes the file.

Some things aren't written:

- the board's own settings, such as the value you give an option. Its file has the default value.
- changes you make to a template, phrase or style property in a style or language of your own. An add-on ships only the versions in the **Master style** and **Master language**.
- records that belong to no add-on, or to XenForo and its official add-ons.

## From the files to the database

**Templates load themselves.** Each time XenForo renders a template in development mode, it compares the file with the hash in `_metadata.jsonl`. If you've edited the file, XenForo imports it before it renders the page. That's why you can write templates in your own editor.

**Everything else waits for an import.** If you edit a phrase file, or pull a colleague's new option, the board doesn't know until you run [`xf-dev:import`](../../reference/commands/xf-dev/import.md). An import also deletes the add-on's records that have no file. [Import and export development output](../../guides/development-tools/import-and-export-development-output.md) has the commands and their risks.

## How it differs from `_data`

The `_data` folder holds the same records as XML, for the boards that install your add-on. A release contains `_data` but not `_output`.

XenForo creates `_data` from the database, not from `_output`, when you export the add-on or [build a release](../../guides/add-ons/build-a-release.md). So after you pull changes, import them before you build, or the release won't have them.

Where you install, upgrade or rebuild your add-on also matters in development mode:

- **From the command line**, XenForo imports `_output`, if the add-on has one.
- **From the admin control panel**, it always imports `_data`. If `_data` is missing or older than your work, the import removes or reverts records in the database. XenForo warns you first that "this action may cause data loss". Your `_output` files aren't changed, so `xf-dev:import` brings the records back.

Use the command line for your own add-ons.

## Related

- [Turn on development mode](../../get-started/turn-on-development-mode.md)
- [Development settings in config.php](../../guides/development-tools/config-settings.md): `skipAddOns` chooses the add-ons that have no development output
- [Add-on directory structure](./add-on-structure.md)
