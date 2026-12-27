---
title: Templates, phrases and styling
description: Add templates, template modifications, phrases, CSS, style properties and icons to an add-on.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Everything your add-on shows, on the board, in the admin control panel or in an email, is built from [templates](../../../manual/concepts/styles-and-languages/templates.md): HTML with XenForo's own [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md). This section is for add-on developers who need to add their own templates, change XenForo's with [template modifications](../../../manual/concepts/styles-and-languages/template-modifications.md) (find-and-replace instructions that leave the original template as it is), or ship the text, CSS and icons that go with them.

## What you ship and what administrators change

Your templates, [phrases](../../../manual/concepts/styles-and-languages/phrases.md) (pieces of translatable text) and [style properties](../../../manual/concepts/styles-and-languages/style-properties.md) (design settings such as colors) are the originals. Administrators can customize your public and email templates and your style properties in their own [styles](../../../manual/concepts/styles-and-languages/styles.md), and translate your phrases in their languages. When you release a new version, the originals change and those customizations stay.

You create the originals on a board in [development mode](../../concepts/add-ons/development-mode.md). XenForo writes each one to your add-on's [development output](../../concepts/add-ons/development-output.md) as a file, and [building a release](../add-ons/build-a-release.md) packages them.

## Which one to use

| To | Use |
| --- | --- |
| show a page, an email or a reusable piece of HTML of your own | a template |
| add something to a page that XenForo or another add-on provides | a template modification |
| give a template data that belongs to one page | the parameters of the [controller's reply](../../concepts/architecture/controller-replies.md) |
| format a value, or output the same small piece of HTML in many templates | a template function or filter |
| get data in a template whose controller isn't yours | a template callback, which is a PHP method that the template runs |
| let administrators choose where a block appears | a [widget](../../../manual/concepts/board/widgets.md): [create a widget definition](../widgets/create-a-widget.md) |

## Templates

- [Ship a template](./add-a-template.md): create a template and render it
- [Ship a template modification](./modify-a-template.md): change a template that isn't yours
- [Call PHP from a template](./call-php-from-a-template.md): run a PHP method where a template needs its result
- [Add a template function or filter](./add-a-template-function.md): extend the template syntax

## Text and styling

- [Ship a phrase](./add-a-phrase.md): text that can be translated
- [Add CSS and LESS to an add-on](./add-css-and-less.md)
- [Ship a style property](./add-a-style-property.md): design settings that administrators can change
- [Use icons in an add-on](./use-icons.md)

## Related

- [The template system](../../concepts/systems/templates.md): how XenForo compiles and renders templates
- [Template functions, filters and tags](../../../manual/reference/templates/index.md): everything built in
- [JavaScript](../javascript/index.md): add behavior to your templates
