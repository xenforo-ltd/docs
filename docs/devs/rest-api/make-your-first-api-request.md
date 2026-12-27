---
title: Make your first API request
description: Send a request to the REST API with an API key, optionally act as a member, and read the JSON response.
type: how-to
covers:
  - extension-point:XF:call-rest-api
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Send a request to a board's [REST API](./index.md) with an API key, a code that identifies your software, and read the answer. Do this when you write a script or connect another system to a board. You need a key, which only a [super administrator](../../manual/concepts/groups-and-permissions/administrators.md) can create. If members will connect their own accounts to your app, use [OAuth2](./call-the-api-with-oauth2.md) instead.

## Before you start

- [Create an API key](../../manual/running/communication-and-seo/integrations/create-an-api-key.md), or ask the board's super administrator for one. For these examples, make it a user key for one member, with the [scopes](./index.md#scopes-and-permissions) `thread:read`, `thread:write` and `user:read`.
- Find the API's address: the board's address followed by `/api/`. If the board doesn't use [friendly URLs](../../manual/installing/server/set-up-friendly-urls.md), use `/index.php?api/` instead, and join parameters with `&`, as in `/index.php?api/threads/&page=2`. In the examples, replace `https://example.com/api/` with this address.
- Choose a [thread](../../manual/concepts/content/threads-and-posts.md) you can post a test reply in. Step 4 needs its ID, the `thread_id` in the list from step 3.

Keep the key on your server. Never put it in a web page or an app that people install, where anyone could read it.

## Steps

### Read something

1. Send the key in the `XF-Api-Key` header. This request needs no scope, and describes the key:

   ```bash
   curl -H 'XF-Api-Key: <api-key>' https://example.com/api/
   ```

   ```json
   {
       "version_id": 2031570,
       "site_title": "Example board",
       "base_url": "https://example.com",
       "api_url": "https://example.com/api/",
       "key": {
           "type": "user",
           "user_id": 2,
           "allow_all_scopes": false,
           "scopes": {
               "thread:read": true,
               "thread:write": true,
               "user:read": true
           }
       }
   }
   ```

2. Get the member that your requests act as:

   ```bash
   curl -H 'XF-Api-Key: <api-key>' https://example.com/api/me/
   ```

3. List threads. Put parameters for `GET` requests in the URL:

   ```bash
   curl -H 'XF-Api-Key: <api-key>' 'https://example.com/api/threads/?page=1&order=post_date&direction=desc'
   ```

   The answer has a `threads` list and a `pagination` object. To read every page, repeat the request until `page` reaches `last_page`. Asking for a page after the last one is an error.

### Send something

4. Post a reply, which other members can see. Send the parameters of a `POST` request in its body, and replace `5` with the ID of your test thread:

   ```bash
   curl -H 'XF-Api-Key: <api-key>' -d thread_id=5 --data-urlencode 'message=Hello from the API' https://example.com/api/posts/
   ```

   The answer has `"success": true` and the new `post`. A message can contain [BB code](../../manual/concepts/content/bb-code.md).

The API reads these kinds of body, in UTF-8:

- **Form data** (`application/x-www-form-urlencoded`), as `curl -d` sends
- **`multipart/form-data`**, for `POST` requests that upload a file
- **JSON**, for `POST` requests only. The header must be exactly `Content-Type: application/json`. If your HTTP library adds `; charset=utf-8` to it, XenForo ignores the body.

### Act as another member

A super user key can act as any member. Give the member's ID in the `XF-Api-User` header:

```bash
curl -H 'XF-Api-Key: <super-user-key>' -H 'XF-Api-User: 2' https://example.com/api/me/
```

If you only know their name, `GET users/find-name?username=<name>` returns the member under `exact`, with their `user_id`. It needs the `user:read` scope.

Without the `XF-Api-User` header, the request acts as a guest. The member's [permissions](../../manual/concepts/groups-and-permissions/permissions.md) apply either way. To ignore them for one request, add the parameter `api_bypass_permissions=1`.

## Check that it worked

Open the thread on the board. Your reply is there, posted by the member the key belongs to. The answer also has an `XF-Request-User` header with the ID of the member the request acted as, or `0` for a guest. Add `-i` to a `curl` command to see it.

### When a request fails

The answer has a status of 400 or above, and says what went wrong:

```json
{
    "errors": [
        {
            "code": "missing_scope",
            "message": "This request requires access to the following scope: thread:write",
            "params": {
                "scope": "thread:write"
            }
        }
    ]
}
```

Check the `code` in your software, not the `message`, which can be translated. These are the common ones:

| Status | Code | Cause |
| --- | --- | --- |
| 400 | `no_api_key_in_request` | The `XF-Api-Key` header is missing |
| 400 | `required_input_missing` | A parameter is missing. `params` names it. If you did send it, check the `Content-Type` header. |
| 401 | `api_key_not_found` | The key is wrong or was replaced |
| 403 | `api_key_inactive` | The key is turned off |
| 403 | `missing_scope` | The key doesn't have the scope |
| 403 | `user_id_not_allowed` | `XF-Api-User` names another member, but the key isn't a super user key |
| 403 | `do_not_have_permission` | The member doesn't have permission. Some actions give a more specific code. |
| 404 | `endpoint_not_found` | The path or the HTTP method is wrong. `reason` in `params` says which. |
| 503 | `api_disabled` | The API is turned off for the whole board |

A 503 answer with a `message` in place of `errors` means that the board is closed or being upgraded. Try again later.

## Undo the change

Delete the test reply on the board. If you made the key only to try this, [delete it](../../manual/running/communication-and-seo/integrations/create-an-api-key.md#undo-the-change).

## Related

- [API reference](/api): every endpoint and its parameters
- [Call the REST API with OAuth2](./call-the-api-with-oauth2.md)
- [Receive webhooks](./receive-webhooks.md)
