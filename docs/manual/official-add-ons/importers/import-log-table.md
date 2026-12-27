---
title: The import log table
description: The table that maps old IDs to new ones and why to keep it for redirects.
type: explanation
covers:
  - concept:XFI:import-log-table
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

The import log table is a list, kept in your board's database, of what each item in an [import](./index.md) became. Every member, thread and post has a number, its ID, and an import often [gives it a new one](./content-ids.md). The table is the only record of which old ID matches which new one, so an administrator who has imported a forum should keep it.

## What's in it

Each imported item has one row with three values: what kind of item it is, its ID in the old forum and its ID in XenForo. For example:

| `content_type` | `old_id` | `new_id` |
| --- | --- | --- |
| `user` | `87` | `3` |
| `thread` | `1520` | `48` |
| `post` | `20311` | `112` |

Here, the old thread 1520 is thread 48 on your board. If two old members were [merged into one account](./imported-users-and-passwords.md), both have a row with the same new ID. The table exists even if you kept the old IDs.

## What uses it

- **The import itself.** It uses the table to give each post to the right member and thread, and to avoid importing an item twice when you [continue an interrupted import](./resume-or-restart-an-import.md).
- **Redirects from old links.** The [vBulletin link redirects](../vbulletin-redirects/index.md) add-on looks up each old address in the table you choose in its **vBulletin import log table** option. XenForo has no such add-on for other software: see [Redirect old links from other software](./content-ids.md#redirect-old-links-from-other-software).
- **Later imports.** The [Media Gallery](../media-gallery/importing/index.md) and [Resource Manager](../resource-manager/running/import-from-another-resource-manager.md) importers ask for its name in **Forum import log**, so that they can give each picture or resource to the right member.

## Its name

You choose the name when you [set up the import](./run-an-import.md), in **Import log table name**. XenForo suggests one from the importer's name and a number, such as `import_log_phpbb_1`. The name can contain only the letters a to z, numbers and underscores.

Each import needs its own table. If you enter the name of a table that already has something in it, XenForo asks for a different name.

The name is shown on the **Finalize import** and **Import complete!** pages, and by the command line when it shows the import notes. Write it down, because the admin control panel doesn't show it after you [complete the import](./finalize-an-import.md). If you've lost it, use your host's database tool to look for tables that start with `import_log_`.

## How long to keep it

Keep it for as long as anyone might follow an old link. XenForo never deletes it, and uninstalling the XenForo Importers add-on doesn't remove it. If you lose the table, it can't be worked out again from your board's content: only a database backup has it.

If you practiced the import first, use the table from the final import. The one from a practice run can hold different IDs, and would then send visitors to the wrong threads.

You can delete the table, with a database tool, once you're sure that you don't need redirects and won't import a gallery or resources from the old forum.

## Related

- [Finalize an import](./finalize-an-import.md)
- [Set up vBulletin redirects](../vbulletin-redirects/set-up-redirects.md)
- [Back up your board](../../installing/back-up-and-move/back-up.md)
