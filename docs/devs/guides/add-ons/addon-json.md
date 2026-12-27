---
title: addon.json properties
description: Each property of an add-on's `addon.json` file, from title and version to links, icon and requirements, and how to validate and sync the file.
type: reference
covers:
  - extension-point:XF:addon-json
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

`addon.json` describes an [add-on](../../../manual/concepts/board/add-ons.md) to XenForo: its title, version, developer and requirements. It's in the root of the add-on's folder, such as `src/addons/Demo/Example/addon.json`. XenForo writes it when you [create an add-on](./create-an-add-on.md), and as an add-on developer you edit it by hand. The add-on ID isn't in the file, because XenForo takes it from the folder's path.

```json
{
    "legacy_addon_id": "",
    "title": "Example",
    "description": "Adds a page that lists example items.",
    "version_id": 1000070,
    "version_string": "1.0.0",
    "dev": "Demo",
    "dev_url": "https://example.com",
    "faq_url": "",
    "support_url": "https://example.com/support",
    "extra_urls": {
        "Report a bug": "https://example.com/bugs"
    },
    "require": {
        "XF": [2030070, "XenForo 2.3.0+"]
    },
    "icon": "fa-list"
}
```

## Required properties

| Property | Type | What it holds |
| --- | --- | --- |
| `title` | String | The add-on's name, up to 75 characters. |
| `version_id` | Integer | The number XenForo compares to tell which version is newer. Raise it with every release. See [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md). |
| `version_string` | String | The version administrators see, such as `1.0.0 Beta 2`, up to 30 characters. |

## Display properties

Administrators see these at **Add-ons > Add-ons** in the admin control panel. All are optional.

| Property | Type | What it holds |
| --- | --- | --- |
| `description` | String | What the add-on does. The list shows about the first 200 characters. |
| `dev` | String | The developer's name, shown after **Developer:**. |
| `dev_url` | String | A URL that the developer's name links to. |
| `faq_url` | String | The URL of an **FAQ** link. |
| `support_url` | String | The URL of a **Support** link. |
| `extra_urls` | Object | More links. Each key is the link's text, and each value is its URL. |
| `icon` | String | The path of an image file, relative to the add-on's folder, such as `icon.png`. It can also be a Font Awesome icon name, such as `fa-list`. Without it, the list shows a puzzle piece. |
| `options` | String | Where **Options** in the add-on's gear menu leads. Leave it out, and the entry opens a list of the add-on's options, if it has any. Set it to an admin control panel [route](../../concepts/architecture/routing.md), such as `demo-example/options`, to open your own page. Set it to `""` to hide the entry. |

## Behavior properties

These change how XenForo treats the add-on. All are optional.

| Property | Type | What it holds |
| --- | --- | --- |
| `require` | Object | What the board needs before the add-on can be installed. See [Declare add-on requirements](./declare-requirements.md). |
| `composer_autoload` | String | The path of the bundled libraries' `composer` folder, relative to the add-on's folder, such as `vendor/composer`. See [Bundle Composer dependencies](./bundle-composer-dependencies.md). |
| `legacy_addon_id` | String | The ID of the XenForo 1 add-on that this one replaces. On a board that still has the old add-on, installing this one is an upgrade. |
| `legacy_metadata` | Boolean | Set it to `true` to keep the metadata in your [development output](../../concepts/add-ons/development-output.md) in the `_metadata.json` format, which older XenForo versions need. |

## Validate the file

Run this in the board's root directory, where `cmd.php` is. The add-on must be installed.

```bash
php cmd.php xf-addon:validate-json Demo/Example
```

The command checks that the file is valid JSON, that the required properties are there, and that each value has the right type, except `options`, `composer_autoload` and `legacy_metadata`. For example, `version_id` must be `1000070`, not `"1000070"`. It also warns about missing optional properties and names it doesn't recognize. If any are missing, it offers to add them with their default values.

When the file has no errors, the output ends with `JSON file validates successfully!`. [Building a release](./build-a-release.md) runs the same check.

## Sync your changes

XenForo reads the display properties straight from the file, but keeps a copy of the title and version in the database. After you edit the file, the list of add-ons shows a **Pending changes** or **Version mismatch** label, or offers an upgrade if you raised `version_id`. To update the database, run this in the board's root directory:

```bash
php cmd.php xf-addon:sync-json Demo/Example
```

The output is `JSON contents synced to the database successfully.` In [development mode](../../concepts/add-ons/development-mode.md), **Sync changes** in the add-on's gear menu does the same.

Syncing doesn't run the upgrade steps in your [Setup class](./write-a-setup-class.md). The command refuses a lower `version_id` than the installed one unless you add `--force`.

## Related

- [Declare add-on requirements](./declare-requirements.md)
- [xf-addon commands](../../reference/commands/xf-addon.md): includes `xf-addon:bump-version`, which changes the version in the file and the database together
- [Add-on directory structure](../../concepts/add-ons/add-on-structure.md)
