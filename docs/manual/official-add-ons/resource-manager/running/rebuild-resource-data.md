---
title: Rebuild resource data
description: Rebuild resources, categories, user counts, embed metadata and optimize icons.
type: how-to
covers:
  - acp-task:XFRM:rebuild-resource-caches
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

The [Resource Manager](../index.md) stores figures that would take time to work out for every page, such as a resource's average rating and the number of resources in a category. It keeps them up to date by itself. Rebuild them when one is wrong, for example after a change made directly in the database. The add-on also has a tool that converts existing resource icons to a smaller format. You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Before you optimize icons, make a backup, because the converted files replace the originals. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Also [turn on image optimization](../../../running/forums-and-content/attachments/optimize-images.md) for the board before you optimize icons. Without it, the tool reports success but converts nothing.
- Find the tool you need in the table below. There's no need to run them all.

### What each tool does

If you need both of the first two, run them in this order.

| Tool | What it does |
| --- | --- |
| **Rebuild resources** | Corrects each resource's rating, its numbers of reviews and [updates](../concepts/versions-and-updates.md), and the date of its last update |
| **Rebuild resource categories** | Corrects each [category's](../concepts/categories.md) number of resources, number of featured resources and latest resource |
| **Optimize icons** | Converts existing [resource icons](../publishing/set-a-resource-icon.md) to WebP, a format designed for small image files. It skips icons that are already converted. |
| **Rebuild user resource counts** | Corrects the number of resources that each member has |
| **Rebuild resource embed metadata** | Reads descriptions and updates again to note which quotes, attachments, link previews, images and embedded content each one contains. Use it if a developer or support asks you to. |

None of them changes a resource's number of downloads or views.

## Steps

### In the admin control panel

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Rebuild caches**.

2. Find the tool near the bottom of the page. The Resource Manager's tools start with "XFRM:".

   :::danger
   **Optimize icons** replaces the original icon files. The only way back is to restore a backup.
   :::

3. Select **Rebuild now** under it.

4. Keep the page open until it says "Cache rebuilt successfully."

If you close the page early, the work stops. See [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md) to continue it.

### From the command line

On a self-hosted board, every tool except **Rebuild resource categories** also has a command, which suits a large board better. [Run the command for your tool in your board's folder](../../../installing/command-line/use-the-command-line.md).

:::danger
`xf-rebuild:xfrm-icon-optimization` replaces the original icon files. The only way back is to restore a backup.
:::

| Tool | Command |
| --- | --- |
| **Rebuild resources** | `php cmd.php xf-rebuild:xfrm-resource-items` |
| **Optimize icons** | `php cmd.php xf-rebuild:xfrm-icon-optimization` |
| **Rebuild user resource counts** | `php cmd.php xf-rebuild:xfrm-user-resource-counts` |
| **Rebuild resource embed metadata** | `php cmd.php xf-embed-metadata:xfrm-resource-updates` |

See [Resource Manager commands](../reference/commands.md).

## Check that it worked

Open the page that showed the wrong figure, and reload it. Icons should look the same as before.

## Undo the change

Corrected figures need no undo. The original icons exist only in your backup.

## Related

- [Rebuild caches and counters](../../../running/system/logs-and-maintenance/rebuild-caches.md): the other tools on that page
- [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md): when searches miss resources
