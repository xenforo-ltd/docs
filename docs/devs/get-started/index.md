---
title: Get started with add-on development
description: What you need to know and install before you write code for XenForo, and the order to do it in.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An [add-on](../../manual/concepts/board/add-ons.md) is a package of PHP code, templates and other data that changes what XenForo does, without editing XenForo's own files. This section takes you from nothing installed to a small add-on that works.

You need to know PHP, HTML and the command line, and to have a XenForo license. You build on a copy of XenForo on your own computer, including when your live board is on XenForo Cloud. You don't need to know XenForo's code: the tutorial introduces each part as you use it. If you haven't used XenForo at all, look around the [admin control panel](../../manual/running/system/admin-control-panel/index.md) first, because much of an add-on is managed there.

## In this order

1. [Set up a development environment](./set-up-a-development-environment.md): install XenForo on your own computer.
2. [Turn on development mode](./turn-on-development-mode.md): [development mode](../concepts/add-ons/development-mode.md) is the setting that gives you the pages and commands for making add-ons.
3. [Build your first add-on](./build-your-first-add-on.md): make a portal page that lists [featured threads](../../manual/moderating/threads/feature-a-thread.md).

## After the tutorial

- [Add-on directory structure](../concepts/add-ons/add-on-structure.md) explains what each file and directory in an add-on is for.
- [Entities, finders and repositories](../concepts/data/entities-finders-repositories.md) explains how XenForo reads and writes data.
- [The class extension system](../concepts/architecture/class-extensions.md) explains how an add-on changes XenForo's own classes.
- [Guides](../guides/index.md) has steps for each thing an add-on can add or change.

## Related

- [Developer docs](../index.md): everything for developers, including the REST API
- [Install AI agent convention files](../guides/development-tools/install-ai-agent-files.md): help a coding agent work with XenForo
- [Update an add-on for XenForo 2.3](../guides/add-ons/update-an-add-on-for-xenforo-2-3.md): if you already have an add-on for an older version
