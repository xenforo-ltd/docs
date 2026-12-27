---
title: Search the admin control panel
description: Use the quick search box at the top of the admin control panel to jump to options, users, templates, phrases and other items by name.
type: how-to
covers:
  - acp-task:XF:search-the-admin-control-panel
  - route:XF:admin:search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The quick search at the top of the [admin control panel](./index.md) finds settings, pages, members and other items by name, so you don't need to know which menu they're in. Any [administrator](../../../concepts/groups-and-permissions/administrators.md) can use it. It leaves out settings and members that your admin permissions don't let you manage, and it doesn't look through posts. To find those, [search the board](../../../using/finding-content/search-the-board.md) itself.

## Steps

1. Select the magnifying glass icon at the top right of any page in the admin control panel, or press `/`. The shortcut works when you aren't typing in a box.
2. Type part of a name, such as `registration`. Results appear as you type, grouped by type, with up to 10 for most types.
3. Select a result to open it. You can also move through the results with the up and down arrow keys, and press Enter.

If the item you want isn't listed, type more of its name.

## What it searches

Besides [options](../../../concepts/board/options.md), the results can include [user groups](../../../concepts/groups-and-permissions/user-groups.md), [nodes](../../../concepts/forums/index.md) (the forums, categories and other entries in your forum list), [notices](../../communication-and-seo/communication/create-a-notice.md), [templates](../../../concepts/styles-and-languages/templates.md), [style properties](../../../concepts/styles-and-languages/style-properties.md) and [phrases](../../../concepts/styles-and-languages/phrases.md).

| Type | What your text is matched against |
| --- | --- |
| **Options** | The option's name, explanation and ID. Selecting one opens its group at that option, even if it's an [advanced option](./show-advanced-options.md) that's normally hidden. |
| **Admin navigation** | The names of pages in the admin control panel's own menu |
| **Users** | Usernames and email addresses |
| **User groups**, **Nodes** and **Notices** | Their titles |
| **Style properties** | Their titles and IDs |
| **Public templates**, **Email templates** and **Phrases** | Their names, but not the text inside them. See [Search templates](../../appearance/styles/templates/search-templates.md) and [Search phrases](../../appearance/languages/search-phrases.md) for that. |

It also finds other named items, such as [thread prefixes](../../../concepts/content/thread-prefixes.md), [widgets](../../../concepts/board/widgets.md), [cron entries](../../../concepts/system/cron-entries.md) and payment profiles.

Template and style property results come from the [style](../../../concepts/styles-and-languages/styles.md) you last worked on in the admin control panel, or the board's default style. Phrase results come from the language you last worked on in the same way.

Results under **Content type fields** are for add-on developers. They open only in [development mode](../../../../devs/concepts/add-ons/development-mode.md).

## Leave out types you don't need

An administrator with the **Manage options** admin permission can stop the quick search from looking through some types. The change applies to every administrator.

1. [Show advanced options](./show-advanced-options.md).
2. Go to **Setup > Options > Admin control panel**.
3. Under **Quick search content types**, clear the types to leave out.
4. Select **Save**.

To bring a type back, select it again and save.

## Related

- [Change an option](./change-an-option.md)
- [Find a member](../../members/users/find-a-member.md): search by more than a name or email address
- [Find which template renders a page](../../appearance/styles/templates/find-which-template-to-edit.md)
