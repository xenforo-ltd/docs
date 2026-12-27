---
title: Create an entity behavior
description: Write a behavior class that hooks into the save and delete life cycle of any entity that lists it.
type: how-to
covers:
  - extension-point:XF:behavior
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [behavior](../../concepts/data/entity-behaviors.md) is a class that runs whenever an [entity](../../concepts/data/entities-finders-repositories.md) that lists it is saved or deleted. As an add-on developer, write one when several entities need the same logic. If only one entity needs it, put the code in that entity's `_preSave()`, `_postSave()`, `_preDelete()` or `_postDelete()` method instead.

## Before you start

- [Create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create the entities](./create-an-entity.md) that will use the behavior. The examples use `Demo\Example:Item`, and `Demo\Example:Category` with its `item_count` column.

## Steps

This behavior keeps count of the visible entities in a container: here, the items in a category.

1. Create `Behavior/ContainerCounter.php` in your add-on. There's no `xf-make` command for behaviors.

   ```php
   <?php

   namespace Demo\Example\Behavior;

   use XF\Mvc\Entity\Behavior;

   class ContainerCounter extends Behavior
   {
       protected function getDefaultConfig()
       {
           return [
               'relation' => null,
               'countField' => 'item_count',
               'stateField' => 'item_state',
           ];
       }

       protected function getDefaultOptions()
       {
           return [
               'enabled' => true,
           ];
       }

       protected function verifyConfig()
       {
           if (!$this->config['relation'])
           {
               throw new \LogicException("The relation config must be set");
           }
       }

       public function postSave()
       {
           $change = $this->entity->isStateChanged($this->config['stateField'], 'visible');

           if ($change == 'enter')
           {
               $this->adjustCount(1);
           }
           else if ($change == 'leave')
           {
               $this->adjustCount(-1);
           }
       }

       public function postDelete()
       {
           if ($this->entity->getValue($this->config['stateField']) == 'visible')
           {
               $this->adjustCount(-1);
           }
       }

       protected function adjustCount($amount)
       {
           $container = $this->entity->getRelation($this->config['relation']);
           if (!$this->options['enabled'] || !$container)
           {
               return;
           }

           $field = $this->config['countField'];
           $container->fastUpdate($field, max(0, $container->getValue($field) + $amount));
       }
   }
   ```

   `isStateChanged()` returns `'enter'` when the value becomes `visible`, including on a new row, and `'leave'` when it stops being `visible`. The example doesn't handle an item that moves to another category.

2. List the behavior in the entity's `getStructure()` method, with the configuration for that entity:

   ```php
   $structure->behaviors['Demo\Example:ContainerCounter'] = ['relation' => 'Category'];
   ```

   Adding one key at a time keeps the behaviors that the entity already has.

   To add it to an entity that XenForo or another add-on defines, see [Extend an entity](../extending/extend-an-entity.md).

### Choose the methods to write

Write only the ones you need. In each of them, `$this->entity` is the entity being saved or deleted.

| Method | When it runs | Use it to |
| --- | --- | --- |
| `preSave()` | Before the save, after the entity's own `_preSave()` | Set values, or stop the save with `$this->entity->error()` |
| `postSave()` | After the row is written, after the entity's own `_postSave()` | Update other data |
| `preDelete()` | Before the delete, after the entity's own `_preDelete()` | Stop the delete with `$this->entity->error()` |
| `postDelete()` | After the row is deleted, after the entity's own `_postDelete()` | Clean up related data |

In `postSave()`, you can't assign to the entity's columns, because the save is still in progress. Call `$this->entity->fastUpdate('<column>', $value)`, which writes the value straight to the database.

### Configuration and options

Configuration is fixed for each entity type: you set it in the structure, and read it from `$this->config`. `verifyConfig()` can reject a configuration that wouldn't work.

Options can change for one entity object while your code runs. For example, an import that works out the counts at the end can turn the behavior off:

```php
use Demo\Example\Behavior\ContainerCounter;

$item->getBehavior(ContainerCounter::class)->setOption('enabled', false);
$item->save();
```

## Check that it worked

Save a new item whose `category_id` is that of an existing row in `demo_category`, and look at that row: `item_count` has gone up by one. Delete the item, and it goes back down.

A behavior runs only when an entity is saved or deleted. Rows that were there already aren't counted, and neither are changes made by a direct database query. If your add-on has existing data, [add a rebuild job](../jobs-and-commands/add-a-rebuild-job.md) that works out the counts again.

## Undo the change

Remove the behavior from the entity's structure first, then delete the class. If you delete the class first, saving or deleting the entity fails with an error that the behavior "could not be found".

## Related

- [The entity life cycle](../../concepts/data/entity-lifecycle.md): the full order of events in a save or delete
- [Listen to a code event](../extending/listen-to-a-code-event.md): react when any entity of one type is saved, without changing its structure
