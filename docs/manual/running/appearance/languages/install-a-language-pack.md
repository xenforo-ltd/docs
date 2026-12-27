---
title: Install a language pack
description: Import a translation from an XML file as a new language or over an existing one.
type: how-to
covers:
  - acp-task:XF:install-a-language-pack
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A language pack is an XML file that holds a translation of XenForo or of an [add-on](../../../concepts/board/add-ons.md), exported from someone's [board](../../../concepts/board/index.md). Import it to add a [language](../../../concepts/styles-and-languages/languages.md) to your board, or to update one you installed earlier. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If you're going to import over a language you already have, [export that language](./export-a-language.md) first. The import replaces its [phrases](../../../concepts/styles-and-languages/phrases.md), including any you reworded yourself. To protect the whole board, [back it up](../../../installing/back-up-and-move/back-up.md) too.
- Get a pack made for XenForo 2.3, from a source you trust. A phrase can contain HTML, which XenForo adds to your pages as it is.
- If the pack is a ZIP file, extract it. You need the `.xml` file inside.
- If the pack translates an add-on, install the add-on first.

## Steps

Go to **Appearance > Languages & phrases > Languages** in the [admin control panel](../../system/admin-control-panel/index.md), then select **Import**. What you do next depends on whether your board already has the language.

### Add a new language

1. In **Import from uploaded XML file**, choose the `.xml` file.
2. Under **Import as**, leave **Child of language** selected, with **(No parent)** in the list. Text that the pack doesn't translate then appears in US English.
3. Select **Import**. If a "Processing..." page appears, leave it open until it finishes.

The language takes its name, date formats and other settings from the file. Select it in the list to change them.

### Update a language or add an add-on's translation

Use this for a newer version of a pack, or to put an add-on's translation in the same language as XenForo's.

1. In **Import from uploaded XML file**, choose the `.xml` file.

2. Under **Import as**, select **Overwrite language**, then choose the language in the list. Its name, date formats and other settings stay as they are.

   :::danger
   The import deletes the phrases the language already has, even those that aren't in the file. If the file was exported for a single add-on, only that add-on's phrases are deleted. You can't get them back without a copy.
   :::

3. Select **Import**. If a "Processing..." page appears, leave it open until it finishes.

XenForo names the file after the add-on when it's exported for one, such as `language-French-XFMG.xml`. Import a pack that covers everything first, then the ones for single add-ons.

### If XenForo refuses the file

XenForo checks the file before importing it. For the first three messages here, you can select **Skip import checks** and import again if you're sure that you want to continue.

| Message | What to do |
| --- | --- |
| "This XML file is based on a newer version than you have installed." | Get the pack for your version, or upgrade XenForo or the add-on |
| "This XML file relates to a particular add-on that is not installed." | Install the add-on first |
| "The locale of the language you're importing differs from the language you're overwriting." | Check that you chose the right language to overwrite |
| "This language XML file was not built for this version of XenForo." | Get a pack made for XenForo 2.3 |
| "The provided file is not valid language XML." | Check that you chose the language's `.xml` file, not a [style](../../../concepts/styles-and-languages/styles.md) or the ZIP file |

## Check that it worked

Open the board and select the language name at the bottom of the page, then choose the language. The menus and buttons are translated. Anything still in English isn't in the pack, and you can [translate it yourself](./translate-phrases.md).

## Undo the change

If you added a language, [delete it](./create-a-language.md#undo-the-change). If you overwrote one, import the file you exported beforehand over it in the same way.

## Related

- [Set the default language](./set-the-default-language.md): show the language to guests
- [Let members choose a language](./let-members-choose-a-language.md)
- [Review outdated phrases](./review-outdated-phrases.md): check a translation after an upgrade
