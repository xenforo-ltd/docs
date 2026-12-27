---
title: Edit a template
description: Change a template's HTML in a style, creating a customized copy of it.
type: how-to
covers:
  - acp-task:XF:edit-a-template
  - acp-navigation:XF:templates
  - route:XF:admin:templates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Edit a [template](../../../../concepts/styles-and-languages/templates.md), one of the pieces of code that XenForo builds pages from, to change a page's layout or add your own HTML to it. Your change applies to one [style](../../../../concepts/styles-and-languages/styles.md) and its [child styles](../../../../concepts/styles-and-languages/style-inheritance.md). The original is kept, so you can go back to it. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md), and to know some HTML.

## Before you start

- Find the template's name. See [Find which template renders a page](./find-which-template-to-edit.md).
- Consider [creating a child style](../create-a-style.md) to work in. A saved change shows straight away to everyone who uses the style, so test larger changes in a style that [members can't choose](../let-members-choose-a-style.md).
- See [Template syntax](../../../../concepts/styles-and-languages/template-syntax.md) if you don't know what the parts in braces or the tags starting with `xf:` do.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**.
2. Check the style named in the **Style:** menu above the list. To edit another style, choose it there.
3. Select the **Public** tab for the board's pages, or **Email** for its emails.
4. Type part of the template's name in the **Filter...** box, then select the template.
5. Change the code. Leave **Template name** as it is, because XenForo looks templates up by name. Leave comments such as `<!--[XF:content_top]-->` in place too: [add-ons](../../../../concepts/board/add-ons.md) can use them to add their features to the page.
6. Select **Save** to save and keep working, or **Save and exit** to go back to the list.

The first time you save, the style gets its own copy of the template, even if you changed nothing. That copy doesn't receive updates when you upgrade XenForo, so if you only want to read a template, leave without saving.

### If XenForo doesn't save the template

XenForo checks the template syntax first, and shows an error if it finds a mistake, such as "Line 12: Syntax error" and the template's name. Correct that line, or the one before it, and save again. If the message includes "Template modifications:", your code is valid on its own but not once a [template modification](../../../../concepts/styles-and-languages/template-modifications.md) has been applied to it. Undo your change to the part that the modification alters. [Check a template modification](./check-a-template-modification.md) shows how to see the text a modification looks for.

XenForo doesn't check your HTML. A missing closing tag, such as `</div>`, saves without an error but can break the page's layout.

## Check that it worked

- For a public template, [switch to the style](../../../../using/settings/choose-a-style.md) on the board and open a page that uses the template. The current style's name, at the bottom of every page, opens the list of styles.
- For an email template, check that you edited the style chosen in the **Default email style** [option](../../../../reference/options/appearance.md), then do something that sends the email.

In the list of templates, one you've customized in this style is shown in red. To see exactly what you changed, [compare it with its parent](./compare-a-template-with-its-parent.md).

If an add-on's feature disappears from the page, your change may have removed the text that its template modification looks for. The editor doesn't show modifications, so [compare your template with its parent](./compare-a-template-with-its-parent.md), put the original code back and check again. See [Check a template modification](./check-a-template-modification.md).

## Undo the change

- To go back to an earlier version of your copy, [restore it from the template's history](./view-template-history.md).
- To remove all your changes to the template, [revert it](./revert-a-template.md).

## Related

- [Add a template](./add-a-template.md)
- [Edit a style as files](../edit-a-style-as-files.md): use your own code editor, on a self-hosted board
- [Add custom CSS to a style](../add-custom-css.md): for changes that need only CSS
- [Merge outdated templates](./merge-outdated-templates.md): what to do with your copy after an upgrade
- [Customize a phrase](../../languages/customize-a-phrase.md): to change wording rather than layout
