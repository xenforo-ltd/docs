---
title: Customize your board's appearance
description: Change how the board looks with styles and templates, translate it with languages and phrases, and set up navigation, widgets and ads.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages are for administrators who want to change how their [board](../../concepts/board/index.md) looks, what its text says, or what appears around its content. You do the work in the [admin control panel](../system/admin-control-panel/index.md), and most of it needs no code. A new board has one style, **Default style**, and one language, **English (US)**, so you can start by changing those.

## Change colors, logo and layout

A [style](../../concepts/styles-and-languages/styles.md) is a complete look for the board, which other software calls a theme. Start with its [style properties](../../concepts/styles-and-languages/style-properties.md): settings such as a color or a font size, which you change by filling in a form.

- [Change how the board looks](./styles/index.md): all the tasks for styles
- [Change the logo and favicon](./styles/change-the-logo.md): the favicon is the small icon on a browser tab
- [Change your style's colors](./styles/change-the-colors.md)
- [Install a style](./styles/import-a-style.md): use one that someone else made
- [Create a style](./styles/create-a-style.md): keep your changes apart from the original

When no style property does what you want, you can write code:

- [Add custom CSS to a style](./styles/add-custom-css.md): CSS is the code that sets colors, spacing and layout
- [Templates in a style](./styles/templates/index.md): change the HTML in the [templates](../../concepts/styles-and-languages/templates.md) that pages are built from. After an upgrade, you may have to update the ones you've edited.

## Change or translate the text

A [language](../../concepts/styles-and-languages/languages.md) holds the text that XenForo shows. Each piece of text, such as the label on a button, is a [phrase](../../concepts/styles-and-languages/phrases.md).

- [Translate and reword the board](./languages/index.md): all the tasks for languages and phrases
- [Customize a phrase](./languages/customize-a-phrase.md): change the wording of a button, message or email
- [Install a language pack](./languages/install-a-language-pack.md): add a translation that someone else made

## Add links, blocks and ads

You set these up once for the whole board, separately from its styles.

- [Set up navigation, widgets and ads](./navigation-and-widgets/index.md): all the tasks for these features
- [Add or edit a navigation entry](./navigation-and-widgets/add-a-navigation-entry.md): change the [tabs and links](../../concepts/board/public-navigation.md) near the top of every page
- [Set up a widget](./navigation-and-widgets/set-up-a-widget.md): a [widget](../../concepts/board/widgets.md) is a block of content, such as a list of new posts, that you place beside, above or below a page's main content
- [Create an advertisement](./navigation-and-widgets/create-an-advertisement.md): place an ad, such as code from an advertising network, in a set position on the board

## Who can make these changes

Each area has its own [admin permission](../../concepts/groups-and-permissions/administrators.md), so you can let someone translate the board without letting them edit its templates.

| To work on | Go to | Admin permission |
| --- | --- | --- |
| Styles and templates | **Appearance > Styles & templates** | **Manage styles, style properties, and templates** |
| Languages and phrases | **Appearance > Languages & phrases** | **Manage languages and phrases** |
| Widgets | **Appearance > Widgets** | **Manage widgets** |
| Navigation | **Setup > Navigation > Public navigation** | **Manage navigation** |
| Advertisements | **Setup > Advertising** | **Manage advertising** |

## Related

- [Styles, templates and languages](../../concepts/styles-and-languages/index.md): how these parts fit together
- [Set the board title and URL](../system/board-settings/set-the-board-title-and-url.md): change the board's name
- [Create a notice](../communication-and-seo/communication/create-a-notice.md): show an announcement to visitors
- [Use a different style in one node](../forums-and-content/nodes/use-a-different-style-in-a-node.md): give one forum or category its own look
