---
title: The request lifecycle
description: How a request travels from the entry point through the app, router, dispatcher and controller to a rendered reply, and where add-ons can hook in.
type: explanation
covers:
  - concept:XF:request-lifecycle
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Every page of a XenForo board goes through the same stages: the app starts, the router picks a controller (the class that answers the URL), the controller returns a reply (an object that says what the response should be), and the reply is rendered and sent. Knowing the order tells you, as an add-on developer, what's available at each point and which [code event](./code-events.md) or class to use.

This page follows a member opening `index.php?threads/welcome.5/` on the public site. The admin control panel works the same way, with `app_admin_` events in place of the `app_pub_` ones. [Application types](./app-types.md) covers the differences, and the REST API's.

## The app starts

`index.php` loads the [`\XF` class](./xf-class.md), which sets up class loading and error handling. It then creates the public [app](./app-and-container.md) and runs it.

The app reads `src/config.php`, loads cached data such as options, and fires `app_setup`, then `app_pub_setup`. Nothing is known about the visitor yet.

It then works out who the visitor is from their session, and sets their language. `app_pub_start_begin` fires before this and `app_pub_start_end` after it, so `\XF::visitor()` is ready to use only in the second.

Some requests end during this stage, before `app_pub_start_end` fires. If [guest page caching](../../../manual/installing/server/set-up-guest-page-caching.md) has a copy of the page, or the request is for the sitemap, XenForo sends that without going through a controller.

## The router picks a controller

The router compares `threads/welcome.5/` with the board's [routes](./routing.md). The result is a route match: the controller `XF:Thread` (the [short name](./class-names.md) of `XF\Pub\Controller\ThreadController`), the action `index`, and the parameter `thread_id` with the value `5`.

An object called the dispatcher takes over from here. It fires `dispatcher_pre_dispatch` and then `dispatcher_match`. A listener for `dispatcher_match` can replace the match, which sends the request somewhere else.

## The controller runs the action

The dispatcher creates the controller, with every add-on's [class extensions](./class-extensions.md) applied. Four things then happen in order:

- **Checks.** A request that isn't a `GET` or `HEAD`, or that asks for JSON, needs a valid [CSRF token](./security.md). The controller's base class then checks that the visitor can use the board at all: for example, that they aren't banned. A controller's own `preDispatchController()` method runs last.
- **`controller_pre_dispatch`** fires.
- **The action**, here `actionIndex()`, does the work and returns a [reply](./controller-replies.md).
- **`controller_post_dispatch`** fires, and can change the reply.

If a check fails, the action and `controller_pre_dispatch` are skipped, but `controller_post_dispatch` still fires, with the error as its reply. A listener for it can't assume that the action ran.

An action can return a reroute, which hands the request to another action. The dispatcher then repeats this stage for the new action, checks and events included, up to ten times in all.

When there's a final reply, XenForo runs anything saved up with `\XF::runOnce()`, then fires `dispatcher_post_dispatch`.

## The reply is rendered

`dispatcher_pre_render` fires, and the app chooses the visitor's [style](../../../manual/concepts/styles-and-languages/styles.md). A [renderer](./renderers-and-views.md) for the response type then turns the reply into output. For a normal page the type is HTML, and the renderer runs the reply's [template](../systems/templates.md). For a request from XenForo's JavaScript, it's JSON.

An HTML page then goes inside the `PAGE_CONTAINER` template, which adds the header, navigation, sidebar and footer. `app_pub_render_page` fires immediately before that, and can change the variables the container receives. Redirects and other response types skip the container.

`dispatcher_post_render` fires with the finished content.

## The response is sent

`app_complete` fires, the session is saved, and `app_pub_complete` fires. `app_final_output` is the last event, with the whole response. XenForo then sends the headers and the content.

## When something goes wrong

If an action throws an exception that nothing catches, XenForo rolls back any open database transaction, writes the error to the server error log and shows an error page with status 500. Administrators see the details, and so does everyone when [debug mode](../add-ons/debugging.md) is on. Other visitors see "A server error occurred. Please try again later."

Two kinds of exception aren't treated as faults. A [reply exception](./controller-replies.md) carries a reply, and XenForo uses that reply. An `XF\PrintableException` becomes an error message for the visitor.

## Where to add your code

| You want to | Use |
| --- | --- |
| add an object to the app's container | `app_setup` |
| run code on every public page, for a known visitor | `app_pub_start_end` |
| send some requests to another controller | `dispatcher_match` |
| change one action | a class extension: see [Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md) |
| run code before or after a controller's actions | `controller_pre_dispatch` or `controller_post_dispatch`, with the controller's class name as the [event hint](./code-events.md) |
| pass variables to the page container | `app_pub_render_page` |
| change the finished HTML or the headers | `app_final_output` |

Choose the narrowest one that does the job. Code on `app_setup` or `app_pub_start_end` slows down every page.

## Related

- [Application and request code events](../../reference/code-events/application-and-requests.md): the arguments of each event
- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md)
- [Request input and filtering](./input-filtering.md)
