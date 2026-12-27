---
title: The entity life cycle
description: What runs, and in what order, when an entity is created, saved or deleted, and how errors and transactions affect it.
type: explanation
covers:
  - concept:XF:entity-lifecycle
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An [entity](./entities-finders-repositories.md) is a PHP object that represents one database row. Between creating it and saving or deleting it, XenForo runs a fixed series of checks and methods, and your code can join in at several points. As an add-on developer, you need the order of that series to choose where to validate a value, update related data or stop a change.

## Creating an entity

`\XF::em()->create()` returns an entity with no row behind it. XenForo calls its `_setupDefaults()` method, then fires the `entity_defaults` [code event](../architecture/code-events.md). Use either one for a default that has to be worked out. A fixed default belongs in the column's definition. Neither runs when an existing row is loaded.

## Setting values

XenForo checks each value when you set it, not when you save. If it breaks one of the column's rules, or a verify method (a method of the entity named after the column, such as `verifyTitle()`) rejects it, two things happen: the entity keeps its previous value, and the error is stored. (A verify method stores its own, by calling `$this->error()`.) No exception is thrown until you save.

A stored error stays, even if you then set a valid value, so the save still fails. `$item->reset()` clears the errors, along with every unsaved change.

Mistakes in code are different. Setting a column that doesn't exist throws an exception immediately.

## Saving

`$item->save()` works through these stages, from top to bottom:

| Stage | What runs |
| --- | --- |
| Before the save | The entity's `_preSave()`, then `preSave()` in each of its [behaviors](./entity-behaviors.md), then the `entity_pre_save` event |
| Final checks | Defaults are filled in on a new row, and required columns are checked |
| Decision | If there are any errors, the save stops and nothing is written |
| Write | A database [transaction](./database.md#transactions) starts, and the row is inserted or updated |
| After the write | The entity's `_postSave()`, then `postSave()` in each behavior, then the `entity_post_save` event |
| Finish | The transaction is committed |

**Before the save**, you can still set values. To stop the save, call `$this->error()` with a [phrase](../systems/phrases.md), and a column name if the error is about one column.

**After the write**, the row is in the database, but the transaction is still open. This is the place to update other records, such as a count on the category. You can't assign to the entity's own columns here. Call `$this->fastUpdate('<column>', $value)` instead, which writes the value straight to the row without running the life cycle again.

If any code throws an exception after the write, XenForo undoes the whole save, including what `_postSave()` changed in the database.

### What changed

These methods work both before the save and after the write:

| Method | Answers |
| --- | --- |
| `isInsert()`, `isUpdate()` | Is this a new row, or an existing one? |
| `isChanged('title')` | Does this save change the column? Pass an array to ask about any of several. |
| `getExistingValue('title')` | What was the value before this save? |
| `isStateChanged('item_state', 'visible')` | Is the column changing to this value (`'enter'`), away from it (`'leave'`), or neither (`false`)? |

On a new row, a column that you left at its default doesn't count as changed until the defaults are filled in, so check it in `_postSave()`.

For example, this logs a renamed item:

```php
protected function _postSave()
{
    if ($this->isUpdate() && $this->isChanged('title'))
    {
        $this->db()->insert('demo_item_rename', [
            'item_id' => $this->item_id,
            'old_title' => $this->getExistingValue('title'),
            'rename_date' => \XF::$time,
        ]);
    }
}
```

Once `save()` has returned, the entity counts as an existing row with no changes.

## Deleting

`$item->delete()` follows the same pattern:

| Stage | What runs |
| --- | --- |
| Before the delete | The entity's `_preDelete()`, then `preDelete()` in each behavior, then the `entity_pre_delete` event. An error from any of them stops the delete. |
| Write | A transaction starts, and the row is deleted |
| Related entities | Those in relations marked `cascadeDelete` are deleted, each with its own life cycle |
| After the delete | The entity's `_postDelete()`, then `postDelete()` in each behavior, then the `entity_post_delete` event |
| Finish | The transaction is committed |

You can still read the entity's values in `_postDelete()`. If the row had already gone, for example because another request deleted it first, the "after" stage is skipped, so counts aren't lowered twice.

An entity with unsaved changes can't be deleted: `delete()` throws an exception.

Unlike `save()`, `delete()` doesn't undo its transaction when code in the "after" stage throws an exception. XenForo does that when it handles an unexpected error. If you catch the exception yourself, delete the entity [inside a transaction of your own](#several-saves-in-one-transaction), with `false` as the second argument of `delete()`.

## Errors

If there are errors, `save()` and `delete()` throw an `XF\PrintableException` that contains all of them. In a controller you can leave it alone, and XenForo shows the messages to the visitor. To handle them yourself, pass `false` as the first argument. The method then returns `false`, and `getErrors()` returns the messages:

```php
if (!$item->save(false))
{
    $errors = $item->getErrors();
}
```

## Several saves in one transaction

Each save or delete has its own transaction. When several must succeed or fail together, put them in one, and pass `false` as the second argument so that they don't start their own:

```php
\XF::db()->executeTransaction(function () use ($item, $category)
{
    $item->save(true, false);
    $category->save(true, false);
});
```

An exception undoes everything in the function. [The database adapter and schema manager](./database.md) says more about transactions.

Don't send an email or call another service from `_postSave()`. The transaction holds locks on the rows it changed until it ends, and it might still be undone. Start a [job](./job-queue.md), or pass a function to `\XF::runLater()`, which runs it after the controller action, job or command has finished.

## What skips the life cycle

Some changes never run these methods or events:

- `fastUpdate()`, and any direct SQL query
- records that XenForo removes in bulk. For example, permanently deleting a [thread](../../../manual/concepts/content/threads-and-posts.md) deletes its posts with SQL, so nothing in the post entity's `_postDelete()` runs. To clean up data about those posts, act on the thread's deletion.

## Where to put your code

- **Your own entity:** write `_preSave()`, `_postSave()`, `_preDelete()` or `_postDelete()` in the class.
- **Another entity:** [listen to the entity event](../../guides/extending/listen-to-a-code-event.md), with the entity's class name as the [event hint](../architecture/code-events.md), or [extend the class](../../guides/extending/extend-a-class.md). If you extend the class, call the parent method, such as `parent::_postSave()`. Without that call, XenForo's own code doesn't run.
- **Several entities:** [create a behavior](../../guides/data/create-a-behavior.md).

## Related

- [Create an entity](../../guides/data/create-an-entity.md): column rules and verify methods
- [Add-on, entity and user code events](../../reference/code-events/add-ons-entities-and-users.md): the arguments of each entity event
- [Handle user renames and deletions](../../guides/extending/handle-user-changes.md)
