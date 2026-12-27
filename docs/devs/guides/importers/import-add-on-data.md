---
title: Import an add-on's data
description: Write an importer for an add-on's own content that runs after a forum has been imported.
type: how-to
covers:
  - extension-point:XF:addon-importer
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If the software you're importing from also has content that belongs in your add-on, such as a gallery or a directory, write a second importer for it. An administrator runs it after the forum import, and it uses that import's [log table](../../../manual/official-add-ons/importers/import-log-table.md), the record of old and new IDs, to match the content to the imported members. As an add-on developer, base it on the `AbstractAddOnImporter` class, which reads that log and keeps its own.

## Before you start

- Use a development board that you can restore, and [back it up](../../../manual/installing/back-up-and-move/back-up.md). An import can't be removed afterward.
- [Create an importer](./create-an-importer.md) for the forum, or use an official one, and run it. Note the log table's name, such as `import_log_oldforum_1`. The **Finalize import** page shows it as **Import log table**.
- Have an [entity](../data/create-an-entity.md) for each kind of content. The example uses `Demo\Example:Item` and `Demo\Example:Category` from that guide.
- [Write the rebuild job](../jobs-and-commands/add-a-rebuild-job.md), `Demo\Example\Job\CategoryItemCount`, which recounts the items in each category. The importer runs it at the end.
- To run the importer, you need to be an administrator with the **Import data** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

The example reads two more tables from Old Forum: `sections` (`id` and `name`) and `listings` (`id`, `section_id`, `member_id`, `member_name`, `title`, `body` and `posted`).

## Steps

### Write a data class for each entity

A data class writes one kind of content and names it in the log. Create `src/addons/Demo/Example/Import/Data/Item.php`:

```php
<?php

namespace Demo\Example\Import\Data;

use XF\Import\Data\AbstractEmulatedData;

/**
 * @mixin \Demo\Example\Entity\Item
 */
class Item extends AbstractEmulatedData
{
    public function getImportType()
    {
        return 'demo_item';
    }

    protected function getEntityShortName()
    {
        return 'Demo\Example:Item';
    }

    protected function preSave($oldId)
    {
        $this->forceNotEmpty('title', $oldId);
        $this->forceNotEmpty('message', $oldId);
    }
}
```

Create `Category.php` beside it in the same way, with the import type `demo_category` and the entity `Demo\Example:Category`.

- **The import type** can have up to 25 characters. Start all of yours with the same prefix, because the importer uses it to tell your content from the forum's.
- **`forceNotEmpty()`** puts placeholder text, such as `[No title]`, in an empty field.

`AbstractEmulatedData` uses the entity's columns but writes straight to the database. The entity's own `_preSave()` and `_postSave()` methods and its [behaviors](../data/create-a-behavior.md) don't run. If other rows must be written with the item, add a `postSave($oldId, $newId)` method to the data class. If the entity's own code has to run, extend `AbstractEntityData` instead, which saves a real entity.

### Write the importer

Create `src/addons/Demo/Example/Import/Importer/OldForumListings.php`:

```php
<?php

namespace Demo\Example\Import\Importer;

use Demo\Example\Import\Data\Category;
use Demo\Example\Import\Data\Item;
use XF\Db\Exception;
use XF\Db\Mysqli\Adapter;
use XF\Import\Importer\AbstractAddOnImporter;
use XF\Import\Log;
use XF\Import\StepState;
use XF\Timer;

class OldForumListings extends AbstractAddOnImporter
{
    public static function getListInfo()
    {
        return [
            'target' => 'Demo Example',
            'source' => 'Old Forum 1.x listings',
        ];
    }

    protected function isForumType($importType)
    {
        return strpos($importType, 'demo_') !== 0;
    }

    protected function getBaseConfigDefault()
    {
        return [
            'db' => [
                'host' => '',
                'username' => '',
                'password' => '',
                'dbname' => '',
                'port' => 3306,
            ],
            'forum_import_log' => '',
        ];
    }

    public function renderBaseConfigOptions(array $vars)
    {
        return $this->app->templater()->renderTemplate('admin:demo_example_import_config_listings', $vars);
    }

    public function validateBaseConfig(array &$baseConfig, array &$errors)
    {
        $config = array_replace_recursive($this->getBaseConfigDefault(), $baseConfig);

        try
        {
            $db = new Adapter($config['db'], true);
            $db->fetchOne('SELECT id FROM listings LIMIT 1');
        }
        catch (Exception $e)
        {
            $errors[] = \XF::phrase('source_database_connection_details_not_correct_x', [
                'message' => $e->getMessage(),
            ]);
        }

        $forumLog = new Log($this->db(), $config['forum_import_log']);
        if (!$forumLog->isValidTable())
        {
            $errors[] = \XF::phrase('forum_import_log_cannot_be_found');
        }

        return !$errors;
    }

    protected function doInitializeSource()
    {
        $this->sourceDb = new Adapter($this->baseConfig['db'], true);
        $this->forumLog = new Log($this->db(), $this->baseConfig['forum_import_log']);
    }

    protected function getStepConfigDefault()
    {
        return [];
    }

    public function renderStepConfigOptions(array $vars)
    {
        return '';
    }

    public function validateStepConfig(array $steps, array &$stepConfig, array &$errors)
    {
        return true;
    }

    public function canRetainIds()
    {
        return !$this->db()->fetchOne('SELECT category_id FROM demo_category LIMIT 1')
            && !$this->db()->fetchOne('SELECT item_id FROM demo_item LIMIT 1');
    }

    public function resetDataForRetainIds()
    {
    }

    public function getFinalizeJobs(array $stepsRun)
    {
        return [\Demo\Example\Job\CategoryItemCount::class];
    }

    public function getSteps()
    {
        return [
            'categories' => [
                'title' => \XF::phrase('categories'),
            ],
            'items' => [
                'title' => \XF::phrase('demo_example_items'),
                'depends' => ['categories'],
            ],
        ];
    }

    public function stepCategories(StepState $state)
    {
        $sections = $this->sourceDb->fetchPairs('SELECT id, name FROM sections ORDER BY id');
        foreach ($sections AS $oldId => $name)
        {
            $import = $this->newHandler(Category::class);
            $import->title = $name;

            if ($import->save($oldId))
            {
                $state->imported++;
            }
        }

        return $state->complete();
    }

    public function getStepEndItems()
    {
        return $this->sourceDb->fetchOne('SELECT MAX(id) FROM listings') ?: 0;
    }

    public function stepItems(StepState $state, array $stepConfig, $maxTime)
    {
        $timer = new Timer($maxTime);

        $listings = $this->sourceDb->fetchAllKeyed('
            SELECT *
            FROM listings
            WHERE id > ? AND id <= ?
            ORDER BY id
            LIMIT 500
        ', 'id', [$state->startAfter, $state->end]);
        if (!$listings)
        {
            return $state->complete();
        }

        $this->lookup('user', array_column($listings, 'member_id'));
        $this->lookup('demo_category', array_column($listings, 'section_id'));

        foreach ($listings AS $oldId => $listing)
        {
            $state->startAfter = $oldId;

            $categoryId = $this->lookupId('demo_category', $listing['section_id']);
            if ($categoryId)
            {
                $import = $this->newHandler(Item::class);
                $import->category_id = $categoryId;
                $import->user_id = $this->lookupId('user', $listing['member_id'], 0);
                $import->username = $listing['member_name'];
                $import->title = $listing['title'];
                $import->message = $listing['body'];
                $import->item_date = $listing['posted'];

                if ($import->save($oldId))
                {
                    $state->imported++;
                }
            }

            if ($timer->limitExceeded())
            {
                break;
            }
        }

        return $state->resumeIfNeeded();
    }
}
```

[Create an importer](./create-an-importer.md) explains the methods that both importers have. These are different:

- **`isForumType()`** decides where `lookup()`, `lookupId()` and `typeMap()` search. Return `true` for types the forum import logged, such as `user`, and `false` for your own. `typeMap()` returns every old and new ID of one type.
- **`doInitializeSource()`** must set `$forumLog`, or looking up a member fails. Look up IDs in the importer, as here, and not in a data class, which can only see the log of the import that's running.
- **`canRetainIds()`** returns `true` if the old IDs can't clash with anything your add-on already has. Use `resetDataForRetainIds()` to delete anything your add-on creates when it's installed, such as a first category.
- **`getFinalizeJobs()`** lists the jobs that repair what the import skipped. Here, it's the [rebuild job](../jobs-and-commands/add-a-rebuild-job.md) that recounts `item_count` for each category. Return `[]` if there's nothing to rebuild.

If the source is another XenForo board, add `use \XF\Import\Importer\XenForoSourceTrait;` to the class, and remove `getBaseConfigDefault()`, `renderBaseConfigOptions()` and `validateBaseConfig()`. The trait supplies the connection form and its checks, and asks for the forum log when `requiresForumImportLog()` returns `true`. You write `validateVersion()`, which checks that the source has a version of your add-on that you support.

### Add the form, phrase and listener

1. [Create an admin template](../templates/add-a-template.md) named `demo_example_import_config_listings`, with the database fields and a field for the forum's log table:

   ```html
   <xf:macro id="import_config_macros::db_host" />
   <xf:macro id="import_config_macros::db_port" />
   <xf:macro id="import_config_macros::db_username" />
   <xf:macro id="import_config_macros::db_password" />
   <xf:macro id="import_config_macros::db_dbname" />

   <xf:textboxrow name="config[forum_import_log]"
       label="{{ phrase('forum_import_log') }}"
       explain="{{ phrase('you_must_provide_name_of_forum_import_log') }}" />
   ```

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_items`, which names the step.

3. If your add-on doesn't have an `import_importer_classes` listener yet, add the one in [Create an importer](./create-an-importer.md#register-the-importer). It finds this class too.

## Check that it worked

1. Go to **Tools > Data maintenance > Import data**, and select **Old Forum 1.x listings**.
2. Enter the connection details, and the forum import's log table in **Forum import log**.
3. [Run the import](../../../manual/official-add-ons/importers/run-an-import.md).
4. [Finalize the import](../../../manual/official-add-ons/importers/finalize-an-import.md).
5. Look at the `demo_item` table. Each `user_id` is the new ID of the member who posted the listing, or `0` if that member wasn't imported.

## Undo the change

[Restore the backup](../../../manual/installing/back-up-and-move/restore.md) to remove imported data. To remove the importer, delete its class, the data classes, the template and the phrase.

## Related

- [The import system](../../concepts/systems/import-system.md): how an import runs
- [Finalize an import](../../../manual/official-add-ons/importers/finalize-an-import.md): what an administrator does at the end
