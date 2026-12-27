---
title: Receive webhooks
description: Accept webhook requests from XenForo, check the `XF-Webhook-Secret` header and read the event from `XF-Webhook-Event` and the JSON body.
type: how-to
covers:
  - extension-point:XF:receive-webhooks
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A webhook is an HTTP request that a XenForo board sends to your software when something happens, such as a new [thread](../../manual/concepts/content/threads-and-posts.md) or a new member. Write a receiver for it when your software should react to changes without asking the [REST API](./index.md) again and again. You write the receiver, and an administrator of the board with the **Manage webhooks** [admin permission](../../manual/concepts/groups-and-permissions/administrators.md) sets up the webhook.

## Before you start

- You need a URL that the board's server can reach. Use `https://`, because each request carries the secret and members' personal details.
- Make a long random secret that you use nowhere else.
- Find the events you need in [What the events mean](../../manual/running/communication-and-seo/integrations/create-a-webhook.md#what-the-events-mean).

## Steps

1. Write a page that accepts `POST` requests, checks the secret, reads the event and answers. In PHP:

   ```php
   <?php

   $secret = getenv('XF_WEBHOOK_SECRET');
   $received = $_SERVER['HTTP_XF_WEBHOOK_SECRET'] ?? '';

   if (!$secret || !hash_equals($secret, $received)) {
       http_response_code(403);
       exit;
   }

   $payload = json_decode(file_get_contents('php://input'), true);

   if (!is_array($payload)) {
       http_response_code(400);
       exit;
   }

   $event = $payload['content_type'] . '.' . $payload['event'];

   if ($event === 'post.insert') {
       // Save $payload['data'], and do any slow work later.
   }

   http_response_code(204);
   ```

   The page reads the secret from an environment variable, `XF_WEBHOOK_SECRET`, so that the secret isn't in the code.

2. Test the page on your own computer. If you saved it as `webhook.php`, run this in the same folder. It starts PHP's built-in web server, and sets the variable for it:

   ```bash
   XF_WEBHOOK_SECRET='<secret>' php -S localhost:8000
   ```

   In a second terminal, send a request like the ones that XenForo sends:

   ```bash
   curl -i -H 'XF-Webhook-Secret: <secret>' -H 'Content-Type: application/json' \
     -d '{"content_type": "post", "event": "insert", "content_id": 1, "data": {}}' \
     http://localhost:8000/webhook.php
   ```

   The first line of the answer has the status `204`. Leave out the secret, and the status is `403`.

3. Put the page online, and set `XF_WEBHOOK_SECRET` on that server too. How depends on the server. For example, PHP-FPM reads `env[XF_WEBHOOK_SECRET]` from its pool configuration, and Apache has the `SetEnv` directive. If the variable is missing, the page answers every request with `403`.

4. Give the administrator its final URL, not one that redirects, and the secret. They [create the webhook](../../manual/running/communication-and-seo/integrations/create-a-webhook.md) with **Content type** set to **application/json**.

### What each request contains

These headers come with every request, apart from the secret, which is sent only if the webhook has one:

| Header | Value |
| --- | --- |
| `XF-Webhook-Secret` | The secret itself, not a signature of the body |
| `XF-Content-Type` | The kind of content, such as `post` |
| `XF-Webhook-Event` | What happened to it, such as `insert`. This is only the second half of the event's name in the admin control panel, `post.insert`. |
| `XF-Webhook-Id` | The ID of the webhook on the board. It's the same in every request, so it doesn't identify the event. |

The body repeats the first two parts of the event and adds the content. This one is shortened:

```json
{
    "content_type": "post",
    "event": "insert",
    "content_id": 42,
    "data": {
        "is_first_post": false,
        "message": "Hello, everyone",
        "message_state": "visible",
        "post_date": 1798372800,
        "post_id": 42,
        "thread_id": 5,
        "user_id": 2,
        "username": "Alex",
        "view_url": "https://example.com/posts/42/",
        "Thread": {
            "thread_id": 5,
            "title": "Welcome"
        },
        "User": {
            "user_id": 2,
            "username": "Alex",
            "email": "alex@example.com"
        }
    }
}
```

`data` has nearly the same fields as the content has in the [API reference](/api), without most of those that depend on who is asking, such as `can_edit`. Some points to plan for:

- **It ignores permissions.** Check `message_state`, or `discussion_state` for a thread, before you show content to anyone: `moderated` is waiting for approval and `deleted` has been removed. The content can also come from a private [forum](../../manual/concepts/forums/index.md).
- **It includes personal details** of the author, such as their email address. Don't store what you don't need.
- **It doesn't say who did it.** For `react` or `warn`, `data` is the content, not the member who added the [reaction](../../manual/concepts/content/reactions.md) or gave the [warning](../../manual/moderating/warnings/index.md). Purchase events are the exception: they add a `purchaser` with a `user_id` and `username`.
- **A thread's data has no message.** For the text of a new thread, use `post.insert` with `is_first_post` set to `true`.

If the webhook's content type is **x-www-form-urlencoded**, the fields arrive as form data (`$_POST` in PHP), where every value is text. Fields that are `null` or an empty list are left out.

### Answer, repeat and order

Answer with a 2xx status as soon as you've saved the event, including for events you don't use. XenForo ignores the body of your answer. If you answer with an error, or can't be reached, it sends the same request again after 5, 10 and 20 minutes, then gives up. So:

- **Expect repeats.** The same request can arrive twice, and has no unique ID. Make handling it twice harmless, for example by updating the record with that `content_type` and `content_id`.
- **Don't rely on the order.** `data` shows the content as it was when the event happened, so a repeated request can be older than one you already have. If you need the latest state, get the content from the API.
- **Fill gaps through the API.** Events that were given up on, or that happened while the webhook was off, aren't sent later.

## Check that it worked

Ask the administrator to select the `post.insert` event, then post in a test thread. The request arrives when the board next runs its [background jobs](../../manual/concepts/system/background-jobs.md), so allow a minute or more.

If your receiver refuses it, the board's [server error log](../../manual/running/system/logs-and-maintenance/review-server-error-log.md) has an entry that starts "Webhook to", followed by your URL.

## Undo the change

Ask the administrator to turn off or delete the webhook before you take the receiver down. Otherwise, the board logs an error for each event.

## Related

- [Connect other systems to the board](../../manual/running/communication-and-seo/integrations/index.md#webhooks): webhooks from the administrator's side
- [Make your first API request](./make-your-first-api-request.md): read more about the content, or reply
- [Add webhook events for your content](../guides/api-and-webhooks/add-webhook-events.md): send webhooks from an add-on
