---
title: Set up a development environment
description: Install a private copy of XenForo on your own computer, with the XenForo CLI or your own web server, to build and test add-ons on.
type: how-to
covers:
  - concept:XF:development-environment
replaces:
  - /devs/appendix
  - /devs/appendix/cli
  - /devs/appendix/linux-dev
  - /devs/appendix/macos-dev
  - /devs/appendix/windows-dev
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

To build an [add-on](../../manual/concepts/board/add-ons.md), you need a copy of XenForo that only you use, on your own computer. You can then change code, see errors and delete data without affecting a live board. Do this once, before you write any code.

## Before you start

- You need a XenForo license, and the login for the customer account that holds it. The [license agreement](https://xenforo.com/license-agreement/) has conditions for extra installations that you use for testing.
- Install the XenForo version that your add-on will support.

## Steps

Choose one of these:

- **[The XenForo CLI](#with-the-xenforo-cli)** creates the web server, database and board for you, in containers.
- **[Your own web server](#with-your-own-web-server)** suits you if you already run PHP and MySQL on your computer.

### With the XenForo CLI

The [XenForo CLI](../xenforo-cli/index.md) is a separate command line tool, `xf`, for license holders. It downloads XenForo with your customer account, and runs it in containers: ready-made systems that a container app runs on your computer.

1. [Install a container app](../xenforo-cli/install.md#requirements), and start it. On macOS, we recommend [OrbStack](https://orbstack.dev/).

2. Install the tool. On macOS, use Homebrew:

   ```bash
   brew install xenforo-ltd/tap/xf-cli
   ```

   On Windows, use WinGet:

   ```bash
   winget install XenForo.CLI
   ```

   Then open a new terminal window, so that it finds the `xf` command.

   On Linux, [install it from an archive](../xenforo-cli/install.md#install-from-an-archive).

3. Log in to your customer account:

   ```bash
   xf auth login
   ```

   :::danger
   If you've already made a board with the tool in a folder of the same name, even in a different place, the next command erases that board's database. Use a folder name you haven't used before.
   :::

4. Create the board in a new folder:

   ```bash
   xf init ./my-project
   ```

   The command asks which license, products and XenForo version to use, and for the username, password and email address of the administrator account to create. Then it downloads XenForo, starts the containers, installs the board and prints its address.

The new board and its containers are called an environment. Run other `xf` commands from its folder. `xf down` stops the environment and `xf up` starts it again. The tool passes any command it doesn't recognize to XenForo's own `cmd.php`, so where these docs say `php cmd.php xf-addon:create`, run `xf xf-addon:create`.

[Development mode](../concepts/add-ons/development-mode.md) is already on in this environment. Put your own settings in `src/config.override.php`, not `src/config.php`. To change the PHP version or open the test mailbox, see [Create and manage environments](../xenforo-cli/environments.md).

The environment uses predictable passwords, so don't make it reachable from the internet. If something doesn't work, see [The XenForo CLI isn't working](../xenforo-cli/troubleshooting.md).

### With your own web server

1. Check that your web server, PHP and MySQL meet the [server requirements](../../manual/installing/install/server-requirements.md).

2. [Install XenForo from the command line](../../manual/installing/install/install-from-command-line.md) in a folder that your web server serves. For the board URL, enter the local address, such as `http://localhost`.

3. Add these lines to the end of `src/config.php`:

   ```php
   $config['enableMail'] = false;
   $config['enableLivePayments'] = false;
   $config['cookie']['prefix'] = 'xf_dev_';
   ```

   The first line stops the board from sending email. The second makes payment providers such as PayPal and Stripe use their test systems. The third keeps you logged in when you have more than one board on the same host name: give each board a different prefix.

4. [Turn on development mode](./turn-on-development-mode.md).

Run your web server's PHP and your terminal commands as the same system account. Both create files in `src/addons`, and each must be able to change the other's files.

### Run commands on Windows

The commands in these guides are written for Bash, the shell on most Linux systems. Zsh, on macOS, reads them in the same way. PowerShell and Command Prompt don't: they have different rules for quotes, for `$` and for the `\` that continues a command on the next line. On Windows, run the commands in [WSL](https://learn.microsoft.com/windows/wsl/) or in Git Bash, which comes with [Git for Windows](https://gitforwindows.org/). In WSL, install PHP or the XenForo CLI inside it first.

## Check that it worked

Open the board's address in a browser, and [log in to the admin control panel](../../manual/running/system/admin-control-panel/log-in.md). Then run this in the board's root directory, where `cmd.php` is. It prints the XenForo version:

```bash
php cmd.php --version
```

With the XenForo CLI, run `xf xf-dev:info` instead. Under **Development**, `enabled` should be `Yes`.

## Undo the change

To remove a board on your own web server, see [Install XenForo from the command line](../../manual/installing/install/install-from-command-line.md).

For a board made with the XenForo CLI:

1. Copy any add-on you want to keep out of `src/addons`.

:::danger
This command permanently deletes the board's database. You can't get it back.
:::

2. In the board's folder, run this command:

   ```bash
   xf compose down --volumes
   ```

3. Delete the folder.

## Related

- [Build your first add-on](./build-your-first-add-on.md): try out your new environment
- [Develop add-ons with the XenForo CLI](../xenforo-cli/add-on-development.md): use a debugger, and try changes on a separate copy of the board
- [Set up IDE helpers](../guides/development-tools/set-up-ide-helpers.md): code completion for XenForo's classes
- [Development settings in config.php](../guides/development-tools/config-settings.md): every setting for developers
