---
title: Listen to a code event
description: Register a code event listener with a callback class and method, an optional event hint and an execution order.
type: how-to
covers:
  - extension-point:XF:code-event-listener
  - acp-navigation:XF:codeEventListeners
  - route:XF:admin:code-events/listeners
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [code event](../../concepts/architecture/code-events.md) is a named point where XenForo, or an add-on, lets other code run. As an add-on developer, you listen to one by registering a method, called a listener, that XenForo calls each time the event fires. This example runs code each time a new thread is saved.

An event can have an event hint, which narrows a listener down. The `entity_post_save` event fires after any [entity](../../concepts/data/entities-finders-repositories.md), the class for a database record, is saved. Its hint is the class name of the entity, so a listener with the hint `XF\Entity\Thread` runs only for threads. Without a hint, it would run for every entity that's saved.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Choose an event from the [code events reference](../../reference/code-events/index.md), and note its arguments and its event hint. The example uses `entity_post_save`.

## Steps

Create and register the listener with a command, or by hand. Then write its code.

### From the command line

Run this in the board's root directory, where `cmd.php` is. Leave out `--hint` if the event doesn't have one:

```bash
php cmd.php xf-make:listener Demo/Example:entity_post_save --method=threadPostSave --hint='XF\Entity\Thread'
```

The output includes `Listener registered: Demo\Example\Listener::threadPostSave for event 'entity_post_save'`. The command creates `src/addons/Demo/Example/Listener.php`, or adds a method to it if it exists.

### In the admin control panel

1. Create the class, with a public static method that takes the event's arguments. The method must exist before you can register it. For this example, create `src/addons/Demo/Example/Listener.php`:

   ```php
   <?php

   namespace Demo\Example;

   class Listener
   {
       public static function threadPostSave(\XF\Mvc\Entity\Entity $entity): void
       {
       }
   }
   ```

2. Go to **Development > Execution manipulation > Code event listeners**, then select **Add code event listener**.

3. In **Listen to event**, select the event. Its description and its callback signature, the arguments to copy into your method, appear below.

4. In **Event hint**, enter `XF\Entity\Thread`. Enter hints exactly as the event describes them. A class name has no backslash at the start.

5. In **Execute callback**, enter the class, `Demo\Example\Listener`, and the method, `threadPostSave`.

6. Leave **Callback execution order** at `10`, unless your listener has to run before or after another one. Lower numbers run first. Listeners with a hint always run after those without.

7. In **Add-on**, select your add-on.

8. Select **Save**.

### Write the listener

Fill in the method. This one writes a line to the server error log, so that you can see it run:

```php
public static function threadPostSave(\XF\Mvc\Entity\Entity $entity): void
{
    if ($entity->isInsert())
    {
        \XF::logError('Demo: new thread ' . $entity->thread_id);
    }
}
```

An argument whose name starts with `&` is passed by reference. Keep the `&` in your method, and change the variable to pass the change back to XenForo.

If a listener returns `false`, XenForo skips the event's remaining listeners, including other add-ons'. Unless you mean to do that, return nothing.

## Check that it worked

Create a thread, then go to **Logs > Errors > Server error log**. The message from the example is at the top. Remove the `logError()` line once you've seen it.

If it isn't there, check that the listener is turned on under **Development > Execution manipulation > Code event listeners**, and that its hint is right. XenForo skips a listener whose class or method no longer exists, without an error.

## Undo the change

Go to **Development > Execution manipulation > Code event listeners**, and delete the listener. Then delete its method.

## Related

- [Extend a class](./extend-a-class.md): when no event fits
- [Define and fire a custom code event](./define-a-code-event.md)
- [The entity life cycle](../../concepts/data/entity-lifecycle.md): when the entity events fire
- [`xf-make` commands](../../reference/commands/xf-make.md)
