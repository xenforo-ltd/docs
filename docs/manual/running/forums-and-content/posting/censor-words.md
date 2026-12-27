---
title: Censor words
description: Replace chosen words in content with a censor character or other text.
type: how-to
covers:
  - acp-task:XF:censor-words
replaces:
  - /manual/content/censoring
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Censoring hides words you don't want people to read on your [board](../../../concepts/board/index.md). XenForo shows asterisks, or a replacement you choose, wherever the word is used. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Setup > Options > Censoring**.
2. If you want a character other than `*`, change **Censor character**. XenForo repeats it for each character it hides.
3. In **Words to censor**, enter a word or phrase in an empty **Word or phrase** box. To match more than the exact word, [add an asterisk](#match-parts-of-words).
4. To show other text instead of asterisks, enter it in the **Replacement (optional)** box beside it.
5. Repeat for each word. XenForo adds another empty row as you fill in the last one.
6. Select **Save**.

### Match parts of words

Capital letters make no difference: `dog` also matches "Dog" and "DOG". An asterisk at the start or end of the word also matches longer words. Only the part you entered is hidden, not the rest of the word:

| You enter | "dog" | "dogs" | "hotdog" |
| --- | --- | --- | --- |
| `dog` | \*\*\* | dogs | hotdog |
| `dog*` | \*\*\* | \*\*\*s | hotdog |
| `*dog` | \*\*\* | dogs | hot\*\*\* |
| `*dog*` | \*\*\* | \*\*\*s | hot\*\*\* |

An asterisk in the middle of a word doesn't match other letters. Be careful with short words: `*hell*` also changes "hello" and "shell".

## What censoring affects

Censoring changes what people see, not what's stored. It applies at once to messages that are already on the board, and to everyone who reads them, including staff. It covers:

- **Text members write**, such as [posts](../../../concepts/content/threads-and-posts.md), thread titles, direct messages, polls and the location on a profile. Someone who edits a censored message sees the original text.
- **Links and images.** If a web address contains a censored word, XenForo shows text instead of the link or image.
- **Usernames, custom titles and [tags](../../../using/posting/tag-a-thread.md).** Members can't choose one that contains a censored word. Usernames they already have stay as they are.

## Check that it worked

Open a post that contains one of the words, or write such a post in a [forum](../../../concepts/forums/index.md) that only staff can see. The word is replaced.

## Undo the change

Clear the word from its box in **Words to censor** and select **Save**. The original text shows again. The exception is a quote made while the word was censored: it keeps the replacement.

## Related

- [Censoring options](../../../reference/options/censoring.md)
- [Set up spam checks](../../spam-and-safety/spam/set-up-spam-checks.md): hold or refuse messages that contain certain phrases, instead of changing how they look
- [Change an option](../../system/admin-control-panel/change-an-option.md)
