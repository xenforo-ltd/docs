---
title: Build pages for your content
description: "Build the pages an add-on's content needs: a list with page numbers, a page for one item, and a form to post and edit it."
type: how-to
covers:
  - extension-point:XF:content-pages
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If members post content through your add-on, the content needs a page that lists it, a page for each item, and forms to post and edit it. This guide is for add-on developers. It builds those pages for the example `Demo\Example:Item`, with the methods that decide who can see and edit an item. The guides that add reactions, tags, search, reports and other features continue from these pages.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md). The examples use `Demo\Example:Item`, `Demo\Example:Category` and the empty `ItemFinder` class from that guide.
- [Add a public page](./add-a-public-page.md) for categories, then [save a form that members use](./save-a-form.md#save-a-form-that-members-use). These give you the category's page and its `canView()` method, the form to post an item, and the permissions `view` and `addItem`.
- [Add two more permissions](../options-and-permissions/add-a-permission.md) of the type **Flag** in the permission group `demoExample`: `editOwn` and `editAny`.

## Steps

### Decide who can see and edit an item

Add these methods to the `Item` [entity](../../concepts/data/entities-finders-repositories.md):

```php
public function canView(&$error = null)
{
    if (!$this->Category || !$this->Category->canView($error))
    {
        return false;
    }

    $visitor = \XF::visitor();

    if ($this->item_state == 'moderated')
    {
        return $visitor->hasPermission('demoExample', 'viewModerated')
            || ($visitor->user_id && $visitor->user_id == $this->user_id);
    }

    if ($this->item_state == 'deleted')
    {
        return $visitor->hasPermission('demoExample', 'viewDeleted');
    }

    return true;
}

public function canEdit(&$error = null)
{
    $visitor = \XF::visitor();
    if (!$visitor->user_id)
    {
        return false;
    }

    if ($visitor->hasPermission('demoExample', 'editAny'))
    {
        return true;
    }

    return $visitor->user_id == $this->user_id
        && $visitor->hasPermission('demoExample', 'editOwn');
}

public function isVisible()
{
    return $this->item_state == 'visible';
}
```

- XenForo calls `canView()` wherever it might show an item, such as in search results and alerts. Someone who can't see the category can't see its items.
- Every item is `visible` until you [hold items for approval](../moderation/add-an-approval-queue-handler.md) or [soft-delete them](../moderation/soft-delete-content.md). You can add the permissions `viewModerated` and `viewDeleted` then. Until they exist, those checks return `false`, so nobody sees a hidden item by accident.
- `isVisible()` says whether an item is visible to everyone who can see the category, whoever the current visitor is.

### Leave hidden items out of lists

`canView()` protects one item at a time. So that a list's page numbers are right too, add the same rule to `ItemFinder`, the item's [finder](../data/create-a-finder.md):

```php
public function applyVisibilityChecks()
{
    $visitor = \XF::visitor();
    $states = ['visible'];
    $conditions = [];

    if ($visitor->hasPermission('demoExample', 'viewDeleted'))
    {
        $states[] = 'deleted';
    }

    if ($visitor->hasPermission('demoExample', 'viewModerated'))
    {
        $states[] = 'moderated';
    }
    else if ($visitor->user_id)
    {
        $conditions[] = ['item_state' => 'moderated', 'user_id' => $visitor->user_id];
    }

    $conditions[] = ['item_state', $states];

    return $this->whereOr($conditions);
}
```

### Write the controller

Create `src/addons/Demo/Example/Pub/Controller/ItemController.php`:

```php
<?php

namespace Demo\Example\Pub\Controller;

use Demo\Example\Entity\Item;
use Demo\Example\Finder\ItemFinder;
use XF\ControllerPlugin\EditorPlugin;
use XF\Mvc\ParameterBag;
use XF\Pub\Controller\AbstractController;

class ItemController extends AbstractController
{
    protected function preDispatchController($action, ParameterBag $params)
    {
        if (!\XF::visitor()->hasPermission('demoExample', 'view'))
        {
            throw $this->exception($this->noPermission());
        }
    }

    public function actionIndex(ParameterBag $params)
    {
        if ($params->item_id)
        {
            return $this->rerouteController(self::class, 'view', $params);
        }

        $page = $this->filterPage();
        $perPage = 20;

        $finder = $this->finder(ItemFinder::class)
            ->applyVisibilityChecks()
            ->with(['Category', 'User'])
            ->order('item_date', 'DESC')
            ->limitByPage($page, $perPage);
        $total = $finder->total();

        $this->assertValidPage($page, $perPage, $total, 'demo-items');
        $this->assertCanonicalUrl($this->buildPaginatedLink('demo-items', null, $page));

        $viewParams = [
            'items' => $finder->fetch()->filterViewable(),
            'total' => $total,
            'page' => $page,
            'perPage' => $perPage,
        ];
        return $this->view('Demo\Example:Item\Listing', 'demo_example_item_list', $viewParams);
    }

    public function actionView(ParameterBag $params)
    {
        $item = $this->assertViewableRecord(Item::class, $params->item_id, ['Category', 'User']);

        $this->assertCanonicalUrl($this->buildLink('demo-items', $item));

        $viewParams = ['item' => $item];
        return $this->view('Demo\Example:Item\View', 'demo_example_item_view', $viewParams);
    }

    public function actionEdit(ParameterBag $params)
    {
        $item = $this->assertViewableRecord(Item::class, $params->item_id);
        if (!$item->canEdit($error))
        {
            return $this->noPermission($error);
        }

        if ($this->isPost())
        {
            $input = [
                'title' => $this->filter('title', 'str'),
                'message' => $this->plugin(EditorPlugin::class)->fromInput('message'),
            ];
            $this->formAction()->basicEntitySave($item, $input)->run();

            return $this->redirect($this->buildLink('demo-items', $item));
        }

        $viewParams = ['item' => $item];
        return $this->view('Demo\Example:Item\Edit', 'demo_example_item_edit', $viewParams);
    }
}
```

- `filterPage()` reads `page` from the URL. `assertValidPage()` sends someone who asks for a page after the last one to the last page.
- `filterViewable()` calls each item's `canView()`, which catches anything the finder's conditions can't express. Load `Category` with every list of items, or `canView()` runs a query for each category.
- `assertViewableRecord()` loads one item and calls its `canView()`. The visitor sees an error if the item doesn't exist or they can't view it. Use it at the start of every action for an item.

### Add the route

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:route Demo/Example:demo-items --type=public --format=':int<item_id,title>/' --context=demoExample --controller=ItemController --no-controller
```

You can also [use the admin control panel](./add-a-public-page.md#add-the-route-in-the-admin-control-panel). The [route](../../concepts/architecture/routing.md) format gives each item an address such as `demo-items/my-first-item.1/`.

### Add the templates

[Add three public templates](../templates/add-a-template.md), and the [phrases](../templates/add-a-phrase.md) `demo_example_items` ("Items") and `demo_example_edit_item` ("Edit item").

`demo_example_item_list` shows the items, with page numbers when there's more than one page:

```html
<xf:title page="{$page}">{{ phrase('demo_example_items') }}</xf:title>

<div class="block">
    <div class="block-container">
        <div class="block-body">
            <xf:if is="$items is not empty">
                <xf:foreach loop="$items" value="$item">
                    <div class="block-row">
                        <a href="{{ link('demo-items', $item) }}">{$item.title}</a>
                        <div class="u-muted">
                            <xf:username user="{$item.User}" defaultname="{$item.username}" />
                            &middot; <xf:date time="{$item.item_date}" />
                        </div>
                    </div>
                </xf:foreach>
            <xf:else />
                <div class="block-row">{{ phrase('no_items_to_display') }}</div>
            </xf:if>
        </div>
    </div>

    <xf:pagenav page="{$page}" perpage="{$perPage}" total="{$total}"
        link="demo-items"
        wrapperclass="block-outer block-outer--after" />
</div>
```

`demo_example_item_view` shows one item:

```html
<xf:title>{$item.title}</xf:title>
<xf:breadcrumb href="{{ link('demo-categories', $item.Category) }}">{$item.Category.title}</xf:breadcrumb>

<xf:pageaction if="$item.canEdit()">
    <xf:button href="{{ link('demo-items/edit', $item) }}" icon="edit">{{ phrase('edit') }}</xf:button>
</xf:pageaction>

<div class="block">
    <div class="block-container">
        <div class="block-body block-row">
            {{ bb_code($item.message, 'demo_item', $item) }}
        </div>
        <div class="block-footer">
            <xf:username user="{$item.User}" defaultname="{$item.username}" />
            &middot; <xf:date time="{$item.item_date}" />
        </div>
    </div>
</div>
```

`bb_code()` turns the message's [BB code](../../../manual/concepts/content/bb-code.md) into safe HTML. `defaultname` shows the author's name if their account no longer exists.

`demo_example_item_edit` has the same fields as the form to post an item, filled in:

```html
<xf:title>{{ phrase('demo_example_edit_item') }}</xf:title>
<xf:breadcrumb href="{{ link('demo-items', $item) }}">{$item.title}</xf:breadcrumb>

<xf:form action="{{ link('demo-items/edit', $item) }}" ajax="true" class="block">
    <div class="block-container">
        <div class="block-body">
            <xf:textboxrow name="title" value="{$item}" label="{{ phrase('title') }}" />
            <xf:editorrow name="message" value="{$item.message}" label="{{ phrase('message') }}" />
        </div>
        <xf:submitrow icon="save" sticky="true" />
    </div>
</xf:form>
```

### Connect the form that posts an item

1. In `CategoryController::actionAddItem()`, replace the call to `save()` and the redirect after it, so that the member goes to the new item. Its author can see it even while it's waiting for approval:

   ```php
   $item = $creator->save();

   return $this->redirect($this->buildLink('demo-items', $item));
   ```

2. In the `demo_example_category_view` template, link to the form:

   ```html
   <xf:pageaction if="$category.canAddItem()">
       <xf:button href="{{ link('demo-categories/add-item', $category) }}" icon="add">{{ phrase('demo_example_add_item') }}</xf:button>
   </xf:pageaction>
   ```

## Check that it worked

1. As a member with the permissions `view`, `addItem` and `editOwn`, open a category and post an item with some bold text. Its page opens, and the text is bold.
2. Select **Edit**, change the title and save. The page shows the new title, and the URL changes to match.
3. Open `index.php?demo-items/`. The item is in the list. After you post more than 20 items, page numbers appear. The service allows ten items a day for each member, so raise that limit while you test.
4. As a member without the permission `editAny`, open someone else's item. There's no **Edit** button, and adding `edit` to the end of the URL shows an error.

## Related

- [Create or use a controller plugin](./use-a-controller-plugin.md): share the list with other pages, such as a category's
- [Register a content type](../content/register-a-content-type.md): the first step for reactions, tags, search and other features
- [Content features](../content/index.md)
- [Soft-delete and restore your content](../moderation/soft-delete-content.md): add a delete action
- [Check your content for spam](../payments-captcha-and-spam/check-content-for-spam.md): when members post, and when they edit
- [Security in add-ons](../../concepts/architecture/security.md)
