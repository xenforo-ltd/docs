---
title: Delete a language
description: Remove a language you no longer need, and see what happens to the members and languages that used it.
type: how-to
covers:
  - acp-task:XF:delete-a-language
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Delete a [language](../../../concepts/styles-and-languages/languages.md) when you no longer want to offer your [board](../../../concepts/board/index.md) in it, or when you added it by mistake. The [phrases](../../../concepts/styles-and-languages/phrases.md) (pieces of interface text) translated or reworded in it are deleted too. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

If you only want to stop people choosing the language, [turn off user selection](./let-members-choose-a-language.md) for it instead. That keeps the translation.

## Before you start

- **Keep a copy.** [Export the language](./export-a-language.md) in case you want it again. A [backup of your board](../../../installing/back-up-and-move/back-up.md) also contains it.
- **Check that it isn't the default language.** XenForo refuses to delete it, with the message "It is not possible to remove the default language." [Set another default](./set-the-default-language.md) first. If it's your only language, add another one before that.
- **Check for child languages**: languages that take their text from this one. The list of languages shows them indented below it. They're kept and move up to the deleted language's parent, but they lose any text they took from the deleted language. If it has no parent, that text goes back to XenForo's original US English.
- **Check for phrases of your own.** If you [added a phrase](./add-a-phrase.md) only in this language, add it to another language that you're keeping. Otherwise, pages that use it show its title (the name of the phrase) instead of its text.
- **Check your notices, trophies and user group promotions.** Once the language is deleted, any that use the [criterion](../../../concepts/board/criteria.md) **User is browsing with the following language** for it no longer match any member. Edit each one to choose another language or remove the criterion. Until you do, a promotion takes members out of its groups the next time XenForo checks them, unless you applied it to them by hand.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Languages**.

2. Select the delete icon at the end of the language's row. XenForo asks you to confirm.

   :::danger
   Deleting a language permanently deletes its settings and every phrase translated, reworded or added in it. This can't be undone.
   :::

3. Select **Delete**. If a "Processing..." page appears, leave it open until it finishes.

Members and guests see the change straight away:

- **Members** who had it move to the default language. They can [choose another](../../../using/settings/choose-a-language.md) if your board offers one.
- **Guests** (visitors who aren't logged in) who had chosen it see the default language.

## Check that it worked

The language is no longer listed at **Appearance > Languages & phrases > Languages**. If it had child languages, open the board in each of them (select the language name at the bottom of a page) and check that the text still reads as you want.

## Undo the change

There's no way to bring a deleted language back from within XenForo. If you exported it, [import the file](./install-a-language-pack.md) as a new language. If it had a parent language, choose that parent under **Child of language** during the import, because the file doesn't record it. Then:

- Members have to choose the language again. XenForo doesn't record who had it.
- For each language that was its child, select the language in the list and set **Parent language** to the imported one, then select **Save**.
- In any notice, trophy or promotion that was limited to the language, choose the imported one.

## Related

- [Let members choose a language](./let-members-choose-a-language.md): hide a language without deleting it
- [Set the default language](./set-the-default-language.md)
- [Languages](../../../concepts/styles-and-languages/languages.md): how parent and child languages work
