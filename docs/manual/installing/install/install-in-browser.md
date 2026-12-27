---
title: Install XenForo in your browser
description: Upload XenForo to your server, connect it to a database and create your administrator account with the web installer.
type: how-to
covers:
  - acp-task:XF:install-browser
replaces:
  - /manual/installing-and-upgrading/install
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Install XenForo to create a new, self-hosted [board](../../concepts/board/index.md). You upload XenForo's files to your web server, then an installer in your browser connects to your database and creates your administrator account. You need access to the server's files, or a host who can help. If you already run XenForo, [upgrade it](../upgrade/index.md) instead.

## Before you start

- Check that your server meets the [server requirements](./server-requirements.md).
- [Download XenForo](../../account/licenses/download.md). On the download form, clear **Download the upgrade package only**: the upgrade package leaves out folders that a new board needs.
- Set up [HTTPS](./server-requirements.md#https) for the board's address, so that you can enter an address that starts with `https://` when the installer asks.
- Create an empty MySQL database, and a database user with full permissions on it, in your host's control panel. Note the database name, user name and password.
- Have a way to upload files, such as an FTP program or your host's file manager.

## Steps

### Upload the files

1. On your computer, unzip the package. Inside is a folder called `upload`.
2. In your website's public folder on the server, create a folder for the board, such as `community` for `https://example.com/community`. To put the board at `https://example.com`, use the public folder itself. The folder mustn't already hold another website.
3. Upload everything inside `upload`, but not the `upload` folder itself. Include hidden files, whose names start with a dot: on Apache and LiteSpeed web servers, they keep visitors out of private folders.
4. Wait for every file to finish. `admin.php` should now be directly inside your board's folder.

:::warning
Other web servers, such as nginx and IIS, ignore those hidden files, so visitors could open your board's private files. Block the private folders yourself before you go on: see the steps for [nginx](../server/set-up-friendly-urls.md#set-up-nginx) or [IIS](../server/set-up-friendly-urls.md#set-up-iis). If you don't know which web server you have, ask your host.
:::

### Connect the database

1. In your browser, open your board's address with `/install/` on the end, such as `https://example.com/community/install/`. The **Welcome** page opens. If it lists errors instead, fix them and reload the page. You can continue past warnings.
2. Select **Begin installation**. The **Configuration builder** page opens.
3. Enter the **MySQL user name**, **MySQL password** and **MySQL database name**. Leave **MySQL server** and **MySQL port** as they are, unless your host gave you other values.
4. Select **Save config**. XenForo tests the connection, then saves these settings in a file called `config.php`.
5. If you see **Download config**, XenForo couldn't save the file. Select it, then upload the file to the `src` folder inside your board's folder, named `config.php`.
6. Select **Continue**. The **Verify configuration** page opens.

:::warning
If the **Verify configuration** page says that XenForo is already installed in your database, stop. The checkbox it shows deletes all XenForo data in that database. See [The installer says database tables already exist](../../troubleshooting/installing-and-upgrading/tables-already-exist.md).
:::

### Create the board

1. Select **Begin installation**. Leave the page open while XenForo creates its tables and default content. The **Setup administrator** page opens when it's done.
2. Enter a **User name**, **Password** and **Email** for your administrator account, repeat the password in **Confirm password**, then select **Create administrator**. This account is a [super administrator](../../concepts/groups-and-permissions/administrators.md), who can do everything in the admin control panel.
3. On the **Setup options** page, fill in the fields. You can change them later in the [basic options](../../reference/options/basic.md):
   - **Board title**: your board's name.
   - **Board URL**: the address visitors use, without a `/` at the end.
   - **Contact email address**: where messages about the board are sent. It also becomes the address the board sends email from, so use one at your own domain, such as `board@example.com`. Email sent from an address at a free service, such as Gmail, is [likely to go to spam](../../troubleshooting/email/email-goes-to-spam.md).
   - **Home page URL**: your main website, if the board is one part of it. Clear it if you don't have one.
4. Clear **Send anonymous usage statistics** if you don't want to send XenForo details of your PHP, MySQL and XenForo setup.
5. Select **Setup options**. The **Installation complete** page opens.

## Check that it worked

1. Select **Enter your control panel** and log in with the account you created. The dashboard opens.
2. Open your board's address. You should see a category called "Main category" with a [forum](../../concepts/forums/index.md) called "Main forum" in it.

The board is open to visitors right away, and they can register. To set it up in private first, [close the board](../../running/system/logs-and-maintenance/close-the-board.md).

You can leave the `install` folder on the server. XenForo needs it for upgrades, and a lock file stops anyone from installing again.

## Undo the change

XenForo has no uninstaller. To remove the board, use your host's tools.

:::danger
Deleting the files and the database permanently deletes the board, with all its content and members.
:::

1. Delete the board's files and its database.

## Related

- [Set up your first board](../../get-started/set-up-your-first-board.md): what to do next
- [Set up outgoing email](../email/set-up-outgoing-email.md)
- [Set up friendly URLs](../server/set-up-friendly-urls.md)
- [Installation and upgrade problems](../../troubleshooting/installing-and-upgrading/index.md)
