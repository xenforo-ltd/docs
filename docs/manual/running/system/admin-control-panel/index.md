---
title: Use the admin control panel
description: How the admin control panel is laid out, then how to log in, search it, read the dashboard and change options.
type: explanation
covers:
  - concept:XF:admin-control-panel
  - acp-navigation:XF:addOns
  - acp-navigation:XF:appearance
  - acp-navigation:XF:communication
  - acp-navigation:XF:content
  - acp-navigation:XF:groupsAndPermissions
  - acp-navigation:XF:logs
  - acp-navigation:XF:setup
  - acp-navigation:XF:tools
  - acp-navigation:XF:users
replaces:
  - /manual/common-concepts/filter
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The admin control panel is the separate area where [administrators](../../../concepts/groups-and-permissions/administrators.md) set up and run a [board](../../../concepts/board/index.md). It has a lot of pages, so it helps to know how they're arranged and how to jump to the one you want. For which jobs belong here and which belong on the board itself, see [The board and the admin control panel](../../../concepts/board/index.md).

To open it, add `admin.php` to your board's address, or select **Admin** in the bar at the very top of the board. See [Log in to the admin control panel](./log-in.md).

## The menu

The menu down the left side has a section for each area of the board. Select a section to open it, and the one that was open closes. On a screen 900 pixels wide or less, the menu is hidden: open it with the menu icon at the top left.

| Section | What it's for |
| --- | --- |
| **Setup** | [Options](./change-an-option.md), which are the board's main settings, plus [navigation](../../appearance/navigation-and-widgets/index.md), advertising, and connections to [other services](../../communication-and-seo/integrations/index.md) |
| **Add-ons** | [Installing and managing add-ons](../add-ons/index.md), the packages that add features |
| **Content** | [Smilies, reactions and BB code](../../forums-and-content/posting/index.md), which members use when they post, [attachments](../../forums-and-content/attachments/index.md), and [tags](../../forums-and-content/threads/index.md) |
| **Forums** | [Forums and categories](../../forums-and-content/nodes/index.md), and the [prefixes, fields and prompts](../../forums-and-content/threads/index.md) used in their threads |
| **Communication** | [Notices, email and other messages](../../communication-and-seo/communication/index.md) to members, and [help pages](../board-settings/create-a-help-page.md) |
| **Users** | [Member accounts](../../members/users/index.md), [profile fields and trophies](../../members/profiles-and-trophies/index.md), [user upgrades](../../members/user-upgrades/index.md), and [bans and warnings](../../spam-and-safety/bans-and-warnings/index.md) |
| **Groups & permissions** | [What each group of members can do](../../members/groups-and-permissions/index.md), and the [administrators and moderators](../../members/staff/index.md) |
| **Appearance** | [Styles and templates](../../appearance/styles/index.md), [languages and wording](../../appearance/languages/index.md), and [widgets](../../appearance/navigation-and-widgets/index.md) |
| **Tools** | [Maintenance](../logs-and-maintenance/index.md): scheduled tasks, checks, imports and rebuilding stored data |
| **Logs** | [Statistics and records](../logs-and-maintenance/index.md) of errors, spam and what staff have done |

You see only the sections and pages your [admin permissions](../../../concepts/groups-and-permissions/administrators.md) allow, so your menu may be shorter. [Add-ons](../../../concepts/board/add-ons.md) can bring sections of their own.

This manual writes the way to a page as a path. **Users > User discipline > Banned users** means: open the **Users** section, find the **User discipline** heading, and select **Banned users** below it.

## The top and bottom of each page

At the top left, the house icon opens the [dashboard](./read-the-dashboard.md), the admin control panel's home page. The board's title next to it opens the board in a new tab.

At the top right:

- **The gears icon** lists the option groups, so you can go straight to one. You see it only if you have the **Manage options** admin permission.
- **The magnifying glass icon** opens the [quick search](./search-the-admin-control-panel.md), which finds options, pages, members and more by name.

At the bottom are **Log out**, the version of XenForo you're running, and the controls for [your own color scheme and language](./change-your-admin-preferences.md).

## Lists and the filter box

Most pages start with a list, such as all your forums or [user groups](../../../concepts/groups-and-permissions/user-groups.md). Select an item's name to open it.

Many lists have a **Filter...** box above them. As you type, the list shrinks to the items that contain your text anywhere in the title or description shown. Select **Prefix** beside the box to see only the items that start with it. To see the whole list again, select the clear icon at the end of the box.

Your browser remembers the text you typed in each list for an hour. If items seem to be missing from a list, check whether its filter box is empty.

## Keyboard shortcuts

These work when you aren't typing in a box:

| Key | What it does |
| --- | --- |
| `/` | Opens the quick search |
| `o` | Opens the list of option groups |
| `f` | Moves to the filter box on most lists that have one |

## Related

- [Change an option](./change-an-option.md)
- [Show advanced options](./show-advanced-options.md): find an option that seems to be missing
- [Set an administrator's permissions](../../members/staff/set-administrator-permissions.md): choose which sections someone can use
- [The control panel on XenForo Cloud](../../../xenforo-cloud/how-cloud-changes-the-admin-control-panel.md): what differs if XenForo hosts your board
