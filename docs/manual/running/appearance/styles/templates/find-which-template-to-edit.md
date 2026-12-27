---
title: Find which template renders a page
description: Use your browser's developer tools to see the name of the template behind any part of a page, before you edit it.
type: how-to
covers:
  - acp-task:XF:find-which-template-to-edit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Each page on your board is built from several [templates](../../../../concepts/styles-and-languages/templates.md), the pieces of code that you edit to change a page's layout. To help you find the right one, XenForo adds the templates' names to the page's HTML for [administrators](../../../../concepts/groups-and-permissions/administrators.md). You read the names with your browser's developer tools. Members and guests don't get them. Any administrator can do this.

## Before you start

- Use a computer. Phone browsers don't normally have developer tools. If you haven't used them before, see MDN's guide, [What are browser developer tools?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools)
- The names are on unless someone has turned off the **Embed template names in HTML** option. If you don't see any, [turn it on](#turn-on-template-names).

## Steps

1. Log in to the board (not only the admin control panel) with your administrator account, and open the page you want to change.

2. Right-click the part you want to change, then select **Inspect** or the similar entry in your browser's menu. The browser shows the page's HTML with that part highlighted.

3. Look at the highlighted line for `data-template-name`. If it isn't there, move up through the lines that contain it until you find one. For a post, it looks like this:

   ```html
   <article data-template-name="public:post_macros::post" class="message message--post">
   ```

4. Read the name in three parts:

   - `public` is the type of template: one that builds the board's pages.
   - `post_macros` is the template's name. This is what you look for in the admin control panel.
   - `post`, after the two colons, is the macro: a named block inside that template. Many names don't have this part.

5. [Edit the template](./edit-a-template.md) with that name, in the [style](../../../../concepts/styles-and-languages/styles.md) you're viewing the board in. If your board has more than one style, its name is at the bottom of every page.

### If the template doesn't contain the part you want

XenForo puts the name only on the first HTML element that a template produces. Try these:

- **Look at the elements just before it**, at the same level. If one of them has a name, your part may come from that template.
- **View the page's source** instead. When one template starts with another, the element has two names, and developer tools show only the outer one. The source shows both.
- **Search for a class name.** Copy a `class` value from the element and [search the templates](./search-templates.md) for it.

An add-on can also add to a page through a [template modification](../../../../concepts/styles-and-languages/template-modifications.md). That code isn't in the template you edit.

### Turn on template names

You need the **Manage options** admin permission.

1. In the admin control panel, go to **Setup > Options > Appearance**.
2. Select **Embed template names in HTML**, then select **Save**. This is an advanced option: if you can't see it, [show advanced options](../../../system/admin-control-panel/show-advanced-options.md) first.
3. Reload the page on the board and inspect it again.

## Check that it worked

Open the template in the admin control panel and look for something you saw in the page's HTML, such as a class name. If it's there, you have the right template.

## Related

- [Search templates](./search-templates.md)
- [Edit a template](./edit-a-template.md)
- [Template syntax](../../../../concepts/styles-and-languages/template-syntax.md): includes macros, and how templates include each other
- [Appearance options](../../../../reference/options/appearance.md)
