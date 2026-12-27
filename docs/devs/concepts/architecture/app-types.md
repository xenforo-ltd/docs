---
title: Application types
description: The separate apps XenForo runs for the public site, the admin control panel, the REST API and the command line, and how they differ.
type: explanation
covers:
  - concept:XF:app-types
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

XenForo isn't one application but several that share the same code. The public site, the admin control panel, the [REST API](../../rest-api/index.md) and the command line each have their own [app](./app-and-container.md) class, which decides which [routes](./routing.md) (URL patterns) exist, who the [visitor](./visitor.md) is and what the output looks like. As an add-on developer, you need to know which one your code is in, because the same [entity](../data/entities-finders-repositories.md) (an object for a database record), [service](../../guides/data/create-a-service.md) or [code event](./code-events.md) listener can run in all of them.

## The apps

| App | Class | Runs when |
| --- | --- | --- |
| Public | `XF\Pub\App` | Someone opens the board, through `index.php` |
| Admin | `XF\Admin\App` | Someone opens the admin control panel, through `admin.php` |
| API | `XF\Api\App` | A program calls the REST API. This is also `index.php`, with a path that starts with `api/`. |
| Command line | `XF\Cli\App` | Someone runs `php cmd.php` in a terminal |

All four extend `XF\App`, which sets up what they have in common, such as the database, options and mailer.

Two more apps have narrow jobs. `XF\Install\App` installs and upgrades XenForo, and doesn't load code event listeners or class extensions, so those from add-ons have no effect there. `XF\EmbedResolver\App` answers `embed.php`, which shows the board's content on other websites.

Some smaller scripts, such as `css.php`, `job.php` and `payment_callback.php`, set up the public app but don't send the request through a controller.

## How they differ

| | Public | Admin | API | Command line |
| --- | --- | --- | --- | --- |
| Routes | Public | Admin | API | None: commands instead |
| Controllers are in | `Pub\Controller` | `Admin\Controller` | `Api\Controller` | None |
| Visitor | From the board's session | From a separate admin session | From the API key or access token | A guest |
| Default [template](../systems/templates.md) type | `public` | `admin` | None: replies are JSON | `public` |
| Code events start with | `app_pub_` | `app_admin_` | `app_api_` | `app_cli_` |

The controllers' base classes also check different things before an action runs:

- **Public** controllers turn away banned members and IP addresses, and visitors without permission to view the board. They also check whether the board is closed.
- **Admin** controllers require an administrator who has logged in to the admin control panel. Each controller checks its own admin [permission](../systems/permissions.md).
- **API** controllers check that the visitor's account can be used and, unless the API key bypasses permissions, that it can view the board. Each action checks its own [scope](../../guides/api-and-webhooks/add-an-api-scope.md).

Because the controllers, routes and templates are separate, one feature often needs a controller in two or three of them. Put the shared work in a [repository](../data/entities-finders-repositories.md) or service, and call it from each.

## Code that runs in more than one app

An entity's `_postSave()` method runs whether the entity was saved from a page, the API or a command. A [job](../data/job-queue.md) can run in the public app through `job.php`, in the admin app when an administrator waits for a rebuild, or on the command line. In code like this:

- **Don't assume a visitor.** On the command line the visitor is a guest. Pass the member your code acts for, or use `\XF::asVisitor()`.
- **Leave permission checks to the caller.** Check them in the controller, where you know who is asking.
- **Name the router when you build a link.** `\XF::app()->router('public')->buildLink('canonical:threads', $thread)` gives a full public URL from any app. Without `'public'`, code in the admin control panel gets an `admin.php` link. In a template, use the [`link_type()`](../../../manual/reference/templates/functions/functions-e-to-o.md) function.

If your code must behave differently, check the app's class:

```php
if (\XF::app() instanceof \XF\Pub\App)
{
    // Runs only on the public site.
}
```

The container's `app.defaultType` entry gives the type as text: `public`, `admin` or `api`. The command line also reports `public`, so it can't tell those two apart.

## Setup events

Each of the four main apps fires `app_setup` when it's ready, then an event of its own: `app_pub_setup`, `app_admin_setup`, `app_api_setup` or `app_cli_setup`. Listen to the specific event when your code matters in only one app. For example, use `app_pub_start_end` to run code on every public page once the visitor is known. The [application and request code events](../../reference/code-events/application-and-requests.md) reference lists them all.

## Related

- [The request lifecycle](./request-lifecycle.md): what the public, admin and API apps do with a request
- [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md)
- [Add a control panel page](../../guides/controllers-and-routes/add-a-control-panel-page.md)
- [Add a REST API endpoint](../../guides/api-and-webhooks/add-an-api-endpoint.md)
- [Add a CLI command](../../guides/jobs-and-commands/add-a-cli-command.md)
