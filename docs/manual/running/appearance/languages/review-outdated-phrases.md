---
title: Review outdated phrases
description: After an upgrade, find translated phrases whose original text has changed and update them.
type: how-to
covers:
  - acp-task:XF:review-outdated-phrases
  - acp-navigation:XF:outdatedPhrases
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

When you translate or reword a [phrase](../../../concepts/styles-and-languages/phrases.md), a named piece of text that XenForo shows, your version stays the same when an upgrade changes the original. XenForo then lists your version as [outdated](../../../concepts/styles-and-languages/outdated-templates-and-phrases.md), so that you can check it still says the right thing. Review the list after you upgrade XenForo or an [add-on](../../../concepts/board/add-ons.md). You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

If a [language](../../../concepts/styles-and-languages/languages.md) came from a language pack, look for a version of the pack made for your XenForo version. [Installing it](./install-a-language-pack.md) over the language can update many phrases at once, but it also deletes changes of your own in that language, so [export the language](./export-a-language.md) first.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Outdated phrases**. The phrases are grouped by language. **Custom version** is the version your text was last saved for, and **Parent version** is the later one in which the original changed. These are versions of XenForo, or of the add-on that the phrase belongs to.
2. Select a phrase.
3. Compare **Phrase text**, which is yours, with **Master value**, which is the original as it is now. XenForo doesn't show what the original said before. Look for a different meaning, and for names in braces, such as `{name}`, that your version doesn't have.
4. Update **Phrase text** if it needs it. If it's still right, leave it alone.
5. Select **Save and exit**, even if you changed nothing. This marks your version as up to date and returns you to the list.
6. Repeat for each phrase.

If you no longer need your own version of a phrase, select **Revert** at the top of its page instead of saving, then confirm. The phrase then uses the original text, or the parent language's. XenForo doesn't keep the version you revert.

If a language's parent has its own version of a phrase, your version is compared with the parent's. **Master value** still shows XenForo's or the add-on's original, so open the phrase in the parent language to see the text that changed.

## Check that it worked

Each phrase leaves the list when you save or revert it. When none are left, the page says "There are no outdated phrases."

Phrases that are new in the upgrade aren't listed here, because you have no version of them yet. To find them, [translate the phrases](./translate-phrases.md) that are still unmodified.

## Undo the change

To change a phrase again, [open it from the list of phrases](./customize-a-phrase.md). XenForo keeps no history of phrases, so you have to type any earlier wording again.

## Related

- [Outdated templates and phrases](../../../concepts/styles-and-languages/outdated-templates-and-phrases.md): why this happens, and what happens if you ignore it
- [Merge outdated templates](../styles/templates/merge-outdated-templates.md): the same review for templates
- [Translate phrases](./translate-phrases.md)
