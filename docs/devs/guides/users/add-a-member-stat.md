---
title: Add a member statistic to your add-on
description: Add a member statistic list, such as most messages, that appears on the members page.
type: how-to
covers:
  - extension-point:XF:member-stat
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A member statistic is a ranked list of members, such as **Most messages**, on the [members page](../../../manual/using/profiles/members-list.md). As an [add-on](../../../manual/concepts/board/add-ons.md) developer, include one with your add-on to rank members by something it counts. This example lists the members with the most items.

If XenForo already has the value you want to sort by, you need no code. [Create a member statistic](../../../manual/running/members/profiles-and-trophies/create-a-member-statistic.md) covers the form, and in development mode you can assign the list to your add-on there.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Store the value for each member in a column on the user [entity](../../concepts/data/entities-finders-repositories.md). [Extend an entity](../extending/extend-an-entity.md) shows how. The example uses a number column, `demo_example_item_count`, on `xf_user` and `XF\Entity\User`. Your add-on must keep it up to date.
- To edit the list in the admin control panel, you need the **Manage users and moderators** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

1. Make the column a sort order. Create a [code event listener](../extending/listen-to-a-code-event.md) for `user_searcher_orders`:

   ```bash
   php cmd.php xf-make:listener Demo/Example:user_searcher_orders --method=userSearcherOrders
   ```

   Then fill in the method in `Listener.php`. The key is the column's name:

   ```php
   public static function userSearcherOrders(
       \XF\Searcher\User $userSearcher,
       array &$sortOrders,
       array &$stringSortOrders
   ): void
   {
       $sortOrders['demo_example_item_count'] = \XF::phrase('demo_example_items');
   }
   ```

   If the column holds text, add its name to `$stringSortOrders` too. The order also appears in the admin control panel's user search.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_items`, such as "Items".

3. Create the list. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:member-stat Demo/Example:demo_example_most_items \
     --title="Most items" --sort=demo_example_item_count
   ```

   The output includes `Member statistic 'demo_example_most_items' created.` The key can have up to 50 letters, numbers and underscores. The list has 20 members, highest first, and is refreshed every 60 minutes. To change that, use `--limit`, `--direction` and `--cache-lifetime`.

4. To limit who is listed or who sees the list, go to **Users > Member statistics** and select it. **User criteria** chooses the members, and **Permission limit** shows the list only to people with a permission.

5. To show large numbers with separators, such as 1,234, create a listener for `member_stat_result_prepare`, as in step 1, with `--method=memberStatResultPrepare`. Then fill in the method:

   ```php
   public static function memberStatResultPrepare($order, array &$cacheResults): void
   {
       if ($order == 'demo_example_item_count')
       {
           $cacheResults = array_map(function ($value)
           {
               return \XF::language()->numberFormat($value);
           }, $cacheResults);
       }
   }
   ```

The list is part of your add-on's [development output](../../concepts/add-ons/development-output.md), so it's installed and removed with the add-on. If an administrator changes the list's limit or display order, turns it off or hides it from the overview, upgrades keep their choice.

### Choose the members with code

When a column and criteria aren't enough, write a static method, here in `src/addons/Demo/Example/MemberStat/MostItems.php`. Then go to **Users > Member statistics**, select the list, and enter the method's class and name in **PHP callback**. It can add conditions to the [finder](../../concepts/data/entities-finders-repositories.md), the query that XenForo is about to run:

```php
<?php

namespace Demo\Example\MemberStat;

use XF\Entity\MemberStat;
use XF\Finder\UserFinder;

class MostItems
{
    public static function recentlyActive(MemberStat $memberStat, UserFinder $finder)
    {
        $finder->isRecentlyActive(30);
    }
}
```

It can also return the list itself, as an array of user IDs and the values to show. Return about three times `$memberStat->user_limit`, because XenForo leaves out members who can't be shown.

**Visibility callback** takes a similar method, which receives only the `MemberStat` and returns `true` to show the list.

After you change a callback's code, clear the stored list:

```php
\XF::repository(\XF\Repository\MemberStatRepository::class)->emptyCache('demo_example_most_items');
```

Saving the list with a different **User limit** in the admin control panel clears it too.

## Check that it worked

1. Make sure that at least one member has a value above 0. Members with 0 are left out.
2. On the board, select **Members**. **Most items** is on the page with its first five members, and in the list of statistics. An empty list isn't shown on this page.
3. Select **Most items** to see the whole list.

## Undo the change

At **Users > Member statistics**, delete the list. Then delete the listeners at **Development > Execution manipulation > Code event listeners**, their methods and the phrase.

## Related

- [`xf-make` commands](../../reference/commands/xf-make.md): every option of `xf-make:member-stat`
- [Add-on, entity and user code events](../../reference/code-events/add-ons-entities-and-users.md): the two events used here
- [Add a rebuild job](../jobs-and-commands/add-a-rebuild-job.md): count what members already have
