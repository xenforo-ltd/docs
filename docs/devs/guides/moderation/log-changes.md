---
title: Add a change log handler
description: Record the old and new value of each field that changes on your add-on's content, and show the record to administrators.
type: how-to
covers:
  - extension-point:XF:change-log-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

The change log records each field that changes on a piece of content: the old value, the new value, when it changed and who changed it. XenForo uses it for members' accounts, in the [user change log](../../../manual/running/system/logs-and-maintenance/view-the-user-change-log.md). As an add-on developer, use it when administrators need to know who changed a setting or a detail. To keep versions of a long text, [add an edit history handler](./keep-edit-history.md) instead.

The `ChangeLoggable` [behavior](../../concepts/data/entity-behaviors.md) records the changes when an entity is saved, and your handler turns the stored values into something readable. XenForo has no page that shows the changes to your content, so you add one.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item` and the primary key `item_id`. The entity also has the columns `title` and `category_id` (the ID of a `Demo\Example:Category`, which has a `title`), and a column that you add to show how a yes or no value is logged: `is_active`, a `BOOL`.
- [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md) where administrators manage the content. The examples use the admin route `demo-items`.

## Steps

### Create the change log handler

Create and register the handler before you add the behavior. With the behavior and no handler, saving a changed item fails.

1. Create a class that extends `XF\ChangeLog\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\ChangeLog;

   use Demo\Example\Entity\Category;
   use XF\ChangeLog\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       protected function getLabelMap()
       {
           return [
               'title' => 'title',
               'category_id' => 'category',
               'is_active' => 'demo_example_active',
           ];
       }

       protected function getFormatterMap()
       {
           return [
               'category_id' => 'formatCategory',
               'is_active' => 'formatYesNo',
           ];
       }

       protected function formatCategory($value)
       {
           $category = \XF::em()->find(Category::class, (int) $value);
           return $category ? $category->title : $value;
       }
   }
   ```

   - `getLabelMap()` gives the name of the [phrase](../templates/add-a-phrase.md) for each column. `title` and `category` are XenForo's own phrases. Add `demo_example_active` yourself, such as "Active".
   - `getFormatterMap()` names the method that formats a column's values. The parent class has `formatYesNo`, `formatDate` and `formatDateTime`. A column that isn't listed shows its stored value.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     change_log_handler_class 'Demo\Example\ChangeLog\ItemHandler'
   ```

### Record the changes

1. In the entity's `getStructure()` method, check that `$structure->contentType` is `demo_item`, then add the behavior:

   ```php
   $structure->behaviors['XF:ChangeLoggable'] = [];
   ```

2. Turn logging off for columns that change without anyone editing them, such as counters:

   ```php
   $structure->columns['view_count'] = ['type' => self::UINT, 'default' => 0, 'changeLog' => false];
   ```

   To log only the columns you choose, set `'optIn' => true` in the behavior's settings, and `'changeLog' => true` on each of those columns.

The behavior logs updates, not the creation of an item. It logs numbers, text, true or false values and simple lists. For a column of another type, such as `JSON_ARRAY`, return the change from the entity:

```php
public function getChangeLogEntries()
{
    $changes = [];

    if ($this->isChanged('settings'))
    {
        $changes['settings'] = [
            json_encode($this->getExistingValue('settings')),
            json_encode($this->settings),
        ];
    }

    return $changes;
}
```

For a column that holds [custom fields](../content/add-custom-fields.md), set `'changeLog' => 'customFields'` instead. Each field is logged separately, as `custom_fields:<field-id>` if the column is called `custom_fields`.

To save an entity without logging, turn the behavior off for the next save. Do this in any upgrade step that saves items, because XenForo imports the handler only after the steps have run.

```php
$item->getBehavior('XF:ChangeLoggable')->setOption('enabled', false);
$item->save();
```

### Show the changes

1. Add an action to your admin controller:

   ```php
   public function actionChangeLog(ParameterBag $params)
   {
       $item = $this->assertRecordExists(\Demo\Example\Entity\Item::class, $params->item_id);

       $page = $this->filterPage();
       $perPage = 20;

       $changeRepo = $this->repository(\XF\Repository\ChangeLogRepository::class);
       $changeFinder = $changeRepo->findChangeLogsByContent('demo_item', $item->item_id)
           ->limitByPage($page, $perPage);

       $changes = $changeFinder->fetch();
       $changeRepo->addDataToLogs($changes);

       $viewParams = [
           'item' => $item,
           'changesGrouped' => $changeRepo->groupChangeLogs($changes),
           'page' => $page,
           'perPage' => $perPage,
           'total' => $changeFinder->total(),
       ];
       return $this->view('Demo\Example:Item\ChangeLog', 'demo_example_item_change_log', $viewParams);
   }
   ```

   `addDataToLogs()` runs the values through your handler, and `groupChangeLogs()` puts the fields that were changed together in one group.

2. [Add the admin template](../templates/add-a-template.md) `demo_example_item_change_log`:

   ```html
   <xf:title>{$item.title}</xf:title>

   <xf:if is="$changesGrouped">
       <div class="block">
           <div class="block-container">
               <div class="block-body">
                   <xf:datalist>
                       <xf:datarow rowtype="header">
                           <xf:cell>{{ phrase('field_name') }}</xf:cell>
                           <xf:cell>{{ phrase('old_value') }}</xf:cell>
                           <xf:cell>{{ phrase('new_value') }}</xf:cell>
                       </xf:datarow>
                       <xf:foreach loop="$changesGrouped" value="$group">
                           <xf:datarow rowtype="subsection">
                               <xf:cell colspan="3">
                                   <xf:username user="$group.editUser" />
                                   <xf:date time="{$group.date}" />
                               </xf:cell>
                           </xf:datarow>
                           <xf:foreach loop="$group.changes" value="$change">
                               <xf:datarow>
                                   <xf:cell>{$change.label}</xf:cell>
                                   <xf:cell>{$change.old}</xf:cell>
                                   <xf:cell>{$change.new}</xf:cell>
                               </xf:datarow>
                           </xf:foreach>
                       </xf:foreach>
                   </xf:datalist>
               </div>
           </div>
           <xf:pagenav page="{$page}" perpage="{$perPage}" total="{$total}"
               link="demo-items/change-log" data="{$item}"
               wrapperclass="block-outer block-outer--after" />
       </div>
   <xf:else />
       <div class="blockMessage">{{ phrase('no_changes_have_been_logged') }}</div>
   </xf:if>
   ```

3. Link to `demo-items/change-log` from the page where administrators edit the item.

Entries are deleted after the number of days in the [**Change log length**](../../../manual/reference/options/logging.md) option. To keep a column's entries for good, override `getProtectedFields()` in the handler and return the column with the value `true`, such as `['category_id' => true]`.

## Check that it worked

1. Edit a test item, change its title and category, and save it.
2. Open its change log. Both changes are in one group, with your name and the date, and the category shows its title rather than its ID.

## Undo the change

Remove the behavior first, because it needs the handler. Then delete the entries in an upgrade step of your Setup class:

```php
$this->db()->delete('xf_change_log', 'content_type = ?', 'demo_item');
```

Last, delete the `change_log_handler_class` field at **Development > Execution manipulation > Content types**, the handler, the controller action and the template. When your add-on is uninstalled, `$this->uninstallContentTypeData(['demo_item'])` in your [Setup class](../add-ons/write-a-setup-class.md) deletes the entries for you.

## Related

- [Entity behaviors](../../concepts/data/entity-behaviors.md)
- [Add a moderator log handler](./log-moderator-actions.md): record what moderators do, rather than which fields changed
- [Handle user renames and deletions](../extending/handle-user-changes.md)
- [Logs](../../../manual/concepts/system/logs.md): the logs that administrators can see
