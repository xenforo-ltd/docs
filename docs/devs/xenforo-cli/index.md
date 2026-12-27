---
title: The XenForo CLI
description: What the xf command line tool does, how it runs XenForo on your own computer, and how it differs from cmd.php.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The [XenForo CLI](https://github.com/xenforo-ltd/cli) is a command line tool, `xf`, that creates and runs copies of XenForo on your own computer. It's for [add-on](../../manual/concepts/board/add-ons.md) developers who want a [board](../../manual/concepts/board/index.md) to build and test on without setting up a web server, PHP and a database themselves. Administrators can use it too, to try an upgrade, an add-on or a style on a private copy. These pages describe version 0.6.1 of the tool.

You need a XenForo license to download XenForo with it. The tool is free, and is a separate download from XenForo.

## Environments and containers

The tool runs each board in **containers**: isolated, ready-made systems that run on your computer without being installed on it. A container app, such as OrbStack, runs the containers.

An **environment** is one board that the tool manages. It has two parts:

- **A folder of XenForo's files** on your computer. You edit them in your usual editor, and the board uses your changes.
- **A set of containers** for the web server, PHP, the database, a cache and a test mailbox.

Commands run in the containers too, so you don't need PHP, Composer or a database on your computer. Each environment has its own database, so you can have several at once, with different versions of XenForo or PHP.

## What's different from a live board

An environment is set up for development:

- [Development mode](../concepts/add-ons/development-mode.md) and debug mode are on.
- A test mailbox catches the email that the board sends, so none of it reaches real people.
- Payment providers use their test systems, and the CAPTCHA and email confirmation are off for new members.
- [Xdebug](https://xdebug.org/) is installed, so you can step through PHP code once you turn it on.

:::warning
Environments use predictable passwords and show detailed errors. Keep them on your own computer, and don't make them reachable from the internet.
:::

## The difference between `xf` and `cmd.php` {#xf-and-cmd-php}

XenForo has [command line tools](../../manual/installing/command-line/use-the-command-line.md) of its own. You run them with `php cmd.php`, on any server where XenForo is installed. The XenForo CLI works from outside: it creates the board, starts and stops it, and passes any command it doesn't recognize to `cmd.php` in the container.

So where these docs say `php cmd.php xf-dev:import`, run `xf xf-dev:import`. The second `xf` is part of the command's own name.

## Tasks it covers

- [Install and update the XenForo CLI](./install.md) on macOS, Windows or Linux.
- [Log in and download XenForo](./account-and-licenses.md) with your customer account.
- [Create and manage environments](./environments.md), from XenForo's latest version or from files you already have.
- [Develop add-ons with the XenForo CLI](./add-on-development.md): use a debugger, try a change on a separate copy of the board, and build a release.

If you don't want to use containers, you can [set up a development environment](../get-started/set-up-a-development-environment.md) on your own web server instead.

## Related

- [Set up a development environment](../get-started/set-up-a-development-environment.md): the shortest route to a working board
- [The XenForo CLI isn't working](./troubleshooting.md)
- [Development commands](../reference/commands/index.md): XenForo's own commands for developers
