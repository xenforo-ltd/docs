---
title: Template modifications
description: "How a template modification finds text in a template and changes it as the template is built, and when to use one instead of editing the template."
type: explanation
covers:
  - concept:XF:template-modifications
replaces:
  - /manual/appearance/template-modifications
  - /manual/appearance/theming/template-modifications
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A template modification is an instruction to find some text in a [template](./templates.md) and replace it or add to it. XenForo applies the instruction when it prepares the template for use, so the change appears on the page while the template itself stays as it was. [Add-ons](../board/add-ons.md) rely on modifications to put their features into XenForo's pages. As an administrator, you'll mostly turn them on and off, or check whether they worked, under **Appearance > Styles & templates > Template modifications**. That page needs the **Manage styles, style properties, and templates** [administrator permission](../groups-and-permissions/administrators.md).

## How a modification works

Each modification names one template and has two main parts: **Find**, the text to look for, and **Replace**, what to put there. An add-on that shows a badge under a member's name might find the line that prints the name, then replace it with the same line followed by the badge. In the replacement, `$0` stands for the text that was found.

The **Search type** decides how the text is matched:

- **Simple replacement** looks for the exact text, and changes every place it appears in the template.
- **Regular expression** looks for a pattern, for text that varies.
- **PHP callback** passes what the pattern matches to PHP code, which returns the replacement. It's for developers.

Many XenForo templates contain markers such as `<!--[XF:content_top]-->` to give modifications a stable place to attach to.

Several modifications can change the same template. XenForo applies them one after another, from the lowest **Execution order** to the highest, so a later one sees the changes made by an earlier one.

## Modifications and customized templates

A customized template is your own copy of a template in one [style](./styles.md). A modification is a separate instruction that XenForo applies to every style's version of the template.

| | Customizing a template | Template modification |
| --- | --- | --- |
| Applies to | One style and its child styles | Every style |
| After an upgrade | Your copy stays as it was, and can become [outdated](./outdated-templates-and-phrases.md) | Applied again to the new version of the template |
| Who can create one | An administrator who can manage styles | A developer, with development mode on |
| Can be switched off | No, only reverted | Yes, with a toggle |

The two work together. XenForo starts from the style's version of the template, customized or not, then applies the modifications. That has two consequences:

- **You won't see modifications in the template editor.** It shows the template before they're applied. If something on a page isn't in the template, a modification may have added it.
- **Your customization can stop an add-on's modification from working.** If you remove or change the text it looks for, it finds nothing in that style, and the add-on's feature is missing there.

## When a modification doesn't apply

A modification depends on finding its text. When an upgrade or a customization changes that text, XenForo leaves the template alone at that point and shows no error on the page. The feature is missing, and nothing else says why.

The list of modifications has three numbers beside each one: how many times it was applied, how many templates it didn't match, and how many errors it had. Select them to see the result for each style. [Check a template modification](../../running/appearance/styles/templates/check-a-template-modification.md) explains how to read them.

A modification can also produce code that isn't valid [template syntax](./template-syntax.md). When that happens as an add-on is installed or upgraded, XenForo uses the template without any of its modifications. One faulty modification can therefore switch off those of other add-ons in the same template.

## Turning modifications off

Each modification in the list has a toggle. Turning one off removes its change from every style straight away, which is a quick way to find out whether an add-on is behind a problem on a page. Your choice is kept when the add-on is upgraded.

You don't need to turn off the modifications of an add-on you disable or uninstall. XenForo stops applying them when the add-on is disabled, and removes them when it's uninstalled.

## Creating a modification

The **Add template modification** button appears only in [development mode](../../../devs/concepts/add-ons/development-mode.md), a setting in the [`config.php` file](../../installing/config/index.md) for people who build add-ons. It isn't meant for a live board. For a change to your own board, [edit the template](../../running/appearance/styles/templates/edit-a-template.md) in your style instead. If you need the change in every style, or want to share it, have it made as an add-on that contains the modification.

:::note[XenForo Cloud]
On XenForo Cloud, you can't edit `config.php`, so you can't turn on development mode to create a modification. You can still turn the modifications in your add-ons on and off.
:::

## Related

- [Create a template modification](../../running/appearance/styles/templates/create-a-template-modification.md)
- [Check a template modification](../../running/appearance/styles/templates/check-a-template-modification.md)
- [Templates](./templates.md): what a template is and how customizing one works
- [Ship a template modification](../../../devs/guides/templates/modify-a-template.md): for add-on developers
