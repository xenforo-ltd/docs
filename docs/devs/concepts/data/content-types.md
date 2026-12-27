---
title: Content types and content type handlers
description: "How features such as alerts, search and reactions work with any kind of content, through a content type ID and handler classes."
type: explanation
covers:
  - concept:XF:content-types
replaces:
  - /devs/handlers
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Many of XenForo's features work with more than one kind of content. Members can react to posts, profile posts and direct messages, and an add-on can make its own content work the same way. A content type is the short ID, such as `post`, that these features use for a kind of content. A handler is a class that answers one feature's questions about one content type. As an add-on developer, you need both to connect your [entities](./entities-finders-repositories.md) to alerts, search, reactions, reports and the rest.

## A reference to any content

A feature that works with any content can't have a column for each table it might point to. Its table has two general columns instead: `content_type` and `content_id`. A reaction to post 123 is stored with `post` and `123`.

An entity's structure says which content type it is:

```php
$structure->contentType = 'demo_item';
```

To go the other way, from the two values to the entity, use `findByContentType()`:

```php
$item = \XF::app()->findByContentType('demo_item', 123);
```

It works because each content type also has a list of facts about it, called fields.

## Content type fields

A field is a name and a value that belong to a content type. These are some of the fields of the `post` type:

| Field | Value | What it's for |
| --- | --- | --- |
| `entity` | `XF:Post` | The entity to load, as a short name |
| `phrase` | `post_noun` | The [phrase](../systems/phrases.md) that names one item |
| `alert_handler_class` | `XF\Alert\Post` | The handler for alerts |
| `reaction_handler_class` | `XF\Reaction\Post` | The handler for reactions |

Most of XenForo's own handler values leave out the end of the class name: `XF\Alert\Post` is an [alias](../architecture/class-names.md) of `XF\Alert\PostHandler`.

A content type is nothing more than its fields: there's no other record of it. An add-on's fields are part of its data, so they're installed and removed with it. While an add-on is disabled, XenForo ignores its fields.

In [development mode](../add-ons/development-mode.md), **Development > Execution manipulation > Content types** lists every type and field on the board. [Register a content type](../../guides/content/register-a-content-type.md) has the full list of handler fields, with a guide for each.

## What a handler does

Each feature has an abstract class with the questions it needs answered, such as `XF\Alert\AbstractHandler`. A handler extends it for one content type. The feature does the shared work, and asks the handler about the rest.

Take a member's list of alerts. XenForo reads the alerts, groups them by content type, and gets the handler for each type. The handler loads the content, says whether the member can view it, and names the template that shows the alert. The alert system never needs to know what a post or a `demo_item` is.

The base class often has a working default. For alerts, the default handler calls the entity's `canView()` method and uses a template named after the content type and action, such as `alert_post_reaction`. Your handler overrides only what's different.

## How XenForo finds a handler

XenForo looks up the field's value, then creates the class. You can do the lookup yourself:

```php
$class = \XF::app()->getContentTypeFieldValue('post', 'alert_handler_class');
$classes = \XF::app()->getContentTypeField('alert_handler_class');
```

The first returns one class name, or `null`. The second returns every class name for that field, with the content types as keys. To get a handler object, use the feature's own method, such as `getAlertHandler('post')` on `XF\Repository\UserAlertRepository`.

This has a few consequences:

- **A content type without the field doesn't have the feature.** There's nothing to turn off: leave the field out. If the field is there but the class isn't, most features treat it as missing, so a misspelled class name often gives no error.
- **There's one handler for each feature and content type.** To change how XenForo's own content behaves, [extend its handler class](../../guides/extending/extend-a-class.md). You can't add a second field with the same name.
- **You can add a missing field to someone else's content type**, to give their content a feature it doesn't have. If they add it later, the add-on that was installed or upgraded last owns the field.
- **Lengths are limited.** A content type can have up to 25 characters, a field name 50 and a value 75, so keep the full name of a handler class short.

## Your own features

An add-on can use the same system for a feature of its own. Choose a field name that starts with your add-on's name, such as `demo_example_handler_class`, and write an abstract handler class. Then find the handlers with `getContentTypeField()`. Pass each class name through `\XF::extendClass()` before you create the object, so that other add-ons can [extend it](../architecture/class-extensions.md). Other add-ons support your feature by adding the field to their content types.

## Related

- [Register a content type](../../guides/content/register-a-content-type.md)
- [Content features](../../guides/content/index.md): what each feature adds
- [Entity behaviors](./entity-behaviors.md): the part of some features that runs when an entity is saved
- [Class names, short names and aliases](../architecture/class-names.md)
