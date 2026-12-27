---
title: Customize a phrase
description: Change the text of a phrase in a language, for example to reword a button.
type: how-to
covers:
  - acp-task:XF:edit-a-phrase
  - acp-navigation:XF:phrases
  - route:XF:admin:phrases
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Almost all the text XenForo shows, such as buttons, menus, error messages and emails, is made of [phrases](../../../concepts/styles-and-languages/phrases.md): named pieces of text that you can reword without editing any code. For example, you can change the "Post reply" button to "Send reply". You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Find the phrase's title, the name XenForo knows it by. The title of "Post reply" is `post_reply`. If you know only the text, [search for it](./search-phrases.md), open the phrase from the results, and start at step 4.
- Decide which [language](../../../concepts/styles-and-languages/languages.md) to change. A change applies to that language and to the languages that have it as their parent, except any with their own version of the phrase. For other languages, repeat the steps in each one.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Phrases**. The page lists the titles of all the phrases in one language.
2. Check the language named above the list, after **Language:**. To change it, select it and choose another.
3. Type part of the title in the **Filter...** box, then select the phrase.
4. Change **Phrase text**. **Master value**, above it, shows the original text for comparison. Two things to leave as they are:
   - **Title**. XenForo looks for the phrase by this name, so if you change it, your wording isn't used.
   - Names in braces, such as `{forumTitle}`. XenForo replaces them with real values. You can move one within the text, but don't translate or rename it.
5. Select **Save and exit** to return to the list, or **Save** to keep the phrase open.

The privacy policy, the terms and rules, and the extra text in the footer of pages and emails are phrases too. You can edit them together: go to **Appearance > Languages & phrases > Languages**, select the language, then select the **Commonly edited phrases** tab. Select **Save** when you finish.

## Check that it worked

In the list, the phrase is marked in red, which means it's changed in this language. Then [switch your account to that language](../../../using/settings/choose-a-language.md) and open a page of your board that shows the phrase. If you still see the old text, the page probably uses a different phrase with the same wording. Search for the text again to find it.

## Undo the change

Open the phrase in the same language, select **Revert** at the top of the page, then select **Revert** again to confirm. The phrase goes back to the text of the parent language, or to the original. XenForo doesn't keep the wording you revert, so copy it first if you might want it again.

## Related

- [Phrases](../../../concepts/styles-and-languages/phrases.md): how phrases, placeholders and languages work together
- [Add a phrase](./add-a-phrase.md): for text of your own
- [Translate phrases](./translate-phrases.md): change many phrases on one page
- [Review outdated phrases](./review-outdated-phrases.md): check your wording after an upgrade
