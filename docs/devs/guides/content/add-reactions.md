---
title: Add a reaction handler
description: Let members react to your add-on's content, and count the reactions toward the author's reaction score.
type: how-to
covers:
  - extension-point:XF:reaction-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [reaction](../../../manual/concepts/content/reactions.md) lets a member respond to content with one selection, such as **Like**. As an add-on developer, add a reaction handler so that members can react to your content as they do to posts. XenForo stores the reactions and supplies the reaction button. Your [entity](../../concepts/data/entities-finders-repositories.md) decides who can react, and the handler decides which reactions count toward the author's reaction score.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the author in `user_id`, a state in `item_state` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The entity has a `canView()` method.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), which adds that method and a page that shows an item.
- [Add a permission](../options-and-permissions/add-a-permission.md) for reacting, here `react` in the permission group `demoExample`.

## Steps

### Prepare the entity

1. Add three columns to your table, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md). They hold totals, so that a list of items doesn't have to count reactions:

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('reaction_score', 'int')->unsigned(false)->setDefault(0);
       $table->addColumn('reactions', 'blob')->nullable();
       $table->addColumn('reaction_users', 'blob');
   });
   ```

2. Add XenForo's reaction trait to the entity class, and a `canReact()` method:

   ```php
   use \XF\Entity\ReactionTrait;

   public function canReact(&$error = null)
   {
       $visitor = \XF::visitor();

       if (!$visitor->user_id || $this->item_state != 'visible')
       {
           return false;
       }

       if ($this->user_id == $visitor->user_id)
       {
           $error = \XF::phraseDeferred('reacting_to_your_own_content_is_considered_cheating');
           return false;
       }

       return $visitor->hasPermission('demoExample', 'react');
   }
   ```

3. In `getStructure()`, after `$structure->contentType` and the lists of columns and relations, add the [behavior](../../concepts/data/entity-behaviors.md) and the trait's own columns and relation:

   ```php
   $structure->behaviors['XF:Reactable'] = ['stateField' => 'item_state'];
   static::addReactableStructureElements($structure);
   ```

   The behavior recounts the author's score when an item is hidden or restored, and removes the reactions when it's deleted. If your content has no state column, set `stateField` to an empty string.

### Create the handler

1. Create a class that extends `XF\Reaction\AbstractHandler`. Its one required method says whether reactions to an item count toward the author's score:

   ```php
   <?php

   namespace Demo\Example\Reaction;

   use XF\Mvc\Entity\Entity;
   use XF\Reaction\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function reactionsCounted(Entity $entity)
       {
           return $entity->item_state == 'visible';
       }
   }
   ```

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     reaction_handler_class 'Demo\Example\Reaction\ItemHandler'
   ```

### Show the reactions

1. Add two actions to the public controller. Both hand over to XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md):

   ```php
   public function actionReact(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\ReactionPlugin::class)
           ->actionReactSimple($item, 'demo-items');
   }

   public function actionReactions(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\ReactionPlugin::class)
           ->actionReactions($item, 'demo-items/reactions');
   }
   ```

2. Add the button and the summary to the template that shows the item. The button is left out if `canReact()` returns `false`:

   ```html
   <div class="js-demoItem">
       <xf:comment>The item's own content</xf:comment>

       <xf:react content="{$item}" link="demo-items/react" list="< .js-demoItem | .js-reactionsList" />

       <div class="reactionsBar js-reactionsList {{ $item.reactions ? 'is-active' : '' }}">
           <xf:reactions content="{$item}" link="demo-items/reactions" />
       </div>
   </div>
   ```

   `list` finds the summary to update after someone reacts: go up to `.js-demoItem`, then down to `.js-reactionsList`.

3. [Add a public template](../templates/add-a-template.md) named `reaction_item_` followed by your content type, here `reaction_item_demo_item`. It shows one reaction on the author's **Reactions received** page:

   ```html
   <div class="contentRow-title">
       <xf:username user="{$reaction.ReactionUser}" />
       {{ alert_reaction($reaction.reaction_id, 'medium')|preescaped }}
       <a href="{{ link('demo-items', $content) }}">{$content.title}</a>
   </div>
   <div class="contentRow-minor"><xf:date time="{$reaction.reaction_date}" /></div>
   ```

   Without this template, that page and the list of members who reacted both leave out reactions to your content.

A reaction also creates an [alert](../alerts-and-email/add-an-alert-handler.md) for the author and a [news feed](../discovery/add-a-news-feed-handler.md) entry, both with the action `reaction`. They appear only if your content type has those handlers, with the templates `alert_demo_item_reaction` and `news_feed_item_demo_item_reaction`.

## Check that it worked

1. As a member with the permission, open an item that someone else wrote and react to it. The summary appears under the item.
2. Select the summary. The list includes your reaction.
3. Open an item of your own. There's no button to react.

## Undo the change

Remove the template tags, the controller actions, the behavior and the trait first, because hiding or restoring an item causes an error if the behavior has no handler. Then delete the `reaction_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the three columns. The reactions stay in XenForo's own table until you [remove your content type's data](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled).

## Related

- [Add a content vote handler](./add-voting.md): let members vote content up or down instead
- [Create a reaction](../../../manual/running/forums-and-content/posting/create-a-reaction.md): add to the reactions members choose from
- [Add webhook events for your content](../api-and-webhooks/add-webhook-events.md)
