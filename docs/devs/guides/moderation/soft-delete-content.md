---
title: Soft-delete and restore your content
description: Hide content with a soft delete that records who deleted it and why, and let moderators restore it.
type: how-to
covers:
  - extension-point:XF:soft-delete
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [soft deletion](../../../manual/concepts/content/soft-and-permanent-deletion.md) hides content without erasing it, so that a moderator can restore it later. As an add-on developer, add it when members or moderators can delete your content. XenForo stores who deleted an item, when and why, and supplies the form fields and the restore page. Your [entity](../../concepts/data/entities-finders-repositories.md) keeps the state and decides who can see and change it.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the primary key `item_id`, the title in `title` and the public [route](../../concepts/architecture/routing.md) `demo-items`.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md). This guide continues from the `canView()` method, the finder, the controller and the templates there.
- [Add the permissions](../options-and-permissions/add-a-permission.md). The examples use `viewDeleted`, `deleteAny`, `hardDeleteAny` and `undelete` in the permission group `demoExample`.

## Steps

### Store the state

1. The example `Item` already has the column `item_state`, so skip this step if you're using it. If your own entity has no state yet, add the column in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('item_state', 'enum')->values(['visible', 'moderated', 'deleted'])->setDefault('visible');
   });
   ```

   Then describe it in the entity's `getStructure()` method:

   ```php
   $structure->columns['item_state'] = [
       'type' => self::STR,
       'default' => 'visible',
       'allowedValues' => ['visible', 'moderated', 'deleted'],
   ];
   ```

   The [approval queue](./add-an-approval-queue-handler.md) uses the same column, with the value `moderated`.

2. In `getStructure()`, add a relation to the deletion log, where XenForo keeps the details of each soft deletion:

   ```php
   $structure->relations['DeletionLog'] = [
       'entity' => 'XF:DeletionLog',
       'type' => self::TO_ONE,
       'conditions' => [
           ['content_type', '=', 'demo_item'],
           ['content_id', '=', '$item_id'],
       ],
       'primary' => true,
   ];
   ```

3. If the entity uses a [behavior](../../concepts/data/entity-behaviors.md) with a `stateField` setting, such as `XF:Reactable`, set it to `item_state`.

### Delete and restore in the entity

1. Add a `softDelete()` method. It returns `false` if the item is already deleted:

   ```php
   public function softDelete($reason = '', ?\XF\Entity\User $byUser = null)
   {
       if ($this->item_state == 'deleted')
       {
           return false;
       }

       $this->item_state = 'deleted';

       $deletionLog = $this->getRelationOrDefault('DeletionLog');
       $deletionLog->setFromUser($byUser ?: \XF::visitor());
       $deletionLog->delete_reason = $reason;

       $this->save();

       return true;
   }
   ```

   `getRelationOrDefault()` creates the log entry if there isn't one, and saves it together with the item. A reason can have up to 100 characters.

2. Keep the deletion log in step with the state, whichever code changes it. If the entity already has these methods, add the code to them:

   ```php
   protected function _postSave()
   {
       $deletionChange = $this->isStateChanged('item_state', 'deleted');

       if ($deletionChange == 'enter' && !$this->DeletionLog)
       {
           $deletionLog = $this->getRelationOrDefault('DeletionLog', false);
           $deletionLog->setFromVisitor();
           $deletionLog->save();
       }
       else if ($deletionChange == 'leave' && $this->DeletionLog)
       {
           $this->DeletionLog->delete();
       }
   }

   protected function _postDelete()
   {
       if ($this->item_state == 'deleted' && $this->DeletionLog)
       {
           $this->DeletionLog->delete();
       }
   }
   ```

   If you keep counts of visible items, update them in `_postSave()` too: `isStateChanged('item_state', 'visible')` returns `enter` when an item appears and `leave` when it's hidden.

3. Add the permission checks:

   ```php
   public function canDelete($type = 'soft', &$error = null)
   {
       $visitor = \XF::visitor();

       if ($type != 'soft' && !$visitor->hasPermission('demoExample', 'hardDeleteAny'))
       {
           return false;
       }

       return $visitor->hasPermission('demoExample', 'deleteAny');
   }

   public function canUndelete(&$error = null)
   {
       return \XF::visitor()->hasPermission('demoExample', 'undelete');
   }
   ```

   The [`canView()` method of the example](../controllers-and-routes/build-content-pages.md#decide-who-can-see-and-edit-an-item) already hides a deleted item from anyone without the `viewDeleted` permission. If yours doesn't, add that check.

### Hide deleted items from lists

`canView()` protects one item. For lists, call [`applyVisibilityChecks()`](../controllers-and-routes/build-content-pages.md#leave-hidden-items-out-of-lists) on the [finder](../data/create-a-finder.md) wherever you list items for visitors. In that method, also load the deletion log for those who can see deleted items:

```php
if ($visitor->hasPermission('demoExample', 'viewDeleted'))
{
    $states[] = 'deleted';
    $this->with('DeletionLog');
}
```

### Add the delete and restore pages

1. Add two actions to the public `ItemController`:

   ```php
   public function actionDelete(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);
       if (!$item->canDelete('soft', $error))
       {
           return $this->noPermission($error);
       }

       if ($this->isPost())
       {
           $type = $this->filter('hard_delete', 'bool') ? 'hard' : 'soft';
           if (!$item->canDelete($type, $error))
           {
               return $this->noPermission($error);
           }

           if ($type == 'soft')
           {
               $item->softDelete($this->filter('reason', 'str'));
           }
           else
           {
               $item->delete();
           }

           return $this->redirect($this->buildLink('demo-items'));
       }

       return $this->view('Demo\Example:Item\Delete', 'demo_example_item_delete', ['item' => $item]);
   }

   public function actionUndelete(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\UndeletePlugin::class)->actionUndelete(
           $item,
           $this->buildLink('demo-items/undelete', $item),
           $this->buildLink('demo-items', $item),
           $item->title,
           'item_state'
       );
   }
   ```

   The undelete plugin calls your `canUndelete()` method and asks for confirmation.

2. [Add the public template](../templates/add-a-template.md) `demo_example_item_delete`. The [macro](../../../manual/concepts/styles-and-languages/template-syntax.md) adds the reason field and, for those who can use it, the choice between **Remove from public view** and **Permanently delete**:

   ```html
   <xf:title>{{ phrase('confirm_action') }}</xf:title>

   <xf:form action="{{ link('demo-items/delete', $item) }}" class="block" ajax="true">
       <div class="block-container">
           <div class="block-body">
               <xf:macro id="helper_action::delete_type" arg-canHardDelete="{$item.canDelete('hard')}" />
           </div>
           <xf:submitrow icon="delete" />
       </div>
   </xf:form>
   ```

3. In the template that shows the item, `demo_example_item_view`, add the deletion notice and the links:

   ```html
   <xf:if is="$item.item_state == 'deleted'">
       <div class="messageNotice messageNotice--deleted">
           <xf:macro id="deletion_macros::notice" arg-log="{$item.DeletionLog}" />
       </div>
       <xf:if is="$item.canUndelete()">
           <a href="{{ link('demo-items/undelete', $item) }}" data-xf-click="overlay">{{ phrase('undelete') }}</a>
       </xf:if>
   </xf:if>

   <xf:if is="$item.canDelete($item.item_state == 'deleted' ? 'hard' : 'soft')">
       <a href="{{ link('demo-items/delete', $item) }}" data-xf-click="overlay">{{ phrase('delete') }}</a>
   </xf:if>
   ```

   Someone who can delete permanently keeps the **Delete** link on a soft-deleted item.

## Check that it worked

1. As a moderator with all four permissions, open a test item, select **Delete**, enter a reason and confirm.
2. Open the item's URL again. The notice shows who deleted it, when and why.
3. View the list and the item's URL as a guest. The item isn't in the list, and its URL doesn't show it.
4. As the moderator, select **Undelete** and confirm. The item is visible to everyone again, and the notice has gone.

## Undo the change

First, restore or permanently delete each soft-deleted item.

:::danger
Without the state column, nothing hides soft-deleted items, and everyone can see them.
:::

Then remove the code and the template, and the column if you added it for this. Delete the log entries that are left in an upgrade step of your Setup class:

```php
$this->db()->delete('xf_deletion_log', 'content_type = ?', 'demo_item');
```

When your add-on is uninstalled, `$this->uninstallContentTypeData(['demo_item'])` in your Setup class deletes these entries, along with other data XenForo keeps for your content type.

## Related

- [Visible, moderated and deleted content](../../../manual/concepts/content/content-states.md): what each state means to members and moderators
- [Add inline moderation](./add-inline-moderation.md): delete and restore several items at once
- [Add a moderator log handler](./log-moderator-actions.md): record deletions and restorations
- [Add a spam cleaner handler](./add-a-spam-cleaner-handler.md)
