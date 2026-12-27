---
title: Declare add-on requirements
description: Require a XenForo version, PHP version, PHP extensions or other add-ons through `addon.json` and add custom checks in `Setup::checkRequirements()`.
type: how-to
covers:
  - extension-point:XF:addon-requirements
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Declare what your [add-on](../../../manual/concepts/board/add-ons.md) needs, such as a version of XenForo or PHP, so that XenForo refuses to install it where it can't work. The administrator sees what's missing instead of an error later. As an add-on developer, you list most requirements in [`addon.json`](./addon-json.md). For anything else, write a check in your [Setup class](./write-a-setup-class.md).

## Before you start

[Create an add-on](./create-an-add-on.md). The examples use the add-on ID `Demo/Example`.

## Steps

### Require a version of XenForo, PHP or an add-on

1. In `addon.json`, add an entry to `require` for each requirement. The key says what's required. The value is an array of the lowest version you accept and the text to show the administrator:

   ```json
   "require": {
       "XF": [2030070, "XenForo 2.3.0+"],
       "php": ["8.1.0", "PHP 8.1+"],
       "php-ext/intl": ["*", "the PHP intl extension"],
       "XFRM": [2030070, "XenForo Resource Manager 2.3.0+"]
   }
   ```

2. In the board's root directory, where `cmd.php` is, sync the file to the database:

   ```bash
   php cmd.php xf-addon:sync-json Demo/Example
   ```

XenForo puts your text into a sentence after the add-on's title: "Example requires XenForo 2.3.0+."

| Key | Version to give |
| --- | --- |
| `XF` | A XenForo [version ID](../../concepts/add-ons/add-on-lifecycle.md), as an integer. Your board's is in `\XF::$versionId`. |
| `php` | A PHP version, such as `"8.1.0"`. |
| `php-ext/<name>` | The version of the PHP extension, or `"*"` for any version. |
| `mysql` | A MySQL version with two parts, such as `"8.0"`. XenForo ignores the third part of the server's version, so `"8.0.17"` fails on every 8.0 server. MariaDB 10.2 to 10.4 counts as MySQL 5.7, and 10.5 or later as 8.0. |
| Another add-on's ID | Its `version_id`, or `"*"` for any version. The add-on must be installed and enabled. |

You can set only a lowest version. To refuse a version that's too new, write a check.

### Write your own check

Add `checkRequirements()` to your Setup class. A message in `$errors` stops the action. A message in `$warnings` lets the administrator confirm and go on.

```php
public function checkRequirements(&$errors = [], &$warnings = [])
{
    if (PHP_INT_SIZE < 8)
    {
        $errors[] = 'Example requires a 64-bit version of PHP.';
    }

    if (!$this->app->config('enableMail'))
    {
        $warnings[] = 'Email is turned off on this board, so Example can\'t send its reports.';
    }
}
```

Write the messages as plain strings. This method runs before the first install, when your add-on's [phrases](../../../manual/concepts/styles-and-languages/phrases.md), options and tables don't exist yet. It runs only once everything in `require` is met.

## When XenForo checks

XenForo checks requirements when an administrator installs, upgrades or rebuilds the add-on, or enables it from its gear menu at **Add-ons > Add-ons** in the admin control panel. When they upload the add-on as a ZIP file, errors stop the install, but warnings aren't shown.

It doesn't check again when another add-on is disabled or uninstalled. If your code uses another add-on, it can find that add-on gone.

## Check that it worked

1. In `addon.json`, raise a version so that your board can't meet it, such as `9999999` for `XF`.

2. Rebuild the add-on:

   ```bash
   php cmd.php xf:addon-rebuild Demo/Example
   ```

   The command stops with "The following errors must be resolved before continuing" and your requirement. It changes nothing.

3. Put the right version back and run the command again. It now asks you to confirm the rebuild, which means that every requirement is met. Enter `n`.

## Related

- [addon.json properties](./addon-json.md)
- [Write a Setup class](./write-a-setup-class.md)
- [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md): how version IDs are made up
- [Bundle Composer dependencies](./bundle-composer-dependencies.md): ship a PHP library instead of requiring it
