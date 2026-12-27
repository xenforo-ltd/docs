---
title: Moderation
description: Add reports, approval, inline moderation, warnings, edit history and spam cleaning for an add-on's content.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

If members can post content through your add-on, [moderators](../../../manual/moderating/concepts/moderators.md) need to deal with it when it breaks the rules. XenForo already has the tools: reports, an approval queue, inline moderation, warnings and logs. This section is for add-on developers who want those tools to work with their own content.

## How your content joins the moderation tools

Each tool works with any [content type](../../concepts/data/content-types.md) that has a handler for it. A handler is a class that answers the tool's questions about your content, such as who can act on it and what to show the moderator. You write the class, then name it in a field of your content type, such as `report_handler_class`. The tool then provides the pages, notifications and storage.

So the first step is always to [register a content type](../content/register-a-content-type.md). After that, the tools are independent: add only the ones your content needs.

XenForo lets only moderators open the reports and the approval queue, and your handler then decides which items each of them sees. Unless you override its checks, a report handler shows every report to every moderator, so check your own [permissions](../../concepts/systems/permissions.md) in each one.

## Finding and holding content

- [Add a report handler](./add-reports.md): let members report content to moderators
- [Add an approval queue handler](./add-an-approval-queue-handler.md): hold content until a moderator approves it
- [Add a spam cleaner handler](./add-a-spam-cleaner-handler.md): include your content when a moderator cleans up a spammer

## Acting on content

- [Add inline moderation](./add-inline-moderation.md): let moderators select several items and act on them together
- [Soft-delete and restore your content](./soft-delete-content.md): hide content without losing it
- [Add a warning handler](./add-warnings.md): let moderators warn a member for a piece of content
- [Add a content moderator handler](./add-a-moderator-handler.md): let administrators appoint moderators for one category

## Keeping a record

Three tools record changes, for different purposes:

- [Add a moderator log handler](./log-moderator-actions.md): what moderators did to your content
- [Add an edit history handler](./keep-edit-history.md): earlier versions of a text, which can be compared and restored
- [Add a change log handler](./log-changes.md): old and new values of the fields of an [entity](../../concepts/data/entities-finders-repositories.md)

## Data left after an uninstall

The tools store reports, log entries and other records in XenForo's own tables, so dropping your add-on's tables doesn't remove them. In the uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), pass every content type your add-on registers to this helper:

```php
$this->uninstallContentTypeData(['demo_item', 'demo_category']);
```

It deletes the approval queue entries, reports, moderator log entries, deletion logs, edit history, change logs and content moderator records for those content types. It doesn't delete warnings.

## Related

- [Content types and content type handlers](../../concepts/data/content-types.md): how XenForo finds your handlers
- [Content features](../content/index.md): attachments, reactions, tags and other features that use handlers
- [Moderating a board](../../../manual/moderating/index.md): the same tools, as a moderator uses them
