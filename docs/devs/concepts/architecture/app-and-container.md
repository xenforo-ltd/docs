---
title: The app and the service container
description: What the XenForo app object is, how its container and factories create objects, and how add-ons add their own entries.
type: explanation
covers:
  - concept:XF:app-and-container
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The app is the object that represents XenForo while it handles one request or command. Inside it is a service container: a list of named entries, such as the database connection and the mailer, that are created the first time something asks for them. Most add-ons only use the container through [the \XF class](./xf-class.md). As an add-on developer, you need to know how it works when you want to share an object of your own, or replace one of XenForo's.

## The app

`\XF::app()` returns the app. There's one per request, and its class depends on where the code is running: `XF\Pub\App` for the public site, `XF\Admin\App` for the admin control panel, and others for the REST API and the command line. All of them extend `XF\App`. [Application types](./app-types.md) covers the differences.

The app starts the request, runs it and finishes it, as [The request lifecycle](./request-lifecycle.md) describes. It also has a method for most of the objects that code needs, such as `\XF::app()->mailer()`.

## Container entries

An entry has a key and either a plain value or a function that creates the value. XenForo calls the function the first time the entry is read, then keeps the result. A page that sends no email never creates a mailer, and code that asks for the database twice gets the same connection.

These all read the same entry:

```php
$db = \XF::db();
$db = \XF::app()->db();
$db = \XF::app()->container('db');
$db = \XF::app()['db'];
```

Use the method when there is one, because your editor knows what it returns. Use the key for entries without a method. Reading a key that doesn't exist throws an `InvalidArgumentException`.

Some entries, such as `http`, `spam` and `bbCode`, are smaller containers for one part of XenForo. A dot reaches inside them: `\XF::app()->container('http.client')` is the same as `\XF::app()->http()->client()`.

## Factories

A container entry is one object. A factory creates objects of one kind, given a class name. The app has a method for each of the common ones:

| Factory | Method on the app | Creates |
| --- | --- | --- |
| `service` | `service()` | A [service](../../guides/data/create-a-service.md) |
| `controller` | `controller()` | The controller for a request |
| `job` | `job()` | A [job](../data/job-queue.md) |
| `criteria` | `criteria()` | A [criteria](../systems/criteria.md) object, such as the user criteria of a notice |
| `data` | `data()` | A data class, such as a list of time zones |

These factories do three things for you. They accept a class name or a [short name](./class-names.md), they apply [class extensions](./class-extensions.md), and they pass the app to the constructor as its first argument. That's why you write `\XF::service(CreatorService::class, $category)` when the constructor is `__construct(App $app, Category $category)`.

Most factories return a new object each time. The `data` factory keeps the object and returns it again.

Entities, finders and repositories don't come from a container factory. The entity manager, the container's `em` entry, creates them and applies class extensions in the same way. It keeps each repository, but creates a new finder each time.

## Entries from add-ons

An add-on adds its own entries in a listener for the `app_setup` [code event](./code-events.md), which fires in every type of app except the installer. For example, this shares one geocoding client, a class of the add-on's own, between everything that needs it:

```php
<?php

namespace Demo\Example;

class Listener
{
    public static function appSetup(\XF\App $app): void
    {
        $container = $app->container();

        $container['demoExample.geocoder'] = function (\XF\Container $c) use ($app)
        {
            $class = $app->extendClass(Geocoder::class);

            return new $class($app->http()->client(), $c['options']->demoExampleApiKey);
        };
    }
}
```

Code anywhere can then call `\XF::app()->container('demoExample.geocoder')`. To register the listener, see [Listen to a code event](../../guides/extending/listen-to-a-code-event.md).

- **Do the work inside the function.** `app_setup` fires on every request, including those for CSS, and before XenForo knows who the visitor is. The function runs only when something reads the entry.
- **Start the key with your add-on's name.** Setting a key that exists replaces that entry.
- **Add entries during setup.** While a template is rendering, the container is locked, and changing it throws a `LogicException` with the message "Cannot modify container while locked".

You don't need an entry for everything you share. A repository is already kept for the whole request, so use one for queries and data work.

## Changes to existing entries

`extend()` changes an entry without replacing the function that creates it. Your function receives the finished object and must return it, or another in its place:

```php
$container->extend('mailer', function (\XF\Mail\Mailer $mailer, \XF\Container $c)
{
    // Change $mailer here.
    return $mailer;
});
```

`extendFactory()` changes a factory. Your function receives the class name, the parameters, the container and the original factory function, and must return the object. To change how an object behaves, [extend its class](../../guides/extending/extend-a-class.md) instead: other add-ons can extend it too, and yours doesn't depend on how the container builds it.

The owner of a board can also replace an entry for that board alone, with a [setting in config.php](../../guides/development-tools/config-settings.md).

## Related

- [Listen to a code event](../../guides/extending/listen-to-a-code-event.md)
- [Application and request code events](../../reference/code-events/application-and-requests.md)
- [Caching and the data registry](../data/caching.md): keep a value from one request to the next
