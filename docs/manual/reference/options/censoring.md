---
title: Censoring options
description: The options under Setup > Options > Censoring, with what each one controls.
type: reference
covers:
  - option:XF:censorCharacter
  - option:XF:censorWords
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

These [options](../../concepts/board/options.md) are in the **Censoring** group. Administrators change them in the admin control panel at **Setup > Options > Censoring**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Censor character {#censorCharacter}

This character will be repeated for each character in a censored word that does not otherwise have a replacement specified. For example, if "dog" is censored, it may be replaced with "\*\*\*".

- **Option ID:** `censorCharacter`
- **Type:** Text
- **Default:** `*`
- **Read more:** [Censor words](../../running/forums-and-content/posting/censor-words.md)

## Words to censor {#censorWords}

This is a list of words or phrases that are to be censored. If a replacement word or phrase is entered, the censored text will be rewritten to this (for example, replacing "dog" with "cat"). If no replacement is entered, the censored text will be replaced with censor characters (for example, "\*\*\*").

If you wish to match a wildcard at the beginning or end of the matched word, add a "\*" in the correct position. For example, "dog" will not censor "dogs" but "dog\*" will.

- **Option ID:** `censorWords`
- **Type:** Any number of words or phrases, each with an optional replacement
- **Default:** Empty
- **Read more:** [Censor words](../../running/forums-and-content/posting/censor-words.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Censor words](../../running/forums-and-content/posting/censor-words.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
