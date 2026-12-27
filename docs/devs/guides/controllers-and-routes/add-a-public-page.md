---
title: Add a public page
description: Write a public controller, connect it to a URL with a route, and show a template to members and guests.
type: how-to
covers:
  - extension-point:XF:public-controller-route
  - acp-navigation:XF:routes
  - route:XF:admin:routes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

To give your add-on a page on the public site, write a controller and add a [route](../../concepts/architecture/routing.md) that connects a URL to it. This guide is for add-on developers. The example adds a list of categories at `demo-categories/`, and a page for each category. For one page on your own board, [a page node with a PHP callback](#use-a-page-node-instead) can be enough.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- [Create an entity](../data/create-an-entity.md) for the data to show. The examples use `Demo\Example:Category`, with the columns `category_id` and `title`.

## Steps

### Write the controller

Create `src/addons/Demo/Example/Pub/Controller/CategoryController.php`:

```php
<?php

namespace Demo\Example\Pub\Controller;

use Demo\Example\Entity\Category;
use XF\Mvc\ParameterBag;
use XF\Pub\Controller\AbstractController;

class CategoryController extends AbstractController
{
    public function actionIndex(ParameterBag $params)
    {
        if ($params->category_id)
        {
            return $this->rerouteController(self::class, 'view', $params);
        }

        $this->assertCanonicalUrl($this->buildLink('demo-categories'));

        $viewParams = [
            'categories' => $this->finder(Category::class)->order('title')->fetch(),
        ];
        return $this->view('Demo\Example:Category\Listing', 'demo_example_category_list', $viewParams);
    }

    public function actionView(ParameterBag $params)
    {
        $category = $this->assertRecordExists(Category::class, $params->category_id);

        $this->assertCanonicalUrl($this->buildLink('demo-categories', $category));

        $viewParams = [
            'category' => $category,
        ];
        return $this->view('Demo\Example:Category\View', 'demo_example_category_view', $viewParams);
    }
}
```

Each public method whose name starts with `action` answers a URL, and must return a [reply](../../concepts/architecture/controller-replies.md). A URL that names a category but no action calls `actionIndex()`, so that method hands over to `actionView()`. The first argument of `view()` is the name of a [view class](../../concepts/architecture/renderers-and-views.md), which doesn't have to exist.

XenForo turns away banned members, and visitors who can't view the board, before your action runs. Limits on your own page are yours to check. To let only some members in, [add a permission](../options-and-permissions/add-a-permission.md).

### Add the route in the admin control panel

1. Go to **Development > Navigation > Routes**.
2. Select **Add route...**, then **Public**.
3. In **Route prefix**, enter `demo-categories`. This is the first part of the URL.
4. In **Route format**, enter `:int<category_id,title>/`. This matches the category in a URL such as `demo-categories/my-title.5/`, and passes `category_id` to the action.
5. In **Section context**, enter `demoExample`. This is the ID of the navigation tab to select, if you [add a navigation entry](./add-a-navigation-entry.md).
6. In **Controller**, enter `Demo\Example\Pub\Controller\CategoryController`.
7. In **Add-on**, select your add-on.
8. Select **Save**.

What follows the matched part of the URL is the action. For example, `demo-categories/my-title.5/mark-read` calls `actionMarkRead()`.

### Add the route from the command line

Instead of using the form, you can run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:route Demo/Example:demo-categories --type=public --format=':int<category_id,title>/' --context=demoExample --controller=CategoryController --no-controller
```

The output includes `Route 'demo-categories/' registered successfully.` The `--no-controller` option stops the command from generating a controller, because you have one.

### Add the templates

[Add two public templates](../templates/add-a-template.md). In `demo_example_category_list`, link to each category:

```html
<xf:title>{{ phrase('demo_example_categories') }}</xf:title>

<div class="block">
    <div class="block-container">
        <div class="block-body">
            <xf:foreach loop="$categories" value="$category">
                <div class="block-row">
                    <a href="{{ link('demo-categories', $category) }}">{$category.title}</a>
                </div>
            </xf:foreach>
        </div>
    </div>
</div>
```

In `demo_example_category_view`, show one category:

```html
<xf:title>{$category.title}</xf:title>
<xf:breadcrumb href="{{ link('demo-categories') }}">{{ phrase('demo_example_categories') }}</xf:breadcrumb>

<div class="block">
    <div class="block-container">
        <div class="block-body block-row">{$category.title}</div>
    </div>
</div>
```

Then [add the phrase](../templates/add-a-phrase.md) `demo_example_categories`.

### Use a page node instead

A page node is a page that an administrator [creates in the admin control panel](../../../manual/running/forums-and-content/nodes/create-a-page.md). Its **PHP callback** runs a method of yours each time someone views the page, so you need no controller, route or template of your own. That's enough for one page, at one address, on one board. Write a controller if the page needs more addresses or a form that saves something, or if it's part of an add-on that you release, because an add-on's data can't include nodes.

1. Put the method in a class in your add-on. It must be public and static:

   ```php
   <?php

   namespace Demo\Example\Page;

   use Demo\Example\Entity\Category;
   use XF\Mvc\Reply\AbstractReply;
   use XF\Mvc\Reply\View;
   use XF\Pub\Controller\AbstractController;

   class CategoryList
   {
       public static function prepare(AbstractController $controller, AbstractReply &$reply)
       {
           if ($reply instanceof View)
           {
               $reply->setParam('categories', \XF::finder(Category::class)->order('title')->fetch());
           }
       }
   }
   ```

   `$controller` gives you the request, as in `$controller->filter('page', 'uint')`. The return value is ignored. To send the visitor somewhere else or show an error, replace `$reply`, as in `$reply = $controller->noPermission();`.

   This example lists every category. If your entity has a `canView()` method, add `->filterViewable()` after `fetch()`, so that visitors see only the categories they can view.

2. In the page's **PHP callback**, enter the class `Demo\Example\Page\CategoryList` and the method `prepare`.

3. In **Template HTML**, use the variable:

   ```html
   <xf:foreach loop="$categories" value="$category">
       <p>{$category.title}</p>
   </xf:foreach>
   ```

XenForo checks that the visitor can view the page before it runs the method.

## Check that it worked

1. Open `index.php?demo-categories/` on your board. The list appears.
2. Select a category. Its page appears, with the category's title and ID in the URL.

With debug mode on, which development mode turns on, a "The requested page could not be found." error ends with a code if the URL didn't reach an action. `invalid_route` means that no route matched the URL, `invalid_controller` that the controller's class wasn't found, and `invalid_action` that it has no method for the action.

## Related

- [Routing](../../concepts/architecture/routing.md): every part of a route format, and sub-names
- [Input filtering](../../concepts/architecture/input-filtering.md): read what a form or URL sends
- [Save a form from a controller](./save-a-form.md)
- [Build pages for your content](./build-content-pages.md): an item page, a list with page numbers, and a form to edit
- [Create or use a controller plugin](./use-a-controller-plugin.md)
- [Add a control panel page](./add-a-control-panel-page.md)
- [`xf-make` commands](../../reference/commands/xf-make.md)
