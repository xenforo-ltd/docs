---
title: Templates
description: What templates are, how pages are built from them, and how customizing a template in a style works.
type: explanation
covers:
  - concept:XF:templates
replaces:
  - /manual/appearance/templates
  - /manual/appearance/theming/templates
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Templates are the pieces of code that XenForo builds its pages from. They say what goes on a page and in what order, and how it's laid out. Administrators and theme designers edit them in a [style](./styles.md) to change something that a [style property](./style-properties.md) can't, such as moving or adding a part of a page. You need to know some HTML, and CSS for templates that hold CSS.

## How a page is built

When someone opens a page, XenForo collects the information for it, such as a [thread and its posts](../content/threads-and-posts.md), and passes it to a template. The template turns it into HTML. Several templates usually work together. On a thread page:

- `thread_view` lays out the thread itself.
- `post_macros` holds the layout of a single post, which is repeated for each post.
- `PAGE_CONTAINER` wraps around it all, with the header, navigation and footer that every page shares.
- `message.less` holds CSS for the posts. Templates whose names end in `.less` hold CSS, written in LESS (an extended form of CSS), instead of HTML. See [CSS and LESS in styles](./css-and-less.md).

So a change to `PAGE_CONTAINER` shows on almost every page, and a change to `thread_view` only where threads are shown. To find the right one, see [Find which template renders a page](../../running/appearance/styles/templates/find-which-template-to-edit.md).

## What's inside a template

A template is HTML with XenForo's own additions, called [template syntax](./template-syntax.md). This line comes from the template that wraps around emails:

```html
<a href="{{ link('canonical:index') }}">{$xf.options.boardTitle}</a>
```

XenForo replaces the part in double braces with the address of your board's home page, and the part in single braces with its title. Text that visitors read mostly comes from [phrases](./phrases.md) instead of being written in the template. To reword something, change the phrase.

## Types of template

- **Public** templates build the board's pages.
- **Email** templates build the emails it sends. They come from the style chosen in the **Default email style** option.
- **Admin** templates build the admin control panel. They can't be customized in a style.

## What happens when you customize a template

XenForo's original templates belong to the [master style](./style-inheritance.md#the-master-style), which you don't edit. When you save a change to a template, your style gets its own full copy, and uses that instead of the original. Any [child styles](./style-inheritance.md) use your copy too, unless they have their own.

You need the **Manage styles, style properties, and templates** [administrator permission](../groups-and-permissions/administrators.md) to change a template, at **Appearance > Styles & templates > Templates**. Customizing one has these consequences:

- **You can always go back.** Reverting a template deletes your copy, and the style uses its parent's version again. XenForo also keeps earlier versions of a template you've edited, for as long as the **Template history length** option (in the [admin control panel options](../../reference/options/admin-control-panel.md)) says. See [View or restore a template's history](../../running/appearance/styles/templates/view-template-history.md).
- **Your copy doesn't get updates.** An upgrade changes the original and leaves your copy alone. If the original gained something, your copy lacks it until you merge the two. See [Outdated templates and phrases](./outdated-templates-and-phrases.md).
- **Other styles aren't affected**, apart from child styles.

XenForo checks the template syntax when you save, and refuses to save a template with a syntax error in it. It doesn't check your HTML, so a missing closing tag can still break a page's layout. Try larger changes in a style that only administrators can select.

## Other ways to make a change

Each template you customize is one more to check after an upgrade, so see first if something smaller will do:

- **A style property**, for colors, sizes, fonts and the logo.
- **The `extra.less` template**, for your own CSS. The original is empty, so your copy doesn't miss any updates. See [Add custom CSS to a style](../../running/appearance/styles/add-custom-css.md).
- **A [widget](../board/widgets.md) or an [advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md)**, to add a block of content in a set position.
- **A [template modification](./template-modifications.md)**, which finds and replaces part of a template. The rest of the template still gets updates, but the change applies in every style.

## Related

- [Edit a template](../../running/appearance/styles/templates/edit-a-template.md)
- [Edit a style as files](../../running/appearance/styles/edit-a-style-as-files.md): work on templates in your own code editor, on a self-hosted board
- [Search templates](../../running/appearance/styles/templates/search-templates.md)
- [Revert a template](../../running/appearance/styles/templates/revert-a-template.md)
- [Merge outdated templates](../../running/appearance/styles/templates/merge-outdated-templates.md)
- [Template functions, filters and tags](../../reference/templates/index.md)
