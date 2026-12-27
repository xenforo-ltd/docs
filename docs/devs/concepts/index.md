---
title: Add-on development concepts
description: "Explanations of how XenForo's code works: add-ons, the app, routing, entities, and the systems add-ons build on."
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo is a PHP application with its own framework, so knowing PHP doesn't tell you where a request goes or how a class gets its data. These pages explain how the code works and why, for developers who build [add-ons](../../manual/concepts/board/add-ons.md), the packages that extend XenForo. The [guides](../guides/index.md) have the steps for each task and link here for the background.

You don't need to read everything first. If XenForo is new to you, [build your first add-on](../get-started/build-your-first-add-on.md), then read the four pages below. Look up the rest when a guide mentions them.

## Start with these

- [Add-on directory structure](./add-ons/add-on-structure.md): what each file and folder in an add-on is for
- [The request lifecycle](./architecture/request-lifecycle.md): what happens between a request for a page and the response
- [Entities, finders and repositories](./data/entities-finders-repositories.md): how code reads and writes the database
- [The class extension system](./architecture/class-extensions.md): how an add-on changes XenForo's classes without editing its files

## Find a subject

- [Add-on concepts](./add-ons/index.md): an add-on's files, versions, development mode and debugging
- [How XenForo runs](./architecture/index.md): the app, routing, controllers, class extensions, code events and security
- [Data and storage](./data/index.md): entities, the database, caching, files, jobs and content types
- [Built-in systems](./systems/index.md): permissions, phrases, templates, JavaScript, BB code, search, widgets and other systems that add-ons build on

## Related

- [Get started with add-on development](../get-started/index.md)
- [Developer reference](../reference/index.md): code events, commands and column types
- [XenForo concepts](../../manual/concepts/index.md): the same board from an administrator's side, such as what a forum or a user group is
