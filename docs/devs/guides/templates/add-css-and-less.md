---
title: Add CSS and LESS to an add-on
description: Style your add-on's pages with `.less` templates that read style properties, and change styling on every page with a template modification.
type: how-to
covers:
  - extension-point:XF:css-less
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An add-on's CSS goes in [templates](../../../manual/concepts/styles-and-languages/templates.md) whose names end in `.less`. LESS is an extended form of CSS, and XenForo lets it read [style properties](../../../manual/concepts/styles-and-languages/style-properties.md), the colors, sizes and other settings of a [style](../../../manual/concepts/styles-and-languages/styles.md). As an add-on developer, use them so that your pages match whichever style a board uses. [CSS and LESS in styles](../../../manual/concepts/styles-and-languages/css-and-less.md) explains the syntax.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have a template to style. See [Ship a template](./add-a-template.md).

## Steps

Give your own pages their own `.less` template. To change something that appears on every page, use a [template modification](../../../manual/concepts/styles-and-languages/template-modifications.md), which changes one of XenForo's templates without editing it.

### Style your own pages

1. Add a public template for the CSS. In the board's root directory, run:

   ```bash
   php cmd.php xf-make:template Demo/Example:public:demo_example_card.less
   ```

   The output includes `Template 'public:demo_example_card.less' created.` XenForo creates an empty template, and its file in your add-on's directory: `_output/templates/public/demo_example_card.less`.

2. Write the rules in that file. Start your class names with something unique, and use style properties instead of fixed colors and sizes:

   ```less
   .demoExampleCard
   {
   	padding: @xf-paddingLarge;
   	color: @xf-textColor;
   	background: @xf-contentBg;
   	border: @xf-borderSize solid @xf-borderColor;
   	border-radius: @xf-borderRadiusMedium;

   	&:hover
   	{
   		background: xf-intensify(@xf-contentBg, 4%);
   	}
   }
   ```

3. Load it from each template that needs it:

   ```html
   <xf:css src="demo_example_card.less" />

   <div class="demoExampleCard">...</div>
   ```

XenForo loads each file once, however many templates ask for it. In an admin template, `src` means an admin template. Write `public:demo_example_card.less` to use the public one.

### Change styling on every page

1. Add a second public template, such as `demo_example_core.less`, with `xf-make:template` as above, and write your rules in its file.

2. Add a template modification that includes it at the end of XenForo's `core.less`, which every page loads:

   ```bash
   php cmd.php xf-make:template-modification Demo/Example:demo_example_core_less \
     --template=core.less --action=preg_replace --find='/\z/' \
     --replace="{{ include('demo_example_core.less') }}" \
     --description="Append demo_example_core.less to core.less"
   ```

   The output includes `Template modification 'demo_example_core_less' created.`

Between two equally specific rules, the one loaded later wins. To override a rule that's in another template, such as `message.less`, modify that template instead of `core.less`.

Leave `extra.less` to the board's administrators. It holds their own CSS and loads last, so that their rules win over XenForo's and yours. An edit you make to it isn't part of your add-on.

## Support light and dark

A style can have light and dark [variations](../../../manual/concepts/styles-and-languages/style-variations.md). Color properties follow the one the visitor uses. When they aren't enough:

- `xf-intensify(<color>, 4%)` darkens a color in a light variation and lightens it in a dark one. `xf-diminish()` does the opposite.
- `.m-colorScheme(dark, { ... });` inside a rule applies its contents only in a dark variation. It has no effect in a style with variations turned off.

If no core property suits a color, [add your own style property](./add-a-style-property.md).

## Share variables and mixins

XenForo adds a template named `<prefix>_prepend.less` to the start of each `.less` template that has the same prefix: the part of the name before the first underscore. For example, `demo_prepend.less` is added to `demo_example_card.less`. It isn't added to a template that another one includes, such as `demo_example_core.less`. Put only variables and mixins (reusable sets of rules) in it, because any other rule would be repeated in each template.

## Check that it worked

Open a page that uses the CSS. If a `.less` template has a mistake, XenForo leaves out that whole template. In development mode, the error is shown at the top of the page, under "Errors occurred when rendering CSS:". It's also in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md).

A misspelled style property counts as an empty value, which can cause an error or a rule that does nothing.

If your style has light and dark variations, check the page in both. The **Style variation** icon at the bottom of each page [switches between them](../../../manual/using/settings/light-and-dark-mode.md).

## Undo the change

Remove the `<xf:css>` tag, or [delete the template modification](./modify-a-template.md#undo-the-change), before you [delete the `.less` template](./add-a-template.md#undo-the-change).

## Related

- [Ship a template modification](./modify-a-template.md)
- [Style property groups](../../../manual/reference/style-properties.md): the core properties you can use
- [Use icons in an add-on](./use-icons.md): icons in LESS
- [Add JavaScript to an add-on](../javascript/add-javascript.md)
- [LESS documentation](https://lesscss.org/): the language itself
