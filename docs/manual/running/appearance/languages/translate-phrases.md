---
title: Translate phrases
description: Use the translation view to translate many phrases into a language on one page.
type: how-to
covers:
  - acp-task:XF:translate-phrases
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

The translation view puts many [phrases](../../../concepts/styles-and-languages/phrases.md), the pieces of text XenForo shows, on one page, each with its original text beside a box for yours. Use it to translate your board or an [add-on](../../../concepts/board/add-ons.md) into another [language](../../../concepts/styles-and-languages/languages.md), or to fill the gaps in a translation. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the language](./create-a-language.md) if you don't have it yet.
- If someone has already published a translation, [install that language pack](./install-a-language-pack.md) first and translate only what's missing. XenForo has more than 11,000 phrases of its own. Importing a pack over your language later can delete the translations you've made in it.
- To hide the language until it's ready, [turn off its user selection](./let-members-choose-a-language.md). Until a phrase is translated, it appears in the parent language's text or the original English.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Search phrases**.
2. In **Language**, choose the language you're translating into.
3. Under **Phrase status**, clear **Modified in this language**, so that the list leaves out what you've already translated.
4. To work on one part at a time, choose an **Add-on**, or enter some text in **Text contains** or **Title contains**. The other fields are described in [Search phrases](./search-phrases.md).
5. Select **Translate**. The first 50 phrases appear, each with its own **Phrase text** box and, beside it, the original in **Master value**.
6. Replace the **Phrase text** with your translation. Leave the **Title** and any names in braces, such as `{forumTitle}`, as they are: XenForo replaces those names with real values.
7. Select **Save** under that phrase. Each phrase is saved separately, so save it before you leave the page. If a phrase needs no change, such as a name that's the same in both languages, save it anyway to take it off the list next time.
8. To leave a phrase for later, move on to the next one, or select **Skip** to fold it away.
9. At the bottom of the page, select **More** to load the next 50.

To translate in another program instead, [export the language](./export-a-language.md) with **Get unmodified phrases** selected, then edit the XML file.

:::danger
Importing a file over a language first deletes the phrases it has, even those that aren't in the file. For a file exported for one add-on, only that add-on's phrases are deleted. You can't get them back without a copy.
:::

[Import the file](./install-a-language-pack.md) over the language. XenForo then treats every phrase in the file as changed, including any you didn't translate.

## Check that it worked

When you save a phrase, it folds up to show your text, with **Edit** and **Revert** buttons. Then [switch your account to the language](../../../using/settings/choose-a-language.md) and look at a page that uses it.

## Undo the change

Select **Revert** on the phrase to delete your translation and go back to the parent language's text or the original. XenForo doesn't ask you to confirm. If you've left the page, open the phrase in the same language from **Appearance > Languages & phrases > Phrases** and select **Revert** there. XenForo doesn't keep the translation you revert.

## Related

- [Languages](../../../concepts/styles-and-languages/languages.md): parent languages and what an untranslated phrase shows
- [Customize a phrase](./customize-a-phrase.md): change one phrase
- [Review outdated phrases](./review-outdated-phrases.md): keep a translation up to date after an upgrade
- [Export a language](./export-a-language.md): share your translation with another board
