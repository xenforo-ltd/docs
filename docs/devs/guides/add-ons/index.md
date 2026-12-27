---
title: Create, package and release add-ons
description: Create an add-on, declare its requirements, write its Setup class and database tables, and build a release.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An [add-on](../../../manual/concepts/board/add-ons.md) is a package that extends XenForo. Everything you build for XenForo belongs to one, from a single template change to a complete gallery. This section is for add-on developers. It covers the package itself: creating it, describing it, setting up its database tables, and turning it into a ZIP file that administrators can install. The other [guides](../index.md) cover what goes inside.

## What makes up an add-on

An add-on is a folder inside `src/addons`, named after its add-on ID. For the ID `Demo/Example`, the folder is `src/addons/Demo/Example`. Three things in it matter from the start:

- **`addon.json`** says what the add-on is: its title, version, developer and requirements. Every add-on needs it.
- **`Setup.php`** holds the code that runs when the add-on is installed, upgraded or uninstalled, such as creating database tables. An add-on that changes nothing of that kind doesn't need it.
- **`_output`** holds the add-on's [development output](../../concepts/add-ons/development-output.md): the options, templates, phrases and other data you create on your development board in [development mode](../../concepts/add-ons/development-mode.md), as files you can keep in version control.

[Add-on directory structure](../../concepts/add-ons/add-on-structure.md) describes the rest.

## Start an add-on

- [Create an add-on](./create-an-add-on.md): generate the folder and its first files
- [addon.json properties](./addon-json.md): change the title, version, links or icon
- [Declare add-on requirements](./declare-requirements.md): stop the add-on being installed where it can't work

## Add a database and libraries

- [Write a Setup class](./write-a-setup-class.md): run code on install, upgrade and uninstall
- [Create and alter database tables](./create-database-tables.md)
- [Bundle Composer dependencies](./bundle-composer-dependencies.md): ship PHP libraries with the add-on

## Release and maintain it

- [Build an add-on release](./build-a-release.md): make the ZIP file that administrators install
- [Make an add-on work on XenForo Cloud](./support-xenforo-cloud.md)
- [Update an add-on for XenForo 2.3](./update-an-add-on-for-xenforo-2-3.md): when it was written for an earlier version

## Related

- [Build your first add-on](../../get-started/build-your-first-add-on.md): a tutorial that goes through the whole process
- [The add-on lifecycle and versioning](../../concepts/add-ons/add-on-lifecycle.md): what happens during an install or upgrade, and how to number versions
- [xf-addon commands](../../reference/commands/xf-addon.md)
