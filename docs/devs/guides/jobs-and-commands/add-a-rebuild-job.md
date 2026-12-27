---
title: Add a rebuild job
description: Write a rebuild job based on `AbstractRebuildJob` and list it on the control panel's Rebuild caches page.
type: how-to
covers:
  - extension-point:XF:rebuild-job
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A rebuild job goes through every record of one kind and works out its stored data again, such as the number of items in each category. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, add one when your add-on stores figures that can become wrong, for example after an import. Administrators start it from the [**Rebuild caches**](../../../manual/running/system/logs-and-maintenance/rebuild-caches.md) page.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an entity](../data/create-an-entity.md). The example uses `Demo\Example:Item`, and `Demo\Example:Category` with its `item_count` column.
- To test the job, you need the **Rebuild caches** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Write the job

XenForo's `AbstractRebuildJob` class handles the batches, the time limit and the **Cancel** button. You write three methods. Create `Job/CategoryItemCount.php` in your add-on:

```php
<?php

namespace Demo\Example\Job;

use Demo\Example\Entity\Category;
use Demo\Example\Finder\ItemFinder;
use XF\Job\AbstractRebuildJob;

class CategoryItemCount extends AbstractRebuildJob
{
    protected function getNextIds($start, $batch)
    {
        $db = $this->app->db();

        return $db->fetchAllColumn($db->limit(
            'SELECT category_id
                FROM demo_category
                WHERE category_id > ?
                ORDER BY category_id',
            $batch
        ), $start);
    }

    protected function rebuildById($id)
    {
        $category = $this->app->em()->find(Category::class, $id);
        if (!$category)
        {
            return;
        }

        $category->item_count = $this->app->finder(ItemFinder::class)
            ->where('category_id', $id)
            ->where('item_state', 'visible')
            ->total();
        $category->save();
    }

    protected function getStatusType()
    {
        return \XF::phrase('demo_example_categories');
    }
}
```

- **`getNextIds()`** returns the next IDs after `$start`, in ascending order. The job ends when it returns none.
- **`rebuildById()`** corrects one record.
- **`getStatusType()`** returns the name of what's being rebuilt. The administrator sees it with the last ID, as in "Rebuilding... Categories (250)".

### List it on the Rebuild caches page

1. Create an admin template. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:template Demo/Example:admin:demo_example_tools_rebuild
   ```

2. Put this in the new file, `_output/templates/admin/demo_example_tools_rebuild.html`:

   ```html
   <xf:macro id="tools_rebuild::rebuild_job"
       arg-header="{{ phrase('demo_example_rebuild_category_item_counts') }}"
       arg-job="Demo\Example:CategoryItemCount" />
   ```

   `arg-job` is your add-on ID with a backslash, a colon and the name of the job class.

3. Add the template to the end of the page with a [template modification](../templates/modify-a-template.md):

   ```bash
   php cmd.php xf-make:template-modification Demo/Example:demo_example_tools_rebuild \
     --type=admin --template=tools_rebuild \
     --description="Add rebuild jobs to the Rebuild caches page" \
     --find='<!--[XF:rebuild_bottom]-->' \
     --replace='$0 <xf:include template="demo_example_tools_rebuild" />'
   ```

4. [Add the phrases](../templates/add-a-phrase.md) `demo_example_categories` ("Categories") and `demo_example_rebuild_category_item_counts` ("Rebuild category item counts").

For another rebuild job, add another macro to your template.

### Offer an option

This part is optional. To let the administrator choose how the job runs, pass form fields in the macro's `arg-body` argument. Name each one `options[<name>]`:

```html
<xf:set var="$countBody">
    <xf:checkboxrow>
        <xf:option name="options[include_moderated]" value="1"
            label="{{ phrase('demo_example_count_moderated_items') }}" />
    </xf:checkboxrow>
</xf:set>
<xf:macro id="tools_rebuild::rebuild_job"
    arg-header="{{ phrase('demo_example_rebuild_category_item_counts') }}"
    arg-body="{$countBody}"
    arg-job="Demo\Example:CategoryItemCount" />
```

[Add the phrase](../templates/add-a-phrase.md) for the label. Give the option a default in the job, then read it as `$this->data['include_moderated']`:

```php
protected $defaultData = [
    'include_moderated' => false,
];
```

### Add a command for it

This part is optional. A command suits large boards better, because no browser page has to stay open. XenForo Cloud has no command line, so keep the button too. Create `Cli/Command/Rebuild/RebuildCategoryItemCounts.php`:

```php
<?php

namespace Demo\Example\Cli\Command\Rebuild;

use Demo\Example\Job\CategoryItemCount;
use XF\Cli\Command\Rebuild\AbstractRebuildCommand;

class RebuildCategoryItemCounts extends AbstractRebuildCommand
{
    protected function getRebuildName()
    {
        return 'demo-example-category-item-counts';
    }

    protected function getRebuildDescription()
    {
        return 'Rebuilds the number of items in each category.';
    }

    protected function getRebuildClass()
    {
        return CategoryItemCount::class;
    }
}
```

XenForo adds the `xf-rebuild:` prefix, and the `--batch` and `--resume` options. If the job has options of its own, add each one in a `configureOptions()` method, with the same name as in the job's data. [Add a CLI command](./add-a-cli-command.md) shows how to define them.

## Check that it worked

1. In your database, set `item_count` to a wrong number for one category.

2. Go to **Tools > Data maintenance > Rebuild caches**. Your section is at the bottom of the page.

3. In your section, select **Rebuild now**. When it finishes, you see "Cache rebuilt successfully.", and the number in the database is correct.

4. If you added the command, set a wrong number again, then run:

   ```bash
   php cmd.php xf-rebuild:demo-example-category-item-counts
   ```

If you see "This cache could not be rebuilt.", check the class name in `arg-job`.

## Undo the change

Delete the [template modification](../templates/modify-a-template.md), then the [template](../templates/add-a-template.md), the [phrases](../templates/add-a-phrase.md), the command and the job class.

## Related

- [Create a job](./create-a-job.md): how jobs run, and how to start this one from your own code
- [xf-rebuild commands](../../../manual/reference/commands/xf-rebuild.md): XenForo's own rebuild commands
- [Create an entity behavior](../data/create-a-behavior.md): keep a count correct as items change
