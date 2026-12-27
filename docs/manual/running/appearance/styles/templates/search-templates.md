---
title: Search templates
description: Find templates by title or by text in their contents, in one style.
type: how-to
covers:
  - acp-task:XF:search-templates
  - acp-navigation:XF:searchTemplates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Search a [style's](../../../../concepts/styles-and-languages/styles.md) [templates](../../../../concepts/styles-and-languages/templates.md), the pieces of code its pages are built from, when you know part of a template's name or some of the code inside it. You can also list only the templates that have been customized. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

## Steps

If you know only what the page looks like, [find which template renders it](./find-which-template-to-edit.md) first.

### Find a template by name

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**.
2. Check the style named in the **Style:** menu above the list. To search another one, choose it there.
3. Select the **Public** tab for the board's pages, or **Email** for its emails.
4. Type part of the name in the **Filter...** box. The list shrinks as you type. Select **Prefix** to match only the start of the name.

### Search inside templates

1. In the admin control panel, go to **Appearance > Styles & templates > Search templates**.

2. Choose the **Style**, then the **Template type**.

3. Fill in what you know. A template must match everything you enter:

   | Field | Finds |
   | --- | --- |
   | **Add-on** | Templates that belong to XenForo or to one [add-on](../../../../concepts/board/add-ons.md). **(Any)** searches them all. |
   | **Title contains** | Templates with this text in their name |
   | **Template contains** | Templates with this exact text in their code. Select **Case sensitive** to match capital letters too. |
   | **Template status** | Where the style's version comes from: **Unmodified** (the original), **Modified in a parent style** or **Modified in this style** |

4. Select **Search**.

To list only the templates customized in a style, leave just **Modified in this style** selected and the other fields as they are. This covers one template type at a time.

## Check that it worked

The results list the matching templates by name. A template customized in this style is shown in red, and one customized in a parent style in orange. Select a template to open it in the style you searched. To change the search, select **Refine search** above the results.

If you see "No results found.", check these:

- **You searched for wording from the page.** Most text on the board is stored in [phrases](../../../../concepts/styles-and-languages/phrases.md), not in templates. [Search phrases](../../languages/search-phrases.md) instead. To find where a phrase is used, search the templates for its title.
- **A template modification added the code.** The search looks at templates before [template modifications](../../../../concepts/styles-and-languages/template-modifications.md) are applied.
- **You pasted code from the browser.** The page's HTML has real values where the template has variables. Search for a short, fixed piece, such as a class name.

## Related

- [Edit a template](./edit-a-template.md)
- [See what a style has customized](../see-what-a-style-has-customized.md)
- [Search the admin control panel](../../../system/admin-control-panel/search-the-admin-control-panel.md): another way to open a template by name
