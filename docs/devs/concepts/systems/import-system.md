---
title: The import system
description: How an importer copies another platform's data in steps, connects old IDs to new ones, and runs in a browser or several processes.
type: explanation
covers:
  - concept:XF:import-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

An importer is a class that copies data from another platform's database into XenForo. The import system runs it: it splits the work into short pieces, remembers how far it got, and records which old item became which XenForo item. As an add-on developer writing an importer, you supply only the part that knows the other platform. How the two work together explains why an importer's methods have the shape they do.

## Where importers come from

XenForo itself has only the base classes. The importers are in add-ons: [XenForo Importers](../../../manual/official-add-ons/importers/index.md) has the ones for other forum software, and [Media Gallery](../../../manual/official-add-ons/media-gallery/index.md) and [Resource Manager](../../../manual/official-add-ons/resource-manager/index.md) have their own. An add-on adds its importers to the list with the `import_importer_classes` [code event](../architecture/code-events.md).

An importer for forum software extends `XF\Import\Importer\AbstractForumImporter`. It imports members, forums and threads. An importer for an add-on's content, such as media, extends `XF\Import\Importer\AbstractAddOnImporter` and runs after a forum import.

## Steps

An importer lists its steps, such as users, forums, threads and posts. They run in the order of that list, because each one needs the results of those before it: a post can't be imported until its thread has been. A step can also name the steps it depends on. If an administrator selects posts without threads, XenForo adds threads to the import.

A step has to cope with millions of rows, and a browser request can't run for hours. So XenForo calls the step's method many times, and each call has a limit of about eight seconds. Three methods can belong to a step, here for users:

| Method | Purpose |
| --- | --- |
| `getStepEndUsers()` | Returns the last ID to import. Optional. |
| `stepUsers()` | Imports one batch, and stops when its time is up |
| `setupStepUsers()` | Prepares something before the step begins. Optional. |

`stepUsers()` receives a `StepState` object, `$state`. Its `startAfter` property is the old ID that the last call reached, and `end` is the last ID. The method reads the next rows after `startAfter`, imports them, and moves `startAfter` forward. That one number is all XenForo needs to continue.

## The import session

Everything about the running import is in one `XF\Import\Session` object: the importer, its settings, the steps that are left and the current step's state. XenForo saves it after each call. If the browser is closed or the server restarts, the import [resumes](../../../manual/official-add-ons/importers/resume-or-restart-an-import.md) from the last saved point.

There's only one session, stored in the [data registry](../data/caching.md), so a board can run only one import at a time.

## Old IDs and new IDs

An imported item usually gets a new ID. Member 57 on the old board might become member 1203, and every thread, post and message by that member has to follow. The [import log](../../../manual/official-add-ons/importers/import-log-table.md) is a database table that records each pair, with its [content type](../data/content-types.md):

| `content_type` | `old_id` | `new_id` |
| --- | --- | --- |
| `user` | 57 | 1203 |
| `thread` | 880 | 15 |
| `post` | 9114 | 422 |

When your step imports a post, it looks up the new IDs of its author and its thread:

```php
$userId = $this->lookupId('user', $post['uid'], 0);
$threadId = $this->lookupId('thread', $post['tid']);
```

For a member who wasn't imported, the first line returns 0, which means a guest. Without a third argument, the result is `false`, and the step would normally skip a post whose thread doesn't exist. To avoid a query for each row, look up a batch of IDs together before you loop through them.

The log is useful after the import too. An add-on importer reads the forum import's log to find the members, and writes its own content to a second log. Old links can be redirected with it. An administrator can also choose to [keep the old IDs](../../../manual/official-add-ons/importers/content-ids.md), if the importer supports it and the board has no content yet.

## Writing the data

A step doesn't insert rows itself. It asks for an import handler with `$this->newHandler()`, sets its values, and calls `save()` with the old ID. The handler writes the row and the log entry in one transaction, and returns the new ID.

If the log already has that old ID, `save()` returns the new ID and writes nothing. A batch that was interrupted and starts again therefore doesn't create duplicates.

There are two kinds of handler. For almost everything it imports, XenForo uses the ones based on `AbstractEmulatedData`. They convert text to UTF-8 and check values against the [entity's](../data/entities-finders-repositories.md) structure, but write straight to the database. This is much faster, but the entity's own save methods and [behaviors](../data/entity-behaviors.md) don't run: no counts are updated, no alerts are sent, and nothing is added to the search index. The other kind, `AbstractEntityData`, saves a real entity. It suits content with few rows, and XenForo uses it for administrators.

## Finalizing

Counts and other derived data are rebuilt once, at the end, rather than after each row. After the last step, the administrator finalizes the import, and XenForo queues the [jobs](../data/job-queue.md) that the importer lists in `getFinalizeJobs()`. A forum importer rebuilds users, permissions, threads, forums and polls, among others. If your importer adds content with counts of its own, add its rebuild job to the list.

The search index isn't on that list. The administrator [rebuilds it](../../../manual/running/system/logs-and-maintenance/rebuild-the-search-index.md) separately.

## Browser and command line

The same importer runs in two ways, and its code doesn't need to know which. In the browser, each call to a step is one page request. On the command line, `xf:import` makes the calls in a loop, which avoids the limits of a web server. An administrator still sets up the import in the admin control panel first. An import that was started one way can't normally be continued the other way.

The command line can also use several processes. In the board's root directory, where `cmd.php` is, run:

```bash
php cmd.php xf:import --processes=4
```

The steps still run one after another. What's split is the work inside a step: one process imports users 1 to 3,000, another 3,001 to 6,000, and so on. This has consequences for the step methods:

- Only a step with a `getStepEnd` method, such as `getStepEndUsers()`, can be split. The others run in one process.
- The method must stop at `$state->end`, because the rows after it belong to another process.
- Processes finish in any order, so a step can't rely on an item with a lower ID in the same step being there already. For parents and children, use a later step or import everything in one call.
- A value you keep in `$state->extra` stays in its own process. Read shared values from the import log.

## Related

- [Create an importer](../../guides/importers/create-an-importer.md)
- [Import an add-on's data](../../guides/importers/import-add-on-data.md)
- [Add a password authentication scheme](../../guides/importers/add-an-authentication-scheme.md): so that imported members can log in with their old passwords
- [Run an import](../../../manual/official-add-ons/importers/run-an-import.md): the same process, as an administrator sees it
- [xf commands](../../../manual/reference/commands/xf.md): the options of `xf:import`
