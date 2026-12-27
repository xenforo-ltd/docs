---
title: Create a test copy of your board
description: Make a private copy of your board where you can rehearse upgrades and changes without affecting members.
type: how-to
covers:
  - acp-task:XF:create-test-copy
replaces:
  - /manual/installing-and-upgrading/test-copy
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

A test copy is a second, private copy of your [board](../../concepts/board/index.md), with the same members, posts and settings. Use it to rehearse a XenForo upgrade, or to try an [add-on](../../concepts/board/add-ons.md) or a [style](../../concepts/styles-and-languages/styles.md), without touching your live board. You need access to the server's files and databases, and you need to be an administrator of the board.

The copy starts with your live board's settings, so it would email real members and contact the same outside services. The steps below turn off email and live payments before you first open the copy, and the other connections right after.

## Before you start

- [Back up your board](./back-up.md). You make the copy from this backup.
- Choose a place for the copy: a subdomain such as `test.example.com` with its own folder, or a computer that meets the [server requirements](../install/server-requirements.md). To run the copy on your own computer without setting up a web server, [use the XenForo CLI](../../../devs/xenforo-cli/environments.md#use-existing-files), a command line tool. That page has its own steps for making the copy. Then come back here to [disconnect it from other services](#disconnect-it-from-other-services).
- Create a new, empty database, with a database user who can use only that database. The copy then can't change your live one.
- Protect the copy's address with a password in your host's control panel or web server ([Apache](https://httpd.apache.org/docs/2.4/howto/auth.html), [nginx](https://nginx.org/en/docs/http/ngx_http_auth_basic_module.html)). The [license agreement](https://xenforo.com/license-agreement/) allows extra installations for testing only if they're password protected, at an address that makes the purpose clear, and open only to you and your staff.

## Steps

### Make the copy

1. Put the files from your backup in the copy's folder. To unpack an archive made with the command on [Back up your board](./back-up.md), run `tar -xzf board-files.tar.gz -C <copy-folder>`. If you use Apache and the `.htaccess` file has a `RewriteBase` line without a `#` in front, change it to the copy's folder.

2. Before you open the copy, [edit `src/config.php`](../config/edit-config-php.md) in the copy's folder. Set `host`, `username`, `password` and `dbname` to the new database's values.

3. In the same file, add these lines at the end. If the file ends with `?>`, put them above it.

   ```php
   $config['enableMail'] = false;
   $config['enableLivePayments'] = false;
   $config['enableTfa'] = false;
   ```

   They stop all outgoing email, switch payment providers to their test systems, and turn off [two-step verification](../../concepts/members/two-step-verification.md), which could lock you out of the copy.

4. Still in that file, remove every setting that starts with `$config['cache']` or `$config['fsAdapters']`, including all the lines that belong to it. Otherwise the copy shares your live board's [cache](../../concepts/system/caching.md) or its remote file storage, and can change what's in them. If you removed `$config['fsAdapters']`, remove `$config['externalDataUrl']` too, or the copy still loads images from the remote storage. Files kept there won't appear on the copy. If the file sets `externalDataPath` or `internalDataPath`, change them to folders that belong to the copy, and change `externalDataUrl` to match.

   :::danger
   An import replaces every table that has the same name as one in the SQL file. If you import into your live database, you overwrite your live board. Check the database name first.
   :::

5. Import the SQL file into the new database, with your host's database tool or with this command:

   ```bash
   mysql -h <database-host> -u <database-user> -p <new-database-name> < board.sql
   ```

### Disconnect it from other services

1. Open the copy's admin control panel: add `/admin.php` to the copy's address, not your live board's. Log in with your usual username and password.
2. Go to **Setup > Options > Basic options**. Set **Board URL** to the copy's address, and add "Test" to **Board title** so you can tell the two apart. Select **Save**.
3. Go to **Setup > Service providers > Webhooks** and turn off each [webhook](../../running/communication-and-seo/integrations/index.md).
4. Go to **Setup > Options > User alerts and notifications** and turn off **Enable push notifications**.
5. If you use XenForo Enhanced Search, [turn it off](../../official-add-ons/enhanced-search/setup/turn-enhanced-search-on-or-off.md), so that the copy doesn't change your live search index.
6. [Disable any other add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md) that sends data to another service, unless you're testing it.

## Check that it worked

- The admin control panel shows a warning that starts "Mail has been disabled via config.php."
- Links on the copy stay on the copy's address.
- A post you make on the copy doesn't appear on your live board.

Now make your change on the copy. To rehearse it again from the start, replace the copy's files and database with a fresh backup.

## Undo the change

Delete the copy when you've finished, because it holds your members' personal data.

:::danger
Check that you're deleting the test copy. Deleting your live board's folder or database can't be undone without a backup.
:::

1. Delete the copy's folder and its database.
2. Delete the backup files you made it from, if you don't need them.

## Related

- [Upgrades](../upgrade/index.md)
- [Create and manage environments](../../../devs/xenforo-cli/environments.md): run a copy on your own computer with the XenForo CLI
- [Set up a development environment](../../../devs/get-started/set-up-a-development-environment.md): for writing add-ons
- [Restore your board from a backup](./restore.md)
