---
title: Search phrases
description: Find the phrase behind some text on your board, by its wording or its title.
type: how-to
covers:
  - acp-task:XF:search-phrases
  - acp-navigation:XF:searchPhrases
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

When you want to reword something on your board, you usually know the text but not the title of its [phrase](../../../concepts/styles-and-languages/phrases.md), the named piece of text that XenForo shows there. Searching finds phrases by their text, their title, or both. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Search phrases**.

2. In **Language**, choose the [language](../../../concepts/styles-and-languages/languages.md) you see the text in.

3. Enter part of the text in **Text contains**, exactly as it appears. Leave out:
   - **Punctuation at the end**, such as the colon in "Language:" or the dots in "Search...". XenForo often adds it separately.
   - **Names, numbers and dates**, which change from page to page. For "Thread 'Welcome' in forum Announcements", search for "in forum".

4. To narrow the search, set any of these:

   | Field | What it does |
   | --- | --- |
   | **Add-on** | Finds only the phrases of XenForo or one [add-on](../../../concepts/board/add-ons.md). The blank choice finds phrases that belong to neither, such as those you've added |
   | **Title contains** | Finds phrases with this in their title, such as `post_` |
   | **Case sensitive** | Matches capital and small letters in **Text contains** exactly |
   | **Phrase status** | **Unmodified** finds phrases with their original text, **Modified in a parent language** finds those changed in a language above this one, and **Modified in this language** finds those changed here |

5. Select **Search**. If you haven't filled in or changed anything apart from the language, XenForo opens the full list of phrases instead.

## Check that it worked

The results list the titles of the matching phrases, not their text. Select one to see its text and [change it](./customize-a-phrase.md). Phrases changed in this language are marked in red, and those changed in a parent language in orange.

- **Too many results?** Select **Refine and translate** above the list to narrow the search. The list shows at most 1,000 phrases.
- **"No results found."?** Search for fewer words. Part of the text may come from a different phrase, or have HTML in the middle of it. It may also be something you entered elsewhere, such as a [forum](../../../concepts/forums/index.md) title or a [notice](../../communication-and-seo/communication/create-a-notice.md), which isn't a phrase.

## Related

- [Customize a phrase](./customize-a-phrase.md)
- [Translate phrases](./translate-phrases.md): edit the phrases you find on one page
- [Search templates](../styles/templates/search-templates.md): for text typed into a template
