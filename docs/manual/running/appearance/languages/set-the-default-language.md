---
title: Set the default language
description: Choose the language that guests see and that new members get until they pick another.
type: how-to
covers:
  - acp-task:XF:set-the-default-language
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The default [language](../../../concepts/styles-and-languages/languages.md) is the one that guests (visitors who aren't logged in) see until they choose another. XenForo doesn't detect a visitor's language from their browser, so set the default to the language most of your visitors read. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Install](./install-a-language-pack.md) or [create](./create-a-language.md) the language, and check that its translation is ready.
- [Let members choose the language](./let-members-choose-a-language.md). Otherwise, XenForo refuses it as the default in the steps here.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Languages**. Each language has a round button, and the one for the default language is selected.
2. Select the round button next to the language you want. XenForo saves the change immediately and shows "Your changes have been saved."

The same setting is the **Default language** option under **Setup > Options > Appearance**.

### Existing members

Changing the default doesn't change the language of members who have already registered. Each account keeps the language they were using when they registered, or the one they've chosen since. New members get the default unless they chose another language before registering.

To move existing members to the new default, you can:

- **Ask them to switch**, with the [language chooser](../../../using/settings/choose-a-language.md) at the bottom of each page.
- **[Turn off user selection](./let-members-choose-a-language.md) for the old language.** Members who have it then see the default. Nobody except administrators can use the old language after that.

## Check that it worked

Open the board in a private browser window, where you're a guest with no language chosen. It appears in the new default language.

## Undo the change

Select the round button next to the previous language. Anyone who registered in the meantime keeps the language their account was given.

## Related

- [Let members choose a language](./let-members-choose-a-language.md)
- [Appearance options](../../../reference/options/appearance.md)
- [Set the default style](../styles/set-the-default-style.md)
