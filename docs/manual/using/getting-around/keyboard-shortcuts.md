---
title: Use keyboard shortcuts
description: Open menus, search, quick reply and filters from the keyboard.
type: how-to
covers:
  - feature:XF:keyboard-shortcuts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

XenForo has keyboard shortcuts for opening menus, searching and moving around the board without a mouse. Anyone at a computer can use them, and there's nothing to turn on. Administrators have a few more in the admin control panel.

## Before you start

The shortcuts on this page are XenForo's defaults for US English. They're [phrases](../../concepts/styles-and-languages/phrases.md), so most of them can be different in another language, or if an administrator has [changed them](../../running/appearance/languages/customize-a-phrase.md).

## Steps

1. Make sure the cursor isn't in a text box. While you're typing, letters and numbers go into the text as usual.
2. Check that Caps Lock is off.
3. Press the key. For a shortcut with Alt, hold down Alt (Option on a Mac), press and release the other key, then let go of Alt.

### Shortcuts on the board

:::warning[Unconfirmed]
The R shortcut may do nothing where the reply box has formatting buttons above it. Try it on your own board before relying on it.
:::

| Key | What it does |
| --- | --- |
| `/` | Opens the [search](../finding-content/search-the-board.md) menu, ready for you to type |
| `M` | Opens your [account menu](./account-menu.md) |
| `,` (comma) | Opens your [direct messages](../direct-messages/index.md) menu |
| `.` (period) | Opens your [alerts](../notifications/read-your-alerts.md) menu |
| `1` to `9` | Selects that tab in the [navigation bar](./get-around-the-board.md), counting from the left: `1` is the first. If the tab has a menu, the menu opens. Otherwise you go to its page. |
| `Alt` + `1` to `9` | Goes to that link in the sub-navigation, the row below the tabs |
| `R` | Moves the cursor to the reply box, on a page that has one |
| `Alt` + `M` | Opens the **Moderator** menu in the [staff bar](../../moderating/basics/staff-bar.md), if you're a moderator |
| Up and down arrows | Move through the links in an open menu. Press Enter to follow one. |
| `Esc` | Closes any open menu |

The account, direct messages and alerts shortcuts need you to be logged in.

One shortcut works while you're writing: in the [message editor](../editor/index.md), press `Ctrl` + `Enter` (`Cmd` + `Enter` on a Mac) to send what you've written, the same as selecting **Post reply**.

### Shortcuts in the admin control panel

| Key | What it does |
| --- | --- |
| `/` | Opens [the control panel's search](../../running/system/admin-control-panel/search-the-admin-control-panel.md) |
| `O` | Opens the menu of [option](../../concepts/board/options.md) groups, if you have permission to manage options |
| `F` | Moves the cursor to the **Filter...** box above a list |
| `D` | Opens the **Development** menu, in [development mode](../../../devs/concepts/add-ons/development-mode.md) only |

## Check that it worked

On any page of the board, press `/`. The search menu opens with the cursor in its box. Press `Esc` to close it. If nothing happens, select an empty part of the page and try again. This check needs permission to search the board.

## Related

- [Get around the board](./get-around-the-board.md): the menus these shortcuts open
- [View a media item](../../official-add-ons/media-gallery/using/view-a-media-item.md): the left and right arrow keys move between items in the Media Gallery
