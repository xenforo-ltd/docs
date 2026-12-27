---
title: Translate and reword the board
description: Add and translate languages, and change the phrases that make up the board's interface text.
type: explanation
covers: []
replaces:
  - /manual/appearance/ui-text
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo keeps the text it shows, such as button labels, messages and emails, separate from what members write. Administrators can reword that text, or offer the [board](../../../concepts/board/index.md) in more than one language, without editing any code. This text is held in [languages](../../../concepts/styles-and-languages/languages.md). Each piece of text in a language is called a [phrase](../../../concepts/styles-and-languages/phrases.md).

You do all of this in the [admin control panel](../../system/admin-control-panel/index.md), under **Appearance > Languages & phrases**. You need the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Change some of the wording

A new board has one language, **English (US)**. If you only want a button or message to read differently, change its phrase in that language. You don't need to add a language.

- [Search phrases](./search-phrases.md): find the phrase that holds the text you've seen
- [Customize a phrase](./customize-a-phrase.md): change its text
- [Add a phrase](./add-a-phrase.md): create one of your own, to use in a [template](../../../concepts/styles-and-languages/templates.md)

## Offer the board in another language

XenForo's own text is in US English. For another language, look first for a language pack: a translation that someone else has made and shared as a file. If there isn't one, or it's incomplete, you can translate the phrases yourself. Any you leave out appear in English, so you can work through them gradually.

- [Install a language pack](./install-a-language-pack.md)
- [Create a language](./create-a-language.md): start your own translation, or a variation such as UK English
- [Translate phrases](./translate-phrases.md): work through many phrases on one page
- [Export a language](./export-a-language.md): back up your translation or share it
- [Delete a language](./delete-a-language.md): remove one you no longer need

Translating the board's text doesn't translate its content. [Posts](../../../concepts/content/threads-and-posts.md) and [forum](../../../concepts/forums/index.md) titles stay as they were written.

## Choose who sees each language

- [Set the default language](./set-the-default-language.md): what visitors who aren't logged in (guests) see until they choose one
- [Let members choose a language](./let-members-choose-a-language.md): hide a language until its translation is ready

## Keep a translation up to date

An upgrade to XenForo or an [add-on](../../../concepts/board/add-ons.md) can change the original of a phrase you've edited. Your version stays in use, so check afterward that it still fits.

- [Review outdated phrases](./review-outdated-phrases.md)

## Related

- [Customize your board's appearance](../index.md): styles, navigation and widgets
- [Styles, templates and languages](../../../concepts/styles-and-languages/index.md): how these parts fit together
- [Choose a language](../../../using/settings/choose-a-language.md): how members switch
