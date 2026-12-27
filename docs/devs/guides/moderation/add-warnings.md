---
title: Add a warning handler
description: Let moderators warn a member for something they posted in your add-on, and delete or annotate it at the same time.
type: how-to
covers:
  - extension-point:XF:warning-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [warning](../../../manual/moderating/warnings/index.md) records that a member broke the rules, and can add points that lead to a penalty. As an add-on developer, add a warning handler so that moderators can [warn a member for content](../../../manual/moderating/warnings/warn-for-content.md) that your add-on provides, as they can for a post. XenForo supplies the warning form. Your handler describes the content and reacts when a warning is given or removed.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the primary key `item_id` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The entity has the columns `title`, `message` and `user_id` (the author), a `canView()` method and a `User` relation to the author. It also implements `XF\Entity\LinkableInterface`, which gives XenForo the content's URL.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows an item.
- [Add a permission](../options-and-permissions/add-a-permission.md) for giving warnings, here `warn` in the permission group `demoExample`.
- To let moderators delete the content as they warn, [add soft deletion](./soft-delete-content.md) first.

## Steps

### Store the warning on the content

1. Add two columns to your table, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('warning_id', 'int')->setDefault(0);
       $table->addColumn('warning_message', 'varchar', 255)->setDefault('');
   });
   ```

2. Add them to the entity's `getStructure()` method:

   ```php
   $structure->columns['warning_id'] = ['type' => self::UINT, 'default' => 0];
   $structure->columns['warning_message'] = ['type' => self::STR, 'default' => '', 'maxLength' => 255];
   ```

3. Add a `canWarn()` method to the entity. Administrators and moderators can't be warned, which `isWarnable()` checks:

   ```php
   public function canWarn(&$error = null)
   {
       $visitor = \XF::visitor();

       if (!$visitor->user_id
           || !$this->user_id
           || $this->user_id == $visitor->user_id
           || !$visitor->hasPermission('demoExample', 'warn')
       )
       {
           return false;
       }

       if ($this->warning_id)
       {
           $error = \XF::phraseDeferred('user_has_already_been_warned_for_this_content');
           return false;
       }

       return $this->User && $this->User->isWarnable();
   }
   ```

### Create the warning handler

1. Create a class that extends `XF\Warning\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Warning;

   use XF\Entity\Warning;
   use XF\Mvc\Entity\Entity;
   use XF\Warning\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getStoredTitle(Entity $entity)
       {
           return $entity->title;
       }

       public function getDisplayTitle($title)
       {
           return \XF::phrase('demo_example_item_x', ['title' => $title]);
       }

       public function getContentForConversation(Entity $entity)
       {
           return $entity->message;
       }

       public function getContentUser(Entity $entity)
       {
           return $entity->User;
       }

       public function canViewContent(Entity $entity, &$error = null)
       {
           return $entity->canView($error);
       }

       public function onWarning(Entity $entity, Warning $warning)
       {
           $entity->warning_id = $warning->warning_id;
           $entity->save();
       }

       public function onWarningRemoval(Entity $entity, Warning $warning)
       {
           $entity->warning_id = 0;
           $entity->warning_message = '';
           $entity->save();
       }

       protected function canWarnPublicly(Entity $entity)
       {
           return true;
       }

       protected function canDeleteContent(Entity $entity)
       {
           return $entity->canDelete('soft');
       }

       public function takeContentAction(Entity $entity, $action, array $options)
       {
           if ($action == 'public')
           {
               $entity->warning_message = $options['message'] ?? '';
               $entity->save();
           }
           else if ($action == 'delete')
           {
               $entity->softDelete($options['reason'] ?? '');
           }
       }
   }
   ```

   - `getStoredTitle()` is saved with the warning, and `getDisplayTitle()` turns it into the text that moderators see.
   - In the direct message that a [warning type](../../../manual/running/spam-and-safety/bans-and-warnings/create-a-warning-type.md) can send, `getStoredTitle()` replaces `{title}` and `getContentForConversation()` replaces `{content}`.
   - The last three methods provide the **Content action** choices on the form. Without them, the form has no such section. If your content has no soft deletion, leave out `canDeleteContent()` and the `delete` action, and the form offers only the public warning.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_item_x`, such as "Item: {title}".

3. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     warning_handler_class 'Demo\Example\Warning\ItemHandler'
   ```

### Open the warning form

1. Add an action to the public controller for your content, here `ItemController`:

   ```php
   public function actionWarn(ParameterBag $params)
   {
       $item = $this->assertViewableRecord(Item::class, $params->item_id);
       if (!$item->canWarn($error))
       {
           return $this->noPermission($error);
       }

       return $this->plugin(\XF\ControllerPlugin\WarnPlugin::class)->actionWarn(
           'demo_item',
           $item,
           $this->buildLink('demo-items/warn', $item)
       );
   }
   ```

   The form doesn't check `canWarn()` itself, so don't leave this check out.

2. In the [template](../../../manual/concepts/styles-and-languages/templates.md) that shows the content, add the link and the public warning:

   ```html
   <xf:if is="$item.warning_message">
       <div class="messageNotice messageNotice--warning">{$item.warning_message}</div>
   </xf:if>

   <xf:if is="$item.canWarn()">
       <a href="{{ link('demo-items/warn', $item) }}">{{ phrase('warn') }}</a>
   <xf:elseif is="$item.warning_id AND $xf.visitor.canViewWarnings()" />
       <a href="{{ link('warnings', {'warning_id': $item.warning_id}) }}" data-xf-click="overlay">{{ phrase('view_warning') }}</a>
   </xf:if>
   ```

If your content also has a [moderator log handler](./log-moderator-actions.md), XenForo uses it to log each warning that a moderator gives, expires or deletes. Add the phrases `mod_log.demo_item_warning_given`, `mod_log.demo_item_warning_expired` and `mod_log.demo_item_warning_removed`.

## Check that it worked

1. Log in as a moderator with your `warn` permission and the **View warning details** permission, and open an item written by an ordinary test member.
2. Select **Warn**, choose a warning type, then select **Post a public warning** and enter some text.
3. Select **Warn** at the bottom of the form. The item shows your text, and **Warn** has changed to **View warning**.
4. Select **View warning**, then delete the warning. The text goes, and you can warn for the item again.

## Undo the change

Remove the link and the controller action, then delete the `warning_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the two columns.

Warnings already given stay on members' records with their points, and uninstalling your add-on doesn't remove them either. A moderator can still [expire or delete them](../../../manual/moderating/warnings/expire-or-delete-a-warning.md).

## Related

- [Add a report handler](./add-reports.md): let members tell moderators about your content
- [Soft-delete and restore your content](./soft-delete-content.md)
- [Add a moderator log handler](./log-moderator-actions.md)
- [Delete or annotate warned content](../../../manual/moderating/warnings/delete-or-annotate-warned-content.md): what the content actions do for moderators
