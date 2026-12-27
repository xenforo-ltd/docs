---
title: Create a language
description: Add a language, usually to translate your board, with its date and number formats and text direction.
type: how-to
covers:
  - acp-task:XF:create-a-language
  - acp-navigation:XF:languages
  - route:XF:admin:languages
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Create a [language](../../../concepts/styles-and-languages/languages.md) when you want to translate your [board](../../../concepts/board/index.md) yourself, or to offer a variation of a language you have, such as UK English beside US English. A language holds the board's interface text as [phrases](../../../concepts/styles-and-languages/phrases.md), and sets how dates and numbers are written. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If someone has already translated XenForo, [install their language pack](./install-a-language-pack.md) instead. It creates the language for you.
- If you only want to reword some text for everyone, you don't need another language. [Customize a phrase](./customize-a-phrase.md) in the one you have.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Languages**. The page lists the languages your board has.
2. Select **Add language**.
3. In **Title**, enter the name that people will choose from, such as "French". It can be up to 50 characters.
4. In **Parent language**, choose where the language gets the phrases you haven't translated:
   - **(No parent)** uses XenForo's original US English.
   - Another language uses that language's text, including any changes you've made to it. For UK English, choose **English (US)**.
5. In **Locale**, choose the language and region, such as **French (France)**. Browsers use it to tell what language the page is in.
6. In **Text direction**, choose **Right-to-left** for a language such as Arabic or Hebrew. Choosing a locale doesn't set this for you.
7. Clear **Allow user selection** if you're going to translate the language. Only administrators can then use it until you [let members choose it](./let-members-choose-a-language.md).
8. Set the characters used in numbers, such as **Decimal point character** and **Thousands separator**, and the **Currency format**.
9. On the **Date format** tab, choose a **Date format** and a **Time format**.
10. Select **Save**. If a "Processing..." page appears, leave it open until it finishes.

The language's text is the same as its parent's until you change it. To start, [translate its phrases](./translate-phrases.md).

To change the settings later, select the language in the list. Its page then also has a **Commonly edited phrases** tab, with longer texts such as the privacy policy. Set the wording of abbreviated dates, in the **Short date minutes format**, **Short date hours format** and **Short date days format** boxes on the **Short date format** tab, after you've saved the language: XenForo doesn't save what you type in those boxes while you're adding it.

## Check that it worked

The language is in the list at **Appearance > Languages & phrases > Languages**, indented under its parent if it has one. To see the board in it, open the board, select the language name at the bottom of the page, then choose your language. An asterisk after its name means that only administrators can choose it.

## Undo the change

Delete the language. You can't delete the [default language](./set-the-default-language.md), so make another one the default first. If you've translated any phrases, [export the language](./export-a-language.md) to keep a copy.

1. Go to **Appearance > Languages & phrases > Languages**.

2. Select the delete icon next to the language. XenForo asks you to confirm.

   :::danger
   Deleting a language also deletes every phrase you've translated or reworded in it. This can't be undone.
   :::

3. Select **Delete**.

Members who used the language move to the default one. Any language that had it as a parent uses its parent instead.

## Related

- [Translate phrases](./translate-phrases.md)
- [Set the default language](./set-the-default-language.md)
- [Languages](../../../concepts/styles-and-languages/languages.md): what each setting affects, and how parent languages work
- [Choose a language](../../../using/settings/choose-a-language.md): how members switch
