---
title: Add a widget position
description: Give administrators a place for widgets on your add-on's pages, and output it in a template with `<xf:widgetpos>`.
type: how-to
covers:
  - extension-point:XF:widget-position
  - acp-navigation:XF:widgetPositions
  - route:XF:admin:widgets/positions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A widget position is a named place in a [template](../../../manual/concepts/styles-and-languages/templates.md) where administrators can put [widgets](../../../manual/concepts/board/widgets.md). As an add-on developer, add positions to your own pages, such as a sidebar, so that administrators can fill them without editing your templates.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Add a public page](../controllers-and-routes/add-a-public-page.md) to hold the position. The example is a category page, whose template has a `$category` variable.
- To see the widget pages in the admin control panel, you need the **Manage widgets** admin permission.

## Steps

### Create the position

In the admin control panel:

1. Go to **Development > Widget positions** and select **Add widget position**.
2. In **Position ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demo_example_category_sidebar`. IDs are shared by every add-on on the board, so start yours with something unique.
3. Enter a **Title**. Administrators choose positions by title, so name the page and the place, such as "Example category: Sidebar".
4. Enter a **Description** of where the position is. You can use HTML.
5. Leave **Widget position is active** selected.
6. In **Add-on**, select your add-on.
7. Select **Save**.

Or run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:widget-position Demo/Example:demo_example_category_sidebar \
  --title="Example category: Sidebar" \
  --description="The sidebar of a category page in the Example add-on."
```

The output includes `Widget position 'demo_example_category_sidebar' created.`

### Output the position in a template

Add the `<xf:widgetpos>` tag to your page's template:

```html
<xf:widgetpos id="demo_example_category_sidebar" position="sidebar"
    context-category="{$category}" />
```

- **`id`** is the position ID.
- **`position`** moves the widgets into a column of the page: `sidebar` for the right, or `sidenav` for the left. With either, the tag can go anywhere in the template. Leave the attribute out to show the widgets where the tag is, such as above a list.
- **`context-<name>`** passes data to the widgets, and you can use several. Names can contain letters, numbers and underscores. A widget class reads this one as `$this->contextParams['category']`, and a widget's **Display condition** as `$context.category`.

A position with no widgets outputs nothing, and doesn't add an empty column. To put a position on a page that isn't yours, insert the tag with a [template modification](../templates/modify-a-template.md).

## Check that it worked

1. Go to **Appearance > Widgets** and select **Add widget**.
2. Choose the **HTML** definition, the kind of widget to create, and select **Add widget**.
3. Enter a widget key, select your position under **Display in positions**, enter some text in **Template**, and select **Save**.
4. Open your page. The text appears in the position.

## Undo the change

Remove the `<xf:widgetpos>` tag from your template. To hide the position without deleting anything, turn off its switch at **Development > Widget positions**.

:::danger
Deleting a position removes every widget from it, and permanently deletes the widgets that aren't in another position. This can't be undone.
:::

To delete it, select the delete icon beside the position and confirm.

## Related

- [Create a widget definition](./create-a-widget.md): make a widget that uses your position's context
- [Add an advertising position](./add-an-advertising-position.md): a place for ads instead
- [The widget system](../../concepts/systems/widgets.md)
- [Set up a widget](../../../manual/running/appearance/navigation-and-widgets/set-up-a-widget.md): what administrators do with a position
