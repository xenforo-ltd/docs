---
title: Create a template modification
description: Find and replace text in a template without editing it, so the change applies to every style and survives template updates.
type: how-to
covers:
  - acp-task:XF:create-a-template-modification
  - acp-navigation:XF:templateModifications
  - route:XF:admin:template-modifications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A [template modification](../../../../concepts/styles-and-languages/template-modifications.md) finds some text in a [template](../../../../concepts/styles-and-languages/templates.md) and replaces it or adds to it, in every [style](../../../../concepts/styles-and-languages/styles.md), without editing the template. Creating one needs [development mode](../../../../../devs/concepts/add-ons/development-mode.md), a setting for people who build [add-ons](../../../../concepts/board/add-ons.md), so do it on a test board. On a live board, [edit the template](./edit-a-template.md) in your style instead. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

You don't need development mode to see the modifications your add-ons make to public and email templates, or to turn one on or off. They're listed at **Appearance > Styles & templates > Template modifications**, under each add-on's name, with a toggle.

## Before you start

- [Create a test copy of your board](../../../../installing/back-up-and-move/create-a-test-copy.md), and [turn on development mode](../../../../../devs/get-started/turn-on-development-mode.md) there. Without it, there's no **Add template modification** button. On XenForo Cloud, you can't turn on development mode, so you can't create a modification.
- [Find which template to change](./find-which-template-to-edit.md). You need to know some HTML and [template syntax](../../../../concepts/styles-and-languages/template-syntax.md).

## Steps

The example adds a **Help** link to the end of the menu that opens when members select their username.

1. In the admin control panel, go to **Appearance > Styles & templates > Template modifications**.

2. Select the tab for the type of template: **Public** for the board's pages, **Email** or **Admin**. You can't change the type later. The example uses **Public**.

3. Select **Add template modification**.

4. In **Template**, start typing the template's name, then choose it from the suggestions. Its code appears under **Template contents**. For the example, enter `account_visitor_menu`.

5. Fill in **Modification key** with a name that no other modification uses, up to 50 letters, numbers and underscores, such as `demo_help_link`. In **Description**, say what the change does. The description is shown in the list.

6. Choose the **Search type**:
   - **Simple replacement** looks for the exact text, including spaces and capital letters. Use this if you can.
   - **Regular expression** looks for a pattern. Include the delimiters and any modifiers, as in `#<h1[^>]*>#i`.
   - **PHP callback** passes what a pattern finds to a PHP method, for developers.

7. In **Find**, enter the text to look for. A simple replacement changes every place the text appears, so choose text that appears once. Many templates have markers for this, such as this one, which the example uses:

   ```html
   <!--[XF:account_links:bottom]-->
   ```

8. In **Replace**, enter what to put there. `$0` stands for the text that was found. Include it to add to the template instead of replacing that text. For the example, enter:

   ```html
   <li><a href="{{ link('help') }}" class="menu-linkRow">Help</a></li>
   $0
   ```

9. Leave **Execution order** at `10`, unless another modification changes the same text. Lower numbers are applied first.

10. Leave **Add-on** blank, unless you're building an add-on that the modification belongs to.

11. Select **Test**. The template opens with added lines in green and removed lines in red. If there are no colored lines, XenForo didn't find your text. The test uses the original template, without your styles' changes or other modifications.

12. Select **Save**. If the result isn't valid template syntax in one of your styles, XenForo shows an error and doesn't save it.

To use the modification on your live board, put it in an add-on. See [Ship a template modification](../../../../../devs/guides/templates/modify-a-template.md).

## Check that it worked

In the list, the modification is under **Custom modifications**, or under its add-on's name. It has three numbers: times applied, templates that didn't match and errors. The first is 1 or more, and the other two are 0. If not, see [Check a template modification](./check-a-template-modification.md).

Then open a page that uses the template. For the example, select your username (on a narrow screen, your avatar) at the top of the page: **Help** is the last link above **Log out**.

## Undo the change

In the list, use the toggle to turn the modification off, or select the delete icon to remove it for good. The template goes back to how it was in every style.

## Related

- [Check a template modification](./check-a-template-modification.md)
- [Edit a template](./edit-a-template.md): change a template in one style
- [Enable or disable an add-on](../../../system/add-ons/enable-or-disable-an-add-on.md): turn off all of an add-on's modifications
