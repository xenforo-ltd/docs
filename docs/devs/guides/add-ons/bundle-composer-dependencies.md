---
title: Bundle Composer dependencies
description: Ship third-party PHP libraries with an add-on, and have XenForo load them through the composer_autoload property in addon.json.
type: how-to
covers:
  - extension-point:XF:composer-dependencies
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

If your [add-on](../../../manual/concepts/board/add-ons.md) uses a PHP library that XenForo doesn't include, ship the library inside the add-on. Administrators don't run Composer when they install add-ons, so the installed packages have to be in your [release](./build-a-release.md). XenForo then loads them with its own autoloader, and you never `require` Composer's `autoload.php`.

## Before you start

- [Create an add-on](./create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Install Composer](https://getcomposer.org/doc/00-intro.md) on your development computer.
- Check whether XenForo already includes the library, in `src/vendor` in the board's root directory. If it does, use XenForo's copy.

## Steps

1. Create `composer.json` in your add-on's folder, `src/addons/Demo/Example`:

   ```json
   {
       "config": {
           "platform": {
               "php": "7.2.0"
           }
       },
       "replace": {
           "guzzlehttp/guzzle": "*",
           "guzzlehttp/promises": "*",
           "guzzlehttp/psr7": "*"
       }
   }
   ```

   - `platform` makes Composer choose packages that work on the oldest PHP version you support, whatever version you run yourself.
   - `replace` lists libraries that XenForo already includes. Composer then doesn't install a second copy when one of your packages needs them. Two versions of a library in the same request can cause errors. Check that your package works with the version in XenForo.

2. In the add-on's folder, add the package you need:

   ```bash
   composer require <vendor>/<package>
   ```

   Composer creates a `vendor` directory. If the packages you replaced need changing, edit `composer.json` and run `composer update` in the same folder.

3. Add the path of Composer's own `composer` directory to [`addon.json`](./addon-json.md), relative to the add-on's folder:

   ```json
   "composer_autoload": "vendor/composer"
   ```

   Use the directory that holds `installed.json`, not `vendor` itself.

4. Sync the change. In the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-addon:sync-json Demo/Example
   ```

   It prints `JSON contents synced to the database successfully.` XenForo now loads the packages whenever the add-on is enabled.

### Leave development packages out of the release

The [release builder](./build-a-release.md) copies `vendor` as it is, including packages under `require-dev`. To remove those from the release but keep them on your computer, create `build.json` in the add-on's folder:

```json
{
    "exec": [
        "composer install --working-dir=_build/upload/src/addons/Demo/Example/ --no-dev"
    ]
}
```

This runs Composer on the builder's temporary copy of your add-on. `vendor` must still exist in your own folder, because the builder checks for it first.

## Check that it worked

Use one of the library's classes in your add-on, by its full class name, and load a page that runs that code. An error that the class was not found means XenForo isn't loading the packages: check the path in `composer_autoload` and that the add-on is enabled.

If the path is wrong, the `xf-addon:sync-json` command stops with a message that starts `Missing installed.json at` in [debug mode](../../concepts/add-ons/debugging.md). Otherwise, the command finishes, and a message that starts `Error registering composer autoload directory` is in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md).

After you build a release, open the ZIP file and check that `vendor` is in the add-on's folder. If you added the `build.json` command, check that the development packages aren't in it, because a failed `exec` command doesn't stop the build.

## Related

- [The addon.json file](./addon-json.md)
- [Build an add-on release](./build-a-release.md)
- [Declare add-on requirements](./declare-requirements.md): ask for the PHP extensions your packages need
- [Make an add-on work on XenForo Cloud](./support-xenforo-cloud.md)
