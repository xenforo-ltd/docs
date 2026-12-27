---
title: Class names, short names and aliases
description: How XenForo refers to classes by short names, and how XenForo 2.3 aliases older class names to their new names.
type: explanation
covers:
  - concept:XF:class-names-and-aliases
replaces:
  - /devs/general-concepts
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

XenForo refers to its classes in three ways: by full name, by short name such as `XF:Thread`, and by older names that still work. As an add-on developer, you'll meet all three in XenForo's code and other add-ons, and you need to know which class each one means.

## Full names and files

Classes load by themselves: you never write `require`. Each file holds one class, and the class's namespace matches its folder:

| Class | File |
| --- | --- |
| `Demo\Example\Entity\Item` | `src/addons/Demo/Example/Entity/Item.php` |
| `XF\Entity\Thread` | `src/XF/Entity/Thread.php` |

An add-on's namespace is its add-on ID, with `\` in place of `/`. For the add-on `Demo/Example`, every class starts with `Demo\Example`. Match upper and lower case exactly, because most servers treat `item.php` and `Item.php` as different files.

Third-party libraries that come with XenForo are in `src/vendor`. Don't add to that folder: [bundle your own libraries](../../guides/add-ons/bundle-composer-dependencies.md) with your add-on.

## Types in class names

Most kinds of class end in their type. The table includes XenForo's [repository and finder](../data/entities-finders-repositories.md) classes, which work with the database:

| Kind | Example |
| --- | --- |
| Controller | `XF\Pub\Controller\ThreadController` |
| Repository | `XF\Repository\ThreadRepository` |
| Finder | `XF\Finder\ThreadFinder` |
| Service | `XF\Service\Thread\CreatorService` |
| Controller plugin | `XF\ControllerPlugin\EditorPlugin` |
| Content type handler | `XF\Alert\PostHandler` |

[Entities](../data/entities-finders-repositories.md) (objects for database records), jobs, widgets and view classes don't: `XF\Entity\Thread` is an entity.

Name your own classes the same way. Ask XenForo for them with `::class`, which your editor can check and follow:

```php
use Demo\Example\Entity\Item;
use Demo\Example\Repository\ItemRepository;

$item = \XF::em()->find(Item::class, $itemId);
$itemRepo = \XF::repository(ItemRepository::class);
```

## Short names

A short name is the add-on's namespace, a colon, and the class without its kind. `Demo\Example:Item` is the item of the add-on `Demo/Example`. The method that you pass it to supplies the rest, so one short name can mean several classes:

| Code | Class |
| --- | --- |
| `\XF::em()->find('XF:Thread', $id)` | `XF\Entity\Thread` |
| `\XF::finder('XF:Thread')` | `XF\Finder\ThreadFinder` |
| `\XF::repository('XF:Thread')` | `XF\Repository\ThreadRepository` |
| `\XF::service('XF:Thread\Creator', $forum)` | `XF\Service\Thread\CreatorService` |
| `XF:Thread` as the controller of a public [route](./routing.md) | `XF\Pub\Controller\ThreadController` |
| `XF:Thread` as the controller of an admin route | `XF\Admin\Controller\ThreadController` |

A controller or view name can have a middle part that names the app, such as `XF:Admin:Thread`. Use it to refer to a class of an app other than the one that's running.

If an entity has no finder class, `\XF::finder()` still works. It returns a general `XF\Mvc\Entity\Finder` for that entity.

In PHP code, `::class` does the same job and is easier to check. Short names are still the usual form where the name is data rather than code: in an entity's [structure](../../guides/data/create-an-entity.md), such as `'entity' => 'XF:User'` in a relation, and for [view classes](./renderers-and-views.md).

## Aliases for older names

Before XenForo 2.3, class names didn't end in their type. The thread repository was `XF\Repository\Thread`. XenForo 2.3 renamed those classes, and makes each old name an alias: a second name for the same class. Code that uses the old name in `extends`, `instanceof`, a parameter type or a call still works.

The same applies to add-ons. If you rename your class `Demo\Example\Repository\Item` to `Demo\Example\Repository\ItemRepository`, code that uses the old name still works. It doesn't work the other way around: until you rename the class, PHP code can't use the longer name. If both classes exist, they stay separate.

[Class extensions](./class-extensions.md) accept either name for the class they extend.

An alias works for the class, not for text. Comparing names as strings fails if one is old and the other isn't:

```php
use XF\Repository\ThreadRepository;

$repo = \XF::repository('XF:Thread');

$repo instanceof \XF\Repository\Thread;            // true
ThreadRepository::class === 'XF\Repository\Thread'; // false
```

For the same reason, an [event hint](./code-events.md) that names a controller must use the current name.

`get_class()` has a second problem: when an add-on extends the class, it returns the name of the add-on's class. Use `instanceof` to test what an object is.

## Related

- [Entities, finders and repositories](../data/entities-finders-repositories.md)
- [Add-on directory structure](../add-ons/add-on-structure.md): which folder each kind of class goes in
- [Set up IDE helpers](../../guides/development-tools/set-up-ide-helpers.md): so that your editor recognizes XenForo's classes
- [Update an add-on for XenForo 2.3](../../guides/add-ons/update-an-add-on-for-xenforo-2-3.md)
