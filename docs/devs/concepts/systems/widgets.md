---
title: The widget system
description: How widget definitions, positions and an administrator's widgets fit together, and what happens when a page renders them.
type: explanation
covers:
  - concept:XF:widget-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A [widget](../../../manual/concepts/board/widgets.md) is a block of content, such as a list of new posts, that an administrator can place on a page without editing a [template](../../../manual/concepts/styles-and-languages/templates.md). Developers supply the kinds of widget and the places for them, and administrators combine the two. As an add-on developer, you need to know which part is yours, what your code knows when it runs, and what can stop it from running.

## The three parts

| Part | What it is | Who creates it |
| --- | --- | --- |
| Widget definition | A kind of widget: an ID and the class that renders it | A developer |
| Widget position | A named place in a template | A developer |
| Widget | A definition with its own options, display condition and positions | An administrator, or an add-on's setup |

Definitions and positions belong to an add-on. They're part of its [development output](../add-ons/development-output.md), and they're installed and removed with it. Neither one refers to the other, so every definition works in every position.

A widget belongs to the board. One definition can have many widgets: "New posts" in the forum list's sidebar with five items, and again below a thread with ten. Each has a unique **widget key**, which is how code and templates refer to it. An add-on that wants a widget in place from the start creates it in its [Setup class](../../guides/add-ons/write-a-setup-class.md). From then on it's the administrator's to change, and an upgrade shouldn't overwrite it.

## From template tag to output

A position is a tag in a template:

```html
<xf:widgetpos id="demo_example_item_sidebar" context-item="{$item}" position="sidebar" />
```

When the page renders, XenForo goes through the position's widgets in display order. For each one, it tests the display condition first. If that's false, the widget is skipped, and its class is never created. Otherwise, XenForo creates the definition's class with the widget's options and the position's context, calls `render()`, and adds the result to the page. An empty string adds nothing.

The optional `position` attribute sends the output to a column of the page, instead of where the tag is: `sidebar` for the sidebar on the right, or `sidenav` for the side navigation on the left. If a position has no widgets, or none with any output, the page has no empty box in it.

XenForo keeps the list of widgets for each position in the [data registry](../data/caching.md), so finding them doesn't take a query. The display condition is written in [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md) and compiled to PHP when the widget is saved. A condition with a syntax error is therefore reported on the form, not on the page.

## The widget class

The class extends `XF\Widget\AbstractWidget`. Its `$defaultOptions` property lists the options with their default values, and the options an administrator saved replace them. An option you add in a later version gets its default in existing widgets.

`render()` returns a string or a rendered template. Most widgets query something, return nothing if there's nothing to show, and otherwise pass the results to a template. Because XenForo doesn't know what your widget shows, `render()` must do its own [permission](./permissions.md) checks. A list of items needs a `canView()` check on each one, as it would on a page.

A widget can be on every page of the board, so the queries in `render()` count more than the ones in a controller. If the class of a saved widget throws an exception, XenForo logs it and leaves the widget out, and the rest of the page isn't affected. In [debug mode](../add-ons/debugging.md) you see the error instead.

## Context

Context is what a position tells its widgets about the page. In the tag above, `context-item` passes the current item. The widget class reads it from `$this->contextParams['item']`, and a display condition can test `$context.item`.

Context is optional, and it differs between positions. The thread page's positions pass a thread, and most lists pass nothing. A widget that needs an item must check that it has one, and return an empty string if not, because an administrator can put it anywhere.

Two positions never have context. `pub_sidebar_top` and `pub_sidebar_bottom` add widgets to the sidebar of every public page, except when the visitor can't use the board at all, such as when it's closed or they're banned. XenForo itself renders them, after the page's own content.

## Widgets without a position

A template can also render a widget directly, in two ways:

```html
<xf:widget key="demo_example_new_items" />
<xf:widget class="Demo\Example:NewItems" opt-limit="5" title="New items" />
```

The first renders a widget that an administrator can edit, with its options and its display condition. It doesn't need to be in a position. The second renders the class of a definition with fixed options. There's no saved widget, so there's no display condition, and an administrator can't change it without editing the template.

To pass data to the widget, add `context-` attributes, which work with both forms:

```html
<xf:widget class="Demo\Example:NewItems" opt-limit="5" context-item="{$item}" />
```

| In the tag | In the widget class | In the widget's template |
| --- | --- | --- |
| `context-item="{$item}"` | `$this->contextParams['item']` | `$context.item` |
| `opt-limit="5"` | `$this->options['limit']` | `$options.limit` |

Use context for what the page is showing, and `opt-` attributes for the widget's settings. XenForo ignores `opt-` attributes on a tag with `key`, because that widget has the options an administrator saved. The names can contain letters, numbers and underscores.

## What disabling and deleting do

While an add-on is disabled, its positions output nothing, and widgets that use its definitions disappear from every position. The widgets stay in the database, and come back when the add-on is enabled. Deleting a definition, which is what uninstalling its add-on does, also deletes every widget made from it. Deleting a position removes every widget from it, and permanently deletes the widgets that aren't in another position.

## Related

- [Create a widget definition](../../guides/widgets/create-a-widget.md)
- [Add a widget position](../../guides/widgets/add-a-widget-position.md)
- [Widgets and widget positions](../../../manual/concepts/board/widgets.md): the same system, as an administrator sees it
- [Widget definitions](../../../manual/reference/widgets.md): every definition and position XenForo has
- [The criteria system](./criteria.md): the conditions used by notices and trophies, which widgets don't use
