---
title: Install XenForo from the command line
description: Create config.php and run the xf:install command to install a new XenForo board from a terminal on your server.
type: how-to
covers:
  - acp-task:XF:install-cli
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You can install a new, self-hosted [board](../../concepts/board/index.md) by running one command, `xf:install`, in a terminal on the server. It asks the same questions as the [installer in your browser](./install-in-browser.md), or takes the answers as options so that a script can run it. You need terminal (SSH) access to the server.

## Before you start

- Check that your server meets the [server requirements](./server-requirements.md). The PHP you run in the terminal must meet them too, and it can be a different version from the one your website uses. Run `php -v` to see it.
- [Download XenForo](../../account/licenses/download.md), clearing **Download the upgrade package only** on the download form.
- Create an empty MySQL database, and a database user with full permissions on it.
- Know which system account PHP runs as on your website. Run the commands as that account, so that your website can write to the files they create. See [Use the command line tools](../command-line/use-the-command-line.md).

## Steps

1. Put XenForo's files in your board's folder on the server, as in [Upload the files](./install-in-browser.md#upload-the-files).

2. In a terminal on the server, go to that folder:

   ```bash
   cd <board-folder>
   ```

3. Create `src/config.php` from the example file that comes with XenForo:

   ```bash
   cp src/config.php.default src/config.php
   ```

4. Open `src/config.php` in a text editor and fill in your database details. Leave the other lines as they are. For what each one does, see [Database settings in config.php](../config/database.md).

   ```php
   $config['db']['username'] = '<database-user>';
   $config['db']['password'] = '<database-password>';
   $config['db']['dbname'] = '<database-name>';
   ```

5. Run the installer:

   ```bash
   php cmd.php xf:install
   ```

   It checks the server and XenForo's files first, and stops if a requirement isn't met or a file is missing or changed. If it shows warnings, enter `y` to continue.

6. Answer each question. To accept a default, press Enter:
   - The name of your administrator account, from 3 to 25 characters. The account is a [super administrator](../../concepts/groups-and-permissions/administrators.md), who can do everything in the admin control panel.
   - Its password, twice. Nothing appears as you type.
   - Your email address, for this account and for the board's email. The default is only an example, so enter a real one, at your own domain if you can: email sent from an address at a free service is [likely to go to spam](../../troubleshooting/email/email-goes-to-spam.md).
   - The board title.
   - The board URL: the address visitors use, without a `/` at the end. The default, `http://localhost`, works only on your own computer.

7. Wait while XenForo creates its tables and data. Then choose whether to send anonymous usage statistics to XenForo. Enter `n` for no.

The output ends with "All finished. Installation has been completed." and the values you set.

### Install without questions

To run the installer from a script, run this command instead of step 5. It answers every question, so skip steps 6 and 7:

```bash
php cmd.php xf:install --user="<name>" --password="<password>" --email="<email>" --title="<board-title>" --url="<board-url>" --skip-statistics --no-interaction
```

Don't end `--url` with a `/`, or the installation fails partway. The password can end up in your terminal's history, so [change it](../../using/account/change-your-password.md) after you log in. `--skip-statistics` leaves usage statistics off. With `--no-interaction`, the installer continues past warnings.

If the database already has XenForo tables, the command stops. The `--clear` option deletes those tables and everything in them, so never add it for a database you want to keep. See [The installer says database tables already exist](../../troubleshooting/installing-and-upgrading/tables-already-exist.md).

## Check that it worked

Open your board's address in a browser. You should see a category called "Main category" with a [forum](../../concepts/forums/index.md) called "Main forum" in it. Then [log in to the admin control panel](../../running/system/admin-control-panel/log-in.md) with your new account.

The board is open to visitors right away, and they can register. To set it up in private first, [close the board](../../running/system/logs-and-maintenance/close-the-board.md).

## Undo the change

Remove the board in the same way as one installed in a browser: see [Undo the change](./install-in-browser.md#undo-the-change).

## Related

- [xf commands](../../reference/commands/xf.md): every option of `xf:install`
- [Set up your first board](../../get-started/set-up-your-first-board.md): what to do next
- [The installer can't find config.php](../../troubleshooting/installing-and-upgrading/config-not-found.md)
