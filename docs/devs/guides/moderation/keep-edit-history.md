---
title: Add an edit history handler
description: Keep earlier versions of your add-on's text, and let moderators compare them and go back to one.
type: how-to
covers:
  - extension-point:XF:edit-history-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Edit history keeps the earlier versions of a text each time someone edits it, so that moderators can [view and compare them](../../../manual/moderating/posts/edit-history.md) and [go back to one](../../../manual/moderating/posts/revert-an-edit.md). As an add-on developer, add an edit history handler when members can edit text in your add-on. XenForo stores the versions and supplies the pages. Your code saves the old text at each edit, and the handler says who can see it and how to restore it.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the primary key `item_id`, the title in `title`, the text in `message` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The entity has `canView()` and `canEdit()` methods, and implements `XF\Entity\LinkableInterface`, which gives XenForo the content's title and URL.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a form that edits an item.
- [Add a permission](../options-and-permissions/add-a-permission.md) for viewing the history, or reuse one. The examples use `editAny` in the permission group `demoExample`.

## Steps

### Save the old text at each edit

1. Add a column that counts edits, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('edit_count', 'int')->setDefault(0);
   });
   ```

   Then add it to the entity's `getStructure()` method. The history page shows only an error while the count is 0.

   ```php
   $structure->columns['edit_count'] = ['type' => self::UINT, 'forced' => true, 'default' => 0];
   ```

2. Edit the text through a [service](../data/create-a-service.md), so that every edit is recorded in the same way:

   ```php
   <?php

   namespace Demo\Example\Service\Item;

   use Demo\Example\Entity\Item;
   use XF\App;
   use XF\Repository\EditHistoryRepository;
   use XF\Service\AbstractService;
   use XF\Service\ValidateAndSavableTrait;

   class EditorService extends AbstractService
   {
       use ValidateAndSavableTrait;

       protected $item;
       protected $oldMessage = '';

       public function __construct(App $app, Item $item)
       {
           parent::__construct($app);
           $this->item = $item;
       }

       public function setTitle($title)
       {
           $this->item->title = $title;
       }

       public function setMessage($message)
       {
           $item = $this->item;
           $item->message = $message;

           if ($item->isChanged('message'))
           {
               $item->edit_count = $item->getExistingValue('edit_count') + 1;

               if ($this->app->options()->editHistory['enabled'])
               {
                   $this->oldMessage = $item->getExistingValue('message');
               }
           }
       }

       protected function _validate()
       {
           $this->item->preSave();
           return $this->item->getErrors();
       }

       protected function _save()
       {
           $db = $this->db();
           $db->beginTransaction();

           $this->item->save(true, false);

           if ($this->oldMessage !== '')
           {
               $this->repository(EditHistoryRepository::class)->insertEditHistory(
                   'demo_item',
                   $this->item,
                   \XF::visitor(),
                   $this->oldMessage,
                   $this->app->request()->getIp()
               );
           }

           $db->commit();

           return $this->item;
       }
   }
   ```

   XenForo doesn't check the **Enable edit history tracking and prune after** option (in **Setup > Options > Logging options**) when you insert a version, so your code must. An earlier version can't be empty, which is why the service skips one.

3. In the controller's edit action, here `ItemController::actionEdit()`, use the service in place of `$input` and `formAction()`:

   ```php
   $editor = $this->service(\Demo\Example\Service\Item\EditorService::class, $item);
   $editor->setTitle($this->filter('title', 'str'));
   $editor->setMessage($this->plugin(\XF\ControllerPlugin\EditorPlugin::class)->fromInput('message'));

   if (!$editor->validate($errors))
   {
       return $this->error($errors);
   }

   $editor->save();
   ```

4. Delete the history when an item is permanently deleted. Add this to the entity's `_postDelete()` method:

   ```php
   $this->db()->delete('xf_edit_history', 'content_type = ? AND content_id = ?', ['demo_item', $this->item_id]);
   ```

### Create the edit history handler

1. Create a class that extends `XF\EditHistory\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\EditHistory;

   use Demo\Example\Service\Item\EditorService;
   use XF\EditHistory\AbstractHandler;
   use XF\Entity\EditHistory;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       public function canViewHistory(Entity $content)
       {
           return $content->canView() && $content->canViewHistory();
       }

       public function canRevertContent(Entity $content)
       {
           return $content->canEdit();
       }

       public function getContentText(Entity $content)
       {
           return $content->message;
       }

       public function getBreadcrumbs(Entity $content)
       {
           return [
               ['value' => $content->title, 'href' => $content->getContentUrl()],
           ];
       }

       public function revertToVersion(Entity $content, EditHistory $history, ?EditHistory $previous = null)
       {
           $editor = \XF::app()->service(EditorService::class, $content);
           $editor->setMessage($history->old_text);

           return $editor->save();
       }

       public function getHtmlFormattedContent($text, ?Entity $content = null)
       {
           return \XF::app()->templater()->func('bb_code', [$text, 'demo_item', $content]);
       }
   }
   ```

   Going back to a version is itself an edit, so the text it replaces is saved too. If your content shows a "last edited" date, put the earlier date back here: `$previous` is the version before the one being restored.

2. Add the permission check to the entity:

   ```php
   public function canViewHistory(&$error = null)
   {
       return $this->app()->options()->editHistory['enabled']
           && \XF::visitor()->hasPermission('demoExample', 'editAny');
   }
   ```

3. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     edit_history_handler_class 'Demo\Example\EditHistory\ItemHandler'
   ```

### Link to the history

1. Add an action to the public controller that hands over to XenForo's own history page. Your handler checks the permission:

   ```php
   public function actionHistory(ParameterBag $params)
   {
       return $this->rerouteController(\XF\Pub\Controller\EditHistoryController::class, 'index', [
           'content_type' => 'demo_item',
           'content_id' => $params->item_id,
       ]);
   }
   ```

2. In the [template](../../../manual/concepts/styles-and-languages/templates.md) that shows the item, add the link:

   ```html
   <xf:if is="$item.edit_count AND $item.canViewHistory()">
       <a href="{{ link('demo-items/history', $item) }}">{{ phrase('history') }}</a>
   </xf:if>
   ```

## Check that it worked

1. As someone with your `editAny` permission, change the text of a test item and save it. A **History** link appears.
2. Select **History**. The page lists the earlier version, with its date and who made the edit.
3. Select **Compare versions**. The page shows what changed.
4. Go back, select **View** next to the earlier version, select the checkbox next to **Revert**, then select **Revert**. The item has its old text again, and the history has one more entry.

If there's no link, check that edit history is turned on in **Setup > Options > Logging options**. It's an [advanced option](../../../manual/running/system/admin-control-panel/show-advanced-options.md).

## Undo the change

Remove the link, the controller action and the `insertEditHistory()` call. Then delete the stored versions before you remove the handler. If any are left, using [**Revert message edits**](../../../manual/running/members/users/revert-a-members-message-edits.md) on a member who made one of those edits fails, because XenForo can't find a handler for it. Run this in an upgrade step of your Setup class:

```php
$this->db()->delete('xf_edit_history', 'content_type = ?', 'demo_item');
```

Last, delete the `edit_history_handler_class` field at **Development > Execution manipulation > Content types**, and the handler. When your add-on is uninstalled, `$this->uninstallContentTypeData(['demo_item'])` in your Setup class deletes the stored versions for you.

## Related

- [Add a change log handler](./log-changes.md): record changes to separate fields rather than to a text
- [Logging options](../../../manual/reference/options/logging.md): how long versions are kept
- [Add a report handler](./add-reports.md)
- [Create an entity](../data/create-an-entity.md)
