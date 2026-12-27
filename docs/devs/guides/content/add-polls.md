---
title: Add a poll handler
description: Let members attach a poll to your add-on's content, and decide who can create, edit and vote in it.
type: how-to
covers:
  - extension-point:XF:poll-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [poll](../../../manual/using/posting/add-a-poll.md) asks a question and counts the votes for each answer. As an add-on developer, add a poll handler so that members can attach a poll to your content as they do to a thread. XenForo stores the poll and supplies the forms and the results. The handler decides who can create, edit, delete and vote. Each item can have one poll, and your table needs no new columns.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the primary key `item_id` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The [entity](../../concepts/data/entities-finders-repositories.md) has `canView()` and `canEdit()` methods.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), which adds those methods and a page that shows an item.
- [Add the permissions](../options-and-permissions/add-a-permission.md). The examples use `votePoll` for voting and `editAny` for changing other members' items, in the permission group `demoExample`.

## Steps

### Prepare the entity

1. In the entity's `getStructure()` method, add a relation to the poll:

   ```php
   $structure->relations['Poll'] = [
       'entity' => 'XF:Poll',
       'type' => self::TO_ONE,
       'conditions' => [
           ['content_type', '=', 'demo_item'],
           ['content_id', '=', '$item_id'],
       ],
   ];
   ```

2. Delete the poll, with its answers and votes, when an item is deleted. If the entity already has a `_postDelete()` method, add the code to it:

   ```php
   protected function _postDelete()
   {
       if ($this->Poll)
       {
           $this->Poll->delete();
       }
   }
   ```

3. Add a method that says who can add a poll. It must refuse an item that already has one:

   ```php
   public function canCreatePoll(&$error = null)
   {
       return !$this->Poll && $this->canEdit($error);
   }
   ```

### Create the handler

1. Create a class that extends `XF\Poll\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Poll;

   use XF\Entity\Poll;
   use XF\Mvc\Entity\Entity;
   use XF\Poll\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function canCreate(Entity $content, &$error = null)
       {
           return $content->canCreatePoll($error);
       }

       public function canEdit(Entity $content, Poll $poll, &$error = null)
       {
           return $content->canEdit($error);
       }

       public function canAlwaysEditDetails(Entity $content, Poll $poll, &$error = null)
       {
           return \XF::visitor()->hasPermission('demoExample', 'editAny');
       }

       public function canDelete(Entity $content, Poll $poll, &$error = null)
       {
           if ($this->canAlwaysEditDetails($content, $poll))
           {
               return true;
           }

           return $poll->voter_count == 0 && $content->canEdit($error);
       }

       public function canVote(Entity $content, Poll $poll, &$error = null)
       {
           return \XF::visitor()->hasPermission('demoExample', 'votePoll');
       }

       public function getPollLink($action, Entity $content, array $extraParams = [])
       {
           $route = $action == 'content' ? 'demo-items' : 'demo-items/poll/' . $action;

           return \XF::app()->router('public')->buildLink($route, $content, $extraParams);
       }

       public function finalizeCreation(Entity $content, Poll $poll)
       {
       }

       public function finalizeDeletion(Entity $content, Poll $poll)
       {
       }
   }
   ```

   - `canAlwaysEditDetails()` says who can still change the question and the existing answers after someone has voted.
   - `canVote()` only needs your own checks. XenForo already refuses guests, a closed poll, and members who have voted, unless the poll lets them change their vote.
   - Use the last two methods to update the item when its poll is created or deleted, such as to set a flag. They can be empty.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     poll_handler_class 'Demo\Example\Poll\ItemHandler'
   ```

### Show the poll

1. Add five actions to the public controller. Their names match the links that `getPollLink()` builds, and each hands over to XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md), which checks the handler:

   ```php
   public function actionPollCreate(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\PollPlugin::class)
           ->actionCreate('demo_item', $item);
   }

   public function actionPollEdit(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\PollPlugin::class)->actionEdit($item->Poll);
   }
   ```

   Write `actionPollDelete()`, `actionPollVote()` and `actionPollResults()` in the same way as `actionPollEdit()`. They call the plugin's `actionDelete()`, `actionVote()` and `actionResults()`. All five plugin methods also accept an array of breadcrumbs as their last argument.

2. In the template that shows the item, show the poll, or a link to add one:

   ```html
   <xf:if is="$item.Poll">
       <xf:macro id="poll_macros::poll_block" arg-poll="{$item.Poll}" />
   <xf:elseif is="$item.canCreatePoll()" />
       <xf:button href="{{ link('demo-items/poll/create', $item) }}">{{ phrase('create_poll') }}</xf:button>
   </xf:if>
   ```

   The poll block shows the voting form or the results, depending on the visitor. It also has a link to the edit form, where the poll can be deleted.

## Check that it worked

1. As a member who can edit an item, open it and select **Create poll**. Enter a question and at least two answers, then save. The poll appears on the item.
2. As a member with the voting permission, choose an answer and select **Cast vote**. The results include your vote.

## Undo the change

Remove the poll from the template, then the five controller actions, the `canCreatePoll()` method, the relation and the deletion code. Then delete the `poll_handler_class` field at **Development > Execution manipulation > Content types** and the handler. The polls stay in XenForo's own tables until you [remove your content type's data](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled), which doesn't delete the polls' answers and votes.

## Related

- [Add a content vote handler](./add-voting.md): let members vote on the content itself
- [Vote in a poll](../../../manual/using/posting/vote-in-a-poll.md): what members see
- [Add webhook events for your content](../api-and-webhooks/add-webhook-events.md)
