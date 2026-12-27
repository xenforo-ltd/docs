---
title: The installer says database tables already exist
description: Check whose data is in the database, then install into an empty one or remove tables you no longer need.
type: troubleshooting
covers:
  - troubleshooting:XF:install-tables-exist
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

While you're installing a new [board](../../concepts/board/index.md), XenForo finds that the database already holds XenForo tables, from another board or an earlier installation. You see one of these:

- In the [browser installer](../../installing/install/install-in-browser.md), "XenForo is already installed in your database. Continuing will remove all XenForo-related data from your database!" If you go on without selecting the checkbox below it, "You cannot proceed unless all XenForo database tables are removed."
- From the `xf:install` command, the second message followed by "You must specify the --clear option to delete the tables first."

Nothing has been deleted yet.

## Before you start

You need access to the server's files or its databases. If you might [remove the old tables](#remove-the-old-tables) and you're not certain that nobody needs them, [back up the database](../../installing/back-up-and-move/back-up.md) first.

## Check whose data it is

Stop here if you already run a XenForo board. Its members and posts may be in this database.

1. Find the database's name. The browser installer shows it beside the checkbox, and `xf:install` shows it after `Database name:`.
2. Compare it with `dbname` in the `src/config.php` file of every XenForo board you have.

If it matches a board you want to keep, don't continue with this database:

- **You wanted to upgrade that board:** see [The installer doesn't find the upgrade](./installer-offers-fresh-install.md).
- **You wanted a second board:** give it a database of its own, as in the next section.

## Install into an empty database

This is the safest fix, because it deletes nothing.

1. In your host's control panel, create a new, empty database, and a database user with full permissions on it.
2. [Edit `src/config.php`](../../installing/config/edit-config-php.md) in the new board's folder. Set `dbname`, `username` and `password` to the new database's values.
3. Open `<board-url>/install/`, where `<board-url>` is the new board's address, and select **Begin installation**, then **Use these values**. On the command line, run `xf:install` again.

The **Verify configuration** page should say that you're ready to begin the installation, with no warning about existing data.

## Remove the old tables

Do this only if the tables are left over from an installation you don't need, such as one that failed.

XenForo deletes every table whose name starts with `xf_` or `xengallery_`, including those that [add-ons](../../concepts/board/add-ons.md) created with such names. It leaves other tables alone.

### In the browser installer

1. On the **Verify configuration** page, check the database name again.

2. Select **Remove all XenForo-related data, including posts and users, from** your database.

   :::danger
   The next step permanently deletes the old board's members, posts and settings. Only a database backup can bring them back.
   :::

3. Select **Begin installation**.

The page says "Removed old tables...", then the installation continues to **Setup administrator**.

### From the command line

:::danger
This command permanently deletes the old board's members, posts and settings. Only a database backup can bring them back.
:::

1. In the new board's folder on the server, run:

   ```bash
   php cmd.php xf:install --clear
   ```

2. Answer the questions.

The command deletes the tables after the last question about the board, and says "Deleting existing tables... Done."

## If none of these fixed it

Note the exact message, and whether you used the browser or the command line, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Database settings in config.php](../../installing/config/database.md)
- [Install XenForo from the command line](../../installing/install/install-from-command-line.md)
- [Restore your board from a backup](../../installing/back-up-and-move/restore.md): if you removed the wrong tables
