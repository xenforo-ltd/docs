---
title: Add a REST API endpoint
description: Add an API route and an API controller whose actions check scopes and permissions and return API results.
type: how-to
covers:
  - extension-point:XF:api-endpoint
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An endpoint is a URL of the [REST API](../../rest-api/index.md) that other software sends requests to. As an add-on developer, add endpoints when apps, scripts or other sites should be able to read or change your add-on's content. This example adds three: list the items at `demo-items/`, create an item at the same URL, and get one item at `demo-items/5/`.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md), and [choose the fields the API returns](./return-api-results.md). The examples use `Demo\Example:Item`, which belongs to a `Demo\Example:Category`.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md). The API uses the item's `canView()` method and the category's `canAddItem()` method from there, and `CreatorService` from [Create a service](../data/create-a-service.md).
- [Add two API scopes](./add-an-api-scope.md), here `demo_item:read` and `demo_item:write`.
- [Add the permissions](../options-and-permissions/add-a-permission.md) your content needs. The examples use `view` and `addItem` in the permission group `demoExample`.

## Steps

### Write the controllers

A controller is the class whose methods answer requests. By convention, one controller answers for the list and another for a single item.

1. Create `src/addons/Demo/Example/Api/Controller/ItemsController.php`:

   ```php
   <?php

   namespace Demo\Example\Api\Controller;

   use Demo\Example\Entity\Category;
   use Demo\Example\Entity\Item;
   use Demo\Example\Service\Item\CreatorService;
   use XF\Api\Controller\AbstractController;
   use XF\Mvc\Entity\Entity;
   use XF\Mvc\ParameterBag;

   class ItemsController extends AbstractController
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertApiScopeByRequestMethod('demo_item');
       }

       public function actionGet()
       {
           $page = $this->filterPage();
           $perPage = 20;

           $finder = $this->finder(Item::class)
               ->with('api')
               ->where('item_state', 'visible')
               ->order('item_date', 'DESC')
               ->limitByPage($page, $perPage);
           $total = $finder->total();

           $this->assertValidApiPage($page, $perPage, $total);

           $items = $finder->fetch();
           if (\XF::isApiCheckingPermissions())
           {
               $items = $items->filterViewable();
           }

           return $this->apiResult([
               'items' => $items->toApiResults(),
               'pagination' => $this->getPaginationData($items, $page, $perPage, $total),
           ]);
       }

       public function actionPost()
       {
           $this->assertRequiredApiInput(['category_id', 'title', 'message']);
           $this->assertRegisteredUser();

           $category = $this->assertViewableApiRecord(
               Category::class,
               $this->filter('category_id', 'uint')
           );
           if (\XF::isApiCheckingPermissions() && !$category->canAddItem($error))
           {
               return $this->noPermission($error);
           }

           $creator = $this->service(CreatorService::class, $category);
           $creator->setTitle($this->filter('title', 'str'));
           $creator->setMessage($this->filter('message', 'str'));

           if (!$creator->validate($errors))
           {
               return $this->error($errors);
           }

           $item = $creator->save();

           return $this->apiSuccess([
               'item' => $item->toApiResult(Entity::VERBOSITY_VERBOSE),
           ]);
       }
   }
   ```

2. Create `ItemController.php` in the same folder:

   ```php
   <?php

   namespace Demo\Example\Api\Controller;

   use Demo\Example\Entity\Item;
   use XF\Api\Controller\AbstractController;
   use XF\Mvc\Entity\Entity;
   use XF\Mvc\ParameterBag;

   class ItemController extends AbstractController
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertApiScopeByRequestMethod('demo_item');
       }

       public function actionGet(ParameterBag $params)
       {
           $item = $this->assertViewableApiRecord(Item::class, $params->item_id, 'api');

           return $this->apiResult([
               'item' => $item->toApiResult(Entity::VERBOSITY_VERBOSE),
           ]);
       }
   }
   ```

An action's name is `action`, the HTTP method, then the rest of the URL. `POST demo-items/5/publish` calls `actionPostPublish()` in `ItemController`. In XenForo's own API, `POST` to a single item changes it, and `DELETE` deletes it.

### Add the routes

Run these in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:route Demo/Example:demo-items --type=api --controller=ItemsController --api-scope=demo_item --no-controller
php cmd.php xf-make:route Demo/Example:demo-items --type=api --sub-name=- --format=':+int<item_id>/' --controller=ItemController --api-scope=demo_item --no-controller
```

The output includes `Route 'demo-items/' registered successfully.`, then the same for `demo-items/-`. Without `--api-scope`, the command creates a scope named after the controller. `--no-controller` stops it from generating controllers, because you have them.

To use the admin control panel instead, go to **Development > Navigation > Routes**, select **Add route...**, then **API**. Fill in the form as for [a public page](../controllers-and-routes/add-a-public-page.md), with the full class names in **Controller**. For the second route, enter `-` in **Sub-name** and `:+int<item_id>/` in **Route format**. The `+` makes the ID required, so that URLs without one go to the first route.

### Check access

XenForo refuses requests without a valid key or token, and members who are banned or can't view the board, before your action runs. The rest is up to you:

- **Check permissions as you would on a page.** `\XF::visitor()` is the member that the request acts as, or a guest.
- **Put the checks inside `\XF::isApiCheckingPermissions()`.** It's `false` when a super user key asks to ignore permissions. `assertViewableApiRecord()` does this for you.
- **Check input that changes data.** [Input filtering](../../concepts/architecture/input-filtering.md) works as it does in other controllers. Use the same [service](../data/create-a-service.md) as your public controller, so that both follow the same rules.

To refuse a request, return `$this->noPermission()`, `$this->notFound()`, or an error of your own with a code that software can recognize:

```php
return $this->apiError(\XF::phrase('demo_example_category_is_closed'), 'category_closed');
```

## Check that it worked

[Create an API key](../../../manual/running/communication-and-seo/integrations/create-an-api-key.md) with your two scopes. Make it a user key for a member who has the permissions. Then send a request, with the ID of a category that exists as `category_id`:

```bash
curl -H 'XF-Api-Key: <api-key>' -d category_id=1 -d title=Hammer -d message=Hello https://example.com/api/demo-items/
```

The response has `"success": true` and the new item. Open `https://example.com/api/demo-items/` with the same header and without `-d` to see it in the list. On a board without [friendly URLs](../../../manual/installing/server/set-up-friendly-urls.md), use `index.php?api/` in place of `api/`.

If the error code is `endpoint_not_found`, `reason`, in `params`, says why:

| Reason | Cause |
| --- | --- |
| `invalid_route` | No route matches the URL, or the controller's class wasn't found |
| `invalid_action` | The controller has no method for the URL |
| `invalid_method` | It has one, but for another HTTP method |

## Undo the change

Delete the two routes at **Development > Navigation > Routes**, on the **API** tab, then the controllers, and [remove the scopes](./add-an-api-scope.md#undo-the-change).

## Related

- [Return entities from the REST API](./return-api-results.md)
- [Document REST API endpoints](./document-api-endpoints.md)
- [Make your first API request](../../rest-api/make-your-first-api-request.md): keys, headers and acting as a member
- [Routing](../../concepts/architecture/routing.md)
