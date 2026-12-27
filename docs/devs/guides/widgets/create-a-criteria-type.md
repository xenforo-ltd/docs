---
title: Create a criteria type
description: Let administrators choose the conditions your add-on's own content must meet, with a criteria class, a stored column and a tabbed form.
type: how-to
covers:
  - extension-point:XF:criteria-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Criteria](../../../manual/concepts/board/criteria.md) are conditions that administrators select on a form. XenForo's own types test a user or the page being viewed. As an add-on developer, create a type of your own when administrators need to choose conditions for something else, such as which of your add-on's items to highlight. To add one more condition to XenForo's types, [add a user or page criterion](./add-a-criterion.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have two [entities](../data/create-an-entity.md): one to test, and one to hold the administrator's choices. The example needs two columns that you add to `Demo\Example:Item`: `view_count` (a `UINT`) and `is_featured` (a `BOOL`). `Demo\Example:Highlight` is a rule that highlights the items matching its criteria.
- [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md) where administrators edit the second entity.

## Steps

### Write the criteria class

Create a class that extends `XF\Criteria\AbstractCriteria`, in your add-on's `Criteria` folder. Each criterion has a rule, which is its name, and optional data, which is what the administrator entered. The method that matches a rule is `_match` followed by the rule in camel case, so `min_views` calls `_matchMinViews()`.

```php
<?php

namespace Demo\Example\Criteria;

use Demo\Example\Entity\Item;
use XF\Criteria\AbstractCriteria;
use XF\Util\Php;

class ItemCriteria extends AbstractCriteria
{
    public function isMatchedItem(Item $item): bool
    {
        if (!$this->criteria)
        {
            return $this->matchOnEmpty;
        }

        foreach ($this->criteria AS $criterion)
        {
            $method = '_match' . Php::camelCase($criterion['rule']);
            if (!method_exists($this, $method) || !$this->$method($criterion['data'], $item))
            {
                return false;
            }
        }

        return true;
    }

    protected function _matchMinViews(array $data, Item $item)
    {
        return $item->view_count >= (int) ($data['views'] ?? 0);
    }

    protected function _matchIsFeatured(array $data, Item $item)
    {
        return $item->is_featured;
    }
}
```

The class needs its own `isMatchedItem()` because the inherited `isMatched()` accepts only a user. If your criteria test a user, leave it out, give your `_match` methods a `\XF\Entity\User` argument, and call `isMatched()`.

### Store the criteria

1. In your [Setup class](../add-ons/create-database-tables.md), add a `mediumblob` column to the table of the entity that holds the choices:

   ```php
   $table->addColumn('item_criteria', 'mediumblob');
   ```

2. Add the column to the entity's structure. `required` rejects a form with nothing selected. Leave it out if that should be allowed.

   ```php
   'item_criteria' => ['type' => self::JSON_ARRAY, 'default' => [],
       'required' => 'please_select_criteria_that_must_be_met',
   ],
   ```

3. Add a method to the entity that cleans the value when it's set. This keeps only the criteria that were selected:

   ```php
   protected function verifyItemCriteria(&$criteria)
   {
       $criteria = $this->app()->criteria(\Demo\Example\Criteria\ItemCriteria::class, $criteria)->getCriteria();
       return true;
   }
   ```

### Show the criteria on a form

1. In the admin controller, pass a criteria object to the edit form, and read the submitted value as an array when you save. Import `Demo\Example\Entity\Highlight` and `Demo\Example\Criteria\ItemCriteria` at the top of the file:

   ```php
   protected function highlightAddEdit(Highlight $highlight)
   {
       $viewParams = [
           'highlight' => $highlight,
           'itemCriteria' => $this->app->criteria(ItemCriteria::class, $highlight->item_criteria),
       ];
       return $this->view('Demo\Example:Highlight\Edit', 'demo_example_highlight_edit', $viewParams);
   }

   protected function highlightSaveProcess(Highlight $highlight)
   {
       $input = $this->filter([
           'title' => 'str',
           'item_criteria' => 'array',
       ]);

       $form = $this->formAction();
       $form->basicEntitySave($highlight, $input);

       return $form;
   }
   ```

2. In the form's [admin template](../templates/add-a-template.md), put the criteria on a tab of their own, as XenForo's forms do:

   ```html
   <xf:set var="$criteria" value="{{ $itemCriteria.getCriteriaForTemplate() }}" />

   <xf:form action="{{ link('demo-highlights/save', $highlight) }}" ajax="true" class="block">
       <div class="block-container">
           <h2 class="block-tabHeader tabs hScroller" data-xf-init="h-scroller tabs" role="tablist">
               <span class="hScroller-scroll">
                   <a class="tabs-tab is-active" role="tab" tabindex="0" aria-controls="highlight-options">{{ phrase('options') }}</a>
                   <a class="tabs-tab" role="tab" tabindex="0" aria-controls="highlight-criteria">{{ phrase('demo_example_item_criteria') }}</a>
               </span>
           </h2>

           <ul class="block-body tabPanes">
               <li class="is-active" role="tabpanel" id="highlight-options">
                   <xf:textboxrow name="title" value="{$highlight}" label="{{ phrase('title') }}" />
               </li>

               <li role="tabpanel" id="highlight-criteria">
                   <xf:checkboxrow label="{{ phrase('demo_example_item_criteria') }}">
                       <xf:option name="item_criteria[min_views][rule]" value="min_views"
                           selected="{$criteria.min_views}"
                           label="{{ phrase('demo_example_item_has_at_least_x_views:') }}">
                           <xf:numberbox name="item_criteria[min_views][data][views]"
                               value="{$criteria.min_views.views}" size="5" min="0" />
                       </xf:option>
                       <xf:option name="item_criteria[is_featured][rule]" value="is_featured"
                           selected="{$criteria.is_featured}"
                           label="{{ phrase('demo_example_item_is_featured') }}" />
                   </xf:checkboxrow>
               </li>
           </ul>

           <xf:submitrow sticky="true" icon="save" />
       </div>
   </xf:form>
   ```

   Each criterion is a checkbox whose value is the rule, with any inputs under `[data]`.

3. [Add the phrases](../templates/add-a-phrase.md) that the template uses.

### Add XenForo's user criteria to the form

To test the item's author as well, you don't have to write user criteria. XenForo's `helper_criteria` admin template has them ready as [macros](../../../manual/concepts/styles-and-languages/template-syntax.md): `user_tabs` for the tabs, and `user_panes` for their contents. It has `page_tabs` and `page_panes` for page criteria.

1. Store a second column, `user_criteria`, in the same way, using `\XF\Criteria\UserCriteria::class`. Read it in the save method too.

2. Pass `'userCriteria' => $this->app->criteria(\XF\Criteria\UserCriteria::class, $highlight->user_criteria)` to the form.

3. Call the first macro after your last tab, and the second after your last `</li>`:

   ```html
   <xf:macro id="helper_criteria::user_tabs" />
   ```

   ```html
   <xf:macro id="helper_criteria::user_panes"
       arg-criteria="{{ $userCriteria.getCriteriaForTemplate() }}"
       arg-data="{{ $userCriteria.getExtraTemplateData() }}" />
   ```

The form then includes any [criteria that other add-ons have added](./add-a-criterion.md). To test the author against these criteria, create the object from `$highlight->user_criteria` with `\XF\Criteria\UserCriteria::class`, and call `isMatched()` with the item's author.

### Match the criteria

Create the criteria object from the stored value, then test an item:

```php
$criteria = \XF::app()->criteria(\Demo\Example\Criteria\ItemCriteria::class, $highlight->item_criteria);
$criteria->setMatchOnEmpty(false);

if ($criteria->isMatchedItem($item))
{
    // Highlight the item
}
```

Every selected criterion must match. If none are selected, everything matches, unless you call `setMatchOnEmpty(false)` as here.

## Check that it worked

1. Open your form, select a criterion and enter a value, then save.
2. Open the form again. The criterion is still selected, with its value.
3. Test an item that meets the criterion and one that doesn't. Only the first should match.

## Undo the change

Remove the code that matches the criteria, then the form fields, the entity column and the class.

:::danger
Dropping the database column deletes the criteria that administrators chose. This can't be undone.
:::

Drop the column in an [upgrade step](../add-ons/create-database-tables.md) of your Setup class.

## Related

- [The criteria system](../../concepts/systems/criteria.md): how XenForo stores and matches its own criteria
- [Add webhook criteria](../api-and-webhooks/add-webhook-criteria.md): a separate system, for webhooks
- [Create a job](../jobs-and-commands/create-a-job.md): to test a lot of content in the background
