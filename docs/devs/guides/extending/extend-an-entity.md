---
title: Extend an entity
description: Add columns, relations, getters or behaviors to a core entity through the `entity_structure` event or a class extension of the entity.
type: how-to
covers:
  - extension-point:XF:extend-entity-structure
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

An [entity](../../concepts/data/entities-finders-repositories.md) is the class for one kind of database record, such as a forum. As an add-on developer, you extend an existing entity to store your own data with it, or to connect it to your own entities. This example connects each forum to a category from your add-on: it adds a column, a relation (a link from one entity to another) and a getter (a value worked out by a method) to the `XF\Entity\Forum` class.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md) with a [Setup class](../add-ons/write-a-setup-class.md). The examples use the add-on ID `Demo/Example`.
- For a relation, you need the entity it leads to. The example uses `Demo\Example:Category`, with the primary key `category_id` and a `title` column. See [Create an entity](../data/create-an-entity.md).

Start every column, relation and getter name with your add-on's name. They share the entity with XenForo's own names and with other add-ons'.

## Steps

First create the database column. Then describe it to the entity, in a class extension or in a listener.

### Add the database column

1. In your Setup class, [add the column](../add-ons/create-database-tables.md) in an install step, and remove it in an uninstall step. Give it a default value, because XenForo's own code creates records without setting it:

   ```php
   public function installStep1()
   {
       $this->schemaManager()->alterTable('xf_forum', function (\XF\Db\Schema\Alter $table)
       {
           $table->addColumn('demo_example_category_id', 'int')->setDefault(0);
       });
   }

   public function uninstallStep1()
   {
       $this->schemaManager()->alterTable('xf_forum', function (\XF\Db\Schema\Alter $table)
       {
           $table->dropColumns('demo_example_category_id');
       });
   }
   ```

2. If your add-on is already installed on your development board, run the new step by its number, in the board's root directory:

   ```bash
   php cmd.php xf-addon:install-step Demo/Example 1
   ```

### Extend the entity with a class extension

Use this form when you need a getter or any other method, because a listener can't add methods.

1. [Create a class extension](./extend-a-class.md) of `XF\Entity\Forum`:

   ```bash
   php cmd.php xf-make:extension Demo/Example:XF/Entity/Forum
   ```

2. Extend `getStructure()`, the method that describes the entity:

   ```php
   <?php

   namespace Demo\Example\XF\Entity;

   use XF\Mvc\Entity\Structure;

   class Forum extends XFCP_Forum
   {
       public function getDemoExampleLabel(): string
       {
           $category = $this->DemoExampleCategory;
           return $category ? $category->title : '';
       }

       public static function getStructure(Structure $structure)
       {
           $structure = parent::getStructure($structure);

           $structure->columns['demo_example_category_id'] = ['type' => self::UINT, 'default' => 0];

           $structure->relations['DemoExampleCategory'] = [
               'entity' => 'Demo\Example:Category',
               'type' => self::TO_ONE,
               'conditions' => [['category_id', '=', '$demo_example_category_id']],
               'primary' => true,
           ];

           $structure->getters['demo_example_label'] = true;

           return $structure;
       }
   }
   ```

In the relation's condition, `category_id` is the column in your entity, and the `$` marks a column of the forum. `'primary' => true` means that the condition matches your entity's primary key. The `demo_example_label` getter calls `getDemoExampleLabel()`. `true` keeps the result, so the method doesn't run again each time you read the value. Set it to `false` to run it every time.

To attach a [behavior](../data/create-a-behavior.md), a reusable set of save and delete actions, add it with its configuration: `$structure->behaviors['Demo\Example:Stampable'] = [];`.

### Extend the entity with a listener

Use this form when you add only columns, relations or behaviors.

1. [Add a listener](./listen-to-a-code-event.md) for the `entity_structure` event. The hint is the entity's full class name:

   ```bash
   php cmd.php xf-make:listener Demo/Example:entity_structure --method=forumEntityStructure --hint='XF\Entity\Forum'
   ```

2. Change the structure in the listener:

   ```php
   public static function forumEntityStructure(\XF\Mvc\Entity\Manager $em, \XF\Mvc\Entity\Structure &$structure): void
   {
       $structure->columns['demo_example_category_id'] = ['type' => \XF\Mvc\Entity\Entity::UINT, 'default' => 0];
   }
   ```

   Relations and behaviors take the same form as in the class extension, with `\XF\Mvc\Entity\Entity::TO_ONE` in place of `self::TO_ONE`.

### Use the new data

Read and save the column like any other:

```php
$forum = \XF::em()->find('XF:Forum', $nodeId);
$forum->demo_example_category_id = $category->category_id;
$forum->save();
```

XenForo's own forms don't save your column. To let administrators set it, add a field with a [template modification](../templates/modify-a-template.md), and save it by [extending the controller action](../controllers-and-routes/change-a-controller-action.md).

## Check that it worked

Set the column for one forum with the code above. Then add this line for now to the `forum_view` [template](../../../manual/concepts/styles-and-languages/templates.md), and open that forum:

```html
{{ dump($forum.demo_example_label) }}
```

The page shows the title of the category. If you used a listener, dump `$forum.demo_example_category_id` instead, and look for the category's ID.

## Undo the change

Remove the [class extension](./extend-a-class.md#undo-the-change) or [listener](./listen-to-a-code-event.md#undo-the-change) first, along with the line you added to the template. Then remove the column.

:::danger
Dropping the column deletes the data that your add-on stored in it, for every record. This can't be undone.
:::

Run the uninstall step in the board's root directory:

```bash
php cmd.php xf-addon:uninstall-step Demo/Example 1
```

## Related

- [Entity column types](../../reference/entity-column-types.md): every column type and its settings
- [The entity life cycle](../../concepts/data/entity-lifecycle.md): methods to extend when an entity is saved or deleted
- [Return entities from the REST API](../api-and-webhooks/return-api-results.md): include your column in API results
- [Set up IDE helpers](../development-tools/set-up-ide-helpers.md)
