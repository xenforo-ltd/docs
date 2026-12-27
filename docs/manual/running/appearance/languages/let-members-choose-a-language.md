---
title: Let members choose a language
description: Choose which of your board's languages members and guests can switch to.
type: how-to
covers:
  - acp-task:XF:let-members-choose-a-language
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

If your [board](../../../concepts/board/index.md) has more than one [language](../../../concepts/styles-and-languages/languages.md), you decide which ones members and guests (visitors who aren't logged in) can switch to. Turn selection off for a language that you're still translating, and on when it's ready. A language you add can be chosen from the start, unless you turned this off when you created it, or the language pack you installed turned it off. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

You can't turn selection off for the default language. If that's the one you want to hide, [set another default](./set-the-default-language.md) first.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Languages**.
2. Select the switch next to the language to turn selection on or off. XenForo saves the change immediately and shows "Your changes have been saved."

The switch is hidden on a narrow screen. There, select the language, select or clear **Allow user selection** on the **Options** tab, then select **Save**.

When selection is off:

- Members and guests who had chosen the language see the default one instead.
- Administrators can still choose it, so you can check your translation on the board. It has an asterisk after its name in the list they see.

## Check that it worked

Open the board in a private browser window, so that you see it as a guest. Select the language name at the bottom of the page. The list has only the languages that members and guests can choose. If there's only one, the language name isn't shown at the bottom of the page.

## Undo the change

Select the switch again. Members who had the language see it again, unless their language has changed in the meantime. That happens if they choose another one, and it can happen if they save their account preferences.

## Related

- [Choose a language](../../../using/settings/choose-a-language.md): what members do
- [Set the default language](./set-the-default-language.md)
- [Translate phrases](./translate-phrases.md)
- [Let members choose a style](../styles/let-members-choose-a-style.md)
