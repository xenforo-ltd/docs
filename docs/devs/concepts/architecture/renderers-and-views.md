---
title: Response renderers and view classes
description: How replies are rendered as HTML, JSON, XML, RSS or raw output, and when to use a view class to shape the output.
type: explanation
covers:
  - concept:XF:renderers-and-views
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A controller action, the method that answers a URL, returns a [reply](./controller-replies.md), and a renderer turns that reply into the response: a page, JSON, a feed or a file. A view class is an optional class of yours that shapes the output of one view reply, the kind that `$this->view()` creates. As an add-on developer, you need one only when a [template](../systems/templates.md) on its own isn't enough, such as for an RSS feed, a download or custom JSON.

## Response types

Every request has a response type, which decides the renderer. It's `html` unless one of these says otherwise. A later one overrides an earlier one:

1. An extension at the end of the [route](./routing.md) path. `forums/-/index.rss` asks for `rss`.
2. The `_xfResponseType` request parameter. `XF.ajax()` sends `json`, as [Make AJAX requests and return JSON](../../guides/javascript/make-ajax-requests.md) describes.
3. A call to `$this->setResponseType('raw')` in the action.

| Type | Content type | View class method | Without that method |
| --- | --- | --- | --- |
| `html` | `text/html` | `renderHtml()` | Renders the reply's template |
| `json` | `application/json` | `renderJson()` | Returns the template's HTML, with the title, CSS and JavaScript it needs |
| `rss` | `application/rss+xml` | `renderRss()` | Returns the error "The requested page cannot be represented in this format.", or an empty response if the reply names no template |
| `xml` | `application/xml` | `renderXml()` | Does the same as `rss` |
| `raw` | None: set it in the view class | `renderRaw()` | Returns an empty response |

XenForo renders any type it doesn't recognize as HTML. The REST API has a renderer of its own, and its controllers don't use view classes. See [Return entities from the REST API](../../guides/api-and-webhooks/return-api-results.md).

Only the `html` type puts the output inside the page's header, navigation and footer.

## View class names

The first argument of `$this->view()` names the view class. It's usually a [short name](./class-names.md):

```php
return $this->view('Demo\Example:Item\Find', '', ['items' => $items]);
```

In a public controller, that name stands for the class `Demo\Example\Pub\View\Item\Find`. In an admin controller, it stands for `Demo\Example\Admin\View\Item\Find`.

If the class doesn't exist, XenForo uses the general `XF\Mvc\View` class and renders the template. Most of XenForo's own view names have no class behind them.

## What a view class does

A view class extends `XF\Mvc\View` and has one method for each response type it handles. This one returns search results as JSON, for a request that asked for `json`:

```php
<?php

namespace Demo\Example\Pub\View\Item;

use XF\Mvc\View;

class Find extends View
{
    public function renderJson()
    {
        $results = [];
        foreach ($this->params['items'] as $item)
        {
            $results[] = [
                'id' => $item->item_id,
                'text' => $item->title,
            ];
        }

        return ['results' => $results];
    }
}
```

These are available inside it:

- `$this->params` holds the variables from the reply.
- `$this->response` is the response, for headers. For a CSV download, call `$this->response->contentType('text/csv')` and `$this->response->setDownloadFileName('items.csv')`.
- `$this->renderTemplate('public:demo_example_item', $params)` returns a template as HTML.

What the method returns becomes the output. `renderJson()` must return an array, and the others return a string. `renderRaw()` can also return `$this->response->responseFile($path)` or `responseStream($stream)`, which send a file without loading it all into memory.

If the method returns nothing, XenForo does what the last column of the table says. Changes that the method made to `$this->params` are kept, so `renderHtml()` can prepare a variable for the template. In the array from `renderJson()`, an `html` key set to `null` is filled in with the template's HTML.

XenForo adds some values of its own to JSON, such as a logged-in member's count of unviewed alerts in `visitor`.

## When to use one

Use a view class when the format needs code: a feed, an export or a file. Keep queries and permission checks in the controller, so that the view class only formats what it's given.

You don't need one to:

- show a page, which a template does
- add a few values to a JSON response, which `setJsonParam()` on the reply does

To change the output of a view that belongs to XenForo or another add-on, [extend its view class](../../guides/extending/extend-a-class.md) by its full name. This works even if the class has no file, because XenForo uses `XF\Mvc\View` in its place.

## Related

- [Controller replies](./controller-replies.md): the other reply types, and what each becomes in HTML and JSON
- [Ship a template](../../guides/templates/add-a-template.md)
- [The request lifecycle](./request-lifecycle.md): when rendering happens, and the events around it
- [The abstracted file system](../data/file-system.md): read the file that you send
