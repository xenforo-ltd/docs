---
title: Add inline moderation
description: Let moderators select several items of an add-on's content and act on them together, with an inline moderation handler and actions.
type: how-to
covers:
  - extension-point:XF:inline-mod-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Inline moderation](../../../manual/moderating/basics/inline-moderation.md) puts a checkbox on each item in a list, so that a [moderator](../../../manual/moderating/concepts/moderators.md) can select several and approve, move or delete them together. As an add-on developer, add it to any list of your content that moderators have to keep in order.

You write a [handler](../../concepts/data/content-types.md), a class that lists the actions, and mark up your list. XenForo provides the bar at the bottom of the page and remembers the selection from page to page.

To add an action to threads, posts or other content that already has inline moderation, go to [Add an action to existing content](#add-an-action-to-existing-content).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register](../content/register-a-content-type.md) its [content type](../../concepts/data/content-types.md), with a `phrase_plural` field, which names the content in the bar. The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type `demo_item`.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including one that lists the items.
- [Add the permissions](../options-and-permissions/add-a-permission.md) that your moderators need, including one to use inline moderation. The examples use `inlineMod` in the permission group `demoExample`.
- For the actions in the examples, your entity needs a method that checks each permission, here `canApproveUnapprove()` and `canMove()`, and [an approval state](./add-an-approval-queue-handler.md).
  The move action also needs a `category_id` column and [a category tree](../content/build-a-category-tree.md).

## Steps

### Create the handler

1. Create the class. Each action has an ID, which is its key in the array:

   ```php
   <?php

   namespace Demo\Example\InlineMod;

   use Demo\Example\InlineMod\Item\Move;
   use XF\InlineMod\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       public function getPossibleActions()
       {
           return [
               'approve' => $this->getSimpleActionHandler(
                   \XF::phrase('demo_example_approve_items'),
                   'canApproveUnapprove',
                   function (Entity $entity)
                   {
                       if ($entity->item_state == 'moderated')
                       {
                           $entity->item_state = 'visible';
                           $entity->save();
                       }
                   }
               ),
               'move' => $this->getActionHandler(Move::class),
           ];
       }
   }
   ```

   A simple action runs as soon as the moderator selects **Go**. Its arguments are the title, the entity method that checks the permission, and the function to run on each item. An action that needs a form or a confirmation has its own class, such as `Move` below.

   XenForo offers an action only if it's allowed on every selected item. This check is the only protection, because XenForo doesn't require someone who uses inline moderation to be a moderator.

2. [Add the phrases](../templates/add-a-phrase.md) for your actions' titles: `demo_example_approve_items`, and `demo_example_move_items` for the `Move` action below. When code asks for a phrase name that ends in three dots, XenForo looks up the name without them and adds them to the text.

3. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     inline_mod_handler_class 'Demo\Example\InlineMod\ItemHandler'
   ```

### Add an action with a form

1. Create the action's class. It must be in an `InlineMod` namespace. This one moves items to another category:

   ```php
   <?php

   namespace Demo\Example\InlineMod\Item;

   use Demo\Example\Entity\Category;
   use Demo\Example\Repository\CategoryRepository;
   use XF\Http\Request;
   use XF\InlineMod\AbstractAction;
   use XF\Mvc\Controller;
   use XF\Mvc\Entity\AbstractCollection;
   use XF\Mvc\Entity\Entity;

   class Move extends AbstractAction
   {
       public function getTitle()
       {
           return \XF::phrase('demo_example_move_items...');
       }

       public function getBaseOptions()
       {
           return ['target_category_id' => 0];
       }

       protected function canApplyToEntity(Entity $entity, array $options, &$error = null)
       {
           return $entity->canMove($error);
       }

       protected function canApplyInternal(AbstractCollection $entities, array $options, &$error)
       {
           if (!parent::canApplyInternal($entities, $options, $error))
           {
               return false;
           }

           if (!$options['target_category_id'])
           {
               return true;
           }

           $category = $this->app()->em()->find(Category::class, $options['target_category_id']);
           return $category && $category->canView($error);
       }

       protected function applyToEntity(Entity $entity, array $options)
       {
           if (!$options['target_category_id'])
           {
               throw new \InvalidArgumentException('No target category specified');
           }

           $entity->category_id = $options['target_category_id'];
           $entity->save();
       }

       public function renderForm(AbstractCollection $entities, Controller $controller)
       {
           $repo = $this->app()->repository(CategoryRepository::class);
           $viewParams = [
               'items' => $entities,
               'first' => $entities->first(),
               'categories' => $repo->getCategoryOptionsData(false, true),
           ];
           return $controller->view(
               'Demo\Example:InlineMod\Item\Move',
               'demo_example_inline_mod_item_move',
               $viewParams
           );
       }

       public function getFormOptions(AbstractCollection $entities, Request $request)
       {
           return [
               'target_category_id' => $request->filter('target_category_id', 'uint'),
           ];
       }
   }
   ```

   XenForo checks the action once with the options from `getBaseOptions()`, before it shows the form, and again with the options from `getFormOptions()` when the form is submitted. `Category` and its repository come from [a category tree](../content/build-a-category-tree.md).

2. [Add a public template](../templates/add-a-template.md) for the form. The `ids[]`, `type`, `action` and `confirmed` fields are required:

   ```html
   <xf:title>{{ phrase('demo_example_move_items') }}</xf:title>

   <xf:form action="{{ link('inline-mod') }}" class="block" ajax="true">
       <div class="block-container">
           <div class="block-body">
               <xf:selectrow name="target_category_id" value="{$first.category_id}"
                   label="{{ phrase('category') }}">
                   <xf:foreach loop="$categories" value="$category">
                       <xf:option value="{$category.value}">{$category.label}</xf:option>
                   </xf:foreach>
               </xf:selectrow>
           </div>
           <xf:submitrow icon="move" />
       </div>

       <xf:foreach loop="$items" value="$item">
           <xf:hiddenval name="ids[]">{$item.item_id}</xf:hiddenval>
       </xf:foreach>

       <xf:hiddenval name="type">demo_item</xf:hiddenval>
       <xf:hiddenval name="action">move</xf:hiddenval>
       <xf:hiddenval name="confirmed">1</xf:hiddenval>

       <xf:redirect url="{$redirect}" />
   </xf:form>
   ```

### Add the checkboxes to your list

1. Add a method to your entity that decides who gets the checkboxes:

   ```php
   public function canUseInlineModeration(&$error = null)
   {
       $visitor = \XF::visitor();

       return $visitor->user_id && $visitor->hasPermission('demoExample', 'inlineMod');
   }
   ```

2. In the controller action for the list, here `ItemController::actionIndex()`, find out whether the visitor can select anything, and pass `$canInlineMod` to the template. `$items` is the collection that you already pass:

   ```php
   $canInlineMod = false;
   foreach ($items AS $item)
   {
       if ($item->canUseInlineModeration())
       {
           $canInlineMod = true;
           break;
       }
   }
   ```

3. In the list's template, load the script, mark the block and each row, and add the checkboxes. Keep the rest of the template, such as the page links:

   ```html
   <xf:if is="$canInlineMod">
       <xf:js src="xf/inline_mod.js" min="1" />
   </xf:if>

   <div class="block" data-xf-init="{{ $canInlineMod ? 'inline-mod' : '' }}"
       data-type="demo_item" data-href="{{ link('inline-mod') }}">
       <xf:if is="$canInlineMod">
           <div class="block-outer">
               <div class="block-outer-opposite">
                   <xf:macro id="inline_mod_macros::button" />
               </div>
           </div>
       </xf:if>
       <div class="block-container">
           <div class="block-body">
               <xf:foreach loop="$items" value="$item">
                   <div class="block-row js-inlineModContainer">
                       <xf:if is="$item.canUseInlineModeration()">
                           <xf:checkbox standalone="true">
                               <xf:option value="{$item.item_id}" class="js-inlineModToggle"
                                   label="{{ phrase('select_for_moderation') }}" hiddenlabel="true" />
                           </xf:checkbox>
                       </xf:if>
                       <a href="{{ link('demo-items', $item) }}">{$item.title}</a>
                   </div>
               </xf:foreach>
           </div>
       </div>
   </div>
   ```

   The macro adds a button that shows how many items are selected, and opens the bar again after it's been closed.

### Add an action to existing content

[Listen to the code event](../extending/listen-to-a-code-event.md) `inline_mod_actions`, with the content type as the hint, such as `thread`. Add your action to the array:

```php
public static function inlineModActions(
    \XF\InlineMod\AbstractHandler $handler,
    \XF\App $app,
    array &$actions
)
{
    $actions['demo_example_archive'] = $handler->getActionHandler(
        \Demo\Example\InlineMod\Thread\Archive::class
    );
}
```

The class is an action like `Move` above. You can call `getSimpleActionHandler()` on `$handler` too.

## Check that it worked

1. As a moderator who has your permissions, open the list and select the checkboxes for two items. A bar appears at the bottom of the page, with your content type's name and the number of items selected.
2. Choose your action, then select **Go**. A simple action runs at once. An action with a form shows it first.
3. As a member without the permissions, open the list. There are no checkboxes.

If an action is missing from the bar, the moderator isn't allowed to use it on at least one of the selected items.

## Undo the change

Remove the inline moderation markup from the list first. Then delete the `inline_mod_handler_class` field at **Development > Execution manipulation > Content types**, the form templates and the classes. For an action that you added to existing content, delete the listener. Actions that moderators have already taken aren't reversed.

## Related

- [Add a moderator log handler](./log-moderator-actions.md): record what moderators do with your actions
- [Soft-delete and restore your content](./soft-delete-content.md): for a delete action that can be reversed
- [Code events: templates and content](../../reference/code-events/templates-and-content.md): the arguments of `inline_mod_actions`
