---
title: The template system
description: How public, admin and email templates are stored, compiled to PHP and rendered, and how add-ons use them.
type: explanation
covers:
  - concept:XF:template-system
replaces:
  - /devs/template-basics
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A template is a named piece of markup, written in HTML with XenForo's own tags and expressions. [Controllers](../architecture/controller-replies.md) choose a template and give it data, and XenForo turns the two into a page. As an add-on developer, you write templates for your own pages and change XenForo's with [template modifications](../../../manual/concepts/styles-and-languages/template-modifications.md). This page explains what happens to them. For the language itself, see [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md).

## Template types

Every template has one of three types:

| Type | Used for | Styles |
| --- | --- | --- |
| `public` | Pages that members and guests see | A copy can be customized in each [style](../../../manual/concepts/styles-and-languages/styles.md) |
| `admin` | The admin control panel | Master style only |
| `email` | Emails | As for `public` |

A full name puts the type first, as in `public:demo_example_item_view`. Inside a template, a name without a type means the type of the template you're in.

Names ending in `.less` or `.css` hold styles instead of markup. See [Add CSS and LESS to an add-on](../../guides/templates/add-css-and-less.md).

## From source to PHP

Your add-on's templates belong to the master style. Board styles inherit them, and can replace any of them with an edited copy. XenForo never reads the source while it builds a page. It compiles each template to a PHP file in advance, once for each combination of style and language.

To compile a template, XenForo first applies the template modifications of all active add-ons to the source text, in their execution order. It then parses the result and turns it into PHP, with the text of any [phrases](./phrases.md) already filled in for that language. This happens when a template is saved, and when a modification or phrase that affects it changes. It explains three things you'll notice:

- **A modification matches source, not output.** It searches the text as written in the template, tags included. It can't see values, or what an included template adds.
- **A style with its own copy of a template** has the modification applied to that copy. If the administrator removed the text it searches for, it doesn't match there.
- **A broken modification doesn't break the page.** If the changed template can't be compiled, XenForo compiles it without any modifications and records the error.

In [development mode](../add-ons/development-mode.md), XenForo also compares each template with its file in your add-on's [development output](../add-ons/development-output.md) as it loads it. If you've changed the file, it imports and compiles it again.

## From controller to page

A controller returns a view reply with a template name and an array of parameters:

```php
return $this->view('Demo\Example:Item\View', 'demo_example_item_view', [
    'item' => $item,
]);
```

In the template, each key is a variable:

```html
<xf:title>{$item.title}</xf:title>

<div class="block">
	<div class="block-container">
		<div class="block-body block-row">
			{{ phrase('demo_example_written_by_x', {'name': $item.User.username}) }}
		</div>
	</div>
</div>
```

XenForo renders this template first. Tags such as `<xf:title>`, `<xf:breadcrumb>` and `<xf:sidebar>` print nothing where they stand. They set values for the rest of the page. XenForo then renders `PAGE_CONTAINER`, which draws the header, navigation, sidebar and footer around your content, using those values. If the browser asked for JSON, as an [overlay](./javascript-framework.md#overlays-and-messages) does, it gets your content without the container.

### Data that's always there

Alongside your parameters, every template gets `$xf`. It holds [the visitor](../architecture/visitor.md) (`$xf.visitor`), the board's options (`$xf.options`), the current style and language, and more. An add-on can add to it with the `templater_global_data` [code event](../architecture/code-events.md), but data for one page belongs in that page's parameters.

A variable that doesn't exist is empty and causes no error. If part of a page is blank, check the spelling and the parameters first.

### What a template can't do

Templates are for showing data. They can read an [entity](../data/entities-finders-repositories.md)'s columns, relations and getters, and call methods whose names show that they only read, such as `canView()` or `getTitle()`. They can't save anything, or run any PHP function you like. For anything else, prepare the value in PHP, or [call PHP from the template](../../guides/templates/call-php-from-a-template.md).

Values are escaped for HTML when they're printed. The `raw` filter turns this off, so use it only on HTML that your own code built safely.

## Sharing markup between templates

There are four ways to reuse markup, which differ mainly in the variables they see:

| Way | What it's for | Variables it sees |
| --- | --- | --- |
| Macro, `<xf:macro>` | A component used in several places, such as one row of a list | Only the arguments you pass, and `$xf` |
| Include, `<xf:include>` | A whole template placed inside another | Everything the including template has |
| Extend, `<xf:extends>` | A version of a template that replaces its marked sections (`<xf:extension>`) | The parameters the extending template was given |
| Wrap, `<xf:wrap>` | A shared frame, such as the account pages' menu, that a template puts around itself | Everything the wrapped template has, plus its output as `$innerContent` |

Prefer macros for your own components. Their arguments show what they need, and a missing required argument is logged as an error instead of passing unnoticed.

## Email templates

An email template has a subject, an HTML part and an optional plain text part, instead of a page title. Its container is `MAIL_CONTAINER`, not `PAGE_CONTAINER`. It's rendered in the recipient's language and the board's default email style. There's no `$xf.visitor`, because nobody is visiting. Use `$xf.toUser` for the recipient. See [Send an email](../../guides/alerts-and-email/send-an-email.md).

## Changing templates from PHP

Template modifications suit almost every change to XenForo's markup. Code events cover what they can't do:

- `templater_setup` runs when the template system starts. It's where you [add a template function or filter](../../guides/templates/add-a-template-function.md).
- `templater_template_pre_render` and `templater_macro_pre_render` run before a template or macro, and can change its parameters.
- `templater_template_post_render` and `templater_macro_post_render` run afterwards, and can change the finished HTML.
- `templater_extension_pre_render` and `templater_extension_post_render` do the same for an `<xf:extension>` section.

Listen with an [event hint](../architecture/code-events.md) that names the template, such as `public:thread_view`. For a macro or an extension, add a colon and its name. Without a hint, your code runs for every template on every page.

## When a template goes wrong

An unknown template name, or an error while a template runs, leaves a gap in the page and an entry in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md). In [debug mode](../add-ons/debugging.md), XenForo shows the errors on the page too.

## Related

- [Ship a template](../../guides/templates/add-a-template.md)
- [Ship a template modification](../../guides/templates/modify-a-template.md)
- [Template functions, filters and tags](../../../manual/reference/templates/index.md)
- [Template, BB code and content code events](../../reference/code-events/templates-and-content.md)
- [Response renderers and view classes](../architecture/renderers-and-views.md): prepare data between the controller and the template
