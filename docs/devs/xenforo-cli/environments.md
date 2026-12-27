---
title: Create and manage environments
description: Create a XenForo board on your own computer with xf init, open it, run commands in it, change its settings, and upgrade or remove it.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An environment is one [board](../../manual/concepts/board/index.md) that the [XenForo CLI](./index.md) runs on your own computer: a folder of XenForo's files, and the containers and database that run them. Create one to develop [add-ons](../../manual/concepts/board/add-ons.md), or to test an upgrade or a style in private. You can have several, each with its own files and database.

## Before you start

- [Install the XenForo CLI and a container app](./install.md), and check that the container app is running.
- To create a new board or upgrade one, [log in](./account-and-licenses.md). You don't need to for XenForo files you already have.

## Steps

Run commands in the environment's folder, or in any folder inside it. For most of the tool's own commands, such as `xf up`, you can give the folder instead: `xf up ./my-board`.

### Create an environment {#create-an-environment}

:::danger
An environment is named after its folder. If you've already used that name for an environment, even in a different place, `xf init` takes over its database and erases it. Use a folder name that no other environment has, or give another name with `--instance <name>`.
:::

1. Run `xf init` with the name of a new folder:

   ```bash
   xf init ./my-board
   ```

2. Answer the questions. The tool asks for the license to use, any official add-ons to add, the XenForo version, and the username, password and email address of the administrator account to create.

3. Check the summary, then choose **Continue**. The other choices let you change an answer or a [setting](#change-environment-settings) first.

The tool downloads XenForo, starts the containers, installs the board and prints its address. The first time takes several minutes longer, because the tool has to download and build the containers.

For the official add-ons you chose, the tool only adds the files. [Install them](../../manual/running/system/add-ons/install-an-add-on.md) in the admin control panel, or with a command such as `xf xf:addon-install XFMG`.

To create an environment from a script, give the answers as options and add `--no-interaction`. `<version-id>` is a number from [`xf download`](./account-and-licenses.md#download-a-package):

```bash
xf --no-interaction init ./my-board \
  --license <license-key> --version <version-id> \
  --admin-user <username> --admin-password <password> --admin-email <email>
```

Your shell may keep this command in its history, so use a password that you don't use anywhere else.

### Use XenForo files you already have {#use-existing-files}

You can run a Git checkout, or a copy of a live board, in an environment.

1. Put the files in a folder, with XenForo's `index.php` directly in it. The next step replaces any `compose.yaml`, `Dockerfile` or other container files there, so keep a copy of your own. As with a new environment, the folder's name must be one that no other environment has.

2. Set up the environment and start it. `PHP_VERSION` is optional. For a copy of a live board, use the version its server runs:

   ```bash
   xf init ./board-copy --up --env PHP_VERSION=8.3
   ```

   The tool finds the XenForo files, so it doesn't download XenForo or ask any questions. The new environment's database is empty.

3. Fill the database, in one of these ways:
   - **With a copy of a board's data**, [import an SQL file](#work-with-the-database).
   - **With a new board**, use the installer that the tool runs when you add the `--admin-user`, `--admin-password` and `--admin-email` options to the command in step 2. It erases anything already in the environment's database. If the files have `internal_data/install-lock.php`, from a board that was already installed, delete that file first, or the installer stops.

The environment has its own configuration and doesn't read the `src/config.php` in your files. If you need a setting from there, add it to [`src/config.override.php`](#change-environment-settings).

A copy of a live board still has the live board's options. Before you use it, [disconnect it from other services](../../manual/installing/back-up-and-move/create-a-test-copy.md#disconnect-it-from-other-services) and set **Board URL** to the environment's address. You don't need to turn off email or live payments: the environment does that.

### Open the board {#open-the-forum-and-its-mailbox}

1. Start the environment. If it's already running, this prints its address again:

   ```bash
   xf up
   ```

2. Open the address in your browser. The admin control panel is at the same address with `/admin.php` after it.

The addresses depend on your container app. These are for an environment named `my-board`:

| Container app | Board | Test mailbox |
| --- | --- | --- |
| OrbStack | `https://my-board.xf.local` | `https://mail.my-board.xf.local` |
| Any other | `http://localhost:<port>` | `http://localhost:<port>` |

Without OrbStack, the port numbers can change each time you stop and start the environment. `xf ps` lists them: the board is the `caddy` service, and the mailbox is `mailpit`. If links on the board go to an old port, change **Board URL** in **Setup > Options > Basic options**.

The test mailbox is [Mailpit](https://mailpit.axllent.org/). It shows every email the board sends, and delivers none of them.

### Stop, start and inspect it {#everyday-commands}

| Command | What it does |
| --- | --- |
| `xf up` | Starts the environment and prints the board's address |
| `xf down` | Stops the environment and removes its containers. The database and files stay. |
| `xf reboot` | Stops the environment and starts it again |
| `xf ps` | Lists the containers, with their state and ports |
| `xf logs` | Shows what the containers have logged. Add `--follow` to keep watching. |

### Run XenForo, PHP and Composer commands

These commands run in the environment's PHP container, so they use its version of PHP.

1. For one of XenForo's [own commands](../reference/commands/index.md), type `xf` in place of `php cmd.php`:

   ```bash
   xf xf:rebuild-master-data
   ```

2. For PHP or Composer, type `xf` in front of the command:

   ```bash
   xf php -v
   xf composer install
   ```

Everything after `php` or `composer` goes to that program. Put the tool's own options first, as in `xf --verbose composer install`, and use `xf help php` for help on the tool's command. You can't put the tool's options before one of XenForo's commands.

### Work with the database {#work-with-the-database}

1. Open the MariaDB command line client in the running environment:

   ```bash
   xf db shell
   ```

   With OrbStack, you can use a database app instead. `xf db` opens the database in [TablePlus](https://tableplus.com/), and `xf db --print-url` prints the address for another app, including the password.

   :::danger
   An import replaces every table that has the same name as one in the file. You can't get the old tables back.
   :::

2. To import an SQL file, such as a backup, send it to the same command:

   ```bash
   xf db shell < board.sql
   ```

   PowerShell doesn't support `<`. There, run `cmd /c "xf db shell < board.sql"`.

3. If the environment already had a board, clear its cache, which still holds the old board's data:

   ```bash
   xf compose exec redis redis-cli FLUSHALL
   ```

### Change its settings {#change-environment-settings}

The settings are in a file named `.env` in the environment's folder. These are the ones you're most likely to need:

| Setting | Default | What it does |
| --- | --- | --- |
| `PHP_VERSION` | `8.5` | The version of PHP. |
| `XF_CONTEXTS` | `caddy:mysql:development:caddy-development:redis:mailpit` | The services to run, separated by colons. Add `elasticsearch` to use XenForo Enhanced Search. |
| `XF_TITLE` | `XenForo` and the environment's name | The board's title. |
| `XF_DEBUG` | `1` | Debug mode: `1` for on, `0` for off. |
| `XF_DEVELOPMENT` | `1` | [Development mode](../concepts/add-ons/development-mode.md): `1` for on, `0` for off. Turning it off also turns live payments back on. |
| `XDEBUG_MODE` | `off` | `debug` lets you [use a debugger](./add-on-development.md#debug-with-xdebug). |
| `XF_IMAGE_DRIVER` | Empty | What processes images: `gd`, `imagick` or `libvips`. When it's empty, the board's own option decides. `imagick` also needs `XF_IMAGICK_ENABLE=1`. `libvips` needs `XF_VIPS_ENABLE=1` and the XFVips add-on. |

The tool's [README](https://github.com/xenforo-ltd/cli#environment-configuration) lists them all. Some, including the title and the email addresses, override the same option in the admin control panel.

1. Edit `.env`, and save it.
2. Apply the change:
   - After changing `PHP_VERSION`, `XF_CONTEXTS`, `XF_IMAGICK_ENABLE` or `XF_VIPS_ENABLE`, run `xf update`, which rebuilds the containers. It also [overwrites your changes to the container files](#update-an-environment).
   - After changing any other setting in the table, run `xf reboot`.

For a XenForo setting that `.env` doesn't cover, create `src/config.override.php` and put it there. The environment loads this file after its own configuration, and ignores your changes to `src/config.php`:

```php
<?php

$config['development']['defaultAddOn'] = 'Demo/Example';
```

### Upgrade XenForo in it {#upgrade-xenforo}

1. Start the environment with `xf up`, if it isn't running.

   :::danger
   An upgrade replaces XenForo's files, including any you've edited, and changes the database. You can't go back to an earlier version.
   :::

2. Run this, and choose a version. The list has only the later versions that your license can download:

   ```bash
   xf upgrade
   ```

The tool downloads the version, copies its files over the old ones and upgrades the database. It also replaces the files of the official add-ons that you chose in `xf init`. To finish upgrading those, and to upgrade other add-ons, see [Manage add-ons from the command line](../../manual/installing/command-line/manage-add-ons.md).

### Update its container files {#update-an-environment}

`xf init` copies the files that describe the containers, such as `compose.yaml`, into the environment's folder. After you [update the tool](./install.md#update-the-cli), bring them up to date.

:::danger
This overwrites your changes to those files. Your changes to `.env`, `.dockerignore`, `src/config.override.php` and `compose.override.yaml` stay, so make any changes there.
:::

1. In the environment's folder, run:

   ```bash
   xf update
   ```

The tool downloads and rebuilds the containers. If the environment is running, it restarts it. If the standard settings have changed, compare your `.env` with the `.env.default` file that the tool puts beside it.

## Check that it worked

Run `xf ps`. The **STATE** of each container should be `running`. Then open the board's address and [log in to the admin control panel](../../manual/running/system/admin-control-panel/log-in.md).

## Undo the change {#remove-an-environment}

To stop an environment but keep it, run `xf down`. To remove it completely:

1. Copy anything you want to keep, such as your add-ons in `src/addons`, out of its folder.

   :::danger
   The next command permanently deletes the environment's database, with everything on its board. Other environments keep theirs, unless they have the same name.
   :::

2. In its folder, delete the containers and the database:

   ```bash
   xf compose down --volumes
   ```

3. Delete the folder.

## Related

- [Develop add-ons with the XenForo CLI](./add-on-development.md)
- [Create a test copy of your board](../../manual/installing/back-up-and-move/create-a-test-copy.md): what to change on a copy of a live board
- [The XenForo CLI isn't working](./troubleshooting.md)
