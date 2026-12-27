---
title: Add a template
description: Create a new template in a style, for example to include from another template.
type: how-to
covers:
  - acp-task:XF:add-a-template
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Add your own [template](../../../../concepts/styles-and-languages/templates.md), a named piece of page code, when you want to use the same HTML in several places, or keep a longer piece out of XenForo's own templates. A new template does nothing until another template includes it. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Choose the [style](../../../../concepts/styles-and-languages/styles.md) to add it to. The template exists only in that style and its [child styles](../../../../concepts/styles-and-languages/style-inheritance.md).
- For CSS alone, you don't need a new template. See [Add custom CSS to a style](../add-custom-css.md).

## Steps

### Create the template

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**, then select **Add template**.

2. Check the style named in the **Style:** menu at the top of the form. To use another one, choose it before you type anything else.

3. Next to **Type:**, select **Public** for the board's pages, or **Email** for emails. You can't change the type later.

4. Enter a **Template name** of up to 100 characters, such as `club_welcome`. Use only letters, numbers, underscores (`_`) and dots, and don't end it with `.html`. To hold CSS instead of HTML, end the name with `.less`.

   Start it with a prefix of your own, such as your board's name. If XenForo or an [add-on](../../../../concepts/board/add-ons.md) has a template with the same name, yours replaces it in this style, and you aren't warned.

5. Enter the code in the box below. You can use [template syntax](../../../../concepts/styles-and-languages/template-syntax.md). For example:

   ```html
   <div class="block">
   	<div class="block-container">
   		<div class="block-body block-row">
   			Welcome, {$xf.visitor.username}.
   		</div>
   	</div>
   </div>
   ```

6. Select **Save and exit**.

### Use the template

1. [Edit the template](./edit-a-template.md) of the page where it should appear, in the same style. To find its name, see [Find which template renders a page](./find-which-template-to-edit.md).

2. Add this line where you want it, with your template's name:

   ```html
   <xf:include template="club_welcome" />
   ```

   For a template that holds CSS, use this line instead:

   ```html
   <xf:css src="club_welcome.less" />
   ```

3. Select **Save**.

## Check that it worked

[Switch to the style](../../../../using/settings/choose-a-style.md) on the board and open the page. The current style's name, at the bottom of every page, opens the list of styles. If the new part is missing, check that the name matches exactly and that both templates are in the same style. XenForo records an attempt to include a template that doesn't exist in the [server error log](../../../system/logs-and-maintenance/review-server-error-log.md).

## Undo the change

1. Remove the line that includes the template from every template you added it to.

2. Copy your template's code into a text file if you might want it again.

   :::danger
   Reverting normally returns a template to its parent's version. Yours has no parent version, so reverting it permanently deletes it, and its code isn't added to the template's history.
   :::

3. Open your template in the style you added it to, select **Revert**, then select **Revert** again to confirm.

## Related

- [Search templates](./search-templates.md): find every template that includes yours
- [Template tags](../../../../reference/templates/tags/index.md)
- [Set up a widget](../../navigation-and-widgets/set-up-a-widget.md): another way to add a block to a page
- [Ship a template](../../../../../devs/guides/templates/add-a-template.md): for add-on developers
