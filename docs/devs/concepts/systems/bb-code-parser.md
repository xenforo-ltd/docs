---
title: The BB code parser and renderers
description: How BB code is parsed into a tree, processed for mentions and links, and rendered for HTML, the editor, email and the API.
type: explanation
covers:
  - concept:XF:bb-code-parser
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

XenForo stores every message as [BB code](../../../manual/concepts/content/bb-code.md), text with tags such as `[B]bold[/B]`, and turns it into HTML each time it's shown. As an add-on developer, you meet this system when your own content has a message, or when you add or change a tag. You then need to know which part does what: some work happens once, when the message is saved, and the rest happens on every view.

## From message to output

Three kinds of object do the work:

- The **parser** reads the text and builds a tree of tags. A **rule set** tells it which tags are allowed and how each behaves.
- A **renderer** walks the tree and produces output, such as HTML.
- The **processor** walks the same tree when a message is saved. It checks and changes the message, and produces BB code again.

Members usually write in the [rich text editor](../../../manual/using/editor/index.md), which works in HTML. When they submit, XenForo converts that HTML to BB code first. The database never holds the editor's HTML.

## The tree

`[B]Hello [I]you[/I][/B]` becomes this:

```php
[
    [
        'tag' => 'b',
        'option' => null,
        'original' => ['[B]', '[/B]'],
        'children' => [
            'Hello ',
            [
                'tag' => 'i',
                'option' => null,
                'original' => ['[I]', '[/I]'],
                'children' => ['you'],
            ],
        ],
    ],
]
```

Tag names are always lower case. `option` is the value after the equals sign, as in `[URL=…]`, or an array when the tag has named options. Code that handles a tag receives its `children` and `option`.

The parser never rejects a message. A tag that isn't in the rule set, has an invalid option or is nested more than 20 levels deep stays in the message as text. Tags closed in the wrong order are put right.

## Contexts

An add-on can allow a tag in one place and not in another. So whoever parses a message gives a **context**, which is the [content type](../data/content-types.md), sometimes with a second part:

| Context | Used for |
| --- | --- |
| `post` | Showing a post |
| `post:prepare` | Saving a post |
| `post:api` | Sending a post through the REST API |
| `user:signature` | A member's signature |

XenForo builds the rule set for a context from the built-in tags and the board's custom BB codes, so every context starts with the same tags. The `bb_code_rules` [code event](../architecture/code-events.md) can then add, change or remove tags. For your own content, use its content type as the context.

## Saving a message

Before a message is saved, XenForo's message preparer, a [service](../../guides/data/use-core-services.md) class, runs the processor. Each step is a processor action, which can read the message, change it, or both:

- **Usage** counts tags and images, for limits such as the maximum number of images, and notes attachments and quotes.
- **Mentions** turns `@name` into a tag that holds the member's ID, so the mention still works if they change their name.
- **Markdown** turns some Markdown formatting into BB code.
- **Auto-linking** puts web addresses in `[URL]` tags, or in `[MEDIA]` tags if a [media site](../../guides/bb-code/add-a-media-site.md) matches.
- **Emoji** turns short codes such as `:smile:` into emoji, if the board has that turned on.

The result is what's stored. Changing one of these actions affects messages saved from then on, and leaves older ones as they are.

## Showing a message

A template shows a message with the `bb_code()` function:

```html
<article class="message-body">{{ bb_code($item.message, 'demo_item', $item) }}</article>
```

In PHP, the same call names the renderer:

```php
$html = \XF::app()->bbCode()->render($item->message, 'html', 'demo_item', $item);
```

The last argument is the [entity](../data/entities-finders-repositories.md) that the message belongs to. Some tags need more than their own text: `[ATTACH]` needs the attachments, and whether the visitor can see them. The entity supplies these through `getBbCodeRenderOptions()`, a method of the interface `XF\BbCode\RenderableContentInterface`. If you leave the entity out, attachments don't show properly.

### Renderers

| Renderer | Output |
| --- | --- |
| `html` | Pages |
| `simpleHtml` | Basic HTML, with simpler versions of the more complex tags |
| `emailHtml` | HTML that suits email programs |
| `editorHtml` | HTML for the rich text editor. Tags the editor can't show, including custom ones, stay as text |
| `apiHtml` | HTML in REST API responses, as `message_parsed` |
| `webhookHtml` | HTML in webhooks |
| `bbCodeClean` | The BB code again, from the tree |

All of them except `bbCodeClean` extend the `html` renderer's class, but each has its own list of tags. The `bb_code_renderer` event runs for each one, with the renderer's name as its [event hint](../architecture/code-events.md), so you can add a tag to one renderer or to all. Think about how your tag looks in an email, where your CSS and JavaScript don't exist. If a renderer doesn't know a tag that the rule set allows, the reader sees the tag as text.

The HTML renderers also escape HTML and replace [smilies](../../../manual/using/editor/emoji-and-smilies.md), and all except `editorHtml` censor words. That's why message HTML is safe to print, and why you should never build it from the stored text yourself.

Because rendering happens on every view, a change to a renderer or rule set shows on old messages immediately. If you remove a tag, its BB code appears as text in every message that used it.

## Where add-ons join in

Most new tags need none of the code above. An administrator can create a [custom BB code](../../../manual/concepts/content/bb-code.md#custom-bb-codes) in the admin control panel, and an add-on can ship one, with an HTML replacement or a PHP callback. Use code events for what that can't do:

| To change | Use |
| --- | --- |
| Which tags are allowed, and how they're parsed | `bb_code_rules` |
| How a tag is rendered | `bb_code_renderer` |
| Which class a renderer name uses, or to add a renderer | `bb_code_renderer_map` |
| Which class a processor action name uses, or to add an action | `bb_code_processor_action_map` |

An action you add to the map doesn't run on its own. Something has to add it to the processor, such as a [class extension](../architecture/class-extensions.md) of the message preparer, `XF\Service\Message\PreparerService`.

## Related

- [Ship a custom BB code](../../guides/bb-code/add-a-bb-code.md)
- [Change how BB code is parsed or rendered](../../guides/bb-code/change-bb-code-parsing.md)
- [Built-in BB codes](../../../manual/reference/bb-codes.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md)
