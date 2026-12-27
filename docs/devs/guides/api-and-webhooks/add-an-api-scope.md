---
title: Add an API scope
description: Add an API scope that API keys and OAuth2 clients must have to use an add-on's endpoints.
type: how-to
covers:
  - extension-point:XF:api-scope
  - acp-navigation:XF:apiScopes
  - route:XF:admin:api-scopes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A scope is a named part of the REST API, such as `thread:read`. Administrators choose the scopes that each [API key](../../../manual/running/communication-and-seo/integrations/create-an-api-key.md) and [OAuth2 client](../../../manual/running/communication-and-seo/integrations/create-an-oauth2-client.md) can use. As an add-on developer, add scopes for your own [endpoints](./add-an-api-endpoint.md), so that a key made for something else can't use them.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- Choose the IDs. By convention, an ID is the kind of content, a colon, and what the scope allows: `demo_item:read` and `demo_item:write`. Use lowercase letters, numbers, underscores and colons, up to 50 characters. All add-ons share one list, so start with your add-on's name.

Most content needs a `read` and a `write` scope, because XenForo has a method that checks one or the other for you. Add another, such as `demo_item:delete_hard`, for an action that a key with `write` shouldn't be able to do.

## Steps

Use a command or the admin control panel, once for each scope.

### From the command line

Run this in the board's root directory, where `cmd.php` is. The scope ID contains a colon, so give the add-on with `--addon`:

```bash
php cmd.php xf-make:api-scope demo_item:read --addon=Demo/Example --description='Covers viewing items.'
```

The output includes `API scope 'demo_item:read' created.`

### In the admin control panel

1. Go to **Development > Permissions > API scopes**, then select **Add API scope**.
2. In **Scope ID**, enter `demo_item:read`.
3. In **Description**, say what the scope allows. Administrators see it when they create a key.
4. In **Add-on**, select your add-on.
5. Select **Save**.

### Require the scope

The scope does nothing until a controller checks for it. In your API controller, check it before every action:

```php
protected function preDispatchController($action, ParameterBag $params)
{
    $this->assertApiScopeByRequestMethod('demo_item');
}
```

This needs `demo_item:read` for `GET` requests, and `demo_item:write` for all others. To give a method a scope of its own, pass a second argument: with `['delete' => 'delete']`, `DELETE` requests need `demo_item:delete`.

For one action, or part of one, name the whole scope:

```php
$this->assertApiScope('demo_item:delete_hard');
```

### Keep OAuth2 clients out

Don't rely on a scope's OAuth2 setting to protect an endpoint. If an endpoint must never be used through OAuth2, call `$this->assertSuperUserKey()` in its action. Only a super user API key then works.

## Check that it worked

1. Go to **Setup > Service providers > API keys**, and select **Add API key**. This needs a super administrator. Your scope and its description are listed under **Allowed scopes**.
2. When an [endpoint](./add-an-api-endpoint.md) requires the scope, send it a request with a key that doesn't have the scope. The response has the status 403 and the message "This request requires access to the following scope: demo_item:read".
3. Add the scope to the key and send the request again. It works.

A key that already exists doesn't get a new scope unless it allows **All scopes**. Tell the administrators who use your add-on when an update adds one.

## Undo the change

Remove the check from your controller, then go to **Development > Permissions > API scopes** and select the delete icon beside the scope. This also removes the scope from every API key that has it, so if you add it again later, administrators have to select it again.

## Related

- [Add a REST API endpoint](./add-an-api-endpoint.md)
- [Add a permission](../options-and-permissions/add-a-permission.md): limit what the member can do, not the key
- [`xf-make` commands](../../reference/commands/xf-make.md)
