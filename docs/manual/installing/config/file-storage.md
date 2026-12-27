---
title: File settings in config.php
description: The config.php settings for where XenForo keeps data, internal data, code cache and temporary files, and their URLs.
type: reference
covers:
  - config:XF:externaldatapath
  - config:XF:externaldataurl
  - config:XF:internaldatapath
  - config:XF:localdata
  - config:XF:codecachepath
  - config:XF:tempdatapath
  - config:XF:fsadapters
  - config:XF:chmodwritablevalue
  - config:XF:javascripturl
  - config:XF:serviceworkerpath
  - acp-navigation:XF:pwa
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Files
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings control where XenForo keeps the files that members upload and the files it creates for itself, and which web addresses it loads files from. They go in `src/config.php`, a file on the server: see [Edit config.php](./edit-config-php.md). XenForo doesn't move any files when you change a setting, so to move uploads, follow [Move the data and internal_data folders](../server/move-data-directories.md).

## How paths and addresses are read

A setting whose name ends in `Path` is usually a folder on the server. One whose name ends in `Url` is a web address. The examples are for a board installed in `/var/www/community`, at `https://example.com/community`.

| Form | Example | What it means |
| --- | --- | --- |
| Relative path | `'data'` | `/var/www/community/data` |
| Full path | `'/var/www/private'` | `/var/www/private` |
| Relative address | `'data'` | `https://example.com/community/data` |
| Address from the domain | `'/files'` | `https://example.com/files` |
| Full address | `'https://static.example.com/data'` | The same address |

PHP must be able to write to every folder on this page. If it can't, see [A directory isn't writable](../../troubleshooting/errors/directory-not-writable.md).

## Uploaded files

[Attachments and file storage](../../concepts/system/attachments-and-file-storage.md) says which files go in each folder.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['externalDataPath']` | `'data'` | The folder for public files, such as avatars and thumbnails. Browsers load these straight from the web server. |
| `$config['externalDataUrl']` | `'data'` | The web address of that folder. If you change the path, change this to match. |
| `$config['internalDataPath']` | `'internal_data'` | The folder for private files, such as attachments. It should be somewhere no web address reaches. |
| `$config['localDataPath']` | `'data/local'` | The folder for public files that must stay on the board's own web server. XenForo keeps its icons here. |
| `$config['localDataUrl']` | `'data/local'` | The web address of that folder. It must start with the same `https://` and domain as your board. |

`localDataPath` doesn't follow `externalDataPath`. If you move `data` somewhere else, XenForo still uses `data/local` in the old place.

## Code cache and temporary files

In these two settings, `%s` stands for the value of `internalDataPath`. With the defaults, both folders are inside `internal_data` and move with it.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['codeCachePath']` | `'%s/code_cache'` | The folder for [templates](../../concepts/styles-and-languages/templates.md), [phrases](../../concepts/styles-and-languages/phrases.md) and other data that XenForo has turned into PHP files. Move the folder's contents when you change this. |
| `$config['tempDataPath']` | `'%s/temp'` | The folder for files XenForo is still working on, such as an upload it's checking. |

## File permissions

File permissions say which users on the server can read and change a file.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['chmodWritableValue']` | `0` | The permissions of files XenForo writes. `0` lets XenForo choose. |

When it chooses, XenForo normally gives files `0644` if PHP can write to XenForo's own files, or `0666` if it can't. Folders get the same permissions, and everyone can also open them.

Set a value only if your host asks for one. Write it as a number, without quotation marks, and start it with `0`:

```php
$config['chmodWritableValue'] = 0664;
```

It applies to files XenForo writes from then on, not to existing ones.

## Storage services

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['fsAdapters']` | `[]` | Keeps some of these files in a storage service instead of a folder on the server. |

`fsAdapters` is a list. Each entry has one of these names, and replaces the folder beside it:

| Entry | Replaces the folder in |
| --- | --- |
| `data` | `externalDataPath` |
| `internal-data` | `internalDataPath` |
| `local-data` | `localDataPath` |
| `code-cache` | `codeCachePath` |

The value of each entry is a PHP function that connects to the service. For Amazon S3 and services that work the same way, don't write your own: [Store files in Amazon S3](../../official-add-ons/amazon-s3/store-files-in-amazon-s3.md) gives you the lines to add. If you replace `data`, set `externalDataUrl` to the service's address too. If you replace `internal-data`, the code cache and temporary files still stay on your server.

Leave `local-data` and `code-cache` alone unless a developer tells you otherwise. XenForo runs the files in `codeCachePath` from the server's own disk, even if `code-cache` is replaced.

## JavaScript address

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['javaScriptUrl']` | `'js'` | The web address XenForo loads its JavaScript files from. |

Change it to serve the `js` folder from another address, such as a content delivery network. That address must have the same files as the `js` folder on your server, so update it after every XenForo upgrade and each time you install or upgrade an [add-on](../../concepts/board/add-ons.md).

## Service worker and web app

A service worker is a small script that a browser keeps running in the background. XenForo uses it for [push notifications](../../running/system/board-settings/turn-on-push-notifications.md) and for the page people see when they're offline. It's part of what makes your board a web app: a website that people can install on their device like an app.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['serviceWorkerPath']` | `null` | The web address of the service worker, relative to your board. `null` means `service_worker.js`, in the folder where XenForo is installed. |

Set it to an empty string, `''`, to stop browsers from loading the service worker. Push notifications then don't work.

The web app's other settings, such as its name, icons and colors, are in the admin control panel under **Setup > PWA setup**. PWA stands for progressive web app. The page also says whether your board is ready to be installed. See [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md).

## Related

- [The config.php file](./index.md)
- [Move the data and internal_data folders](../server/move-data-directories.md)
- [Amazon S3 settings in config.php](../../official-add-ons/amazon-s3/s3-storage-settings.md)
- [Back up your board](../back-up-and-move/back-up.md): include any folder you've moved
