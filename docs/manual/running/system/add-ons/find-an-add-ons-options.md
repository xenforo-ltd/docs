---
title: Find an add-on's options
description: Open the options and other controls an add-on adds from its entry in the add-ons list.
type: how-to
covers:
  - acp-task:XF:find-an-add-ons-options
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An [add-on](../../../concepts/board/add-ons.md) is a package that extends XenForo. It can have settings of its own. You can open an add-on's [options](../../../concepts/board/options.md), [templates](../../../concepts/styles-and-languages/templates.md) and [phrases](../../../concepts/styles-and-languages/phrases.md) from its entry in the list of add-ons, which saves looking for them around the [admin control panel](../admin-control-panel/index.md). You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission, and the permission in the table below for what you want to open.

## Steps

1. In the admin control panel, go to **Add-ons > Add-ons**.

2. Find the add-on. If the list is long, type part of its name in the **Filter...** box above the list.

3. Select the gear icon beside the add-on. A menu opens.

4. Select what you want to open:

   | Menu entry | What it opens | Admin permission |
   | --- | --- | --- |
   | **Options** | The add-on's options, or a settings page of its own | **Manage options** |
   | **Public templates** | The templates it uses on the board | **Manage styles, style properties, and templates** |
   | **Email templates** | The templates for the emails it sends | **Manage styles, style properties, and templates** |
   | **Phrases** | The text it shows | **Manage languages and phrases** |

5. If you change any options, select **Save**.

The menu shows only the entries that the add-on has and that you have permission for.

## Check that it worked

The page for the menu entry you selected opens for that add-on.

## If there's no Options entry

- **The add-on is disabled.** **Options** appears only while it's enabled. See [Enable or disable an add-on](./enable-or-disable-an-add-on.md).
- **You don't have the Manage options permission.** Ask a super administrator to [change your permissions](../../members/staff/set-administrator-permissions.md).
- **The add-on has no options.** XenForo Importers is one example. Its documentation should say where to find its controls.

If the page opens but an option is missing, it may be an advanced option. See [Show advanced options](../admin-control-panel/show-advanced-options.md).

An add-on can also add [permissions](../../../concepts/groups-and-permissions/permissions.md), [widgets](../../../concepts/board/widgets.md) and pages to other parts of the admin control panel. This menu doesn't list those. To look for them by name, [search the admin control panel](../admin-control-panel/search-the-admin-control-panel.md).

## Related

- [Change an option](../admin-control-panel/change-an-option.md)
- [Edit a template](../../appearance/styles/templates/edit-a-template.md)
- [Customize a phrase](../../appearance/languages/customize-a-phrase.md)
- [Official add-ons](../../../official-add-ons/index.md): guides to the add-ons XenForo makes
