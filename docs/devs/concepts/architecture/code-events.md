---
title: Code events and event hints
description: How code events fire, how listeners subscribe with an event hint and execution order, and how they receive arguments.
type: explanation
covers:
  - concept:XF:code-events
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

A code event is a named point in XenForo's code where add-ons can run code of their own. When XenForo reaches it, the event fires, and every listener registered for it is called. As an add-on developer, use events to react to something, such as a post being saved, or to change a value before XenForo uses it. To write a listener, follow [Listen to a code event](../../guides/extending/listen-to-a-code-event.md).

## Events and listeners

A listener is a public static method that's registered for one event. The method takes the event's arguments, in order:

```php
<?php

namespace Demo\Example;

class Listener
{
    public static function entityPostSave(\XF\Mvc\Entity\Entity $entity): void
    {
        // Runs after an entity is saved
    }
}
```

The registration is stored in the database, not in your code. It names the event, the class and method, and optionally a hint and an execution order. It belongs to your add-on, so it's installed and removed with it.

XenForo fires the event with one line of code, such as `\XF::fire('entity_post_save', [$entity], $hint)`. If nothing is listening, nothing happens. You can [define events of your own](../../guides/extending/define-a-code-event.md) in the same way.

The [code events reference](../../reference/code-events/index.md) lists every event, with its arguments and hint.

## Event hints

Some events fire often, for many different things. `entity_post_save` fires each time any [entity](../data/entities-finders-repositories.md), the object for a database record, is saved. A hint limits a listener to the cases it needs: with the hint `XF\Entity\Thread`, it's called only for threads.

What to enter depends on the event:

| Events | Hint | Example |
| --- | --- | --- |
| `entity_…` | The entity's class | `XF\Entity\Thread` |
| `controller_pre_dispatch`, `controller_post_dispatch` | The controller's class | `XF\Pub\Controller\ThreadController` |
| `templater_template_pre_render`, `templater_template_post_render` | The template's type and name | `public:thread_view` |
| `addon_pre_…`, `addon_post_…` | The add-on ID | `Demo/Example` |

The hint must match exactly. These are the usual mistakes:

- **A wrong hint gives no error.** The listener is never called.
- **Use the original class.** Give the name of XenForo's class even if add-ons [extend](./class-extensions.md) it, with no backslash at the start.
- **Use the current name.** The older names of XenForo's controllers work [as aliases](./class-names.md) in code, but not as hints.

Without a hint, a listener is called every time the event fires. For events such as `entity_post_save`, that's a lot of calls, so set a hint whenever you can. If the reference shows no hint for an event, leave it empty: XenForo calls the listener every time, whatever you enter. The exception is `mounted_file_write`, which takes the mount's name, such as `data`.

## Order of listeners

Listeners without a hint run first, then those with a matching hint. Within each group, lower numbers in **Callback execution order** run first. Unlike class extensions, listeners don't call each other: each one runs, then the next.

A listener that returns `false` stops the event, and the remaining listeners don't run, including other add-ons'. Return nothing unless you mean to do that. It doesn't cancel what XenForo was doing: XenForo's code ignores the result of its own events. An add-on's event can work differently, and its description should say so.

## Arguments that you can change

An argument written with `&` in the reference is passed by reference. Keep the `&` in your method, and what you assign to the variable goes back to XenForo:

```php
public static function visitorExtraWith(array &$with): void
{
    $with[] = 'DemoExampleProfile';
}
```

If you leave out the `&`, the method works on a copy and your change is lost.

Objects don't need it. A listener that gets an entity or a controller can call its methods and set its properties, and XenForo sees the result. The `&` on an object, such as `&$reply` in `controller_post_dispatch`, means that you can also replace it with another object.

Other values without `&` are for information only.

## When listeners don't run

XenForo skips a listener, without an error, when:

- the listener is turned off, or its add-on is disabled
- its class or method doesn't exist
- the add-on is being installed, upgraded, rebuilt or uninstalled
- `enableListeners` is `false` in [`config.php`](../../../manual/installing/config/add-ons-and-upgrades.md)

An exception thrown in a listener isn't caught by the event. It stops the code that fired it.

## Related

- [The class extension system](./class-extensions.md): when no event fires where you need it
- [The request lifecycle](./request-lifecycle.md): the order of the events in a page request
- [The entity life cycle](../data/entity-lifecycle.md): when the entity events fire
