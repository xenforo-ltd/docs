---
title: Add webhook criteria
description: Let administrators filter which content triggers a webhook with a webhook criteria class.
type: how-to
covers:
  - extension-point:XF:webhook-criteria
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Webhook criteria are conditions that content must meet before a [webhook](../../../manual/running/communication-and-seo/integrations/index.md#webhooks) is sent. For example, administrators can send [threads](../../../manual/concepts/content/threads-and-posts.md) from chosen [forums](../../../manual/concepts/forums/index.md) only. As an add-on developer, add criteria when administrators may want webhooks for some of your content but not all of it. This example lets them choose categories.

## Before you start

- [Add webhook events for your content](./add-webhook-events.md). The examples use the add-on ID `Demo/Example`, the content type `demo_item` and its handler, `Demo\Example\Webhook\Event\ItemHandler`.
- Make sure the webhook sends the field that you want to test, here `category_id`. Criteria see only the data being sent, not the entity. [Return entities from the REST API](./return-api-results.md) explains how to add a field.

## Steps

1. Create `src/addons/Demo/Example/Webhook/Criteria/Item.php`. The class must be in your add-on's `Webhook\Criteria` namespace:

   ```php
   <?php

   namespace Demo\Example\Webhook\Criteria;

   use XF\Webhook\Criteria\AbstractCriteria;

   use function in_array;

   class Item extends AbstractCriteria
   {
       protected function _matchCategoryId(array $criteria, array $data): bool
       {
           if (empty($criteria['category_ids']))
           {
               return true;
           }

           return in_array($data['category_id'] ?? 0, $criteria['category_ids']);
       }
   }
   ```

   Each criterion has a rule, which is its name. The method that tests it is `_match` followed by the rule in camel case, so `category_id` calls `_matchCategoryId()`. `$criteria` is what the administrator chose, and `$data` is the content being sent. Return `true` to send it.

2. [Create an admin template](../templates/add-a-template.md) named `demo_example_webhook_criteria_item`, with a checkbox for each criterion:

   ```html
   <xf:checkboxrow>
       <xf:option name="criteria[{$contentType}][category][rule]" value="category_id"
           selected="{$criteria.category.rule}"
           label="{{ phrase('demo_example_item_is_in_selected_categories:') }}">
           <xf:select name="criteria[{$contentType}][category][data][category_ids]"
               value="{$criteria.category.data.category_ids}" multiple="true" size="8">
               <xf:options source="$categories" />
           </xf:select>
       </xf:option>
   </xf:checkboxrow>
   ```

   `[rule]` holds the rule, and each input under `[data]` is something the administrator chooses. The name before them, `[category]`, can be anything, but must be different for each criterion.

3. [Add the phrase](../templates/add-a-phrase.md) `demo_example_item_is_in_selected_categories`, such as "Item is in any of the selected categories".

4. In the webhook handler, name the class and the template, and pass the template the list of categories:

   ```php
   <?php

   namespace Demo\Example\Webhook\Event;

   use Demo\Example\Entity\Category;
   use Demo\Example\Webhook\Criteria\Item;
   use XF\Mvc\Entity\Entity;
   use XF\Webhook\Event\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getCriteriaClass(): ?string
       {
           return Item::class;
       }

       public function getCriteriaTemplateName(): ?string
       {
           return 'admin:demo_example_webhook_criteria_item';
       }

       public function getCriteriaTemplateParams(Entity $webhook): array
       {
           $params = parent::getCriteriaTemplateParams($webhook);
           $params['categories'] = \XF::finder(Category::class)
               ->order('title')
               ->fetch()
               ->pluckNamed('title', 'category_id');

           return $params;
       }
   }
   ```

   The parent method gives the template `$contentType` and `$criteria`, the saved choices.

Every criterion that's selected must match. If none are, everything is sent. Criteria apply to all the events of the content type, including deletions and events of your own.

### Add criteria to XenForo's content

Only threads have a criterion in XenForo itself, but every type of content that sends webhooks has a criteria class you can [extend](../extending/extend-a-class.md). To filter threads by prefix, for example:

1. Extend `XF\Webhook\Criteria\Thread`, and add a method such as `_matchDemoExamplePrefix()`, which tests `$data['prefix_id']`. Start the rule with your add-on's name, because all add-ons share the class.
2. Add the checkbox with a [template modification](../templates/modify-a-template.md) of the admin template `webhook_criteria_thread`.

The other types have no template to modify. For those, extend the handler too, such as `XF\Webhook\Event\PostHandler`, and return your own template from `getCriteriaTemplateName()`.

In place of a method, you can listen to the [`criteria_webhook`](../../reference/code-events/templates-and-content.md) [code event](../../concepts/architecture/code-events.md), which XenForo fires for each rule that has no method.

## Check that it worked

1. Go to **Setup > Service providers > Webhooks**, and open or add a webhook that sends items. Your criterion is in the section for your content.
2. Select it, choose a category and save. Open the webhook again: your choice is still selected.
3. Create one item in that category and one in another. Only the first is sent. To send it without waiting, run `php cmd.php xf:run-jobs`.

## Undo the change

For your own content, remove the three methods from the handler, then delete the class, the template and the phrase. The webhooks then send all your content again.

For XenForo's content, first clear the criterion in each webhook that uses it. A selected rule that no code answers never matches, so those webhooks would stop sending that type of content. The same happens while your add-on is disabled.

## Related

- [Create a criteria type](../widgets/create-a-criteria-type.md): conditions for something other than a webhook
- [Create a webhook](../../../manual/running/communication-and-seo/integrations/create-a-webhook.md): the form that administrators use
