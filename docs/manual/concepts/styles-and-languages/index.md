---
title: Styles, templates and languages
description: How styles, style properties, templates, languages and phrases make up your board's appearance and text.
type: explanation
covers: []
replaces:
  - /manual/appearance/theming
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The pages here explain how XenForo decides what your [board](../board/index.md) looks like and what its text says. They're for administrators who want to change either one, and for theme designers. You don't need to read them all: start with the section that matches what you want to change.

Two things work side by side:

- A **[style](./styles.md)** controls appearance: colors, fonts, spacing, images and page layout. It holds [style properties](./style-properties.md) (settings such as a color) and [templates](./templates.md) (the code that pages are built from).
- A **[language](./languages.md)** controls text: every label, button and message, each stored as a [phrase](./phrases.md), along with formats such as dates.

A style and a language are chosen separately, so changing one doesn't affect the other.

## Change how the board looks

- [Styles](./styles.md): what a style contains, and which style a visitor sees
- [Parent and child styles](./style-inheritance.md): how styles pass their changes on to other styles
- [Style properties](./style-properties.md): the colors, sizes and other values you can change without code
- [Style variations](./style-variations.md): light and dark versions of one style

To make a change, go to [Change how the board looks](../../running/appearance/styles/index.md).

## Change page layout and code

These need some knowledge of HTML or CSS.

- [Templates](./templates.md): the code that pages are built from
- [Template syntax](./template-syntax.md): the tags and functions that templates use
- [CSS and LESS in styles](./css-and-less.md): how a style's CSS is written
- [Template modifications](./template-modifications.md): change part of a template without keeping your own copy of it
- [Outdated templates and phrases](./outdated-templates-and-phrases.md): what happens to your changes when XenForo is upgraded

## Change what the board says

- [Languages](./languages.md): what a language contains, and how members choose one
- [Phrases](./phrases.md): the pieces of text that make up a language

To make a change, go to [Translate and reword the board](../../running/appearance/languages/index.md).

## Related

- [Customize your board's appearance](../../running/appearance/index.md): every task for styles, languages, navigation and widgets
- [Concepts](../index.md)
