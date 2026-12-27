---
title: Add a statistics handler
description: Add an add-on's content to the control panel statistics graphs with a stats handler.
type: how-to
covers:
  - extension-point:XF:stats-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The [statistics page](../../../manual/running/system/logs-and-maintenance/view-board-statistics.md) in the admin control panel draws graphs of daily figures, such as new threads and registrations. As an add-on developer, add a handler so that administrators can see how much your add-on is used.

Each night, XenForo asks every handler for the previous day's figures and stores them. The graphs read the stored figures, so your handler's queries don't slow the page down.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Register a content type](../content/register-a-content-type.md) with the `phrase` and `phrase_plural` fields. The examples use `demo_item`, with the table `demo_item`, whose columns include `item_date` and `item_state`.
- To see the graphs, you need the **View statistics** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

1. Create the handler in `Stats/ItemHandler.php` in your add-on's directory. This one has two statistics, new items and the [reactions](../content/add-reactions.md) to them:

   ```php
   <?php

   namespace Demo\Example\Stats;

   use XF\Stats\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getStatsTypes()
       {
           return [
               'demo_item' => \XF::phrase('demo_example_items'),
               'demo_item_reaction' => \XF::phrase('demo_example_item_reactions'),
           ];
       }

       public function getData($start, $end)
       {
           $db = $this->db();

           $items = $db->fetchPairs(
               $this->getBasicDataQuery('demo_item', 'item_date', 'item_state = ?'),
               [$start, $end, 'visible']
           );

           $reactions = $db->fetchPairs(
               $this->getBasicDataQuery('xf_reaction_content', 'reaction_date', 'content_type = ? AND is_counted = ?'),
               [$start, $end, 'demo_item', 1]
           );

           return [
               'demo_item' => $items,
               'demo_item_reaction' => $reactions,
           ];
       }
   }
   ```

   - `getStatsTypes()` names each statistic and gives its label. A name can have up to 50 characters. Names are shared by every add-on, so start yours with something unique.
   - `getData()` returns the figures for each name: an array of counts, indexed by the timestamp of the start of the day in UTC. `$start` and `$end` are timestamps too, and can be many days apart.
   - `getBasicDataQuery()` builds a query that counts a table's rows by day. Its arguments are the table, the date column and any extra conditions. The first two parameters of the query are always `$start` and `$end`. To add up a column instead of counting rows, pass a fourth argument such as `'SUM(file_size)'`.

2. [Add the phrases](../templates/add-a-phrase.md) for the labels:

   ```bash
   php cmd.php xf-make:phrase Demo/Example:demo_example_items --text="Items"
   php cmd.php xf-make:phrase Demo/Example:demo_example_item_reactions --text="Item reactions"
   ```

3. Register the handler for your content type. Run this, like the commands above, in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     stats_handler_class 'Demo\Example\Stats\ItemHandler'
   ```

### Show a figure in another unit

XenForo stores whole numbers. To show one in a different unit, override `adjustStatValue()`, which changes a figure just before it's shown. This turns bytes into megabytes:

```php
public function adjustStatValue($statsType, $counter)
{
    if ($statsType == 'demo_item_disk_usage')
    {
        return round($counter / 1048576, 2);
    }

    return parent::adjustStatValue($statsType, $counter);
}
```

## Check that it worked

1. On your development board, work out the figures for past days. The command replaces the stored figures, and [some can't be worked out again](../../../manual/running/system/logs-and-maintenance/rebuild-daily-statistics.md):

   ```bash
   php cmd.php xf-rebuild:stats
   ```

2. In the admin control panel, go to **Logs > Statistics**. Under **Display statistics**, your content type is a heading with your statistics below it.

3. Select them, choose dates that include some of your items, and select **Show**. The graph has a line for each one. For the exact numbers, select **Raw statistics**.

On a board that already had your content before it had the handler, the graphs start on the day you added it. An administrator can fill in the earlier days with [Rebuild daily statistics](../../../manual/running/system/logs-and-maintenance/rebuild-daily-statistics.md). That recalculates every statistic on the board, not only yours, and some can't be recovered, so don't start it from your add-on.

## Undo the change

Delete the `stats_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, and then the class and the phrases. Your statistics disappear from the page. The stored figures stay in the database until you [delete them](./index.md#data-left-after-an-uninstall).

## Related

- [View board statistics](../../../manual/running/system/logs-and-maintenance/view-board-statistics.md): what administrators see
- [Add a member statistic to your add-on](../users/add-a-member-stat.md): rank members on the members page, a different feature
- [Add a cron entry](../jobs-and-commands/add-a-cron-entry.md): do your own work on a schedule
