---
title: Entity behaviors
description: Reusable pieces of entity logic, such as making content taggable, indexable, reactable or webhook-enabled, attached through the entity structure.
type: explanation
covers:
  - concept:XF:entity-behaviors
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A behavior is a class that adds save and delete logic to an [entity](./entities-finders-repositories.md), the PHP object for one database row. XenForo uses behaviors for jobs that many entities share, such as updating the search index when a thread, post or profile post changes. As an add-on developer, you attach XenForo's behaviors to your own entities, and write one when several of your entities need the same logic.

## How a behavior is attached

An entity lists its behaviors in its `getStructure()` method, each with its configuration:

```php
$structure->contentType = 'demo_item';

$structure->behaviors['XF:Taggable'] = ['stateField' => 'item_state'];
$structure->behaviors['XF:Indexable'] = ['checkForUpdates' => ['title', 'item_state']];
```

`XF:Taggable` is the [short name](../architecture/class-names.md) of `XF\Behavior\Taggable`. The full class name works too.

To attach a behavior to an entity from XenForo or another add-on, [extend the entity](../../guides/extending/extend-an-entity.md).

## When behaviors run

A behavior can have four methods: `preSave()`, `postSave()`, `preDelete()` and `postDelete()`. Each runs straight after the entity's own method of the same kind, such as `_postSave()`, in the order the entity lists its behaviors. [The entity life cycle](./entity-lifecycle.md) shows where that fits in a save or delete.

Behaviors have no part in reading data. They also don't run when a direct SQL query changes the table, so an item you insert with SQL isn't added to the search index.

## Configuration and options

These are two different things:

- **Configuration** is set in the structure and is the same for every entity of that type. A behavior can reject a configuration it can't use. The error appears the first time an entity is saved or deleted, not when it's loaded.
- **Options** belong to one entity object, and code can change them before it saves. For example, `$item->getBehavior('XF:Webhook')->setOption('enabled', false)` saves that item without sending a webhook.

Two configuration settings appear in several of XenForo's behaviors:

- **`stateField`** is the column that says whether the content is visible. When its value changes to or from `visible`, the behavior updates its own data. If your entity has no such column, use an empty string. Leaving the setting out causes an error.
- **`checkForUpdates`**, in `XF:Indexable` and `XF:IndexableContainer`, is a list of columns. The behavior does its work on an existing row only when one of them has changed.

Behaviors whose name ends in `Container` go on the parent of the content. For example, a thread has `XF:IndexableContainer`, because the search index has to change for every post in a thread that moves to another forum.

## The content type and its handler

Most of the behaviors in the next section need `$structure->contentType`, the entity's [content type](./content-types.md). They keep stored data correct, but they don't make a feature work on their own. `XF:Reactable` doesn't show a reaction button, for example. That also needs a handler class, and usually columns and templates. Follow the guide for the feature, which includes the behavior as one of its steps.

## Behaviors that XenForo includes

| Behavior | What it does | Guide |
| --- | --- | --- |
| `XF:ActivityLoggable` | Keeps the activity log correct when content moves or is deleted. The log is used to find trending content. | [Add an activity log handler](../../guides/discovery/log-content-activity.md) |
| `XF:ChangeLoggable` | Records which columns an update changed, with the old and new values | [Add a change log handler](../../guides/moderation/log-changes.md) |
| `XF:ContentVotable`, `XF:ContentVotableContainer` | Stops counting votes on hidden content, and deletes them with the content | [Add a content vote handler](../../guides/content/add-voting.md) |
| `XF:CustomFieldsHolder` | Copies custom field values to a table of their own, one row per field | [Add custom fields to your content](../../guides/content/add-custom-fields.md) |
| `XF:DevOutputWritable` | Writes an add-on's data, such as an option or a phrase, to a file in [development mode](../add-ons/development-mode.md) | [Development output](../add-ons/development-output.md) |
| `XF:DesignerOutputWritable` | Does the same for a style's templates and style properties in [designer mode](../../guides/development-tools/config-settings.md) | [xf-designer commands](../../../manual/reference/commands/xf-designer.md) |
| `XF:Featurable` | Features new content when it should be featured automatically, hides the feature with the content, and deletes it with the content | [Add a featured content handler](../../guides/discovery/add-a-featured-content-handler.md) |
| `XF:Indexable`, `XF:IndexableContainer` | Updates the search index | [Add a search handler](../../guides/search/make-content-searchable.md) |
| `XF:NewsFeedPublishable` | Adds new content to the news feed, and removes it when the content is deleted | [Add a news feed handler](../../guides/discovery/add-a-news-feed-handler.md) |
| `XF:PermissionRebuildable` | Rebuilds permissions when a record with its own permissions is added or deleted | [Add per-content permissions](../../guides/options-and-permissions/add-content-permissions.md) |
| `XF:Reactable`, `XF:ReactableContainer` | Stops counting reactions to hidden content, and deletes them with the content | [Add a reaction handler](../../guides/content/add-reactions.md) |
| `XF:Taggable` | Hides content from tag pages when it isn't visible, and removes its tags when it's deleted | [Add a tag handler](../../guides/content/add-tags.md) |
| `XF:TreeStructured` | Maintains the order and nesting of records that have a parent, such as categories | [Build a category tree for your content](../../guides/content/build-a-category-tree.md) |
| `XF:Webhook` | Sends a webhook when content is added, updated or deleted | [Add webhook events for your content](../../guides/api-and-webhooks/add-webhook-events.md) |

There's also `XF:Likeable`, from before XenForo had reactions, which needs the older like handler class. Use `XF:Reactable`.

## Related

- [Create an entity behavior](../../guides/data/create-a-behavior.md): write your own
- [Extend a class](../../guides/extending/extend-a-class.md): change what a behavior does for every entity that uses it
