---
title: Controller replies
description: The reply types a controller action returns (view, redirect, error, message, exception and reroute) and how they become a response.
type: explanation
covers:
  - concept:XF:controller-replies
replaces:
  - /devs/controller-basics
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A controller is a class that handles requests, and each of its public methods whose name starts with `action` answers one URL. An action doesn't print anything. It returns a reply: an object that says what the response should be, such as "show this template" or "go to this URL". XenForo then renders the reply as HTML or JSON, whichever the request asked for. As an add-on developer, you return replies from your own actions, and change them when you [extend](./class-extensions.md) someone else's.

[Routing and link building](./routing.md) covers how a URL finds its action. If an action returns nothing, XenForo shows "The requested page could not be found."

## The reply types

| Reply | Create it with | What the visitor gets |
| --- | --- | --- |
| View | `$this->view()` | A page made from a template |
| Redirect | `$this->redirect()` | Another URL |
| Error | `$this->error()` | An error message |
| Message | `$this->message()` | A message that isn't an error |
| Reroute | `$this->rerouteController()` | The reply of another action |
| Exception | `throw $this->exception()` | The reply it contains, at once |

The classes are in `XF\Mvc\Reply`. REST API controllers have one more, covered in [Return entities from the REST API](../../guides/api-and-webhooks/return-api-results.md).

## View

```php
$viewParams = [
    'category' => $category,
    'items' => $items,
];
return $this->view('Demo\Example:Category\View', 'demo_example_category_view', $viewParams);
```

The arguments are the name of a [view class](./renderers-and-views.md), the [template](../systems/templates.md), and the variables the template can use. Here, the template has `$category` and `$items`. The view class doesn't have to exist, and usually doesn't. Give it a name of its own anyway, so that another add-on can recognize the page or supply the class.

## Redirect

```php
return $this->redirect($this->buildLink('demo-categories', $category));
```

This is the usual reply after saving a form. The second argument is a message, which is "Your changes have been saved." if you leave it out. Visitors normally see it only when XenForo's JavaScript sent the request and stays on the page.

The redirect is temporary, with status 303. For a page that has moved for good, `$this->redirectPermanently()` sends status 301.

## Error and message

```php
return $this->error(\XF::phrase('demo_example_category_closed'), 403);
```

Both take the text and an HTTP status code. The code is 200 if you leave it out, so give one, such as 403 or 404, when search engines and other programs need to know that the request failed. `error()` also accepts an array of errors, such as those from the `getErrors()` method of an [entity](../data/entities-finders-repositories.md), an object for a database record.

Two common errors have their own methods. `$this->notFound()` replies with "The requested page could not be found." and status 404. `$this->noPermission()` replies with status 403. On the public site it shows guests the login form, because logging in may give them the permission.

## Exception

Returning a reply works only in the action itself. In a method that the action calls, throw the reply instead, and the action stops there:

```php
protected function assertCategoryOpen(Category $category): void
{
    if (!$category->is_open)
    {
        throw $this->exception($this->error(\XF::phrase('demo_example_category_closed'), 403));
    }
}
```

`exception()` accepts any reply, including a redirect. XenForo's own methods whose names start with `assert` work like this:

- `assertRecordExists()` returns an entity, or stops with a 404 error.
- `assertViewableRecord()` also stops if the entity's `canView()` method returns `false`.
- `assertPostOnly()` stops unless the request is a `POST`.

Any code can also throw an `XF\PrintableException`, whose message is shown as an error.

## Reroute

```php
return $this->rerouteController(self::class, 'view', $params);
```

A reroute runs another action and uses its reply. The visitor's browser isn't involved, so the URL stays the same. The arguments are the controller, the action without `action` at the start, and the parameters to give it. The other controller's checks run too. `$this->reroutePath('members/')` does the same with a route path.

## How a reply becomes a response

The same reply suits both a normal page load and a request from XenForo's JavaScript, which asks for JSON:

| Reply | As HTML | As JSON |
| --- | --- | --- |
| View | The template, inside the page's header, navigation and footer | The template's HTML, with the CSS and JavaScript it needs |
| Redirect | A `Location` header | The URL and the message, which the JavaScript acts on |
| Error | An error page | The errors, and HTML to show in an overlay |
| Message | A message page | The message |

You don't have to check which one was asked for. [Make AJAX requests](../../guides/javascript/make-ajax-requests.md) covers the JavaScript side, and [Response renderers and view classes](./renderers-and-views.md) the other formats.

Every reply also has methods to adjust the response before you return it:

- `setResponseCode()` and `setResponseHeader()` set the HTTP status and headers.
- `setJsonParam()` adds a value to a JSON response.
- `setPageParam()` sets a variable for the page around the template, such as `skipSidebarWidgets`.

## Replies from actions you extend

When you extend a controller, call the original action and change the reply it returns. That reply may not be the one you expect: a page that usually returns a view can return an error or a redirect. Check its class first:

```php
public function actionView(ParameterBag $params)
{
    $reply = parent::actionView($params);

    if ($reply instanceof \XF\Mvc\Reply\View)
    {
        $reply->setParam('demoItems', $this->getDemoItems());
    }

    return $reply;
}
```

[Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md) has the full steps.

## Related

- [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md): a controller from start to finish
- [The request lifecycle](./request-lifecycle.md): what runs before and after the action
- [Request input and filtering](./input-filtering.md): read what the visitor sent
- [Create or use a controller plugin](../../guides/controllers-and-routes/use-a-controller-plugin.md): share actions between controllers
