---
title: Document REST API endpoints
description: Describe API actions and entity results with doc block annotations and generate the API reference with `xf-dev:generate-api-docs`.
type: how-to
covers:
  - extension-point:XF:api-docs
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo can write a reference for your add-on's REST API from annotations: lines starting with `@api-` in the comments above your code. As an add-on developer, add them so that people who use your [endpoints](./add-an-api-endpoint.md) can see each URL, its input and what it returns.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Add the endpoints](./add-an-api-endpoint.md) and their [results](./return-api-results.md). The examples use the add-on ID `Demo/Example` and its `ItemsController`.

## Steps

1. Above each API controller class, give the heading to list its endpoints under, and the [scope](./add-an-api-scope.md) they need:

   ```php
   /**
    * @api-group Items
    * @api-scope demo_item
    */
   class ItemsController extends AbstractController
   ```

   For a scope without a colon, the reference adds `:read` for `GET` requests and `:write` for others.

2. Above each action, describe what it does, its input and its output:

   ```php
   /**
    * @api-desc Creates an item.
    *
    * @api-in <req> int $category_id The category to post in.
    * @api-in <req> str $title
    * @api-in <req> str $message The text, in BB code.
    *
    * @api-out true $success
    * @api-out Demo_Example_Item $item The new item.
    *
    * @api-error category_closed The category doesn't accept new items.
    */
   public function actionPost()
   ```

   XenForo works out the URL and the HTTP method from the route and the action's name.

3. Above the [entity's](../../concepts/data/entities-finders-repositories.md) `setupApiResultData()` method, describe the fields that the method adds:

   ```php
   /**
    * @api-out bool $can_edit
    * @api-out string $view_url
    * @api-out Demo_Example_Category $Category <verbose>
    */
   protected function setupApiResultData(
   ```

   Leave out the ID, and the columns and relations marked `'api' => true`. XenForo lists those itself. The method needs a doc comment even if there's nothing to add, or the entity is left out of the reference.

4. Generate the reference. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-dev:generate-api-docs Demo/Example --target=demo-example-api.html
   ```

   It ends with "Written to", the path and "successfully." If the file exists, add `--force` to replace it. Without `--target`, the reference is printed.

### Annotations

| Annotation | Where | What it gives |
| --- | --- | --- |
| `@api-desc` | Action, entity | A description |
| `@api-group` | Controller, action | The heading to list the endpoint under. The default is the route prefix |
| `@api-scope` | Controller, action | A scope the endpoint needs. A scope on an action replaces the controller's. `none` means that no key is needed |
| `@api-in` | Action | An input: its type, its name with a `$`, and a description |
| `@api-out` | Action, entity | An output field, in the same form |
| `@api-error` | Action | An error code and when it's returned |
| `@api-see` | Action, entity | Adds the annotations of another method, such as `self::applyFilters()` |
| `@api-route` | Action | A different method and URL, if the ones XenForo works out are wrong |
| `@api-type` | Entity | A different name for the entity |
| `@api-incomplete` | Action, entity | Marks the description as unfinished |

An entity's name as a type is its short name with underscores, so `Demo\Example:Item` is `Demo_Example_Item`. XenForo's own entities have no prefix, as in `User`. For a list, add `[]`.

A tag before the type or after the name says more about a field: `<req>` for a required input, `<cond>` for one that's returned only sometimes, `<perm>` for one that needs a permission, and `<verbose>` for one that's only in verbose results. Combine them with a bar, as in `<perm|verbose>`.

To continue a line, indent the next one by at least four extra spaces.

### Choose the format

Set the format with `--renderer`:

| Renderer | Output |
| --- | --- |
| `simpleHtml` | Plain HTML, without a page around it. This is the default |
| `markdown` | Markdown |
| `xf2Html` | HTML for a XenForo template |
| `openApi` | An OpenAPI description in JSON, which many API tools can read. This needs XenForo 2.3.15 or later |

Only `openApi` shows the scopes, so `@api-scope` also has no effect before XenForo 2.3.15.

To include only some endpoints, repeat `--filters` with a method and a URL, as in `--filters 'GET demo-items/{id}/'`. To describe XenForo's types too, add `XF` after your add-on's ID. This also adds all of XenForo's endpoints, unless you use `--filters`.

## Check that it worked

Open the file. Each of your endpoints is listed under its group, and your entities are under the types. An endpoint without a doc comment is listed too, but without its input or output.

If an annotation is missing from the page, check its spelling. The command leaves out lines it doesn't understand, without an error.

## Undo the change

Delete the generated file. The annotations are comments, so they have no effect on the API.

## Related

- [Other xf-dev commands](../../reference/commands/xf-dev/other.md): every option of `xf-dev:generate-api-docs`
- [Return entities from the REST API](./return-api-results.md)
