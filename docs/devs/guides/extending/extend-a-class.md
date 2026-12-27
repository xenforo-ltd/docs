---
title: Extend a class
description: Register a class extension that extends a XenForo or add-on class through its `XFCP_` proxy, and call the parent method.
type: how-to
covers:
  - extension-point:XF:class-extension
  - acp-navigation:XF:classExtensions
  - route:XF:admin:class-extensions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [class extension](../../concepts/architecture/class-extensions.md) lets your add-on change a method of a XenForo class, or of another add-on's class, or add methods to it. As an add-on developer, use one when no [code event](./listen-to-a-code-event.md) does what you need. This example extends `XF\Entity\Thread`, the [entity](../../concepts/data/entities-finders-repositories.md) class for a thread, so that nobody can reply to a thread that already has 500 replies.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Find the full name of the class to extend. Most class names end in their type, such as `XF\Pub\Controller\MemberController`. Entity classes don't.

You can extend classes that XenForo creates for itself, such as controllers, entities, [finders, repositories](../../concepts/data/entities-finders-repositories.md) and [services](../data/create-a-service.md). An extension has no effect where code creates the class directly with `new`.

## Steps

Create and register the extension with a command, or by hand. Then write its methods.

### From the command line

Run this in the board's root directory, where `cmd.php` is. Write the class with forward slashes:

```bash
php cmd.php xf-make:extension Demo/Example:XF/Entity/Thread
```

The output includes `Class extension created successfully.` and `Class extension registered in database.` The new class is in `src/addons/Demo/Example/XF/Entity/Thread.php`.

### In the admin control panel

1. Create the class file. Repeat the original class's path inside your add-on, so that it's clear what the file extends. For this example, that's `src/addons/Demo/Example/XF/Entity/Thread.php`:

   ```php
   <?php

   namespace Demo\Example\XF\Entity;

   class Thread extends XFCP_Thread
   {
   }
   ```

   The parent class is always your own class's name with `XFCP_` in front. XenForo creates that parent when it loads the class, which is how several add-ons can extend the same class.

2. Go to **Development > Execution manipulation > Class extensions**, then select **Add class extension**.

3. In **Base class name**, enter `XF\Entity\Thread`. XenForo doesn't check this name: with a mistake in it, the extension is saved but does nothing.

4. In **Extension class name**, enter `Demo\Example\XF\Entity\Thread`.

5. Leave **Execution order** at `10`, unless your extension has to run before or after another add-on's. The extension with the highest number is called first, and its `parent::` calls lead to the lower ones.

6. In **Add-on**, select your add-on.

7. Select **Save**.

### Write the methods

1. Add a method with the same name and parameters as the original, and call the original through `parent::`:

   ```php
   <?php

   namespace Demo\Example\XF\Entity;

   class Thread extends XFCP_Thread
   {
       public function canReply(&$error = null)
       {
           if (!parent::canReply($error))
           {
               return false;
           }

           if ($this->reply_count >= 500)
           {
               $error = \XF::phraseDeferred('demo_example_thread_is_full');
               return false;
           }

           return true;
       }
   }
   ```

   Always call the parent method, unless you mean to replace it. Without the call, neither XenForo's code nor any extension with a lower execution order runs. Return the same type of value as the original.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_thread_is_full`, which is the error message in the example.

To add a method of your own, give it a name that XenForo and other add-ons are unlikely to use, such as `isDemoExampleFull()`.

## Check that it worked

Change `500` to `1` for now, then view a thread that's open and has at least one reply. The reply box is gone. Then change the number back.

If nothing changed, go to **Development > Execution manipulation > Class extensions**. Check that the extension is listed under your add-on and turned on, and that its base class name is right.

### Class "XFCP_…" not found

PHP stops with this error when it loads your class before its `XFCP_` parent exists:

```text
Class "Demo\Example\XF\Entity\XFCP_Thread" not found
```

XenForo creates the parent from the registered **Extension class name**, right before it loads your class. Check these causes in order:

1. **The names don't match.** Take `XFCP_` out of the name in the error, and compare the result with **Extension class name**. If they differ, correct the `namespace`, `class` or `extends` line in your file. XenForo doesn't compare them when you save the extension: it checks only that the file exists.
2. **Your code loads the class directly**, such as with `new \Demo\Example\XF\Entity\Thread()`, a static call or `class_exists()`. Use the original class instead, as in `\XF::em()->create(\XF\Entity\Thread::class)`. XenForo then builds the parent and gives you your class.
3. **The extension isn't registered, or it's turned off**, and something loads the class directly. XenForo never creates the parent in that case. It doesn't load your file either, so without the direct use you see no error, and the extension does nothing. All of an add-on's extensions are off while the add-on is disabled, and while it's being installed or upgraded.

## Undo the change

1. Go to **Development > Execution manipulation > Class extensions**, and delete the extension.
2. Delete the class file.

Keep to that order. If the file goes first, XenForo stops with the error "Could not find class" each time it needs the base class, which can include every page. If that happens, put the file back, or set [`enableListeners`](../../../manual/installing/config/add-ons-and-upgrades.md) to `false` in `src/config.php` while you delete the extension.

## Related

- [Change an existing controller action](../controllers-and-routes/change-a-controller-action.md)
- [Extend an entity](./extend-an-entity.md): add columns and relations as well as methods
- [Set up IDE helpers](../development-tools/set-up-ide-helpers.md): so that your editor recognizes the `XFCP_` classes
- [`xf-make` commands](../../reference/commands/xf-make.md)
