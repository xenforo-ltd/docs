---
title: Importers
description: Write importers that bring data from other software into XenForo, or import an add-on's own data.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An importer is a class that copies data from another system's database into XenForo: members, forums and threads from other forum software, or the content that belongs to your add-on. This section is for add-on developers who need to import from a source that XenForo's own importers don't support.

## Check what exists first

The official **XenForo Importers** add-on already imports from several other platforms and from other XenForo boards: see [Forum software you can import from](../../../manual/official-add-ons/importers/sources/index.md). The Media Gallery and Resource Manager add-ons include importers for their own content.

If one of those importers does nearly what you need, [extend its class](../extending/extend-a-class.md) instead of writing your own. XenForo applies class extensions to importers. Override `getSteps()`, and use the `extendSteps()` method to insert your step after an existing one. For example, `$this->extendSteps(parent::getSteps(), ['title' => 'Badges'], 'badges', 'users')` adds a step after `users`, which runs your `stepBadges()` method.

## What XenForo does for you

You write the part that knows the source: how to connect to it, what steps the import has, and how each old row becomes a XenForo one. XenForo provides the rest:

- the setup pages in the admin control panel, where an administrator picks the importer and the steps
- running the steps in short batches, in the browser or [from the command line](../../../manual/official-add-ons/importers/run-an-import-from-the-command-line.md), and resuming an import that stopped
- the [import log table](../../../manual/official-add-ons/importers/import-log-table.md), which records the new ID of every imported item
- classes that write XenForo's own content, such as users, threads and posts.

[The import system](../../concepts/systems/import-system.md) explains how these parts work together.

## Which kind of importer to write

An importer for a whole forum runs first, because everything else refers to its members. An importer for an add-on's content runs afterward, as a separate import with its own log table. It reads the forum import's log table to find out which XenForo member each old member became. The two kinds have different base classes, so if your source has both a forum and content for your add-on, write one of each.

- [Create an importer](./create-an-importer.md): members and forum content. Start here, because the other guides build on it.
- [Import an add-on's data](./import-add-on-data.md): your add-on's own content, after the forum import.
- [Add a password authentication scheme](./add-an-authentication-scheme.md): let imported members log in with their old passwords.

## Related

- [Imports from other forum software](../../../manual/official-add-ons/importers/index.md): what an import looks like to an administrator
- [Create an entity](../data/create-an-entity.md): your add-on's content needs one before you can import it
