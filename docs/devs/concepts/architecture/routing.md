---
title: Routing and link building
description: How route prefixes, formats and sub-names map URLs to controller actions, and how XenForo builds links.
type: explanation
covers:
  - concept:XF:routing
replaces:
  - /devs/routing-basics
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A route connects a URL to a controller, the class that answers it. XenForo uses each route in both directions: to find the controller for a URL, and to build the URL for a link. If you're writing an add-on with its own pages, understanding routes tells you which method a URL calls and how to link to it.

In [development mode](../add-ons/development-mode.md), routes are at **Development > Navigation > Routes**. Public, admin and API routes are separate, so the same prefix can exist in each.

## The parts of a URL

Take the page of a member's followed members, on a board that doesn't use friendly URLs:

```text
https://example.com/community/index.php?members/alex.5/following/page-2
```

XenForo routes only the part after `index.php?`, called the route path. With the **Use full friendly URLs** option on (in **Setup > Options > [Basic options](../../../manual/reference/options/basic.md)**), the same path follows the board's address directly: `https://example.com/community/members/alex.5/following/page-2`. Your code is the same either way.

## The parts of a route

| Field | What it does |
| --- | --- |
| **Route prefix** | The first part of the path, such as `members` |
| **Sub-name** | Sets this route apart from others with the same prefix. See [Sub-names](#sub-names). |
| **Route format** | Describes the data in the path after the prefix |
| **Section context** | The navigation entry to show as selected: the ID of a public navigation tab, or of an admin navigation entry |
| **Link building callback** | A static method that can change how links are built, for cases the format can't describe |
| **Controller** | The class that handles the URL, such as `XF\Pub\Controller\MemberController`. XenForo's own routes use a [short name](./class-names.md), such as `XF:Member`. |
| **Action prefix** | Text added to the start of the action's name |

## Route formats

The main `members` route has this format:

```text
:int<user_id,username>/:page
```

It matches `alex.5/page-2`, and gives the controller two parameters: `user_id` is `5` and `page` is `2`. The text before the dot is ignored when a URL comes in, so `wrong-name.5` finds the same member. `assertCanonicalUrl()` in the controller then redirects to the right address.

| Placeholder | Matches | In a link |
| --- | --- | --- |
| `:int<id>` | A number, with or without text and a dot before it | The `id` value of the data |
| `:int<id,title>` | The same | The title and the ID, such as `my-title.5`, or only the ID if the board leaves titles out of URLs |
| `:str<name>` | Letters, digits, `_` and `-`, followed by `/` | The `name` value |
| `:str_int<name,id,title>` | Either of the above | `name` if it has a value, otherwise the title and the ID |
| `:page` | `page-` and a number | The `page` parameter, when it's more than 1 |
| `:any<path>` | Everything that's left, slashes included | The `path` value |

Placeholders are optional, so `members/` matches as well. A `+` makes one required: `:+int<user_id>`. `:page` can't take one. Any other text in a format has to match as it is, except that capital and small letters count as the same.

The parameters arrive in the action's `ParameterBag` argument. A parameter that wasn't in the URL is `null`:

```php
public function actionIndex(ParameterBag $params)
{
    $userId = $params->user_id;
}
```

They're separate from query string and form input, which you read with [`filter()`](./input-filtering.md).

## How the action is chosen

What's left of the path after the format has matched is the action. XenForo capitalizes each word, removes the punctuation and adds `action` to the start:

| Route path | Method |
| --- | --- |
| `members/alex.5/` | `actionIndex()` |
| `members/alex.5/about` | `actionAbout()` |
| `forums/news.2/mark-read` | `actionMarkRead()` |

An extension at the end of the path sets the response type and isn't part of the action. `forums/news.2/index.rss` calls `actionIndex()` and renders its reply as RSS.

REST API routes add the request method, so a `GET` request calls `actionGet()` and a `POST` request `actionPost()`. See [Add a REST API endpoint](../../guides/api-and-webhooks/add-an-api-endpoint.md).

## Sub-names

Several routes can share a prefix when each has a different sub-name. This lets part of a URL have its own format or its own controller. The page of followed members uses a second `members` route:

| Field | Value |
| --- | --- |
| **Sub-name** | `following` |
| **Route format** | `:int<user_id,username>/following/:page` |
| **Action prefix** | `following` |

XenForo tries the routes with the longest sub-names first, and the one without a sub-name last. The first whose format matches wins.

For an incoming URL, only the format is compared, never the sub-name. So the format must contain text that sets it apart, such as `following/` here. Without it, the route would also catch URLs meant for the others. The action prefix is needed because `following/` is now part of the format rather than the action. It makes the URL call `actionFollowing()` instead of `actionIndex()`.

## Links

Never write a XenForo URL by hand, because it depends on the board's settings and its [route filters](../../../manual/running/communication-and-seo/search-engines/create-a-route-filter.md), which administrators use to rename parts of URLs. Build it from the route instead. In a controller:

```php
$this->buildLink('members/following', $user, ['page' => 2]);
```

In a template, the [`link()`](../../../manual/reference/templates/functions/functions-e-to-o.md) function takes the same arguments:

```html
<a href="{{ link('members/following', $user, {'page': 2}) }}">Following</a>
```

- **The first argument** is the prefix, then a sub-name or an action. XenForo looks for the longest sub-name that matches, and adds the rest as the action. `members/about` has no route of its own, so the link uses the main `members` route and ends in `/about`.
- **The second** is the data for the format's placeholders: an [entity](../data/entities-finders-repositories.md) (an object for a database record), or an array with the same keys. Leave it out, or pass `null`, for a link without any.
- **The third** is an array of extra parameters. Those the format uses, such as `page`, go in the path, and the rest in the query string.

Links are relative to the site's domain, such as `/community/members/alex.5/`. In an email, a feed or anything else read away from the board, start the first argument with `canonical:` to use the board's full address: `canonical:members`.

A prefix that doesn't exist isn't an error. The link is built from the text as you wrote it, so check for a typing mistake if a link leads to "The requested page could not be found."

`buildLink()` and `link()` use the routes of the app that's running. To link from the admin control panel to a public page, use `\XF::app()->router('public')->buildLink()`, or `link_type('public', 'members')` in a template.

## Related

- [Add a public page](../../guides/controllers-and-routes/add-a-public-page.md): create a route and its controller
- [Add a control panel page](../../guides/controllers-and-routes/add-a-control-panel-page.md)
- [Controller replies](./controller-replies.md): what the action returns
- [Basic options](../../../manual/reference/options/basic.md): the options for friendly URLs, titles in URLs and the home page's route
