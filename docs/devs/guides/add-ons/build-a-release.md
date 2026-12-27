---
title: Build an add-on release
description: Make the ZIP file that administrators install, and use build.json to add extra files, minify JavaScript and run your own build commands.
type: how-to
covers:
  - extension-point:XF:build-release
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

When a version of your [add-on](../../../manual/concepts/board/add-ons.md) is ready to share, one command exports its data and packs everything into a ZIP file that administrators can install. Run it on the development board where you build the add-on. If you need extra files or JavaScript in the ZIP file, describe them first in a `build.json` file.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and have the add-on installed on the board. The examples use the add-on ID `Demo/Example`.
- Check that command-line PHP has the `zip` extension.
- [Test your Setup class](./write-a-setup-class.md#check-that-it-worked) with a new install and an upgrade.

## Steps

### Set the version

Every release needs a higher [version ID](../../concepts/add-ons/add-on-lifecycle.md) than the last. In the board's root directory, where `cmd.php` is, run this with your own version:

```bash
php cmd.php xf-addon:bump-version Demo/Example --version-id 1010070 --version-string 1.1.0
```

It updates `addon.json` and the database, and ends with `Add-on successfully updated to version 1.1.0 (1010070).`

### Describe extra build work

Skip this if your add-on has no files outside `src/addons/Demo/Example`, and no JavaScript to minify. Otherwise, create `build.json` in the add-on's folder:

```json
{
    "additional_files": [
        "js/demo/example",
        "styles/demo/example"
    ],
    "minify": [
        "js/demo/example/item.js",
        "js/demo/example/list.js"
    ],
    "rollup": {
        "js/demo/example/item-compiled.js": [
            "js/demo/example/item.min.js",
            "js/demo/example/list.min.js"
        ]
    },
    "exec": [
        "echo {version_string} > _build/upload/src/addons/Demo/Example/VERSION"
    ]
}
```

Every key is optional. The builder works through them in this order:

| Key | What it does |
| --- | --- |
| `additional_files` | Copies files and folders from outside the add-on's folder. Paths start from the board's root directory. If the same path also exists in the add-on's `_files` folder, the builder copies that one instead. |
| `minify` | Writes a `.min.js` file next to each JavaScript file listed. Use `"*"` instead of a list for every file in `js`. |
| `rollup` | Joins files into one, in the order given. |
| `exec` | Runs shell commands in the add-on's folder. The files being packed are in `_build/upload`. `{version_string}`, `{version_id}`, `{title}` and other values from `addon.json` are filled in and quoted for you, so don't add quotes. |

`minify` sends each file to a XenForo service on the internet. To minify on your own computer instead, set `$config['development']['closureCompilerPath']` in `src/config.php` to the path of a [Closure Compiler](https://developers.google.com/closure/compiler) JAR file. You need Java to run it.

To load the minified file on live boards, add `min="1"` to the [`<xf:js>` tag](../javascript/add-javascript.md).

### Add a readme or license

Put files that people should read but not upload, such as a `README.md`, in a `_no_upload` folder in the add-on's folder. They go at the top of the ZIP file, next to `upload`.

### Build the ZIP file

In the board's root directory, run:

```bash
php cmd.php xf-addon:build-release Demo/Example
```

The command exports the add-on's data to XML files in `_data`, checks `addon.json`, does the work in `build.json`, and writes `hashes.json`, which lets XenForo find missing or changed files on a board. If `addon.json` lacks a property, it may ask to add it.

It ends with `Release written successfully.` The ZIP file is in the add-on's `_releases` folder, for example `src/addons/Demo/Example/_releases/Demo-Example-1.1.0.zip`. Building the same version again replaces it.

## Check that it worked

1. Read the command's whole output. A failed `exec` command doesn't stop the build, and missing `additional_files` aren't reported.
2. Open the ZIP file. It has your add-on in `upload/src/addons/Demo/Example`, and any additional files in their own folders under `upload`. Everything in the add-on's folder is included, such as tests, `node_modules` and editor folders like `.idea`, except:
   - `build.json`
   - files whose names start with a dot, apart from `.htaccess`
   - `_build`, `_files`, `_no_upload`, `_output`, `_releases`, `_stubs`, `.git` and `.svn`.
3. [Install the add-on](../../../manual/running/system/add-ons/install-an-add-on.md) from the ZIP file on a test board with development mode off, then use its features.

## Related

- [Bundle Composer dependencies](./bundle-composer-dependencies.md): leave development packages out
- [Add-on directory structure](../../concepts/add-ons/add-on-structure.md)
- [Make an add-on work on XenForo Cloud](./support-xenforo-cloud.md)
- [xf-addon commands](../../reference/commands/xf-addon.md)
