---
title: Log in and download XenForo
description: Connect the xf tool to your XenForo customer account, list your licenses, and download XenForo and official add-ons.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The [XenForo CLI](./index.md) downloads XenForo with your [customer account](../../manual/account/customer-area/index.md), the one you use in the customer area on xenforo.com. Log in once on each computer, before you create a board with the tool or upgrade one. The tool can then use every license on the account.

You don't need to log in to run XenForo files you already have, to use a board you've already created, or to build add-on releases.

## Before you start

- [Install the XenForo CLI](./install.md).
- Have the login for a customer account with a license that can download XenForo.
- Use a computer with a web browser. The browser passes the login back to the tool, so both must be on the same computer.

## Steps

### Log in

1. Start the login:

   ```bash
   xf auth login
   ```

   Your browser opens at xenforo.com. If it doesn't, open the link that the tool prints.

2. In the browser, log in to your customer account if it asks you to, and give the tool access.

3. Go back to the terminal. The tool confirms that you're logged in.

You have five minutes to finish. To allow longer, add `--timeout` with a number of seconds, such as `xf auth login --timeout 600`.

### List your licenses

1. Run:

   ```bash
   xf licenses
   ```

   It shows each license's key, site, product, status and end date. The **DOWNLOAD** column says whether the license can download releases. Add `--verbose` to see the add-ons it includes.

### Download a package

`xf init` and `xf upgrade` download what they need, so you only need this to get a ZIP file for something else. Replace `<license-key>` with a key from `xf licenses`.

1. List what the license can download, such as XenForo and XenForo Media Gallery:

   ```bash
   xf download --license <license-key>
   ```

2. List the versions of one of them, with its ID from the first list:

   ```bash
   xf download --license <license-key> --download xenforo
   ```

3. Download a version, with its numeric ID from the second list:

   ```bash
   xf download --license <license-key> --download xenforo --version <version-id>
   ```

   The tool checks the file against its checksum, and prints where it saved it.

### Clear downloaded packages

The tool keeps every package it downloads and uses it again when it can. `xf cache list` shows them, and `xf cache path` shows the folder they're in.

1. To free the disk space, delete them all:

   ```bash
   xf cache purge --all
   ```

   To delete only one license's packages, use `--license <license-key>` in place of `--all`.

Environments you've created don't use these files, so they still work. The tool downloads a package again when it next needs it.

## Where your login is kept {#how-your-sign-in-is-stored}

The tool never sees your password. It gets an access token, which it renews when needed, and keeps it in your system's credential store: Keychain on macOS, Credential Manager on Windows, or a Secret Service keyring, such as GNOME Keyring, on Linux.

Some systems have no credential store, such as a Linux server without a desktop. There, set the environment variable `XF_AUTH_STORAGE` to `file` before you log in:

```bash
export XF_AUTH_STORAGE=file
```

This lasts until you close the terminal, and later commands need it too. To keep it, add the line to your shell's startup file, such as `~/.bashrc`.

:::warning
The tool then keeps the token, unencrypted, in a file named `auth.json` in its settings folder. Anyone who can read the file can use your licenses. Don't share it or add it to version control.
:::

In an automated job that downloads XenForo, you can supply an access token in the environment variable `XF_TOKEN` instead. Keep it in your CI system's secret settings, not in the job's files. The tool can't renew that token, so replace it when it expires. While `XF_TOKEN` is set, `xf auth login` and `xf auth logout` don't work.

## Check that it worked

Run this command. It says whether you're logged in, and when the token expires:

```bash
xf auth status
```

## Undo the change

Log out with this command. It deletes the token from your computer, and asks xenforo.com to cancel it:

```bash
xf auth logout
```

Your environments and downloaded packages stay.

## Related

- [Create and manage environments](./environments.md): use your license to create a board
- [Download XenForo and add-ons](../../manual/account/licenses/download.md): download from the customer area instead
- [The XenForo CLI isn't working](./troubleshooting.md)
