---
title: The config.php file
description: What src/config.php is, how to edit it, and every setting it accepts, grouped by topic.
type: explanation
covers: []
replaces:
  - /manual/config
  - /manual/config/config-php
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This section is for self-hosted boards. On XenForo Cloud, you can't edit `config.php`, so you can skip it.
:::

`config.php` is a small text file on your server that XenForo reads before it does anything else. It tells XenForo how to connect to your [board's](../../concepts/board/index.md) database, and it can change how XenForo uses the server: where files are kept, whether email is sent, and which [cache](../../concepts/system/caching.md) to use. It's for the administrator who looks after the server. You can't change it from the [admin control panel](../../running/system/admin-control-panel/index.md).

## Where the file is

The file is `config.php` in the `src` folder, inside the folder where XenForo is installed. The [installer](../install/install-in-browser.md) creates it from the database details you enter, or gives you the file to upload if it can't write to `src`. If you [install from the command line](../install/install-from-command-line.md), you create it yourself from the example file, `src/config.php.default`.

XenForo's download doesn't contain a `config.php`, so an [upgrade](../upgrade/index.md) leaves yours as it is.

The file holds your database password in plain text. Don't post it in public or send it to anyone you wouldn't give that password to.

## How settings are written

The file starts with `<?php`, because it's written in the PHP programming language. After that, each setting is a line like these:

```php
$config['db']['host'] = 'localhost';
$config['enableMail'] = false;
$config['jobMaxRunTime'] = 8;
```

- **The name** is in square brackets and single quotes. Capital letters matter: XenForo ignores `enablemail`. Some names have two parts or more, as in `['db']['host']`, because the settings belong to a group.
- **The value** comes after the `=`. Text goes in single quotes. Numbers, `true` and `false` don't.
- **The semicolon** ends the line. Leaving it out breaks the file.

Most boards need only the database settings. Every other setting has a default value, which XenForo uses until you add a line for it. If a setting appears twice, the later line wins.

## How it differs from options

The [options](../../concepts/board/options.md) in the admin control panel are kept in the database, and you change them in your browser. The settings in `config.php` are the ones XenForo needs before it can reach the database, and ones that only somebody with access to the server should change.

Because XenForo reads this file first, a mistake in it can stop the whole board, including the admin control panel. The way back is to correct the file on the server, so keep a copy before each change. If the file goes missing, visitors normally see "Couldn't load src/config.php file." [Edit config.php](./edit-config-php.md) has the steps for a safe change.

## Settings by topic

Each page gives the default value of its settings and what they do.

| Topic | Settings |
| --- | --- |
| [Database](./database.md) | `db`, `fullUnicode`, `searchInnoDb` |
| [Cache](./cache.md) | `cache`, `pageCache` |
| [Files](./file-storage.md) | `externalDataPath`, `externalDataUrl`, `internalDataPath`, `localDataPath`, `localDataUrl`, `codeCachePath`, `tempDataPath`, `chmodWritableValue`, `fsAdapters`, `javaScriptUrl`, `serviceWorkerPath` |
| [Email](./email.md) | `enableMail`, `enableMailQueue`, `sendmailPath`, `smtpKeepAlivePingThreshold` |
| [Security](./security.md) | `cookie`, `globalSalt`, `auth`, `passwordIterations`, `enableLoginCsrf`, `enableClickjackingProtection`, `enableReverseTabnabbingProtection`, `enableClearSiteData`, `enableTfa`, `superAdmins` |
| [Outgoing requests](./outgoing-requests.md) | `http`, `proxyUrlFormat` |
| [Images and uploads](./images-and-uploads.md) | `maxImageResizePixelCount`, `maxImageAnimationPixelCount`, `maxImageResizeQuality`, `unassociatedAttachmentLimit` |
| [Add-ons and upgrades](./add-ons-and-upgrades.md) | `enableAddOnArchiveInstaller`, `enableOneClickUpgrade`, `enableListeners`, `checkVersion`, `forceCliUser` |
| [Performance](./performance.md) | `enableGzip`, `enableContentLength`, `enableCssSplitting`, `disableRocketLoader`, `serviceUnavailableCode`, `jobMaxRunTime`, `sessionActivityExpiration`, `sessionActivityOptimized` |
| [Admin control panel, API and payments](./admin-api-and-payments.md) | `adminColorHueShift`, `adminLogLength`, `enableApi`, `enableLivePayments` |
| [Development](../../../devs/guides/development-tools/config-settings.md), for add-on developers | `debug`, `development`, `designer`, `container`, `enableTemplateModificationCallbacks` |

The Amazon S3 [add-on](../../concepts/board/add-ons.md) has [settings of its own](../../official-add-ons/amazon-s3/s3-storage-settings.md).

## Related

- [Edit config.php](./edit-config-php.md)
- [The installer can't find config.php](../../troubleshooting/installing-and-upgrading/config-not-found.md)
- [The dashboard warns about an old config file](../../troubleshooting/installing-and-upgrading/old-config-file.md): the file XenForo 1 used
- [Server setup](../server/index.md): guides to tasks that use these settings, such as setting up a cache
