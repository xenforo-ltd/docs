---
title: Edit config.php
description: Find src/config.php and change how XenForo runs.
type: how-to
covers:
  - acp-task:XF:edit-config-php
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Some settings that control how your [board](../../concepts/board/index.md) runs, such as its database details, are in a file on your server called [`config.php`](./index.md). Edit it when a guide asks you to, or when those details change. There's no page for it in the [admin control panel](../../running/system/admin-control-panel/index.md), so whoever does this needs access to your board's files on the server.

## Before you start

- Know the exact line to add or change. The [settings by topic](./index.md#settings-by-topic) list links to every setting.
- Have a way to reach the files on your server: your host's file manager, an SFTP or FTP program, or a command line.
- Use a plain-text editor, such as Notepad on Windows, not a word processor, which can change the quotation marks and break the file.

## Steps

1. On your server, open the folder where XenForo is installed. It's the one that contains `admin.php`.

2. Open the `src` folder inside it, and find `config.php`. Don't edit `config.php.default` by mistake: XenForo doesn't read that file.

3. Download a copy of `config.php` to your computer, and keep it private, because it contains your database password. You need it if something goes wrong, so don't edit this copy. If you edit on your computer, work on a second copy.

4. Open `config.php` in your editor, and look for the setting you want to change.

   - If it's there, change only the value after the `=`.
   - If it isn't, add the new line at the end of the file. If the file ends with `?>`, add your line above that.

   For example, this line turns off all email:

   ```php
   $config['enableMail'] = false;
   ```

   Copy the name exactly, including capital letters, and end the line with a semicolon.

5. Save the file with the same name. If you edited a copy on your computer, upload it to the `src` folder in place of the old one.

## Check that it worked

Open your board and the admin control panel. If both load, XenForo can read the file. Then check the thing you changed.

If you see an error or a blank page instead, compare your line with the one you were given. Look for a missing quotation mark, bracket or semicolon. If you use the command line, run this in the folder where XenForo is installed:

```bash
php -l src/config.php
```

It gives the line number of a typing mistake. If there isn't one, it prints:

```text
No syntax errors detected in src/config.php
```

This finds typing mistakes only, not a wrong value such as an old database password.

## Undo the change

Upload the copy you saved, in place of the edited file. If you only added a line, you can delete it instead: XenForo goes back to that setting's default.

## Related

- [The config.php file](./index.md): how the file works, and all its settings
- [You see a database error](../../troubleshooting/errors/database-error.md)
- [Cache settings cause errors](../../troubleshooting/errors/cache-errors.md)
