---
title: Handle user renames and deletions
description: Update an add-on's data when a user is renamed, merged into another user or deleted, through the user change code events.
type: how-to
covers:
  - extension-point:XF:user-change-handling
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When a member is renamed, merged into another account or deleted, XenForo updates every table that it knows holds their user ID or username. As an add-on developer, tell it about your own tables if they store either one, with [code event](../../concepts/architecture/code-events.md) listeners. Otherwise your content keeps an old name, or belongs to an account that no longer exists.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Know how to [listen to a code event](./listen-to-a-code-event.md). Each task below is one listener.
- Add a database index to every user ID column you list. XenForo finds the rows by that column. See [Create and alter database tables](../add-ons/create-database-tables.md).

The examples use two tables: `demo_item` holds content that members write, and `demo_category_watch` records [who is watching a category](../alerts-and-email/let-users-watch-content.md).

## What XenForo does

| Change | Tables you list for updates | Tables you list for deletion |
| --- | --- | --- |
| Rename | Username columns get the new name | Nothing |
| Merge | Rows move to the remaining account, with its username | Rows that couldn't be moved are deleted |
| Delete | The user ID becomes `0`, and the username stays, or becomes the name the administrator chose | The member's rows are deleted first |

So list content, which should outlive its author, for updates only. List personal records, such as watches, for both. This work runs in the [job queue](../../concepts/data/job-queue.md), not at the moment of the change.

## Steps

Add the first two listeners for your tables. You need the others only in the cases they describe.

### Update user IDs and usernames

Listen to `user_content_change_init`, and add each table to `$updates`:

```php
public static function userContentChangeInit(
    \XF\Service\User\ContentChangeService $changeService,
    array &$updates
): void
{
    $updates['demo_item'] = ['user_id', 'username'];
    $updates['demo_category_watch'] = ['user_id', 'emptyable' => false];
}
```

Each entry names a user ID column, then the username column that goes with it, if there is one. If a table has several user ID columns, use a list of entries, such as `[['user_id', 'username'], ['last_edit_user_id']]`. `'emptyable' => false` leaves the row alone when the member is deleted, instead of setting its user ID to `0`. Use it for the tables you also list for deletion.

### Delete a member's records

Listen to `user_delete_clean_init`, and add each table to `$deletes`, with the condition that finds the member's rows. XenForo puts the user ID in place of the `?`:

```php
public static function userDeleteCleanInit(
    \XF\Service\User\DeleteCleanUpService $deleteService,
    array &$deletes
): void
{
    $deletes['demo_category_watch'] = 'user_id = ?';
}
```

For more than one condition on the same table, use an array of them. The same list runs after a merge, for the account that was merged away. It removes any row that couldn't move because the remaining account already had the same one.

### Combine totals in a merge

If you [added a column to the user entity](./extend-an-entity.md) that holds a total, listen to `user_merge_combine`. XenForo saves `$target`, the account that remains, after your listener runs:

```php
public static function userMergeCombine(
    \XF\Entity\User $target,
    \XF\Entity\User $source,
    \XF\Service\User\MergeService $mergeService
): void
{
    $target->demo_example_item_count += $source->demo_example_item_count;
}
```

### Run your own code

The lists above run plain database queries. When you need PHP, for example to delete [entities](../../concepts/data/entities-finders-repositories.md) so that their own clean-up runs, add a step. There's an event for each process:

| Event | Runs on | Read from the service |
| --- | --- | --- |
| `user_content_change_steps` | Rename, merge and delete | `getOriginalUserId()`, `getNewUserId()` (`null` for a rename, `0` for a deletion), `getNewUserName()` |
| `user_delete_clean_steps` | Delete, and the account merged away | `getUserId()`, `getUserName()` |
| `user_merge_steps` | Merge | `getSource()`, `getTarget()` |

This listener for `user_delete_clean_steps` deletes a member's items, instead of keeping them:

```php
public static function userDeleteCleanSteps(
    array &$steps,
    \XF\Service\User\DeleteCleanUpService $deleteCleanUp
): void
{
    array_unshift($steps, function (?int $lastOffset, float $maxRunTime) use ($deleteCleanUp): ?int
    {
        $start = microtime(true);

        $items = \XF::finder('Demo\Example:Item')
            ->where('user_id', $deleteCleanUp->getUserId())
            ->where('item_id', '>', $lastOffset ?? 0)
            ->order('item_id')
            ->fetch(100);

        foreach ($items AS $item)
        {
            $lastOffset = $item->item_id;
            $item->delete(false);

            if ($maxRunTime && microtime(true) - $start > $maxRunTime)
            {
                return $lastOffset;
            }
        }

        return $items->count() ? $lastOffset : null;
    });
}
```

XenForo calls the step again with the number it returned, until it returns `null`. Stop when `$maxRunTime` seconds have passed, so that large accounts don't time out. `0` means there's no limit.

`array_unshift()` puts the step first, and the order matters. By the end of a deletion, the rows you listed for updates have the user ID `0`, so a later step wouldn't find them. In a merge, the last built-in step deletes the source account, and a step added after it may never run.

## Check that it worked

Use a development board and members you created for the test, because merging and deleting can't be undone. After each change, [run any outstanding jobs](../../../manual/running/system/logs-and-maintenance/run-outstanding-jobs.md), then look at your tables. First, give one test member some items and watches.

1. [Edit a member](../../../manual/running/members/users/edit-a-member.md) and change the name. Their items show the new name.
2. [Merge the member](../../../manual/running/members/users/merge-two-members.md) into another one. The items and watches belong to the remaining member, and no row has the old user ID.
3. [Delete the remaining member](../../../manual/running/members/users/delete-a-member.md). The watches are gone. The items have the user ID `0` and keep the username, or are gone too if you added the step above.

## Undo the change

Delete the listeners. Rows that they already changed or deleted stay that way.

## Related

- [Add-on, entity and user code events](../../reference/code-events/add-ons-entities-and-users.md): the arguments of each event
- [Create a job](../jobs-and-commands/create-a-job.md)
