---
title: Install and update the XenForo CLI
description: Install a container app and the xf tool on macOS, Windows or Linux, then keep the tool up to date or remove it.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The [XenForo CLI](./index.md) is a command line tool, `xf`, that runs XenForo on your own computer. Install it once on each computer where you develop [add-ons](../../manual/concepts/board/add-ons.md) or test a board, and update it when a version comes out. You need to be able to install software on the computer.

## Before you start

- Check that your computer is supported: macOS or Linux on an ARM or Intel/AMD 64-bit processor, or Windows on an Intel/AMD 64-bit one.
- To download XenForo with the tool, you need a XenForo license. You don't need one to install the tool, or to run XenForo files you already have.
- To use [worktrees](./add-on-development.md#work-on-a-change-separately), install [Git](https://git-scm.com/downloads). Nothing else in the tool uses it.

## Steps

### Install a container app {#requirements}

The tool runs XenForo in containers, so it needs a container app that includes Docker Compose.

1. Install one for your system:
   - **macOS:** we recommend [OrbStack](https://orbstack.dev/). It gives each board a fixed web address, such as `https://my-board.xf.local`. With other apps, the address is `localhost` and a port number that can change. [Docker Desktop](https://docs.docker.com/desktop/) works too.
   - **Windows:** [Docker Desktop](https://docs.docker.com/desktop/).
   - **Linux:** [Docker Engine](https://docs.docker.com/engine/install/) with the [Compose plugin](https://docs.docker.com/compose/install/linux/).
2. Start it. It must be running whenever you work with a board.

### Install on macOS

1. Install the tool with [Homebrew](https://brew.sh/):

   ```bash
   brew install xenforo-ltd/tap/xf-cli
   ```

   Homebrew also sets up shell completion, so the Tab key can complete commands and options.

### Install on Windows

1. Install the tool with WinGet, which comes with Windows 11:

   ```bash
   winget install XenForo.CLI
   ```

2. Open a new terminal window, so that it finds the `xf` command.

### Install from an archive

Use this on Linux, or on any system if you don't want to use a package manager.

1. Download the archive for your system from the [releases page on GitHub](https://github.com/xenforo-ltd/cli/releases). For example, `xf_linux_amd64.tar.gz` is for Linux on an Intel or AMD processor.
2. Extract it.
3. Move the `xf` program (`xf.exe` on Windows) from the archive's `bin` folder to a folder on your `PATH`, such as `/usr/local/bin`.

## Check that it worked

1. Show the version. It should match the one you installed:

   ```bash
   xf version
   ```

2. Run the health check:

   ```bash
   xf doctor
   ```

   It checks your login, Git, the container app, free disk space, and the connections to GitHub and XenForo, and suggests a fix for each problem. It warns you about the login until you [log in](./account-and-licenses.md). If you don't use worktrees, you can ignore an error about Git.

## Update the tool {#update-the-cli}

Use the method you installed it with:

| Installed with | Command |
| --- | --- |
| Homebrew | `brew upgrade xf-cli` |
| WinGet | `winget upgrade XenForo.CLI` |
| An archive | `xf self-update` |

`xf self-update --check-only` shows whether there's a later version, without installing it. A version can reach WinGet later than GitHub.

An update doesn't change the environments you've already created. To give one the latest container settings, [update its files](./environments.md#update-an-environment).

## Undo the change {#uninstall-the-cli}

Uninstalling the tool leaves your environments and their databases in place. [Remove the ones you don't need](./environments.md#remove-an-environment) first, while you still have the tool.

| Installed with | Command |
| --- | --- |
| Homebrew | `brew uninstall xf-cli` |
| WinGet | `winget uninstall XenForo.CLI` |
| An archive | Delete the `xf` program. |

Before you uninstall, run `xf auth logout` to delete your login from this computer, and `xf cache purge --all` to delete the packages the tool downloaded.

## Related

- [Log in and download XenForo](./account-and-licenses.md)
- [Create and manage environments](./environments.md)
- [The XenForo CLI isn't working](./troubleshooting.md)
