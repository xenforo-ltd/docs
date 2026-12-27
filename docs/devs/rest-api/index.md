---
title: The REST API
description: "How the REST API is structured: its routes and controllers, API keys and OAuth2 tokens, scopes, permission checks and JSON results."
type: explanation
covers:
  - concept:XF:rest-api
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The REST API lets other software read and change a XenForo board over HTTP: list [threads](../../manual/concepts/content/threads-and-posts.md), post replies, look up members and more. This page is for developers who write that software, and for [add-on](../../manual/concepts/board/add-ons.md) developers who want to know how the API works before they [add to it](../guides/api-and-webhooks/index.md). Every endpoint, with its parameters and results, is in the [API reference](/api).

## Addresses and endpoints

The API is at the board's address followed by `/api/`, such as `https://example.com/api/`. On a board without [friendly URLs](../../manual/installing/server/set-up-friendly-urls.md), it's at `https://example.com/index.php?api/`. It's on by default. On a self-hosted board, [a setting in `config.php`](../../manual/installing/config/admin-api-and-payments.md) turns it off.

An endpoint is an HTTP method and a path. The path starts with the kind of content, then has the ID of one item if there is one, then an action:

| Request | What it does |
| --- | --- |
| `GET threads/` | Lists threads |
| `POST threads/` | Creates a thread |
| `GET threads/5/` | Gets one thread |
| `POST threads/5/` | Changes it |
| `DELETE threads/5/` | Deletes it |
| `GET threads/5/posts` | Lists its posts |

Inside XenForo, a [route](../concepts/architecture/routing.md) matches the path to a controller, a class whose methods answer requests. API routes and controllers are separate from the ones for the board's pages. Usually one controller, such as `XF\Api\Controller\ThreadsController`, answers for the list, and another, such as `ThreadController`, for a single item. The HTTP method becomes part of the PHP method's name, so `GET threads/5/posts` runs `actionGetPosts()`.

Add-ons can add endpoints. The API reference includes those of XenForo Media Gallery and XenForo Resource Manager. For any other add-on, ask its developer.

## Who a request acts as

Every request acts as a member or as a guest, a visitor who isn't logged in. What you send with the request decides which:

| You send | The request acts as |
| --- | --- |
| A guest [API key](../../manual/running/communication-and-seo/integrations/create-an-api-key.md) | A guest |
| A user API key | The one member the key was made for |
| A super user API key | Any member you name in the request, or a guest if you don't name one |
| An OAuth2 access token | The member who authorized your application |

Use an API key when your software works for the board itself, such as a script that posts announcements. Only a [super administrator](../../manual/concepts/groups-and-permissions/administrators.md) can create one. Use OAuth2, a standard way for people to give an application access without sharing their password, when each member connects their own account.

Without a key or token, the API refuses almost everything. The exceptions are the OAuth2 endpoints, which check the application's own ID and usually its secret, and `oembed/`, which returns the code for embedding a post or other content, if the board allows it.

## Scopes and permissions

A request has to pass two separate checks.

**Scopes** limit the key or token. A scope is one part of the API, such as `thread:read` or `thread:write`. As a rule, `GET` requests need the `read` scope and all others need `write`. Some deletions have a scope of their own, such as `thread:delete_hard` for deleting a thread permanently.

**[Permissions](../../manual/concepts/groups-and-permissions/permissions.md)** limit the member, exactly as they do on the board. A token with `thread:write` still can't post in a [forum](../../manual/concepts/forums/index.md) where its member can't. Lists leave out what the member can't see, and some fields, such as a member's email address, appear only for people allowed to see them.

A super user key can [ask to skip the permission check](./make-your-first-api-request.md#act-as-another-member) for a request. It never skips the scope check. An OAuth2 token can't skip either.

## Results and errors

The API answers in JSON, except where you ask for a file, such as an attachment. A successful request has the status 200 and an object whose keys name what's inside, such as `thread` or `threads`. Long lists come one page at a time, with a `pagination` object that gives the total. Dates are Unix timestamps.

A failed request has a status of 400 or above and, in most cases, an `errors` list. Each error has a `code` for your software to check, a `message` for people, which can be translated, and `params` with details. [Make your first API request](./make-your-first-api-request.md#when-a-request-fails) lists the common ones.

The fields that describe a thread or a member are chosen by a method of its [entity](../concepts/data/entities-finders-repositories.md), the class that represents it in XenForo's code. [Webhooks](./receive-webhooks.md), which tell your software when something happens, use the same method, so their data has nearly the same shape.

## Related

- [Make your first API request](./make-your-first-api-request.md)
- [Call the REST API with OAuth2](./call-the-api-with-oauth2.md)
- [Receive webhooks](./receive-webhooks.md): be told about changes, so you don't have to keep asking
- [Add a REST API endpoint](../guides/api-and-webhooks/add-an-api-endpoint.md): for add-on developers
