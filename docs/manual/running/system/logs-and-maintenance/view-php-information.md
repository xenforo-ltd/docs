---
title: View PHP information
description: Open PHP's own information page to see the server's PHP version, extensions, settings and php.ini location.
type: how-to
covers:
  - acp-task:XF:view-php-information
  - route:XF:admin:tools
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, the PHP information page isn't available: see [The PHP information page shows a permission error](../../../xenforo-cloud/php-information-permission-error.md).
:::

PHP is the software on your server that runs XenForo. Its information page, made by a PHP function called `phpinfo()`, lists the version, every extension and every setting. Open it when you need a detail that the shorter [server environment report](../../../installing/install/check-server-environment.md) doesn't have, such as which settings file PHP uses. You need to be an administrator with the **View server information** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. Open the home page of the admin control panel, and find **Server environment report**. If only its heading shows, select the heading to open it.

2. Select the version number beside **PHP version**. PHP's information page opens in a new tab.

   You can also go straight to the page's address, `<board-url>/admin.php?tools/phpinfo`.

3. Use your browser's search (Ctrl+F, or Command+F on a Mac) to find what you need:

   | To find | Look for |
   | --- | --- |
   | The PHP version | The heading at the top of the page |
   | The settings file (`php.ini`) that PHP uses | **Loaded Configuration File** |
   | A setting, such as the memory limit | Its name, such as `memory_limit`. **Local Value** is the one that applies to your board. |
   | Whether an extension is on | Its name, such as `imagick`. An extension that's on has its own section. |

:::warning
Don't post this page, or a screenshot of all of it, in public. It shows details of your server, and the cookies that keep you logged in. If someone needs a value, copy only that value.
:::

The page only shows settings. To change one, edit PHP's settings on the server or ask your host.

## Check that it worked

The page starts with "PHP Version" and a number. If you see "You do not have permission to view this page or perform this action." instead, your account needs the **View server information** permission. If you see an error or a blank page, your host may have turned `phpinfo()` off: ask them for the value you need.

These are the settings for your website. The [command line](../../../installing/command-line/index.md) on the same server can use a different PHP version and settings. Run `php -i` there to see those.

## Related

- [Check your server environment](../../../installing/install/check-server-environment.md): what each row of the report means
- [Server requirements](../../../installing/install/server-requirements.md)
- [Read the admin control panel dashboard](../admin-control-panel/read-the-dashboard.md)
