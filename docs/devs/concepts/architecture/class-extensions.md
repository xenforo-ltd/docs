---
title: The class extension system
description: How XenForo builds a chain of add-on subclasses at runtime so several add-ons can extend the same class, and why extensions extend an `XFCP_` proxy class.
type: explanation
covers:
  - concept:XF:class-extension-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A class extension is a class in an add-on that XenForo puts on top of an existing class, so that your methods run in place of the originals. Several add-ons can extend the same class without knowing about each other. This page is for add-on developers, and explains how that works and where it doesn't. To write one, follow [Extend a class](../../guides/extending/extend-a-class.md).

## Why PHP inheritance isn't enough

In plain PHP, you'd write `class MyThread extends Thread`. That creates a second class, but XenForo's code would go on using the first. If two add-ons did it, there would be two unrelated versions of a thread, each missing the other's changes.

XenForo solves this by choosing the class at runtime. When its code needs a thread, it doesn't write `new Thread`. It asks for `XF\Entity\Thread`, the [entity](../data/entities-finders-repositories.md) class for a thread, and gets back whichever class is at the end of a chain that includes every extension.

## The chain and XFCP classes

An extension's parent is its own name with `XFCP_` in front, which stands for XenForo Class Proxy:

```php
namespace Demo\Example\XF\Entity;

class Thread extends XFCP_Thread
{
}
```

No file contains `XFCP_Thread`. XenForo creates the name when it builds the chain, and points it at the class before yours. Suppose that `Demo/Example` and `Demo/Other` both extend the thread entity, and that `Demo/Other` has the higher execution order:

| Class | Its parent, `XFCP_Thread`, is |
| --- | --- |
| `XF\Entity\Thread` | None. This is the original class. |
| `Demo\Example\XF\Entity\Thread` | `XF\Entity\Thread` |
| `Demo\Other\XF\Entity\Thread` | `Demo\Example\XF\Entity\Thread` |

Every thread on the board is now a `Demo\Other\XF\Entity\Thread`. It inherits from the other two, so `instanceof \XF\Entity\Thread` is still true.

When code calls `$thread->canReply()`, the last class in the chain answers first. If it calls `parent::canReply()`, the next one runs, and so on down to XenForo's. An extension that doesn't call the parent cuts off everything below it, including other add-ons.

The **Execution order** of each extension sets its place. Lower numbers are closer to the original. The highest number is called first, and has the last word on the return value.

XenForo builds each chain once per request, the first time the class is needed.

## Classes you can extend

You can extend any class that XenForo creates by asking for it by name. That covers entities, finders, repositories, services, controllers, controller plugins, view classes, jobs, content type handlers and many others. Classes in add-ons work the same way when the add-on uses methods such as `\XF::repository()`.

For your own classes, use those methods too. For a class that none of them covers, get the name from `\XF::extendClass()`:

```php
$class = \XF::extendClass(\Demo\Example\Calculator::class);
$calculator = new $class();
```

An extension does nothing in these cases:

- **The code uses `new` with the class name.**
- **The method is called statically on a named class**, such as `\XF\Util\Str::strlen()`. Static methods that XenForo calls on the class from the chain do work, such as an entity's `getStructure()`.
- **You extend a shared parent class.** An extension of `XF\Pub\Controller\AbstractController` doesn't change `ThreadController`, because PHP fixed that class's parent when its file was written. Extend each class you need, or [listen](../../guides/extending/listen-to-a-code-event.md) to a [code event](./code-events.md) such as `controller_pre_dispatch`.

## Consequences for your code

- **Match the parent's method exactly.** Your method must accept the same arguments. If its declaration conflicts with the parent's, PHP can stop with a fatal error.
- **Don't use your extension class directly.** Until XenForo has built the chain, its parent doesn't exist, so `new \Demo\Example\XF\Entity\Thread()` can fail. Refer to `XF\Entity\Thread` everywhere.
- **Give new methods and properties distinctive names.** All extensions share one object, so two add-ons that both add `getScore()` clash.
- **Don't test an object with `get_class()`.** It returns the last class in the chain. Use `instanceof`.
- **Keep the file while the extension is registered.** If the file is missing, XenForo stops with the error "Could not find class" when it needs the base class.

Extensions are off while their add-on is disabled, and while it's being installed, upgraded, rebuilt or uninstalled. Setting `enableListeners` to `false` in [`config.php`](../../../manual/installing/config/add-ons-and-upgrades.md) turns off every extension and code event listener on the board, which helps when one of them breaks it.

## Extension or code event

If a code event fires at the point you need, a listener is less likely to break when XenForo or another add-on changes. Use an extension to change what a method returns, to replace it or to add methods. To change HTML, [modify the template](../../guides/templates/modify-a-template.md) with a [template modification](../../../manual/concepts/styles-and-languages/template-modifications.md).

## Related

- [Extend an entity](../../guides/extending/extend-an-entity.md): add columns and relations as well as methods
- [Change an existing controller action](../../guides/controllers-and-routes/change-a-controller-action.md)
- [Class names, short names and aliases](./class-names.md)
- [Set up IDE helpers](../../guides/development-tools/set-up-ide-helpers.md): so that your editor recognizes `XFCP_` classes
