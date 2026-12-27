---
title: The phrase system
description: How phrases hold all interface text per language, how they are referenced from PHP, templates and JavaScript, and how add-ons own and ship their phrases.
type: explanation
covers:
  - concept:XF:phrase-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A phrase is a named piece of interface text, such as a button label or an error message. Code and templates use the name, and XenForo shows the text in the reader's language. As an add-on developer, put every piece of text that someone will read in a phrase, so that administrators can reword it and translators can translate it. For how administrators work with phrases, see [Phrases](../../../manual/concepts/styles-and-languages/phrases.md).

## Languages and phrase text

Your add-on's phrases belong to the master language, which holds the original English text. The [languages](../../../manual/concepts/styles-and-languages/languages.md) that administrators create form a tree below it. A language stores only the phrases that were changed or translated in it, and inherits the rest from its parent.

XenForo doesn't search that tree when it shows a page. Each time a phrase is saved, it works out the text for every language and stores the results, so reading a phrase is one lookup.

Phrase text can contain placeholders in braces, such as `{title} was deleted.`, which are filled in when the phrase is shown. It can also contain HTML.

## Phrases in PHP

`\XF::phrase()` returns an object, not a string:

```php
$message = \XF::phrase('demo_example_item_x_deleted', ['title' => $item->title]);
```

The text is loaded when the object is first turned into a string. At that point XenForo loads every other phrase that's waiting too, so a page with 30 phrases needs far fewer than 30 queries. This has some effects on your code:

- **The language is fixed when you create the phrase.** It's the language in use at that moment, normally the visitor's. For text that someone else will read, such as an alert or an email, use the recipient's language. Emails sent through [XenForo's mailer](../../guides/alerts-and-email/send-an-email.md) do this for you.
- **Use `\XF::phraseDeferred()` for text that's rarely shown**, such as the reason a `can…` method refuses. It works the same way, but isn't loaded along with the others.
- **Don't join phrases into sentences.** Word order differs between languages. Use one phrase with placeholders. For parts that are only listed or separated, `\XF::string([$first, ' ', $second])` joins them without loading them early.

If no phrase has the name, the name itself is shown. A placeholder without a value stays in the text as it is.

### Escaping

XenForo escapes the values you pass, but not the phrase's own text. A title containing `<b>` is therefore shown safely, while markup that you wrote in the phrase works. When the phrase isn't going into HTML, such as in a plain text file, say so with `$message->render('raw')`, or the values keep their HTML escaping.

## Phrases in templates and JavaScript

In a [template](./templates.md), `{{ phrase('demo_example_save_item') }}` must contain the name itself, not a variable. XenForo writes the text into the compiled template, one copy per language, so showing it needs no lookup. When a phrase changes, XenForo compiles the templates that use it again.

If the name is only known when the page runs, use `phrase_dynamic()`, which looks up the phrase each time.

[JavaScript](./javascript-framework.md) can't look up phrases on the server. A template passes the text it needs to the page, and `XF.phrase('demo_example_item_saved')` reads it from there. [Use phrases in JavaScript](../../guides/javascript/use-phrases-in-javascript.md) shows how.

## Names, groups and records

Phrase names use letters, numbers and underscores, and are shared by XenForo and every add-on. Start yours with your add-on's name, such as `demo_example_`.

A name can contain one dot. The part before it is a **phrase group**, whose phrases are stored and loaded together from one file. XenForo uses groups for the titles of things that are records themselves:

| Phrase | What it names |
| --- | --- |
| `option.demoExampleItemsPerPage` | An option |
| `permission.demoExample_create` | A permission |
| `nav.demoExample` | A navigation entry |

You don't create these by hand. They're made when you fill in the title in the admin control panel. If your own [entity](../data/entities-finders-repositories.md) has a title that needs translating, follow the same pattern: name the phrase after the record's ID, and create, update and delete it with the record. Titles that members write stay in a column.

A phrase can also be **globally cached**. Its text is then loaded on every page of the board, so use this only for a phrase that nearly every page shows from PHP.

## Ownership and shipping

Each phrase in the master language belongs to an add-on, and is installed, upgraded and removed with that add-on. In [development mode](../add-ons/development-mode.md), XenForo writes your phrases to the add-on's [development output](../add-ons/development-output.md), one text file for each phrase. Only the master language is written there. Translations are separate, and administrators import them as language files.

A phrase also records the add-on version in which it last changed. When an upgrade changes a phrase that an administrator has customized, their text is kept, and XenForo can list it as [outdated](../../../manual/concepts/styles-and-languages/outdated-templates-and-phrases.md).

## Related

- [Ship a phrase](../../guides/templates/add-a-phrase.md)
- [Use phrases in JavaScript](../../guides/javascript/use-phrases-in-javascript.md)
- [Template functions, filters and tags](../../../manual/reference/templates/index.md): `phrase()` and `phrase_dynamic()` in detail
- [The visitor and acting as another user](../architecture/visitor.md): run code in another member's language
