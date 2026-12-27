---
title: Security in add-ons
description: How XenForo protects forms with CSRF tokens, escapes template output by default, and expects add-ons to check permissions before acting.
type: explanation
covers:
  - concept:XF:security
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

XenForo protects add-ons from several common attacks without any work from you, but only if you use its forms, templates and data classes as intended. Other checks, above all permissions, are always your job. This page tells add-on developers which is which.

## Permissions

XenForo decides whether a [visitor](./visitor.md) can use the board at all. It turns away banned members, for example, and lets only administrators into the admin control panel. It knows nothing about your add-on's rules, so every action that shows or changes something must check them:

```php
public function actionEdit(ParameterBag $params)
{
    $item = $this->assertViewableRecord(Item::class, $params->item_id);

    if (!$item->canEdit($error))
    {
        return $this->noPermission($error);
    }

    // ...
}
```

`assertViewableRecord()` loads the [entity](../data/entities-finders-repositories.md), the object for a database record, and calls its `canView()` method. You write `canView()` and `canEdit()` on the entity, so that controllers, templates and the REST API all use the same rule.

- **Hiding a button isn't a check.** Anyone can type the URL or send the request themselves.
- **Check every ID you receive.** If a form sends a `category_id`, check that the visitor can use that category.
- **Filter lists.** When you show several records, leave out those the visitor can't view.
- **In an admin controller,** call `$this->assertAdminPermission('demoExample')` in `preDispatchController()`. Without it, any administrator can open the page.

See [Add a permission](../../guides/options-and-permissions/add-a-permission.md) and [Add an admin permission](../../guides/options-and-permissions/add-an-admin-permission.md).

## CSRF tokens

In a cross-site request forgery (CSRF) attack, another website makes a member's browser send a request to the board, where they're logged in. To stop this, XenForo adds a token to its forms that other sites can't know.

Before an action runs, the controller checks the token on every request that isn't a `GET` or `HEAD`, and on every request for JSON. Without a valid token, the visitor sees "Security error occurred. Please press back, refresh the page, and try again." A token lasts 24 hours.

`<xf:form>` includes the token when it submits with `POST`, which is its default, and `XF.ajax()` sends it too. If you write a plain `<form>` tag, put `<xf:csrf />` inside it.

An ordinary `GET` request isn't checked, so an action that changes something must not accept one. Do one of these:

- **Require `POST`.** Call `$this->assertPostOnly()` at the start of the action, or make the change only if `$this->isPost()` is true.
- **Check a token in the link.** For a link that acts at once, add the token with `{{ link('demo-items/toggle', $item, {'t': csrf_token()}) }}`. In the action, call `$this->assertValidCsrfToken($this->filter('t', 'str'))`.

A controller can turn the check off by overriding `checkCsrfIfNeeded()`. Do that only for an action that another service calls, and only if you verify the request in another way, such as with a signature. REST API controllers don't use tokens, because each request carries its own key.

## Escaping output

Text from a member can contain HTML. If it reached the page as it is, a member could run a script in other people's browsers, which is called cross-site scripting (XSS).

[Templates](../systems/templates.md) prevent this. `{$item.title}` and `{{ $item.title }}` convert characters such as `<` so that the browser shows them as text. You have to take care where that doesn't apply:

- **The `raw` filter** turns escaping off. Use it only for HTML that your own code made from escaped values.
- **Inside a script**, escape for JavaScript: `'{$item.title|escape('js')}'`.
- **HTML built in PHP**, such as in a [template callback](../../guides/templates/call-php-from-a-template.md) or a [template function](../../guides/templates/add-a-template-function.md), isn't escaped for you. Pass each value through `\XF::escapeString($value)`, or render a template instead.
- **Links from members.** Escaping doesn't stop an address that starts with `javascript:`. Set `'match' => self::MATCH_URL` on the entity's column, which accepts only `http` and `https` addresses.
- **BB code.** Show a message with `{{ bb_code($item.message, 'demo_item', $item) }}`, never with `raw`.

[Phrase](../systems/phrases.md) parameters are escaped when the phrase is shown as HTML. The phrase's own text isn't, so never put a member's text into it any other way.

## Database queries

[Finders](../data/entities-finders-repositories.md), which build database queries, and entities escape values for you. In a query you write yourself, put `?` where each value goes and pass the values separately. Here, `$db` is the database adapter, from `\XF::db()`:

```php
$db->fetchAll('SELECT * FROM demo_item WHERE user_id = ?', $userId);
```

Never join a value from a request into the SQL. A `?` can't stand for a column name or a sort direction, so choose those from a fixed list. [The database adapter and schema manager](../data/database.md) covers queries.

## Other input

- **Request values:** read them with [`filter()`](./input-filtering.md), and list the fields you accept.
- **Uploaded files:** limit the extensions and call `isValid()`. See [Handle file uploads](../../guides/files-and-http/handle-file-uploads.md).
- **URLs that your server fetches:** use `\XF::app()->http()->reader()->getUntrusted($url)` for an address that a member entered. See [Make outbound HTTP requests](../../guides/files-and-http/make-http-requests.md).
- **Return addresses:** use `$this->getDynamicRedirect()`, which only returns addresses on the board's own host.
- **Serialized data:** store data as JSON. Never call PHP's `unserialize()` on something a visitor can change, because it can create objects.

## Related

- [Permissions from code](../systems/permissions.md)
- [The visitor and acting as another user](./visitor.md)
- [Controller replies](./controller-replies.md): `noPermission()` and the `assert` methods
- [Make AJAX requests and return JSON](../../guides/javascript/make-ajax-requests.md)
