---
title: Add a content vote handler
description: Let members vote your add-on's content up or down, show its score, and choose which votes count for the author.
type: how-to
covers:
  - extension-point:XF:content-vote-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Content voting](../../../manual/concepts/content/content-voting.md) gives each item a score that members raise or lower with their votes. As an add-on developer, add a content vote handler when the score should help people find the best items, as it does for answers to a question. XenForo stores the votes and supplies the voting control. Your [entity](../../concepts/data/entities-finders-repositories.md) decides who can vote, and the handler decides which votes count toward the author's own vote score.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the table `demo_item`, the author in `user_id`, a state in `item_state` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The entity has a `canView()` method.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), which adds that method and a page that shows an item.
- [Add a permission](../options-and-permissions/add-a-permission.md) for voting, here `vote` in the permission group `demoExample`.

## Steps

### Prepare the entity

1. Add two columns to your table, in an install or upgrade step of your [Setup class](../add-ons/write-a-setup-class.md):

   ```php
   $this->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
   {
       $table->addColumn('vote_score', 'int')->unsigned(false)->setDefault(0);
       $table->addColumn('vote_count', 'int')->setDefault(0);
   });
   ```

   To sort items by score, add an index on `vote_score` too.

2. Add XenForo's voting trait to the entity class, with the three methods it needs:

   ```php
   use \XF\Entity\ContentVoteTrait;

   public function isContentVotingSupported(): bool
   {
       return true;
   }

   public function isContentDownvoteSupported(): bool
   {
       return true;
   }

   protected function canVoteOnContentInternal(&$error = null): bool
   {
       return $this->item_state == 'visible'
           && \XF::visitor()->hasPermission('demoExample', 'vote');
   }
   ```

   The first two turn voting and downvotes on or off for an item. The third is your own check. The trait already refuses guests and the item's author. To limit who can vote down, add a `canDownvoteContent(&$error = null): bool` method as well.

3. In `getStructure()`, after `$structure->contentType` and the lists of columns and relations, add the [behavior](../../concepts/data/entity-behaviors.md) and the trait's own columns and relation:

   ```php
   $structure->behaviors['XF:ContentVotable'] = ['stateField' => 'item_state'];
   static::addVotableStructureElements($structure);
   ```

   If your content has no state column, set `stateField` to an empty string.

### Create the handler

1. Create a class that extends `XF\ContentVote\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\ContentVote;

   use XF\ContentVote\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       public function isCountedForContentUser(Entity $entity)
       {
           return $entity->item_state == 'visible';
       }
   }
   ```

   To keep votes on your content out of members' vote scores altogether, return `false` from `isCountedForContentUser()`.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     content_vote_handler_class 'Demo\Example\ContentVote\ItemHandler'
   ```

### Show the voting control

1. Add an action to the public controller that hands over to XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md):

   ```php
   public function actionVote(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\ContentVotePlugin::class)->actionVote(
           $item,
           $this->buildLink('demo-items', $item),
           $this->buildLink('demo-items/vote', $item)
       );
   }
   ```

2. Add the control to the [template](../../concepts/systems/templates.md) that shows the item:

   ```html
   <xf:if is="$item.isContentVotingSupported()">
       <xf:macro id="content_vote_macros::vote_control"
           arg-link="demo-items/vote"
           arg-content="{$item}" />
   </xf:if>
   ```

   To show the score without the buttons, such as in a list, use `content_vote_macros::vote_display`, which needs only `arg-content`.

### Delete the votes when your add-on is uninstalled

The [`uninstallContentTypeData()` helper](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled) doesn't cover votes, so delete them in an uninstall step of your Setup class:

```php
$this->db()->delete('xf_content_vote', 'content_type = ?', 'demo_item');
```

## Check that it worked

As a member with the permission, open an item that someone else wrote and vote it up. The score goes up by one. Select the same button again to remove the vote. On an item of your own, the buttons are disabled.

## Undo the change

Remove the control, the controller action, the behavior and the trait first, because hiding or restoring an item causes an error if the behavior has no handler. Then delete the `content_vote_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the two columns. Delete the stored votes with the query under [Delete the votes when your add-on is uninstalled](#delete-the-votes-when-your-add-on-is-uninstalled).

## Related

- [Add a reaction handler](./add-reactions.md): let members respond in more ways than up or down
- [Add a poll handler](./add-polls.md): let members choose between answers
- [Add webhook events for your content](../api-and-webhooks/add-webhook-events.md)
