---
title: The \XF class
description: Reach the visitor, options, phrases, database and other shared objects from anywhere with the static shortcuts on `\XF`.
type: explanation
covers:
  - concept:XF:xf-class
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

`\XF` is a static class that gives your code access to XenForo from anywhere: the person viewing the page, the board's [options](../../../manual/concepts/board/options.md), the database and more. Every entry script, such as `index.php`, loads it first, so it's always there. As an add-on developer you use it in almost every file, because most of XenForo's objects shouldn't be created with `new`.

It has no namespace. Inside a namespaced class, write it with the backslash: `\XF::visitor()`.

## What it holds

`\XF` holds a few things itself: the running [app](./app-and-container.md), the visitor, the language and the time. Most of its other methods pass the call on to the app. For example, `\XF::db()` is short for `\XF::app()->db()`.

This method uses several of the shortcuts together:

```php
use XF\Finder\ThreadFinder;

public static function getRecentThreadCount(): int
{
    $visitor = \XF::visitor();
    if (!$visitor->user_id)
    {
        return 0;
    }

    return \XF::finder(ThreadFinder::class)
        ->where('user_id', $visitor->user_id)
        ->where('post_date', '>', \XF::$time - 86400)
        ->total();
}
```

## The current request

| Shortcut | What it gives you |
| --- | --- |
| `\XF::visitor()` | The `XF\Entity\User` object of the person the code runs for. For a guest, `user_id` is `0`. See [The visitor and acting as another user](./visitor.md). |
| `\XF::asVisitor($user, $callback)` | Runs a function as another member, then switches back |
| `\XF::language()` | The language in use, for formatting dates and numbers |
| `\XF::session()` | The session, for data to keep between one visitor's requests |
| `\XF::$time` | The Unix timestamp when the script started. Use it instead of `time()`, so that everything in one request has the same time. |

## Settings and text

| Shortcut | What it gives you |
| --- | --- |
| `\XF::options()` | The board's options, by option ID: `\XF::options()->boardTitle` |
| `\XF::config('debug')` | A setting from `src/config.php`, or its default |
| `\XF::phrase('name', ['count' => 5])` | A [phrase](../systems/phrases.md), with its parameters. It's an object that turns into text when it's displayed. |
| `\XF::isAddOnActive('XFRM')` | The version ID of an active add-on, or `false`. With a version ID as the second argument, whether the add-on is at least that version. |
| `\XF::$debugMode`, `\XF::$developmentMode` | Whether [debug mode](../add-ons/debugging.md) or [development mode](../add-ons/development-mode.md) is on |
| `\XF::$versionId` | XenForo's version as a number, such as `2031570` for 2.3.15 |

## Data

| Shortcut | What it gives you |
| --- | --- |
| `\XF::em()` | The entity manager, which finds and creates [entities](../data/entities-finders-repositories.md): `\XF::em()->find(User::class, 1)` |
| `\XF::finder(ThreadFinder::class)` | A new finder, which queries entities |
| `\XF::repository(UserRepository::class)` | A repository, which holds shared queries and data work |
| `\XF::service(CreatorService::class, $forum)` | A new [service](../../guides/data/create-a-service.md), which carries out one action. The arguments after the class name go to its constructor. |
| `\XF::db()` | The [database adapter](../data/database.md), for SQL queries |
| `\XF::registry()` | The [data registry](../data/caching.md), for cached values |
| `\XF::fs()` | The [abstracted file system](../data/file-system.md) |

Get entities, finders, repositories and services from these methods rather than with `new`, so that other add-ons' [class extensions](./class-extensions.md) apply to the object you get.

## Extending, logging and debugging

| Shortcut | What it does |
| --- | --- |
| `\XF::extendClass(MyClass::class)` | Returns the class name to create, with class extensions applied. Use it for classes of your own that have no shortcut. |
| `\XF::fire('demo_event', [$argument])` | Fires a [code event](./code-events.md). To add your own, see [Define a code event](../../guides/extending/define-a-code-event.md). |
| `\XF::runOnce('key', $callback)` | Runs a function later in the request, once per key. After a controller action, that's before the page is rendered. Otherwise, it's when the script ends. |
| `\XF::logException($e)`, `\XF::logError('Message')` | Writes to the server error log |
| `\XF::dump($value)` | Prints a value on the page. See [Debug an add-on](../../guides/development-tools/debug-an-add-on.md). |

For anything without a shortcut, go through the app: `\XF::app()->request()`, `\XF::app()->router('public')` or `\XF::app()->http()`.

## Shortcuts inside XenForo's classes

Controllers, services, repositories and entities have their own versions of some of these methods. In a controller, for example, write `$this->finder()`, `$this->service()` and `$this->options()`. They return the same things. Use `\XF` where there's no equivalent, such as for `\XF::visitor()` and `\XF::phrase()`, and in static methods such as [code event](./code-events.md) listeners.

## Related

- [The app and the service container](./app-and-container.md): what's behind the shortcuts
- [Entities, finders and repositories](../data/entities-finders-repositories.md)
- [Class names, short names and aliases](./class-names.md): why older code passes `XF:User` instead of a class name
