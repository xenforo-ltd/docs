---
title: Add an advertising position
description: Let administrators place ads on your add-on's pages, and pass the content on the page to each ad.
type: how-to
covers:
  - extension-point:XF:advertising-position
  - acp-navigation:XF:advertisingPositions
  - route:XF:admin:advertising/positions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

An advertising position is a named place in a [template](../../../manual/concepts/styles-and-languages/templates.md) where administrators can put an [advertisement](../../../manual/running/appearance/navigation-and-widgets/create-an-advertisement.md): HTML from an advertising network, or their own. As an add-on developer, add positions to your pages so that administrators don't have to edit your templates to show ads there.

XenForo's positions around the page, such as **Container content: Above**, already work on your add-on's pages. Add a position only for a place inside your own content.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Add a public page](../controllers-and-routes/add-a-public-page.md) to hold the position. The example is a category page, whose template has a `$category` variable.
- To see the advertising pages in the admin control panel, you need the **Manage advertising** admin permission.

## Steps

### Create the position

In the admin control panel:

1. Go to **Development > Advertising positions** and select **Add advertising position**.
2. In **Position ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demo_example_category_above_items`. IDs are shared by every add-on on the board, so start yours with something unique.
3. Enter a **Title**, such as "Example category: Above items", and a **Description** of where the position is. Administrators see both when they add an ad. You can use HTML in the description.
4. Under **Arguments**, enter the name of each variable that ads can use, such as `category`. Select **Required** if your template always passes it.
5. Leave **Advertising position is active** selected.
6. In **Add-on**, select your add-on.
7. Select **Save**.

Or run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:advertising-position Demo/Example:demo_example_category_above_items \
  --title="Example category: Above items" \
  --description="Above the list of items on a category page." \
  --argument="category,true"
```

`--argument` takes a name, then `true` if it's required. Repeat it for each argument. The output includes `Advertising position 'demo_example_category_above_items' created.`

### Output the position in a template

Add the `<xf:ad>` tag where the ads belong, with an `arg-` attribute for each argument:

```html
<xf:ad position="demo_example_category_above_items" arg-category="{$category}" />
```

The tag outputs every active ad in the position that the visitor's user groups allow, or nothing if there are none.

An administrator can use the arguments in the ad's HTML, which accepts [template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md). For example, this shows an ad in one category only:

```html
<xf:if is="$category.category_id == 5">
    <!-- The ad's code goes here -->
</xf:if>
```

Apart from XenForo's global `$xf` variable, an ad can use only the arguments you listed, so mention them in the position's description. If your template leaves out a required argument, the ads don't appear, and XenForo adds the error "Macro argument category is required and no value was provided" to **Logs > Errors > Server error log**. In development mode, the error also shows on the page.

## Check that it worked

1. Go to **Setup > Advertising** and select **Add advertisement**.
2. Enter a title, choose your position, enter some text in **HTML**, and select **Save**.
3. Open your page. The text appears in the position.

If it doesn't, check that your page's template isn't listed under **Prevent ads showing in these templates**, at **Setup > Advertising**.

## Undo the change

Remove the `<xf:ad>` tag from your template. To stop ads showing without deleting anything, turn off the position's switch at **Development > Advertising positions**.

:::danger
Deleting a position also deletes every advertisement in it. This can't be undone.
:::

To delete it, select the delete icon beside the position and confirm.

## Related

- [Add a widget position](./add-a-widget-position.md): a place for widgets instead
- [Ship a template modification](../templates/modify-a-template.md): to put the tag on a page that isn't yours
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:advertising-position`
