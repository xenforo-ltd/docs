---
title: BB code and the editor
description: Add BB codes, media sites and editor buttons, and change how BB code is parsed and rendered.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[BB code](../../../manual/concepts/content/bb-code.md) is the markup XenForo stores messages in, such as `[B]bold[/B]`. Members write it in the [editor](../../../manual/using/editor/index.md), and XenForo turns it into HTML each time it shows a message. This section is for developers who build [add-ons](../../../manual/concepts/board/add-ons.md), packages that extend XenForo, and want to add tags, [embedded media](../../../manual/concepts/content/media-embeds.md) and toolbar buttons, or change how XenForo handles the existing ones.

## Which one to use

| To | Add |
| --- | --- |
| offer a tag of your own, such as `[DEMO_CALLOUT]` | a custom BB code |
| turn links to a website into embedded media | a media site |
| give embeds in the [Media Gallery](../../../manual/official-add-ons/media-gallery/index.md), XenForo's gallery add-on, better thumbnails and titles | an embed data handler |
| change a built-in tag, limit a tag to one kind of content, or change messages as they're saved | [code event](../../concepts/architecture/code-events.md) listeners |
| run your own JavaScript or open a window from the toolbar | an editor button |

Start with a custom BB code or a media site when you can. XenForo keeps them as records that belong to your add-on, so most need no PHP, and administrators can turn them off without editing anything. A custom BB code can also have a toolbar button without any JavaScript.

## When your code runs

Three stages matter when you choose where to make a change:

- **Saving a message:** XenForo processes the BB code, for example to turn addresses into links and embeds. A change made here is stored in the message, and doesn't affect messages that are already saved.
- **Showing a message:** a rule set decides which tags are valid, and a renderer turns them into output. There are separate renderers for web pages, emails, the editor and the REST API. A change made here affects old messages too.
- **Loading a message into the editor:** the tags of custom BB codes stay as text. The editor doesn't show what they look like.

[The BB code parser and renderers](../../concepts/systems/bb-code-parser.md) explains these parts in detail.

## Tags and media

- [Ship a custom BB code](./add-a-bb-code.md): with replacement HTML or a PHP callback
- [Ship a BB code media site](./add-a-media-site.md): with match URLs or callbacks
- [Add a media site embed data handler](./add-a-media-site-embed-handler.md): fetch thumbnails and titles for the Media Gallery

## Parsing and the editor

- [Change how BB code is parsed or rendered](./change-bb-code-parsing.md): rules, renderers and processor actions
- [Add an editor button or dialog](./add-an-editor-button.md): run JavaScript from the toolbar

## Related

- [Built-in BB codes](../../../manual/reference/bb-codes.md): the tags XenForo already has
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md)
- [Add an embed resolver handler](../content/embed-your-content.md): show links to your own content as boxes
- [Let users quote your content](../content/support-quotes.md)
