---
title: Create an add-on
description: Run `xf-addon:create` to generate a new add-on's files, choosing its add-on ID, title, version and Setup class.
type: how-to
covers:
  - extension-point:XF:create-an-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Every change you make to XenForo as a developer belongs to an [add-on](../../../manual/concepts/board/add-ons.md), the package that's installed on a board. The `xf-addon:create` command asks a few questions, then creates the add-on's folder and first files, and installs it on your development board. You need to be an add-on developer with command-line access to that board.

## Before you start

- [Set up a development environment](../../get-started/set-up-a-development-environment.md) and [turn on development mode](../../get-started/turn-on-development-mode.md).
- Make sure that your command-line user can write to `src/addons`.
- Choose an add-on ID. It's also the add-on's folder and its PHP namespace, so it's hard to change later. See the rules below.
- Choose a version ID, the number XenForo compares to tell which version is newer. For a first version, use `1000010` (1.0.0 Alpha) or `1000070` (1.0.0). [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md) explains the numbering.

An add-on ID has one or two parts, such as `Example` or `Demo/Example`. Use two, with your own or your company's name first, so that your ID doesn't clash with another developer's. The rules are:

- up to 50 characters in total
- only letters and numbers in each part, starting with a letter
- not starting with `XF`, which XenForo's own add-ons use

## Steps

1. In the board's root directory, where `cmd.php` is, run:

   ```bash
   php cmd.php xf-addon:create
   ```

2. Enter the add-on ID, such as `Demo/Example`.

3. Enter a title of up to 75 characters. Administrators see it in the list of add-ons.

4. Enter the version ID. If it follows XenForo's numbering, the command works out the version string from it and shows, for example, `Version string set to: 1.0.0 Alpha`. Otherwise, enter the version string (the version that administrators see) yourself, in up to 30 characters.

5. When asked whether the add-on supersedes a XenForo 1 add-on, enter `n`. If it does replace one, enter `y`, then the old add-on's ID.

6. When asked whether the add-on needs a Setup file, enter `y` if it will create database tables, or do anything else on install, upgrade or uninstall. You can also add the file later.

7. If you entered `y`, the command asks whether your Setup needs to support running multiple steps. Enter `y`. You can then [write the Setup class](./write-a-setup-class.md) as short numbered steps.

The command creates these files:

| File | What it's for |
| --- | --- |
| `src/addons/Demo/Example/addon.json` | Describes the add-on. See [addon.json properties](./addon-json.md) |
| `src/addons/Demo/Example/Setup.php` | The Setup class, if you asked for one. It has no steps yet |

## Check that it worked

In the admin control panel, go to **Add-ons > Add-ons**. Your add-on is under **Installed add-ons**, already enabled, so don't install it again. Because it's installed from the start, XenForo never runs the install steps you write later on this board. [Run them yourself](./write-a-setup-class.md#run-a-step-on-your-development-board) as you add them.

When you create an option, template or phrase on this board in development mode, you can now choose your add-on in its **Add-on** field.

## Undo the change

:::danger
Uninstalling the add-on deletes its data from the board, and deleting its folder deletes your code. Neither can be undone, so commit any code you want to keep to version control first.
:::

1. In the board's root directory, uninstall the add-on and enter `y` to confirm:

   ```bash
   php cmd.php xf:addon-uninstall Demo/Example
   ```

2. Delete the folder `src/addons/Demo/Example`.

## Related

- [addon.json properties](./addon-json.md): add a description, developer and icon
- [Generate code with xf-make](../development-tools/generate-code-with-xf-make.md): create the first classes, options and templates
- [Add-on directory structure](../../concepts/add-ons/add-on-structure.md)
- [Build your first add-on](../../get-started/build-your-first-add-on.md)
