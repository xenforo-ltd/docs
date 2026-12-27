---
title: Create or use a controller plugin
description: Use XenForo's shared controller code for deleting, restoring, reactions, reports and more, or write a plugin that your own controllers share.
type: how-to
covers:
  - extension-point:XF:controller-plugin
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A controller plugin is a class that holds actions which several controllers share. Use one of XenForo's to delete, restore or react to your add-on's content without writing the forms yourself, or create your own to avoid repeating code. This guide is for add-on developers.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have a [public](./add-a-public-page.md) or [admin](./add-a-control-panel-page.md) controller to use the plugin in. Plugins work in both. The plugin that you create here lists items for the public `CategoryController`, and continues from [Build pages for your content](./build-content-pages.md).

## Steps

### Use one of XenForo's plugins

Get the plugin with `$this->plugin()`, and return the reply from its method. This example adds a delete action to the admin controller for categories:

```php
use XF\ControllerPlugin\DeletePlugin;

// In the controller class:
public function actionDelete(ParameterBag $params)
{
    $category = $this->assertRecordExists(Category::class, $params->category_id);

    $plugin = $this->plugin(DeletePlugin::class);
    return $plugin->actionDelete(
        $category,
        $this->buildLink('demo-categories/delete', $category),
        null,
        $this->buildLink('demo-categories'),
        $category->title
    );
}
```

The arguments after the category are the URL of this action, the URL of the category (`null` for no link), the URL to go to afterward, and the title to show. When the page opens, the plugin asks for confirmation. When the form is submitted, it deletes the category.

To show a delete icon in the list, add the `delete` attribute to the row in the template:

```html
<xf:datarow label="{$category.title}" delete="{{ link('demo-categories/delete', $category) }}" />
```

These are the plugins that add-ons most often need, all in the `XF\ControllerPlugin` namespace:

| Plugin | What it does | Checks permission |
| --- | --- | --- |
| `DeletePlugin` | Asks for confirmation, then deletes an entity permanently | No |
| `UndeletePlugin` | [Restores soft-deleted content](../moderation/soft-delete-content.md) | Yes, `canUndelete()` |
| `TogglePlugin` | Saves the on/off switches in an admin control panel list | No |
| `SortPlugin` | Saves a list or tree that was sorted by dragging | No |
| `InlineModPlugin` | Takes an item off the [inline moderation](../moderation/add-inline-moderation.md) selection, such as after deleting it | No |
| `ReactionPlugin` | Adds and lists [reactions](../content/add-reactions.md) | Yes, `canReact()`, when reacting |
| `BookmarkPlugin` | Adds and edits [bookmarks](../content/add-bookmarks.md) | Yes, `canBookmark()` |
| `ContentVotePlugin` | Records a [vote](../content/add-voting.md) | Yes, `canVoteOnContent()` |
| `ReportPlugin` | Shows and saves a [report](../moderation/add-reports.md) | No |
| `EditorPlugin` | `fromInput('message')` turns the editor's HTML into BB code | No |

Where the answer is "No", check in your controller first. In every case, check that the visitor can view the content. In the example above, `preDispatchController()` checks the admin permission.

### Create your own plugin

1. Create the class in your add-on's `ControllerPlugin` directory, with a name that ends in `Plugin`. This one, `src/addons/Demo/Example/ControllerPlugin/ItemPlugin.php`, shows a list of items with page numbers:

   ```php
   <?php

   namespace Demo\Example\ControllerPlugin;

   use XF\ControllerPlugin\AbstractPlugin;
   use XF\Mvc\Entity\Finder;

   class ItemPlugin extends AbstractPlugin
   {
       public function actionList(Finder $itemFinder, $template, array $params = [])
       {
           $page = $this->filterPage();
           $perPage = 20;

           $viewParams = $params + [
               'items' => $itemFinder->order('item_date', 'DESC')->limitByPage($page, $perPage)->fetch(),
               'total' => $itemFinder->total(),
               'page' => $page,
               'perPage' => $perPage,
           ];
           return $this->view('Demo\Example:Item\Listing', $template, $viewParams);
       }
   }
   ```

   You can call the controller's public methods on `$this`, such as `filter()`, `view()` and `error()`. The controller itself is `$this->controller`, which you need to pass to other code.

2. Call it from each controller that needs it:

   ```php
   use Demo\Example\ControllerPlugin\ItemPlugin;
   use Demo\Example\Finder\ItemFinder;

   // In CategoryController:
   public function actionItems(ParameterBag $params)
   {
       $category = $this->assertViewableRecord(Category::class, $params->category_id);

       $finder = $this->finder(ItemFinder::class)
           ->applyVisibilityChecks()
           ->with('User')
           ->where('category_id', $category->category_id);

       $plugin = $this->plugin(ItemPlugin::class);
       return $plugin->actionList($finder, 'demo_example_item_list', ['category' => $category]);
   }
   ```

   `applyVisibilityChecks()` and the template `demo_example_item_list` come from [Build pages for your content](./build-content-pages.md).

3. In that template, give the page links the right address on both pages. `$category` is set only on a category's list:

   ```html
   <xf:pagenav page="{$page}" perpage="{$perPage}" total="{$total}"
       link="{{ $category ? 'demo-categories/items' : 'demo-items' }}" data="{$category}"
       wrapperclass="block-outer block-outer--after" />
   ```

A plugin's methods have no URLs of their own, so nobody can open one unless a controller calls it. Other add-ons can [extend your plugin](../extending/extend-a-class.md) like any other class.

## Check that it worked

Open the action's URL. For the delete example, open the list in the admin control panel, and select the delete icon beside a test category. The confirmation appears, and after you confirm, the list no longer has the category. Confirming deletes it permanently.

## Related

- [Controller replies](../../concepts/architecture/controller-replies.md)
- [Security in add-ons](../../concepts/architecture/security.md)
- [Create a service](../data/create-a-service.md): share logic that isn't tied to a page
- [Change an existing controller action](./change-a-controller-action.md)
