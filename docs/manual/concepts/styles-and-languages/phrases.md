---
title: Phrases
description: "What phrases are, how XenForo builds the text on your board and in its emails from them, and how a language can change one."
type: explanation
covers:
  - concept:XF:phrases
replaces:
  - /manual/appearance/phrases
  - /manual/appearance/ui-text/phrases
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A phrase is a named piece of text that XenForo shows somewhere, such as the "Post reply" button, a menu item, an error message or a sentence in an email. Because the text is kept apart from the pages that use it, an administrator can reword or translate it without editing any code. Phrases belong to a [language](./languages.md), so each language can have its own version of the same phrase.

## How a phrase works

Every phrase has a **Title**, which is its name, and **Phrase text**, which is what people read. The phrase titled `post_reply` has the text "Post reply". Wherever a page needs that button, its [template](./templates.md) asks for `post_reply`, and XenForo fills in the text from the reader's language.

One phrase can be used in many places. If you change `post_reply` to "Send reply", it changes everywhere XenForo uses that phrase, not only on the page where you noticed it. The reverse also happens: two buttons with the same wording can be separate phrases, so changing one leaves the other alone.

Titles usually resemble the text. Some have a group name and a dot in front, such as `option.boardTitle`, the label of the **Board title** [option](../board/options.md). The title is only a name, so rewording a phrase doesn't mean changing its title, and you shouldn't: XenForo looks for the phrase by its original title.

## Placeholders

Some phrases contain a name in braces, which XenForo replaces with a real value. The phrase `thread_x_in_forum_y` reads:

```text
Thread '{threadTitle}' in forum {forumTitle}
```

You can move a placeholder to suit your sentence, or leave it out. Don't translate or rename it. If you change `{threadTitle}` to `{title}`, XenForo doesn't recognize it, and readers see `{title}` on the page.

A phrase can also contain HTML, and XenForo shows it as HTML. Check that every tag you open is closed, because a mistake can affect the rest of the page.

## How a language changes a phrase

XenForo and each [add-on](../board/add-ons.md) supply the original text of their phrases, called the master value. When you edit a phrase in a language, that language gets its own version, and the master value stays as it was. For each phrase, XenForo uses the first version it finds in this order:

1. the reader's language;
2. that language's parent, then the parent's parent, and so on;
3. the master value.

In the list of phrases (**Appearance > Languages & phrases > Phrases**), those you've changed in the language are shown in red and have a control to revert them. Those changed in a parent language are orange. Reverting deletes your version, so the phrase goes back to the parent's text or the master value.

Because upgrades change only master values, your wording is kept. If XenForo later changes the original of a phrase you've edited, your version is listed as [outdated](./outdated-templates-and-phrases.md) so that you can compare the two.

## Finding the phrase you want

You'll usually know the text but not the title. Search for the text under **Appearance > Languages & phrases > Search phrases**. Two things can stop a search from finding it:

- **Punctuation.** XenForo often adds the colon after a label, the dots in "Search..." and similar punctuation separately, using the language's settings. Search for "Language", not "Language:".
- **Changing values.** Leave out names and numbers, which come from placeholders. For "Thread 'Welcome' in forum Announcements", search for "in forum".

## Text that isn't a phrase

What people type on your board isn't a phrase: [posts](../content/threads-and-posts.md), [forum](../forums/index.md) titles, [user group](../groups-and-permissions/user-groups.md) titles and notices are the same in every language.

Some titles you enter in the admin control panel are saved as phrases, though, so you can translate them. They include [thread prefixes](../content/thread-prefixes.md), [custom fields](../content/custom-fields.md), [reactions](../content/reactions.md), [trophies](../members/trophies.md) and [navigation entries](../board/public-navigation.md).

A few longer texts are phrases too: the default privacy policy and terms and rules, and the extra text in the footer of pages and emails. You can edit those together on the **Commonly edited phrases** tab when you edit a language.

## Related

- [Customize a phrase](../../running/appearance/languages/customize-a-phrase.md)
- [Search phrases](../../running/appearance/languages/search-phrases.md)
- [Translate phrases](../../running/appearance/languages/translate-phrases.md)
- [Add a phrase](../../running/appearance/languages/add-a-phrase.md): for text you add to a template
- [Languages](./languages.md): how phrases are grouped and inherited
