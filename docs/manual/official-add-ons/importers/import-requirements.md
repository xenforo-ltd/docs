---
title: Import requirements
description: Each importer needs a reachable copy of the source database, and often its attachment and avatar folders; Discourse needs PostgreSQL support.
type: reference
covers:
  - requirement:XFI:source-access
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An [import](./index.md) copies an old forum into your XenForo [board](../../concepts/board/index.md) by reading the old forum's database and files directly. The old forum doesn't have to be online, but the server that runs your board must be able to reach its data. This page lists what each importer asks for, for the administrator who gathers it. You enter it at **Tools > Data maintenance > Import data** in the [admin control panel](../../running/system/admin-control-panel/index.md).

:::note[XenForo Cloud]
You can't put files on the server of a XenForo Cloud board. XenForo can do the import for you: see [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Your board

| Requirement | Details |
| --- | --- |
| Add-on | **XenForo Importers**, [installed](./prepare-for-an-import.md) and turned on |
| XenForo version | 2.3.1 or later |
| Admin permission | **Import data** |
| PHP extensions | Only for Discourse: GMP (`gmp`), PostgreSQL (`pgsql`) and YAML (`yaml`) |

## The old forum's database

The importers only read from the database, so a database user with read access is enough. The database can be on another server if it accepts connections from yours.

| Import from | Database type | Table prefix asked for |
| --- | --- | --- |
| Discourse | PostgreSQL | No |
| Invision Community | MySQL or MariaDB | Yes |
| MyBB | MySQL or MariaDB | Yes |
| phpBB | MySQL or MariaDB | Yes |
| SMF | MySQL or MariaDB | Yes |
| vBulletin | MySQL or MariaDB | Yes |
| XenForo | MySQL or MariaDB | No |

Every importer asks for the database's server, port, username, password and name. Some also ask for a table prefix, a short text such as `smf_` at the start of each table's name. Look for these details in the old forum's configuration file. The importers for MySQL can't read a phpBB, MyBB or SMF database that's kept in PostgreSQL or SQLite.

The MyBB, SMF and vBulletin importers also ask for a character set, in **Force character set**. Enter the one from the old forum's configuration file, if it sets one.

## The old forum's files

The folders must be on your board's server, or on storage it can open as an ordinary folder. PHP must be able to read them. Enter the full path of each, such as `/var/www/old-forum/uploads`. A web address doesn't work.

| Import from | Folder, by its label on the form | What it must contain |
| --- | --- | --- |
| Discourse | **Discourse files directory** | An `uploads` folder |
| Invision Community | **Path to Invision Community root** | An `uploads` folder |
| MyBB | **MyBB uploads path** | An `avatars` folder |
| phpBB | **Avatar path** | The uploaded avatars, usually kept in `images/avatars/upload` |
| phpBB | **Attach path** | The attachments, usually kept in `files` |
| SMF | **Attachment directories** | The attachments |
| SMF | **Avatar gallery directory** and **Avatar uploads directory** | The avatars, asked for only if SMF's settings name these folders |
| vBulletin | **Path to attachments directory** | The attachments, asked for only if vBulletin keeps them as files. If you import blogs, it's asked for again for their attachments |
| vBulletin | **Path to avatars directory** | The avatars, asked for only if vBulletin keeps them as files |
| XenForo | **Data directory** | The old board's `data` folder, with `avatars` and `attachments` in it |
| XenForo | **Internal data directory** | The old board's `internal_data` folder, with `install-lock.php` in it |

SMF and vBulletin store the locations of their folders in the database, so the form is already filled in. If you've copied the files somewhere else, change the paths. The other importers can't continue until every folder is entered.

If a single avatar or attachment is missing from its folder, the importer leaves it out without an error message. Copy the folders completely.

## Related

- [Prepare for an import](./prepare-for-an-import.md): gather these details and copy the files
- [Forum software you can import from](./sources/index.md): the guide for each importer
- [An import stops or fails](./import-fails.md): when a connection or folder isn't accepted
