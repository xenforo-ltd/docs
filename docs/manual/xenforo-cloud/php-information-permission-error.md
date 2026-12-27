---
title: The PHP information page shows a permission error
description: Why the PHP version link in the admin control panel doesn't open on XenForo Cloud, and where to find server details instead.
type: troubleshooting
covers:
  - troubleshooting:XF:cloud-phpinfo-permission
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

You select the version number beside **PHP version** on the home page of the [admin control panel](../running/system/admin-control-panel/index.md), and see "You do not have permission to view this page or perform this action." On XenForo Cloud, XenForo's hosted service, this is expected. The link leads to a page of detailed information about PHP, the software XenForo runs on, and that page isn't available on XenForo Cloud.

Nothing is wrong with your board or your account. Changing your [admin permissions](../concepts/groups-and-permissions/administrators.md) doesn't help, because super administrators, who have every permission, see the same message.

## Use the server environment report instead

The report that contains the link already has the details you're most likely to be asked for, for example by the developer of an [add-on](../concepts/board/add-ons.md) who is helping you with a problem.

1. Open the home page of the admin control panel.
2. Find **Server environment report**. If only its heading shows, select the heading to open it. If the report isn't there at all, you need the **View server information** admin permission.
3. Copy the values you need. The report lists:
   - the versions of PHP and MySQL, the database software
   - PHP's limits, such as `memory_limit`, `upload_max_filesize` and `max_execution_time`
   - whether some optional PHP features are available, such as Imagick, which XenForo can use to process images

## If none of these fixed it

If you need a detail that isn't in the report, [contact support](../account/customer-area/contact-support.md). Say which PHP setting or extension you need to know about, and why.

## Related

- [Read the admin control panel dashboard](../running/system/admin-control-panel/read-the-dashboard.md)
- [View PHP information](../running/system/logs-and-maintenance/view-php-information.md): for self-hosted boards
- [The control panel on XenForo Cloud](./how-cloud-changes-the-admin-control-panel.md)
