---
title: Content features
description: What it takes to give an add-on's content attachments, reactions, votes, bookmarks, tags, polls, prefixes and custom fields.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Members expect the features of [threads and posts](../../../manual/concepts/content/threads-and-posts.md), such as attaching files, reacting, bookmarking and tagging, to work on other content too. XenForo built these features to be shared, so your add-on's content can have them without a copy of the code. This section is for add-on developers who have an [entity](../../concepts/data/entities-finders-repositories.md) for their content and want to add any of them.

## How a shared feature works

A shared feature finds your content through its [content type](../../concepts/data/content-types.md), a short ID such as `demo_item`. XenForo keeps the feature's data, such as who reacted and when, in its own tables, with the content type and the ID of the item. So the first step is always to [register a content type](./register-a-content-type.md). After that, the features are independent, and you add only the ones you want.

Most of them need the same four parts:

- A **handler** is a class that answers the feature's questions about your content, such as whether an item is visible. You name it in a field of your content type.
- The **entity** gets a method that says who can use the feature. XenForo often supplies a trait with the rest of the methods, and a [behavior](../../concepts/data/entity-behaviors.md) that keeps the stored data correct when an item is hidden or deleted.
- A **controller action** gives the feature a URL under your own [route](../../concepts/architecture/routing.md), such as `demo-items/react`. It checks that the visitor can see the item, then hands over to a [controller plugin](../controllers-and-routes/use-a-controller-plugin.md) or a service.
- A tag or macro in your [template](../../concepts/systems/templates.md) shows the feature on your page.

## What each feature adds to your entity

Some features keep a total or a copy of their data on the item, so that a list of items doesn't have to load it separately. Those need columns in your table, and an upgrade step if your add-on is already in use.

| Feature | Columns | Trait | Behavior |
| --- | --- | --- | --- |
| Attachments | `attach_count` | None | None |
| Reactions | `reaction_score`, `reactions`, `reaction_users` | `ReactionTrait` | `XF:Reactable` |
| Votes | `vote_score`, `vote_count` | `ContentVoteTrait` | `XF:ContentVotable` |
| Bookmarks | None | `BookmarkTrait` | None |
| Tags | `tags` | None | `XF:Taggable` |
| Polls | None | None | None |

Where there's no behavior, your entity cleans up after itself in `_postDelete()`. The guides show how.

Reactions and votes overlap, but content can have both, as the answers in a question thread do. Reactions suit conversation, because they say how someone feels about a message. Votes suit content that should be ranked, such as answers or suggestions.

## Letting members respond

- [Add a reaction handler](./add-reactions.md)
- [Add a content vote handler](./add-voting.md)
- [Add a poll handler](./add-polls.md)
- [Add a bookmark handler](./add-bookmarks.md)

## Writing and showing content

- [Add an attachment handler](./allow-attachments.md): let members upload files with their content
- [Let users quote your content](./support-quotes.md)
- [Save drafts in your editor](./save-drafts.md)
- [Add an embed resolver handler](./embed-your-content.md): show your content inside other messages

## Organizing content

- [Add a tag handler](./add-tags.md): keywords that members choose
- [Add prefixes to your content](./add-prefixes.md): labels that administrators define
- [Add custom fields to your content](./add-custom-fields.md): extra details that administrators define
- [Add prompts to your content](./add-prompts.md): the text that invites a member to write
- [Build a category tree for your content](./build-a-category-tree.md)

## Related

- [Moderation](../moderation/index.md): reports, the approval queue, warnings and other tools for the same content
- [Alerts and email](../alerts-and-email/index.md): tell members about activity on your content
- [Feeds, trending content and statistics](../discovery/index.md): put your content in the news feed, "What's new" and the sitemap
- [Search](../search/index.md): let members search for your content
