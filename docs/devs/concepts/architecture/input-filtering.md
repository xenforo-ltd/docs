---
title: Request input and filtering
description: How controllers read request input safely through `filter()` and the input filterer's types, and how uploaded files are read.
type: explanation
covers:
  - concept:XF:input-filtering
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Everything a browser sends, from form fields to the URL's query string, can be missing, the wrong type or made to cause harm. In XenForo, controllers, the classes that [handle requests](./controller-replies.md), read input through `filter()`, which takes a name and a type and always returns a value of that type. As an add-on developer, use it instead of `$_GET` and `$_POST`.

## Reading values

In a [controller](../../guides/controllers-and-routes/add-a-public-page.md), pass one name and type, or an array of them:

```php
$page = $this->filter('page', 'uint');

$input = $this->filter([
    'title' => 'str',
    'category_id' => 'uint',
    'is_open' => 'bool',
    'tag_ids' => 'array-uint',
    'options' => [
        'limit' => 'posint',
        'style' => 'str',
    ],
]);
```

`$input` has exactly the keys you listed. Anything else in the request is left out, so a request can't add fields of its own when you pass the array to the `bulkSet()` method of an [entity](../data/entities-finders-repositories.md), the object for a database record. The nested array reads fields named `options[limit]` and `options[style]`. To read a single nested value, use a dot: `$this->filter('options.limit', 'posint')`.

The values come from the query string and the request body together. If both have the same name, the body wins. The values that a [route](./routing.md) takes from the URL's path aren't included: they're in the action's `ParameterBag`.

Outside a controller, use the request object, `\XF::app()->request()->filter()`. To filter an array you already have, use `\XF::app()->inputFilterer()->filterArray($array, $filters)`.

## Types

| Type | What you get | If the value is missing or wrong |
| --- | --- | --- |
| `str` | Text, trimmed, with control characters removed | `''` |
| `uint` | A whole number, 0 or more | `0` |
| `int` | A whole number | `0` |
| `posint` | A whole number, 1 or more | `1` |
| `num`, `unum`, `float` | A number that can have decimals. `unum` is 0 or more. | `0` |
| `bool` | `true` or `false` | `false` if it's missing or empty. Any other text except `0` gives `true`. |
| `array` | An array. Text inside it is cleaned, but nothing else is checked. | `[]` |
| `array-str`, `array-uint` | An array with every item filtered as the type after `array-`, which can be any type | `[]` |
| `json-array` | An array decoded from JSON text | `[]` |
| `datetime` | A Unix timestamp from a date, in the [visitor](./visitor.md)'s time zone | `0` |
| `timeoffset` | Seconds, from a field with an `amount` and a `unit` such as `days` | `0` |

A few types have longer names that do the same: `string`, `integer`, `unsigned`, `positive-integer` and `boolean`.

Options go after the type, separated by commas:

- `str,no-trim` keeps spaces at the start and end.
- `str,no-clean` keeps control characters.
- `datetime,end` gives the last second of the day.
- `datetime,obj` gives a `DateTime` object, or `null`.

On a board whose database [isn't set up for full Unicode](../../../manual/installing/config/database.md), filtering also removes emoji.

## Missing values

A missing value and an empty one usually look the same. A browser doesn't send a checkbox that isn't ticked, so `bool` turns that into `false`, which is normally what you want.

When the difference matters, put `?` before the type. `$this->filter('category_id', '?uint')` returns `null` if the request has no `category_id`. You can also give a default as the third argument, which is used only when the value is missing: `$this->filter('order', 'str', 'title')`.

## What filtering doesn't do

A filtered value has the right type. It isn't necessarily valid, allowed or safe to print:

- **Validity.** `uint` doesn't check that a category exists, and `str` has no maximum length. Set limits on the [entity's columns](../../guides/data/create-an-entity.md), and compare a value such as a sort order with a list of the ones you support.
- **Permission.** Check that the visitor can use the record that an ID points to.
- **HTML.** `str` doesn't remove or escape HTML. Templates escape values when they show them, as [Security in add-ons](./security.md) explains.

## Messages from the editor

The rich text editor sends HTML, which XenForo stores as [BB code](../../../manual/concepts/content/bb-code.md). Read its field through the editor [controller plugin](../../guides/controllers-and-routes/use-a-controller-plugin.md), which does the conversion:

```php
$message = $this->plugin(\XF\ControllerPlugin\EditorPlugin::class)->fromInput('message');
```

## Uploaded files

Files aren't part of `filter()`. In a controller, `getFile()` on the request returns an `XF\Http\Upload` object:

```php
$upload = $this->request->getFile('upload', false, false);
```

The second argument, if `true`, returns an array of files instead, for a field that accepts several. The third says whether to skip uploads that failed. With `false`, as here, you still get the object, so you can show the visitor why the upload failed.

You get `null` if the form had no such field, and `false` if the visitor chose no file. Check the result before you use it. Then call `applyConstraints()` to set the allowed extensions and sizes, and `isValid($errors)` to check the file against them. [Handle file uploads](../../guides/files-and-http/handle-file-uploads.md) has the full steps.

## Related

- [Controller replies](./controller-replies.md): what an action returns
- [Security in add-ons](./security.md)
- [Entities, finders and repositories](../data/entities-finders-repositories.md): where values are validated and saved
- [Make AJAX requests and return JSON](../../guides/javascript/make-ajax-requests.md): send input from JavaScript
