---
title: Make AJAX requests and return JSON
description: Call XenForo routes from JavaScript with `XF.ajax()` and return JSON from a controller.
type: how-to
covers:
  - extension-point:XF:js-ajax
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

`XF.ajax()` calls a XenForo page from JavaScript and gives you the reply as JSON, without reloading the page. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, use it when a control saves or fetches something. The page it calls is an ordinary [controller](../controllers-and-routes/add-a-public-page.md) action. This example archives an item when a member selects a link.

For a form, you may not need any JavaScript: `ajax="true"` on the `<xf:form>` tag submits it this way for you.

## Before you start

- [Build pages for your content](../controllers-and-routes/build-content-pages.md), so that you have a route and a controller. The example's route is `demo-items`, and its content is an [entity](../../concepts/data/entities-finders-repositories.md) called `Demo\Example:Item`. To try it, add a `BOOL` column named `is_archived` to [the entity and its table](../data/create-an-entity.md).
- [Write an event handler](./write-an-event-handler.md) to make the request from.

## Steps

1. In the controller, add an action that returns a reply. `setJsonParams()` adds your own values to the JSON:

   ```php
   public function actionArchive(ParameterBag $params)
   {
       $this->assertPostOnly();

       $item = $this->assertViewableRecord(Item::class, $params->item_id);
       if (!$item->canArchive())
       {
           return $this->noPermission();
       }

       $item->is_archived = $this->filter('archive', 'bool');
       $item->save();

       $reply = $this->message(\XF::phrase('demo_example_item_updated'));
       $reply->setJsonParams([
           'isArchived' => $item->is_archived,
       ]);

       return $reply;
   }
   ```

   `ParameterBag` is `XF\Mvc\ParameterBag`, and `Item` is `Demo\Example\Entity\Item`. `canArchive()` is a method you write on the entity.

   Check permissions here, as you would on any page. Anyone can send the request without your button.

2. In the [template](../../../manual/concepts/styles-and-languages/templates.md), put the action's address in the markup, so that XenForo builds the link:

   ```html
   <a href="{{ link('demo-items/archive', $item) }}" data-xf-click="demo-archive">
     {{ phrase('demo_example_archive') }}
   </a>
   ```

3. In the handler, make the request:

   ```js
   DemoExample.ArchiveClick = XF.Event.newHandler({
     eventNameSpace: "DemoExampleArchiveClick",

     init() {},

     click(e) {
       e.preventDefault();

       XF.ajax(
         "POST",
         this.target.getAttribute("href"),
         { archive: true },
         this.handleResponse.bind(this),
       );
     },

     handleResponse(data) {
       this.target.classList.toggle("is-archived", data.isArchived === true);
     },
   });

   XF.Event.register("click", "demo-archive", "DemoExample.ArchiveClick");
   ```

The arguments are the method, the address, the data, a function to call with the reply, and an optional object of [options](#request-options). The data can be an object, a `FormData` object or a `<form>` element. Read it in the controller with [`filter()`](../../concepts/architecture/input-filtering.md), as for a normal form.

XenForo checks a security token on every JSON request, including GET requests. `XF.ajax()` sends it for you.

## What each reply returns

Use the same [replies](../../concepts/architecture/controller-replies.md) as for a normal page:

| Reply | What the JSON contains | What XenForo does with it |
| --- | --- | --- |
| `$this->message()` | `status` (`ok`), `message` | Shows the message for 3 seconds, and calls your function |
| `$this->redirect()` | `status` (`ok`), `message`, `redirect` | The same. To go to the address, call `XF.redirect(data.redirect)` |
| `$this->view()` | `status` (`ok`), `html` | Calls your function |
| `$this->error()` | `status` (`error`), `errors`, `errorHtml` | Shows the error in an overlay. Your function isn't called |

`$this->noPermission()` returns an error to a member, but a guest gets the login form as a view. If guests can see your control, expect `data.html` in place of your own values.

To return only data, use a view with no template:

```php
$view = $this->view();
$view->setJsonParams(['results' => $results]);

return $view;
```

## Insert HTML from a view

When the action returns a view with a template, `data.html` holds the HTML and the names of the scripts and styles it needs. `XF.setupHtmlInsert()` loads those, then attaches the handlers after you insert the HTML:

```js
XF.setupHtmlInsert(data.html, (html, container) => {
  this.target.replaceWith(html);
});
```

`html` is an element, and `container.title` is the page title that the template set.

## Request options

| Option | What it does |
| --- | --- |
| `skipDefaultSuccess` | Doesn't show the reply's message |
| `skipDefaultSuccessError` | Doesn't show errors from the controller. Your function is called with them in `data.errors` |
| `skipDefault` | Both of the above |
| `skipError` | Doesn't report failed requests, such as a lost connection or a reply that isn't JSON |
| `global` | `false` hides the page's loading indicator |
| `timeout` | How long to wait, in milliseconds. The default is 30 seconds for GET and 60 seconds for other methods |

For example, `{ skipDefault: true }` as the fifth argument lets your function handle errors itself.

`XF.ajax()` also returns a promise. Use `.finally()` for work that must happen whether or not the request succeeds, such as enabling a button again.

## Check that it worked

Select the link. The message appears for 3 seconds, and the link gets the class `is-archived`. In the **Network** tab of the browser's developer tools, the reply is JSON with `status`, `message` and `isArchived`.

## Related

- [Controller replies](../../concepts/architecture/controller-replies.md)
- [Security in add-ons](../../concepts/architecture/security.md): the token and permission checks
- [Use phrases in JavaScript](./use-phrases-in-javascript.md)
- [Add an API endpoint](../api-and-webhooks/add-an-api-endpoint.md): for requests from outside the board
