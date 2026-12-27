---
title: Server requirements
description: The PHP version, PHP extensions, database and folder permissions XenForo 2.3 needs, and the optional extras that add features.
type: reference
covers:
  - requirement:XF:mysql-version
  - requirement:XF:php-version
  - requirement:XF:php-64-bit
  - requirement:XF:php-ctype
  - requirement:XF:php-curl
  - requirement:XF:php-gd
  - requirement:XF:php-iconv
  - requirement:XF:php-json
  - requirement:XF:php-mbstring
  - requirement:XF:php-mysqli
  - requirement:XF:php-pcre
  - requirement:XF:php-spl
  - requirement:XF:php-xml
  - requirement:XF:php-ssl
  - requirement:XF:php-secure-random
  - requirement:XF:php-required-functions
  - requirement:XF:php-recommended-functions
  - requirement:XF:writable-directories
  - requirement:XF:exif
  - requirement:XF:gmp
  - requirement:XF:https
  - requirement:XF:imagick
  - requirement:XF:intl-gzip
  - requirement:XF:openssl
  - requirement:XF:ziparchive
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

This is what a server needs to run a XenForo 2.3 [board](../../concepts/board/index.md), for anyone choosing a host or preparing a server. If you don't manage the server yourself, send your host a link to this page.

XenForo checks these requirements when you [install](./install-in-browser.md) and upgrade it. An unmet requirement stops the installer. Most unmet recommendations show a warning, and you can continue.

To test a server before you install, get the **Download requirements test script** file from [xenforo.com](https://xenforo.com/purchase/self-hosted#requirements). Unzip it, upload `xenforo_requirements.php` to a folder that your website serves, and open the file's address in your browser. Delete the file afterwards. It tests PHP only, not the database. On a board that's already installed, [check your server environment](./check-server-environment.md).

## Web server and hosting

- **Web server:** one that can run PHP. XenForo comes with configuration files for Apache and LiteSpeed. On nginx and IIS, you [add the rules yourself](../server/set-up-friendly-urls.md), including the ones that keep visitors out of private folders.
- **Type of hosting:** shared hosting, where many customers' websites share a server, is enough if it meets the requirements on this page. You can install and run XenForo without terminal access. Some optional extras, such as a [cache](../server/set-up-a-cache.md), may need software that only your host can install.
- **Memory:** XenForo asks PHP for at least 128 MB for each request, and more for some tasks.
- **Disk space:** XenForo sets no minimum. Allow for the database and members' uploads to grow, and for a second copy of both when you [back up](../back-up-and-move/back-up.md).

## PHP version

XenForo is written in PHP, so the server must run it.

- **Required:** PHP 7.2.0 or newer.
- **Recommended:** PHP 8.3.0 or newer, in a 64-bit version. The installer warns you about PHP that doesn't support 64-bit integers, but not about a version older than 8.3.0.

## Database

XenForo stores your board's content and settings in a MySQL database, or in MariaDB, which is compatible with it.

- **MySQL:** 5.7 or newer.
- **MariaDB:** 10.2 or newer.

## Required PHP extensions

PHP extensions add functions to PHP. XenForo needs all of these.

| Extension | What it's for |
| --- | --- |
| Ctype | Checking types of character in text |
| cURL | Connecting to other services |
| DOM and SimpleXML | Reading and writing XML |
| GD, with JPEG support | Processing images |
| Iconv | Converting text between character encodings |
| JSON | Reading and writing JSON data |
| mbstring | Handling text in every language |
| MySQLi | Connecting to the database |
| PCRE, with Unicode (UTF-8) and Unicode property support | Matching patterns in text |
| SPL | Loading XenForo's code |

## PHP functions

A host can turn off individual PHP functions with the `disable_functions` setting in `php.ini`, PHP's configuration file.

- **Required:** `fpassthru` and `ini_set`. XenForo must also be able to read PHP's settings, with `ini_get`, to check which functions are off.
- **Recommended:** `escapeshellarg`, `exec`, `exif_read_data`, `fsockopen`, `popen`, `proc_open` and `set_time_limit`. The installer warns you about each one that's off, because some features may not work.

## Secure connections and random values

The installer warns you if PHP lacks either of these.

- **SSL support:** PHP needs it to make secure connections to other services, such as [connected accounts](../../concepts/members/connected-accounts.md).
- **Secure random values:** PHP must be able to generate them, because board security relies on them. A newer PHP version, or an extra extension, fixes this warning.

## Writable folders

PHP must be able to write to two folders inside your board's folder, and to every folder in them:

- `data`, which holds files that browsers load directly, such as avatars
- `internal_data`, which holds private files, such as [attachments](../../concepts/system/attachments-and-file-storage.md)

If PHP can't, the installer suggests setting their permissions to `0777`, which lets every account on the server write to them. Your host may have a narrower setting that works.

## Optional PHP extensions

XenForo runs without these, but each one adds something. The last column is the row to look for in the [server environment report](./check-server-environment.md).

| Extension | What it adds | Row in the report |
| --- | --- | --- |
| Exif | Reads the orientation saved in JPEG photos, so that they can be turned the right way up | **EXIF support** |
| GMP | [Push notifications](../../running/system/board-settings/turn-on-push-notifications.md) | **`gmp` support** |
| Imagick | A [choice of image library](../server/choose-image-library.md): ImageMagick instead of GD, although GD is still required | **Imagick support** |
| Intl | Conversion of accented and non-Latin characters by PHP, such as in page addresses, instead of by XenForo's built-in tables | **`intl` support** |
| OpenSSL | Push notifications, [signed email (DKIM)](../email/set-up-dkim.md) and [PayPal payments](../../running/members/user-upgrades/take-payments-with-paypal.md) | **OpenSSL version** |
| ZipArchive (the ZIP extension) | [One-click upgrades](../upgrade/upgrade-with-one-click.md), and [add-ons](../../concepts/board/add-ons.md) and [styles](../../concepts/styles-and-languages/styles.md) installed from a ZIP file | **`ZipArchive` support** |
| Zlib (gzip) | Compressed pages and sitemaps | **`GZip` support** |

## HTTPS

XenForo runs without HTTPS, but set it up before you install. It encrypts what people send to your board, including passwords, and the installer asks for the board's address, which is then `https://` from the start. Your host can provide the certificate this needs.

These features work only if the board's address starts with `https://`:

- [push notifications](../../running/system/board-settings/turn-on-push-notifications.md)
- [passkeys](../../using/account/passkeys.md)
- [installing the board as an app](../../running/system/board-settings/make-the-board-installable.md)
- payments with [Stripe](../../running/members/user-upgrades/take-payments-with-stripe.md) or [PayPal](../../running/members/user-upgrades/take-payments-with-paypal.md)
- [logging in with Facebook](../../running/members/registration-and-login/log-in-with-facebook.md)

## Related

- [Install XenForo in your browser](./install-in-browser.md)
- [The server no longer meets requirements](../../troubleshooting/installing-and-upgrading/requirements-no-longer-met.md): fix requirement errors on an existing board
- [Elasticsearch requirements](../../official-add-ons/enhanced-search/setup/elasticsearch-requirements.md): for the XenForo Enhanced Search add-on
- [FFmpeg requirements](../../official-add-ons/media-gallery/running/ffmpeg-requirements.md): for video in the XenForo Media Gallery add-on
