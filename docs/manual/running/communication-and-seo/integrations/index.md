---
title: Connect other systems to the board
description: How the REST API, API keys, OAuth2 clients and webhooks connect other systems to your board, and the tasks for each.
type: explanation
covers:
  - concept:XF:api-keys-and-the-rest-api
  - concept:XF:oauth2
  - concept:XF:webhooks
replaces:
  - /manual/reference/rest-api
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages are for administrators who want other software to work with their [board](../../../concepts/board/index.md): a website that shows your latest [threads](../../../concepts/content/threads-and-posts.md), an app that members log in to, or a chat service that hears about each new [report](../../../moderating/reports/index.md). XenForo has three ways to connect them, all built in. You set them up in the [admin control panel](../../system/admin-control-panel/index.md), but the other software has to support them too, so check what it asks you for.

## Which one you need

| The other software | Use | It asks you for |
| --- | --- | --- |
| Reads or changes things on your board, using access you gave it | [An API key](./create-an-api-key.md) | An API key |
| Acts for each member who agrees, such as a mobile app or a "log in with your board account" button | [An OAuth2 client](./create-an-oauth2-client.md) | A client ID, and usually a client secret |
| Waits to be told when something happens on your board | [A webhook](./create-a-webhook.md) | Nothing: it gives you a URL |

To count visitors with Google Analytics, you need none of these: see [Add Google Analytics](./add-google-analytics.md).

If no ready-made software does what you want, a developer can build it. Send them to [the REST API](../../../../devs/rest-api/index.md) in the developer docs.

## The REST API and API keys

An API (application programming interface) is a way for one program to use another. XenForo's REST API lets other software do much of what people do on the board: read threads, post replies, look up members and more. It's on by default, at your board's address followed by `/api/` (`/index.php?api/` on a board without [friendly URLs](../../../installing/server/set-up-friendly-urls.md)), but almost every request needs an API key or a member's permission through OAuth2.

An API key is a long random code that works like a password for software. Its type decides who the software acts as:

- A **guest key** acts as a visitor who isn't logged in.
- A **user key** acts as one member you choose. It can see and do only what that member's [permissions](../../../concepts/groups-and-permissions/permissions.md) allow.
- A **super user key** can act as any member, and can ignore permissions. Anyone who has it can read private [forums](../../../concepts/forums/index.md) and post under anyone's name, as far as its scopes allow.

Scopes limit every key further. Each scope opens one part of the API, and its name says which: `thread:read` allows reading threads and posts, and `thread:write` allows creating and changing them. A user key needs both the scope and the member's permission. For example, a key with `thread:write` still can't post in a forum where its member can't.

## OAuth2

OAuth2 is a standard way for someone to let an application use their account without telling it their password. You register the application once, as an OAuth2 client. After that, each member decides for themselves:

1. The application sends the member to your board, where they log in if they need to.
2. Your board shows the application's name and what it wants to do. The member selects **Authorize** or **Deny**.
3. If they agree, the application can act as that member, within their permissions and the scopes they agreed to.

Members can [see the applications they've authorized and revoke them](../../../using/account/authorized-applications.md). An administrator can [do it for a member](../../members/users/revoke-a-members-authorized-applications.md). Turning off the client stops the application for everyone.

Another XenForo board can be the application, which lets people [log in there with their account on yours](../../members/registration-and-login/log-in-with-xenforo.md).

## Webhooks

A webhook works the other way round: your board contacts the other service. You choose events, such as a new thread or a new member, and give the address to tell. Each time one happens, XenForo sends that address what happened and the details of the content. The service doesn't have to keep asking whether anything has changed.

Webhooks go out as [background jobs](../../../concepts/system/background-jobs.md), so they normally arrive soon after the event, not at the same instant. If the service doesn't answer or answers with an error, XenForo tries again after 5, 10 and then 20 minutes, and gives up after that.

**What they contain.** A webhook ignores permissions, so it includes content from private forums. Threads, posts and members are sent with the member's email address, [custom fields](../../../concepts/content/custom-fields.md) and account preferences. Send webhooks only to a service you trust with that information.

**How the service knows it's your board.** Anyone who finds the service's address could send it a fake message. To prevent that, give the webhook a secret. XenForo sends the secret with every message, in a header called `XF-Webhook-Secret`, and the service should ignore any message without the right one. Developers can find the details in [Receive webhooks](../../../../devs/rest-api/receive-webhooks.md).

## Connection safety

- Create a separate key, client or webhook for each piece of software, so you can turn one off without breaking the others.
- Allow only the scopes and events it needs.
- Treat API keys and secrets like passwords. Don't post them on the board or send them in a screenshot.
- Delete the ones you no longer use.

## Related

- [Administrators and admin permissions](../../../concepts/groups-and-permissions/administrators.md): only super administrators can manage API keys
- [Connected accounts](../../../concepts/members/connected-accounts.md): let people log in to your board with an account from elsewhere, such as Google
- [Admin, API and payment settings in config.php](../../../installing/config/admin-api-and-payments.md): turn the REST API off on a self-hosted board
