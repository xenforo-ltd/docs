---
title: Add a "What's new" handler
description: Add a tab for an add-on's new content to the "What's new" section with a find new handler.
type: how-to
covers:
  - extension-point:XF:find-new-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

[What's new](../../../manual/using/finding-content/whats-new.md) has a tab for each kind of new content, such as **New posts**. As an add-on developer, add a tab so that visitors can find your latest content without looking through your own pages.

The code calls this "find new". Your handler searches for the latest items and shows a page of them. XenForo stores the list of IDs it found, so that the pages stay in the same order while someone reads them.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) with a [finder](../data/create-a-finder.md), and [register its content type](../content/register-a-content-type.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type `demo_item`, the columns `item_id`, `title`, `user_id`, `item_state` and `item_date`, the relations `User` and `Category`, and the public route `demo-items`. It needs a `canView()` method: see [Build pages for your content](../controllers-and-routes/build-content-pages.md).
- [Add a permission](../options-and-permissions/add-a-permission.md) for viewing your content, here `view` in the permission group `demoExample`.

## Steps

1. Create the handler in `FindNew/ItemHandler.php` in your add-on's directory:

   ```php
   <?php

   namespace Demo\Example\FindNew;

   use Demo\Example\Finder\ItemFinder;
   use XF\Entity\FindNew;
   use XF\FindNew\AbstractHandler;
   use XF\Http\Request;
   use XF\Mvc\Controller;

   class ItemHandler extends AbstractHandler
   {
       public function getRoute()
       {
           return 'whats-new/demo-items';
       }

       public function isAvailable()
       {
           return \XF::visitor()->hasPermission('demoExample', 'view');
       }

       public function getFiltersFromInput(Request $request)
       {
           return [];
       }

       public function getDefaultFilters()
       {
           return [];
       }

       public function getResultIds(array $filters, $maxResults)
       {
           $cutOff = \XF::$time - 86400 * \XF::options()->readMarkingDataLifetime;

           $items = \XF::finder(ItemFinder::class)
               ->with('Category')
               ->where('item_state', 'visible')
               ->where('item_date', '>', $cutOff)
               ->order('item_date', 'DESC')
               ->fetch($maxResults);

           return $this->filterResults($items)->keys();
       }

       public function getPageResultsEntities(array $ids)
       {
           return \XF::finder(ItemFinder::class)
               ->where('item_id', array_map('intval', $ids))
               ->with(['User', 'Category'])
               ->fetch();
       }

       public function getResultsPerPage()
       {
           return \XF::options()->discussionsPerPage;
       }

       public function getPageReply(Controller $controller, FindNew $findNew, array $results, $page, $perPage)
       {
           return $controller->view('Demo\Example:WhatsNew\Items', 'demo_example_whats_new_items', [
               'findNew' => $findNew,
               'items' => $results,
               'page' => $page,
               'perPage' => $perPage,
           ]);
       }
   }
   ```

   - `getResultIds()` finds the latest items, up to the board's limit, and returns their IDs in order. This one goes back 30 days, unless an administrator has changed the [**Read marking data lifetime**](../../../manual/reference/options/threads-discussions-and-direct-messages.md) option in **Setup > Options > Threads, discussions and direct messages**, as **New posts** does.
   - `getPageResultsEntities()` loads the items for one page.
   - `filterResults()` runs after both, and removes the items that the visitor can't view. Override it to remove others too, such as those by [ignored members](../../../manual/using/profiles/ignore-a-member.md).

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     find_new_handler_class 'Demo\Example\FindNew\ItemHandler'
   ```

3. Create the controller in `Pub/Controller/WhatsNewItemController.php` in your add-on's directory. XenForo's class does the rest:

   ```php
   <?php

   namespace Demo\Example\Pub\Controller;

   use XF\Pub\Controller\AbstractWhatsNewFindType;

   class WhatsNewItemController extends AbstractWhatsNewFindType
   {
       protected function getContentType()
       {
           return 'demo_item';
       }
   }
   ```

4. Add a [route](../../concepts/architecture/routing.md) below `whats-new`, to match `getRoute()`. The ID in it is the stored list's, not an item's:

   ```bash
   php cmd.php xf-make:route Demo/Example:whats-new --sub-name=demo-items \
     --format="demo-items/:int<find_new_id>/:page" \
     --controller=WhatsNewItemController --context=whatsNew --no-controller
   ```

5. [Add the public template](../templates/add-a-template.md) `demo_example_whats_new_items`:

   ```html
   <xf:title page="{$page}">{{ phrase('demo_example_new_items') }}</xf:title>

   <xf:wrap template="whats_new_wrapper">
       <xf:set var="$pageSelected">new_demo_item</xf:set>
   </xf:wrap>

   <div class="block">
       <div class="block-container">
           <xf:if is="$findNew.result_count">
               <xf:foreach loop="$items" value="$item">
                   <div class="block-row block-row--separated">
                       <a href="{{ link('demo-items', $item) }}">{$item.title}</a>
                       <xf:username user="{$item.User}" />
                       <xf:date time="{$item.item_date}" />
                   </div>
               </xf:foreach>
           <xf:else />
               <div class="block-row">{{ phrase('no_results_found') }}</div>
           </xf:if>
       </div>

       <xf:pagenav page="{$page}" perpage="{$perPage}" total="{$findNew.result_count}"
           link="whats-new/demo-items" data="{$findNew}"
           wrapperclass="block-outer block-outer--after" />
   </div>
   ```

   The wrapper draws the tabs around your content. It also asks search engines not to index the page.

6. [Add the phrase](../templates/add-a-phrase.md) `demo_example_new_items`, here with the text "New items".

7. Add the public template `demo_example_whats_new_tab` for the tab itself:

   ```html
   <xf:if is="$xf.visitor.hasPermission('demoExample', 'view')">
       <a class="{$baseClass} {{ $pageSelected == 'new_demo_item' ? $selectedClass : '' }}"
           href="{{ link('whats-new/demo-items') }}" rel="nofollow">{{ phrase('demo_example_new_items') }}</a>
   </xf:if>
   ```

   `new_demo_item` is the value that the page's template sets in `$pageSelected`, which highlights the tab. Then insert it into `whats_new_wrapper` with a [template modification](../templates/modify-a-template.md):

   ```bash
   php cmd.php xf-make:template-modification Demo/Example:demo_example_whats_new_tab \
     --type=public --template=whats_new_wrapper \
     --description="Add the New items tab" \
     --find='<!--[XF:links:after_thread]-->' \
     --replace='$0 <xf:include template="demo_example_whats_new_tab" />'
   ```

8. To list the page in the menu under **What's new** as well, [add a navigation entry](../controllers-and-routes/add-a-navigation-entry.md) with the parent `whatsNew`.

### Add a filter

A filter narrows the list, and members can save it as their default. This one shows only a member's own items.

1. In the handler, read the filter and apply it. Return it only when it's on:

   ```php
   public function getFiltersFromInput(Request $request)
   {
       $filters = [];

       if ($request->filter('own', 'bool') && \XF::visitor()->user_id)
       {
           $filters['own'] = true;
       }

       return $filters;
   }
   ```

   In `getResultIds()`, keep the finder in a variable, and add the condition before you call `fetch()`:

   ```php
   if (!empty($filters['own']))
   {
       $finder->where('user_id', \XF::visitor()->user_id);
   }
   ```

2. In the template, put this above the list, inside `block-container`. The [macro](../../../manual/concepts/styles-and-languages/template-syntax.md) adds **Save as default** and the **Filter** button:

   ```html
   <xf:if is="$xf.visitor.user_id">
       <div class="block-filterBar">
           <div class="filterBar">
               <a class="filterBar-menuTrigger" data-xf-click="menu" role="button" tabindex="0" aria-expanded="false" aria-haspopup="true">{{ phrase('filters') }}</a>
               <div class="menu" data-menu="menu" aria-hidden="true">
                   <div class="menu-content">
                       <h4 class="menu-header">{{ phrase('show_only:') }}</h4>
                       <xf:form action="{{ link('whats-new/demo-items') }}">
                           <div class="menu-row">
                               <xf:checkbox>
                                   <xf:option name="own" selected="{$findNew.filters.own}">{{ phrase('demo_example_your_items') }}</xf:option>
                               </xf:checkbox>
                           </div>
                           <xf:macro id="filter_macros::find_new_filter_footer" />
                       </xf:form>
                   </div>
               </div>
           </div>
       </div>
   </xf:if>
   ```

## Check that it worked

1. Create an item, then select **What's new** and **New items**. The item is first in the list, and the tab is highlighted.
2. View the page as a guest who has the permission. XenForo reuses a guest's list for 45 seconds, so a new item can take that long to appear.
3. View it as someone without the permission. The tab isn't there, and the page's URL shows an error.

## Undo the change

Delete the template modification and the navigation entry first, so that nothing links to the page. Then delete the route, the `find_new_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, the templates, the phrases and the two classes. Stored lists expire after a day, but [saved filters stay](./index.md#data-left-after-an-uninstall).

## Related

- [Add a news feed handler](./add-a-news-feed-handler.md): show what each member did
- [Create a finder](../data/create-a-finder.md)
- [Add a trending content handler](./add-a-trending-content-handler.md): list what's popular, rather than what's latest
