---
title: Templates in a style
description: Find, edit, compare and revert the templates that build the board's pages, and change them with template modifications.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[Templates](../../../../concepts/styles-and-languages/templates.md) are the pieces of code that XenForo builds your board's pages and emails from. You edit one when you want to change something that a setting can't, such as where part of a page appears. These pages are for administrators and theme designers who know some HTML. You work in the [admin control panel](../../../../concepts/board/index.md), under **Appearance > Styles & templates**, and you need the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

## Before you edit a template

When you change a template in a [style](../../../../concepts/styles-and-languages/styles.md), the style keeps its own copy of it, and you may have to update that copy after an upgrade. Something smaller may do the job:

- To change colors, fonts or sizes, [customize style properties](../customize-style-properties.md).
- To add your own CSS, [use the `extra.less` template](../add-custom-css.md).
- To reword a button or a message, [customize a phrase](../../languages/customize-a-phrase.md).
- To add a block to a page, [set up a widget](../../navigation-and-widgets/set-up-a-widget.md).

If you do edit templates, work in a [child style](../../../../concepts/styles-and-languages/style-inheritance.md), so that you always have an unchanged style to compare with.

## Find the right template

- [Find which template renders a page](./find-which-template-to-edit.md): start from something you can see on the board
- [Search templates](./search-templates.md): start from a name, or from some code

## Change a template

- [Edit a template](./edit-a-template.md)
- [Add a template](./add-a-template.md): for code that you want to use in several places
- [Edit a style as files](../edit-a-style-as-files.md): use your own code editor instead of the admin control panel, on a self-hosted board

## Check or undo your changes

- [Compare a template with its parent](./compare-a-template-with-its-parent.md): see what you changed
- [View or restore a template's history](./view-template-history.md): go back to an earlier version
- [Revert a template](./revert-a-template.md): remove your changes

## After an upgrade

- [Merge outdated templates](./merge-outdated-templates.md): combine your changes with the updates to the original

## Use template modifications

A [template modification](../../../../concepts/styles-and-languages/template-modifications.md) finds text in a template and replaces it or adds to it, in every style, without making a copy of the template. Most come with [add-ons](../../../../concepts/board/add-ons.md).

- [Check a template modification](./check-a-template-modification.md): find out why an add-on's change isn't showing
- [Create a template modification](./create-a-template-modification.md)

## Related

- [Template syntax](../../../../concepts/styles-and-languages/template-syntax.md): how to read and write the code in a template
- [Template functions, filters and tags](../../../../reference/templates/index.md)
- [Change how the board looks](../index.md)
