---
title: Export a language
description: Export a language's phrases as XML, for backup or to share a translation.
type: how-to
covers:
  - acp-task:XF:export-a-language
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Exporting a [language](../../../concepts/styles-and-languages/languages.md) saves its settings and its translated or reworded [phrases](../../../concepts/styles-and-languages/phrases.md) in an XML file. Do it to keep a copy before a big change, to move a translation to another [board](../../../concepts/board/index.md), or to share it. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Languages**.
2. Next to the language, select **Export**. On a narrow screen, select **•••** first.
3. In **Export from add-on**, choose what to include:
   - **(All)** exports every phrase that was changed in this language. Use it for a backup.
   - **XenForo**, or the name of an [add-on](../../../concepts/board/add-ons.md), exports only the phrases that belong to it. Use it to share a translation.
4. Leave **Get unmodified phrases** clear, unless you want to translate in the file itself. See [Include the untranslated phrases](#include-the-untranslated-phrases).
5. Select **Export**. Your browser downloads a file named after the language, such as `language-French.xml`.

Phrases that the language gets from a parent language aren't in the file. To back those up, export the parent too.

Before you share the file, open it in a text editor and look for text that's only for your board. The privacy policy, terms and email footers are phrases, so your versions are included.

### Include the untranslated phrases

Select **Get unmodified phrases** to add every other phrase to the file, with the text it has now. You, or a translator without access to your admin control panel, can then translate the text in the file and import it.

Don't use such a file as a backup. When you import it, XenForo treats every phrase in it as changed in that language. The phrases then no longer follow the parent language or XenForo's original text.

## Check that it worked

Open the file in a text editor. Near the top is a `<language` tag with the language's name in `title`, and below it a `<phrase` tag for each exported phrase. If there are none, nothing has been changed in this language for the add-on you chose.

## Related

- [Install a language pack](./install-a-language-pack.md): import the file, on this board or another
- [Translate phrases](./translate-phrases.md): translate in the admin control panel instead
- [Back up your board](../../../installing/back-up-and-move/back-up.md): save everything, not only a language
