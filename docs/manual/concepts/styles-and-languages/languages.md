---
title: Languages
description: "How a language holds your board's translated text, inherits it from a parent language, and sets how dates, times and numbers look."
type: explanation
covers:
  - concept:XF:languages
replaces:
  - /manual/appearance/languages
  - /manual/appearance/ui-text/languages
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A language in XenForo is a set of wording for your board, together with rules for writing dates, times, numbers and currency. It covers the text XenForo shows, such as buttons, menus and emails, but not what members write. Administrators add languages to offer the board in more than one language, or edit the one they have to change its wording.

A board starts with one language, **English (US)**. You can have as many as you like, under **Appearance > Languages & phrases > Languages**. Managing languages and phrases needs the **Manage languages and phrases** [administrator permission](../groups-and-permissions/administrators.md).

## What a language contains

A language has two parts:

- **[Phrases](./phrases.md)**: the pieces of text XenForo shows. The phrase for the button that posts a reply reads "Post reply" in English (US), and a French language would hold its French translation.
- **Settings**: how dates, times, numbers and punctuation are written, and which direction text runs.

Your own content isn't part of a language. [Forum](../forums/index.md) titles, notices and [posts](../content/threads-and-posts.md) appear as they were typed, whichever language the reader uses.

## Who sees which language

Members choose a language in their preferences, and guests can pick one from the language chooser in the footer of the page. Anyone who hasn't chosen sees the default language, which you set with the **Default language** option (in the [appearance options](../../reference/options/appearance.md)). Emails to a member use the member's language too.

If you turn off **Allow user selection** on a language's edit page, only administrators can use it. Members who had chosen it see the default language instead. This is useful while you're still translating. The default language must stay selectable.

If you [delete a language](../../running/appearance/languages/delete-a-language.md), its translations go with it, and its members move to the default language.

## How inheritance works

A language can have a parent, set in **Parent language**. It uses every phrase from its parent except the ones it has its own version of. A language whose parent is **(No parent)** falls back to XenForo's original US English text.

Say you want UK English. Create a language with English (US) as its parent and change only the phrases with a word spelled differently, such as "color". Every other phrase comes from English (US), including any you have reworded there. If you reword one later, UK English follows.

The same fallback is why a partly translated language still works: untranslated phrases appear in the parent's text.

:::note
Only phrases are inherited. Each language has its own date, time and number settings, and changing them in the parent doesn't change the child.
:::

## Date, time and number settings

These settings are on the language's edit page. The ones with the widest effect are:

| Setting | What it controls |
| --- | --- |
| **Locale** | The language and region that each page declares to browsers, such as English (UK) |
| **Text direction** | **Left-to-right**, or **Right-to-left** for languages such as Arabic and Hebrew. Right-to-left also mirrors the page layout |
| **Decimal point character** and **Thousands separator** | How numbers are written: 1,234.5 or 1.234,5 |
| **Label separator** | What follows a label, such as the colon in "Language:" |
| **Currency format** | Where the currency symbol goes |
| **Date format** and **Time format** | How dates and times are written, such as "Aug 29, 2026" or "29/8/26", and "6:30 PM" or "18:30" |

XenForo uses **Date format** for older dates. Within the past week it shows wording such as "5 minutes ago", "Today at 6:30 PM" or "Monday at 6:30 PM", which comes from phrases. The **Short date format** tab has separate formats for abbreviated dates, such as "45m" for 45 minutes ago.

A member can't choose a date format separately from their language. If some members want day-first dates and others month-first, offer a language for each. The time zone is different: it's each member's own setting, not part of the language.

## Getting a translation

XenForo supplies its text in US English. For another language, you can install a language pack, a file that someone else has translated and exported from their board, or translate the phrases yourself. [Add-ons](../board/add-ons.md) bring phrases of their own, so a language pack that covers only XenForo leaves your add-ons untranslated.

After an upgrade, new phrases appear in the parent's text until they're translated. See [Outdated templates and phrases](./outdated-templates-and-phrases.md).

## Related

- [Create a language](../../running/appearance/languages/create-a-language.md)
- [Install a language pack](../../running/appearance/languages/install-a-language-pack.md)
- [Set the default language](../../running/appearance/languages/set-the-default-language.md)
- [Let members choose a language](../../running/appearance/languages/let-members-choose-a-language.md)
- [Choose a language](../../using/settings/choose-a-language.md): how members and guests switch
