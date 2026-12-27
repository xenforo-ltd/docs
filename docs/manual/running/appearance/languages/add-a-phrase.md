---
title: Add a phrase
description: Create your own phrase, so that text you add to a template or a message to members can be translated.
type: how-to
covers:
  - acp-task:XF:add-a-phrase
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [phrase](../../../concepts/styles-and-languages/phrases.md) is a named piece of text that can have a different version in each [language](../../../concepts/styles-and-languages/languages.md). Add your own when you put text in a [template](../../../concepts/styles-and-languages/templates.md), an advertisement, or an email, alert or direct message to members, and your board has more than one language. With one language, you can type the text where you need it instead. You need to be an administrator with the **Manage languages and phrases** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Choose a title: the name you'll use to refer to the phrase. Use only letters, numbers and underscores, up to 100 characters. Start it with a prefix of your own, as in `custom_welcome_text`, so that it's unlikely to match a phrase from XenForo or an [add-on](../../../concepts/board/add-ons.md).

[Search phrases](./search-phrases.md) to check that the title isn't taken. If it belongs to one of XenForo's or an add-on's phrases, XenForo doesn't warn you: your text replaces theirs in that language.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Languages & phrases > Phrases**.
2. Check the language named above the list, after **Language:**. To change it, select it and choose another.
3. Select **Add phrase**.
4. Enter the **Title** and the **Phrase text**. The text can include HTML.
5. Select **Save and exit**.
6. Repeat these steps, with the same title, in every language that has **(No parent)** as its **Parent language**. In the list at **Appearance > Languages & phrases > Languages**, those are the ones that aren't indented under another. The phrase exists only in the language you add it to and the languages below it. A language without it shows the title instead of the text.
7. Put the phrase where you want the text to appear:
   - In a template or an [advertisement](../navigation-and-widgets/create-an-advertisement.md), use the `phrase()` function:

     ```html
     {{ phrase('custom_welcome_text') }}
     ```

   - In an [email](../../communication-and-seo/communication/email-members.md), [alert](../../communication-and-seo/communication/send-an-alert.md) or [direct message](../../communication-and-seo/communication/message-members.md) that you send to members from the admin control panel, use the title in braces. Each person gets the text in their own language:

     ```text
     {phrase:custom_welcome_text}
     ```

To translate the phrase for a language that has a parent, [customize it](./customize-a-phrase.md) in that language.

## Check that it worked

Open the page that uses the phrase in each of your languages. For an email or an alert, use **Send test** before you send it, which sends it only to you. For a direct message, select **Preview** on the confirmation page. It shows the text in the language of your admin control panel. If you see `custom_welcome_text` instead of your text, the title is misspelled or the phrase is missing from that language.

## Undo the change

1. Remove the phrase from the template or advertisement first. Otherwise the page shows its title.
2. Go to **Appearance > Languages & phrases > Phrases**, choose the language, and select the phrase.
3. Select **Revert** at the top of the page, then select **Revert** again to confirm. As the phrase has no original to go back to, this deletes it from the language.
4. Repeat steps 2 and 3 in each language you added it to.

## Related

- [Template syntax](../../../concepts/styles-and-languages/template-syntax.md): how `phrase()` and other functions work
- [Edit a template](../styles/templates/edit-a-template.md)
- [Translate phrases](./translate-phrases.md)
