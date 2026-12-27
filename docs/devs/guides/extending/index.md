---
title: Extend XenForo's code
description: Change XenForo's behavior from an add-on with class extensions, code events and entity extensions.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An [add-on](../../../manual/concepts/board/add-ons.md) changes XenForo without editing its files. It registers its own code, and XenForo runs that code at the right moment. This section is for add-on developers who want to change what XenForo, or another add-on, already does.

There are two ways to do it. A [class extension](../../concepts/architecture/class-extensions.md) replaces or adds methods on an existing class. A [code event](../../concepts/architecture/code-events.md) is a named point in XenForo's code, and a listener is a method of yours that runs each time XenForo reaches it. Because your code is registered rather than edited in, it survives upgrades, and it stops running when an administrator disables your add-on.

## Which one to use

| You want to | Use |
| --- | --- |
| run code at a point where XenForo fires an event | a code event listener |
| change what a method does or returns | a class extension |
| add methods to an existing class | a class extension |
| add a column or relation to an existing [entity](../../concepts/data/entities-finders-repositories.md), the class for a database record | a class extension, or a listener for the `entity_structure` event |

Where an event fits, prefer the listener: it depends only on the event's arguments, while a class extension depends on how the class is written. Look through the [code events](../../reference/code-events/index.md) first. To change the HTML of a page, use a [template modification](../templates/modify-a-template.md) instead.

## Guides

- [Extend a class](./extend-a-class.md): change or add methods, and call the original
- [Listen to a code event](./listen-to-a-code-event.md): run a method when XenForo fires an event
- [Extend an entity](./extend-an-entity.md): add columns, relations, getters and behaviors
- [Handle user renames and deletions](./handle-user-changes.md): keep your own tables correct when members change
- [Define and fire a custom code event](./define-a-code-event.md): let other add-ons extend yours

## Related

- [Change an existing controller action](../controllers-and-routes/change-a-controller-action.md): a class extension for a page of the board
- [Extend a core JavaScript handler](../javascript/extend-a-core-handler.md)
- [Class names, short names and aliases](../../concepts/architecture/class-names.md)
