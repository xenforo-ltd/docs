---
title: Import from another Resource Manager
description: Merge the categories, resources, files, reviews and tags of another board's Resource Manager, version 2.0 to 2.3, into yours.
type: how-to
covers:
  - acp-task:XFRM:import-from-another-xfrm
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

If you're merging another XenForo [board](../../../concepts/board/index.md) into yours, you can bring its [Resource Manager](../index.md) too. The old one can be version 2.0, 2.1, 2.2 or 2.3. Its content is added beside the resources you already have. An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

The import copies:

- [categories](../concepts/categories.md), their [permissions](../concepts/permissions.md), and resource [prefixes](../../../concepts/content/thread-prefixes.md) and [custom fields](../../../concepts/content/custom-fields.md)
- resources, with their icons, files, [versions and updates](../concepts/versions-and-updates.md), and the members who watch them
- [ratings and reviews](../concepts/reviews-and-ratings.md), and [tags](../publishing/tag-a-resource.md)
- likes from 2.0, or [reactions](../../../concepts/content/reactions.md) and bookmarks from 2.1 or later
- review fields, votes on reviews and [resource teams](../concepts/resource-teams.md) from 2.2 or later
- which resources are featured, from 2.3.

It doesn't copy the old Resource Manager's options, or the record of who downloaded what. If your board [requires a download before a rating](./configure-reviews.md), members have to download an imported resource again before they can rate it.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Import the old forum first, with [Import or merge another XenForo forum](../../importers/sources/import-from-xenforo.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes. The resource import uses it to match old members to new ones, and resources to their [discussion threads](../concepts/discussion-threads.md).
- Make the old board's database available to your board's server, as [Prepare for an import](../../importers/prepare-for-an-import.md) describes, and have its details. They're in the old board's `src/config.php` file.
- The old board's `data` and `internal_data` folders, or complete copies of them, must be on your board's server. Have the full path of each.
- If both boards have a custom resource field or review field with the same field ID, XenForo treats them as one field and keeps yours. Check that the two hold the same kind of information.
- On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Import data**.
2. In **Import from**, find **Import target: XenForo Resource Manager**. Select the **XenForo Resource Manager** entry with the old version, then select **Continue...**.
3. Enter the old board's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**.
4. In **Data directory** and **Internal data directory**, enter the full paths of the old board's `data` and `internal_data` folders.
5. In **Forum import log**, enter the name of the log table from the forum import, then select **Continue...**. If you see "You may only import from XenForo Resource Manager" and a version, you chose the wrong version in step 2.
6. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your Resource Manager has no resources. It keeps the old ID numbers, but deletes **Example category**, the one the Resource Manager is installed with. If you use that category, clear the box.
7. Leave **Import log table name** as it is, then select **Continue...**.
8. The next page says "No step configuration necessary." Select **Continue...**.
9. Select **Start import**, and keep the browser window open. For a large number of resources, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, select **Finalize import**.
11. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
12. If both boards had a field with the same ID, edit [the resource field](./create-resource-fields.md) or [the review field](./create-review-fields.md) and add the imported categories under **Applicable categories**. The import doesn't do this for a field you already had.
13. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported resources.

## Check that it worked

Compare the numbers from **Import totals** with the old board. Then open a category and a few resources, and check that each shows the right author. Download some files too: if a file wasn't in the folders you gave, XenForo imports the resource without it and shows no error.

Log in as an ordinary member, and check that private categories are still private.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old board isn't changed, so you can import from it again.

## Related

- [Prepare for an import](../../importers/prepare-for-an-import.md)
- [Import from another Media Gallery](../../media-gallery/importing/import-from-xenforo-media-gallery.md): if the old board had a gallery too
- [Set resource category permissions](./set-category-permissions.md)
- [An import stops or fails](../../importers/import-fails.md)
