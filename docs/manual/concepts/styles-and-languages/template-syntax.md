---
title: Template syntax
description: "How to read and write the code in XenForo templates: HTML plus variables, xf: tags, functions, filters and phrases."
type: explanation
covers:
  - concept:XF:template-syntax
replaces:
  - /manual/reference/template-syntax
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Template syntax is the code XenForo adds to HTML so that a [template](./templates.md) can show changing information, such as a member's name, and make decisions, such as hiding a button from guests. You need it when you edit a template in a [style](./styles.md) or write a [template modification](./template-modifications.md). If you know some HTML, you can read most templates once you recognize the few forms below.

Here's a small example that uses all of them:

```html
<xf:if is="$xf.visitor.user_id">
	<p>Welcome back, {$xf.visitor.username}.</p>
	<p>You've posted {$xf.visitor.message_count|number} messages.</p>
<xf:else />
	<a href="{{ link('register') }}">{{ phrase('register') }}</a>
</xf:if>
```

A logged-in member sees their name and message count. A guest sees a link to the registration page.

| Form | Example | What it does |
| --- | --- | --- |
| Variable | `{$xf.visitor.username}` | Shows a value that XenForo passed to the template |
| Expression | `{{ link('register') }}` | Works something out, then shows the result |
| Tag | `<xf:if is="…">` | Controls the template, or builds a piece of the page |
| Function | `link('register')` | Used in an expression to produce a value |
| Filter | `$count\|number` | Changes how a value is shown |

Everything else in a template is ordinary HTML, and XenForo sends it to the browser as it is.

## Variables

A variable starts with `$` and holds a value. Put it in single braces to show it: `{$thread.title}`. A dot reaches a value inside another one, so `$thread.title` is the title of the [thread](../content/threads-and-posts.md).

Each template receives its own variables. The template for a thread page has `$thread`, for example, and the template for a member's profile doesn't. The `$xf` variable is available everywhere. Its most useful parts are:

- `$xf.visitor`: the person viewing the page. `$xf.visitor.user_id` is `0` for a guest.
- `$xf.options`: your board's [options](../board/options.md), by their ids, such as `$xf.options.boardTitle`.
- `$xf.style` and `$xf.language`: the style and [language](./languages.md) the page is shown in.

A variable that doesn't exist shows nothing, and XenForo doesn't report an error. If a value is missing from the page, check the spelling of the variable first.

## Expressions

Double braces hold an expression: something for XenForo to work out. An expression can call a function, compare values, do arithmetic or choose between two results:

```html
{{ $thread.reply_count > 100 ? 'Busy' : 'Quiet' }}
```

The usual operators work, including `==`, `!=`, `>`, `<`, `AND`, `OR` and `!` (not). A dot with a space on each side joins text: `{{ $first . ' ' . $second }}`. To test whether a value is empty, write `$value is empty` or `$value is not empty`.

Inside an expression or a tag's `is` attribute, write the variable without its own braces.

## Tags

Tags that start with `xf:` are instructions to XenForo. They never reach the browser. Every tag must be closed, either with a closing tag or with `/>`.

### Conditions and loops

`<xf:if>` shows its contents only when its `is` condition is true. Add `<xf:elseif is="…" />` and `<xf:else />` inside it for the other cases.

`<xf:foreach>` repeats its contents for each item in a list. An `<xf:else />` inside it covers an empty list:

```html
<xf:foreach loop="$threads" value="$thread">
	<li><a href="{{ link('threads', $thread) }}">{$thread.title}</a></li>
<xf:else />
	<li>No threads yet.</li>
</xf:foreach>
```

`<xf:set var="$name" value="…" />` stores a value in a variable to use later in the template.

### Reusing templates

Large pages are assembled from smaller parts:

- `<xf:include template="…" />` inserts another template. The included template can use all the variables of the one that includes it.
- `<xf:macro>` defines or uses a macro: a named block of template code. A macro receives `$xf` and the values passed to it in `arg-` attributes, and nothing else unless its definition has a `global` attribute. `<xf:macro id="tag_macros::list" arg-tags="{$thread.tags}" />` uses the macro named `list` from the `tag_macros` template.
- `<xf:extends template="…" />` starts from another template and replaces only the parts that it marks with `<xf:extension>`.

When you can't find a piece of the page in a template, look for one of these tags and follow it to the other template.

### Page parts and controls

Other tags set part of the page or build a ready-made control. `<xf:title>` sets the page title, `<xf:css src="…" />` loads a stylesheet template, `<xf:avatar>` shows a member's avatar and `<xf:button>` makes a button. The [template tags reference](../../reference/templates/tags/index.md) lists them all.

### Comments

`<xf:comment>` holds a note for whoever edits the template. It's left out of the page. An HTML comment (`<!-- … -->`) is sent to the browser, where anyone can read it in the page source.

The exception is a comment such as `<!--[XF:content_top]-->`. These mark positions for template modifications to find, and XenForo removes them from the page. Keep them when you edit a template, because an [add-on](../board/add-ons.md) may depend on them.

## Functions and filters

A function takes values in parentheses and gives back a result. The ones you'll meet most often are `link()`, which builds an address on your board, and `phrase()`, which shows a [phrase](./phrases.md) in the reader's language. Use a phrase for any wording that should be translated, rather than typing it into the template.

A filter follows a value after a `|` and changes how it's shown. `{$xf.visitor.message_count|number}` adds the thousands separator from the reader's language. Filters can be chained, and each works on the result of the one before.

See the [template functions](../../reference/templates/functions/index.md) and [template filters](../../reference/templates/filters.md) references for the full lists.

## Escaping

XenForo escapes variables when it shows them: characters such as `<` are converted so that the browser displays them instead of treating them as HTML. That's what stops a member from putting working code into a page through a thread title.

:::warning
The `raw` filter turns escaping off. Use it only for a value that's already safe HTML, never for text that a member typed, or that member could run a script in other people's browsers.
:::

## Template errors

XenForo checks the syntax when you save a template. If it finds a mistake, such as a tag that isn't closed, it doesn't save the template and shows an error message, usually with the line number.

Some mistakes only appear when the page is shown, such as including a template that doesn't exist. XenForo records those in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md).

Templates are for showing information, not changing it. XenForo refuses to save a template that calls something like `$thread.delete()`, because it only allows names that suggest reading, such as those starting with `get`, `is` or `can`.

## Related

- [Edit a template](../../running/appearance/styles/templates/edit-a-template.md)
- [Find which template renders a page](../../running/appearance/styles/templates/find-which-template-to-edit.md)
- [Templates](./templates.md): what templates are and how pages are built from them
- [CSS and LESS in styles](./css-and-less.md): the syntax for templates that hold CSS
- [Template functions, filters and tags](../../reference/templates/index.md): the complete lists
