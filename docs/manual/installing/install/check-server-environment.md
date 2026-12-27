---
title: Check your server environment
description: Read the server environment report on the dashboard to see your PHP and database versions, PHP limits and optional extensions.
type: how-to
covers:
  - acp-task:XF:check-server-environment
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The server environment report, on the dashboard of the [admin control panel](../../concepts/board/index.md), lists the software your board runs on: the PHP and database versions, PHP's limits and which optional PHP extensions are on. Read it when a feature needs something from the server, before an upgrade, or when support asks for these details. You need the **View server information** [admin permission](../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, XenForo looks after the server, so there's nothing in the report for you to fix. The link to PHP information [shows a permission error](../../xenforo-cloud/php-information-permission-error.md).
:::

## Steps

1. [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md). The dashboard opens.

2. Check the top of the page. If it says "The following errors occurred while verifying that your server still meets the minimum requirements", see [The server no longer meets requirements](../../troubleshooting/installing-and-upgrading/requirements-no-longer-met.md).

3. Scroll down to **Server environment report**. If you see only its heading, select the heading to open the report.

4. Read the message at the top of the report. It says whether you have the recommended PHP version. An older version still works if it meets the [server requirements](./server-requirements.md).

5. Find the row you need:

   | Row | What it tells you |
   | --- | --- |
   | **PHP version**, **MySQL version** | The versions to compare with the server requirements. **MySQL version** is also the row for a MariaDB database. |
   | **Server software** | The web server, such as Apache or nginx. The row is missing if the server doesn't report its name and version. |
   | **PHP `memory_limit`** | The most memory PHP lets one request use. |
   | **PHP `post_max_size`**, **PHP `upload_max_filesize`** | The lower of the two is the largest upload PHP accepts. XenForo's own limits, such as the one for attachments, can be lower. |
   | **PHP `max_input_vars`** | The most form fields PHP accepts at once. |
   | **PHP `max_execution_time`** | How many seconds PHP lets a request run. `0` means no limit. |
   | **cURL version**, **cURL SSL version**, **OpenSSL version** | The software PHP uses for secure connections. **N/A** means PHP doesn't have it. |
   | **Snuffleupagus enabled** | Whether Snuffleupagus, a PHP security extension, is on. |
   | The rows ending in "support" | **Yes** or **No** for each optional extension. [Server requirements](./server-requirements.md#optional-php-extensions) says what each one adds. |

6. For more detail, select the version number beside **PHP version**. PHP's own information page opens in a new tab. See [View PHP information](../../running/system/logs-and-maintenance/view-php-information.md).

To change any of these, change the server's PHP settings or ask your host to.

## Check that it worked

If you or your host changed something, reload the dashboard. The report shows the server as it is each time the page loads. If a value hasn't changed, PHP may need a restart.

## Related

- [Server requirements](./server-requirements.md)
- [Read the admin control panel dashboard](../../running/system/admin-control-panel/read-the-dashboard.md)
