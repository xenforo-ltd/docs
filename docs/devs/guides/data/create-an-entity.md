---
title: Create an entity
description: Define an entity class with its table, primary key, columns, relations, getters, behaviors and options.
type: how-to
covers:
  - extension-point:XF:entity
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An [entity](../../concepts/data/entities-finders-repositories.md) is a PHP object that represents one row of a database table. Its class describes the table, and XenForo uses that description to validate, save, load and delete rows. As an add-on developer, create one entity for each table your [add-on](../../../manual/concepts/board/add-ons.md) adds.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an add-on](../add-ons/create-an-add-on.md), and make sure it's installed. The examples use the add-on ID `Demo/Example`.

## Steps

### Create the class and its table

Run the commands in the board's root directory, where `cmd.php` is.

1. Generate the entity. With `--all`, you also get an empty [finder](./create-a-finder.md) and [repository](./create-a-repository.md):

   ```bash
   php cmd.php xf-make:entity Demo/Example:Item --table=demo_item --all
   ```

   The classes are written to the `Entity`, `Finder` and `Repository` folders of your add-on.

2. Open `Entity/Item.php` and replace the generated class with your own. This one has eight columns:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Entity;

   use XF\Mvc\Entity\Entity;
   use XF\Mvc\Entity\Structure;

   class Item extends Entity
   {
       public function getIsRecent(): bool
       {
           return $this->item_date > \XF::$time - 7 * 86400;
       }

       public static function getStructure(Structure $structure): Structure
       {
           $structure->table = 'demo_item';
           $structure->shortName = 'Demo\Example:Item';
           $structure->primaryKey = 'item_id';
           $structure->columns = [
               'item_id' => ['type' => self::UINT, 'autoIncrement' => true, 'nullable' => true],
               'category_id' => ['type' => self::UINT, 'required' => true],
               'user_id' => ['type' => self::UINT, 'required' => true],
               'username' => ['type' => self::STR, 'maxLength' => 50, 'required' => 'please_enter_valid_name'],
               'title' => ['type' => self::STR, 'maxLength' => 100, 'required' => 'please_enter_valid_title'],
               'message' => ['type' => self::STR, 'required' => 'please_enter_valid_message'],
               'item_state' => ['type' => self::STR, 'default' => 'visible',
                   'allowedValues' => ['visible', 'moderated', 'deleted'],
               ],
               'item_date' => ['type' => self::UINT, 'default' => \XF::$time],
           ];
           $structure->getters = [
               'is_recent' => false,
           ];
           $structure->relations = [
               'Category' => [
                   'entity' => 'Demo\Example:Category',
                   'type' => self::TO_ONE,
                   'conditions' => 'category_id',
                   'primary' => true,
               ],
               'User' => [
                   'entity' => 'XF:User',
                   'type' => self::TO_ONE,
                   'conditions' => 'user_id',
                   'primary' => true,
               ],
           ];

           return $structure;
       }
   }
   ```

   `username` keeps the author's name for when their account is deleted. `item_state` lets you [hold items for approval](../moderation/add-an-approval-queue-handler.md) or [soft-delete](../moderation/soft-delete-content.md) them later.

3. Print the code that creates a matching table. `'Demo\Example:Item'` is the entity's [short name](../../concepts/architecture/class-names.md):

   ```bash
   php cmd.php xf-dev:generate-schema-entity 'Demo\Example:Item'
   ```

   ```php
   $this->createTable('demo_item', function (\XF\Db\Schema\Create $table)
   {
       $table->addColumn('item_id', 'int')->autoIncrement();
       $table->addColumn('category_id', 'int');
       $table->addColumn('user_id', 'int');
       $table->addColumn('username', 'varchar', 50);
       $table->addColumn('title', 'varchar', 100);
       $table->addColumn('message', 'text');
       $table->addColumn('item_state', 'enum')->values(['visible', 'moderated', 'deleted']);
       $table->addColumn('item_date', 'int')->setDefault(0);
   });
   ```

4. Put that code in an install step of your Setup class, give `message` a larger type, add indexes for the columns you search by, and run the step. [Create and alter database tables](../add-ons/create-database-tables.md) has the finished step for this table.

5. Write a doc comment that lists the entity's properties, so that your editor can complete them. This replaces the comment above the class:

   ```bash
   php cmd.php xf-dev:entity-class-properties 'Demo\Example:Item'
   ```

6. Repeat these steps for `Demo\Example:Category`, with the table `demo_category`. The other guides use it with three columns: `category_id`, `title` (the same as the item's) and `item_count` (`['type' => self::UINT, 'default' => 0]`). [Write a Setup class](../add-ons/write-a-setup-class.md#add-install-steps) has the install step for its table.

The other guides build on these two entities. When one shows an entity's columns, relations or methods, add them to the class you have here, and leave the rest of it in place.

### Define the columns

Every column needs a `type`: see [Entity column types](../../reference/entity-column-types.md). These are the optional settings you'll use most. [Entity structure settings](../../reference/entity-structure-settings.md) has the full list, with those for relations and getters:

| Setting | What it does |
| --- | --- |
| `autoIncrement` | The database assigns the value. Add `'nullable' => true`, because the value is `null` until the first save. |
| `default` | The value for a new row when you don't set one. |
| `nullable` | Allows `null`. |
| `required` | Rejects a missing value, `''`, `[]` and, unless the column is `nullable`, `null`. It accepts `0`. Use `true`, or the name of a [phrase](../templates/add-a-phrase.md) to show as the error. |
| `maxLength`, `min`, `max` | Limits on the length of a string or the size of a number. |
| `allowedValues` | The only values accepted. |
| `match` | A pattern the string must match, such as `self::MATCH_ALPHANUMERIC`, `self::MATCH_URL` or `self::MATCH_EMAIL`. |
| `unique` | Rejects a value that another row has. Use `true`, or the name of a phrase. |
| `forced` | Changes a value that breaks a length or size limit to fit, instead of rejecting it. |
| `writeOnce`, `readOnly` | Stops code from changing the value after the first save, or from setting it at all, unless it passes the `forceSet` option to `set()`. |

For a rule these settings can't express, add a method named after the column, such as `verifyTitle(&$value)`. Return `true` to accept the value. To reject it, call `$this->error()` with a phrase and the column's name, and return `false`.

### Add relations, getters, behaviors and options

Each of these is another property of `$structure`:

- **`relations`** link to other entities, so that `$item->User` returns the member. `type` is `self::TO_ONE` or `self::TO_MANY`. `conditions` is the column that both tables share, or a list such as `[['item_id', '=', '$parent_id']]`, where `$` marks a column of this entity. Set `primary` to `true` when the conditions match the other entity's primary key, so that XenForo can reuse an entity it has already loaded. For a `TO_MANY` relation, `key` names the column that indexes the result, and `order` sorts it. With `'cascadeDelete' => true`, deleting this entity deletes the related ones too.
- **`getters`** are properties that a method works out. `$item->is_recent` calls `getIsRecent()`. Set the value to `true` to keep the first result for as long as the entity is loaded, or `false` to call the method each time. If a getter has the same name as a column, add an underscore (`$item->title_`) to read the stored value.
- **`behaviors`** attach reusable save and delete logic, as in `['XF:Indexable' => ['checkForUpdates' => ['title']]]`. Many of XenForo's own behaviors also need `$structure->contentType`, your [content type](../content/register-a-content-type.md). See [Entity behaviors](../../concepts/data/entity-behaviors.md).
- **`options`** are switches that calling code can change on one entity object, with their defaults, as in `['log_changes' => true]`. Read one with `$this->getOption('log_changes')`, and change it with `$item->setOption('log_changes', false)`.

To run code when a row is saved or deleted, add `_preSave()`, `_postSave()`, `_preDelete()` or `_postDelete()`. See [The entity life cycle](../../concepts/data/entity-lifecycle.md).

### Create, change and delete rows

```php
use Demo\Example\Entity\Item;
use XF\Entity\User;

$author = \XF::em()->find(User::class, 1);

$item = \XF::em()->create(Item::class);
$item->category_id = 1;
$item->user_id = $author->user_id;
$item->username = $author->username;
$item->title = 'My first item';
$item->message = 'This is my first item.';
$item->save();

$item = \XF::em()->find(Item::class, $item->item_id); // null if there's no such row
$item->title = 'A better title';
$item->save();

$item->delete();
```

If a value isn't valid, `save()` throws an `XF\PrintableException`, and nothing is saved. In a controller, XenForo shows its messages to the visitor. To handle them yourself, call `$item->save(false)`, which returns `false`, and then `$item->getErrors()`.

## Check that it worked

Run that example, up to and including the first `$item->save();`, from code in your add-on, such as a [CLI command](../jobs-and-commands/add-a-cli-command.md), and look at the `demo_item` table in your database. It has a new row, with `item_state` and `item_date` filled in from their defaults. Set `title` to an empty string and run it again: the save fails with "Please enter a valid title."

## Undo the change

Remove the code that uses the entity, then delete the class with its finder and repository. Your Setup class also needs an uninstall step that drops the table: see [Create and alter database tables](../add-ons/create-database-tables.md).

:::danger
Dropping the table permanently deletes every row in it. This can't be undone.
:::

Then drop the table.

## Related

- [Build pages for your content](../controllers-and-routes/build-content-pages.md): show, post and edit the items
- [Create a finder](./create-a-finder.md): query your entities
- [Extend an entity](../extending/extend-an-entity.md): add columns or relations to an entity you didn't create
- [xf-make commands](../../reference/commands/xf-make.md)
