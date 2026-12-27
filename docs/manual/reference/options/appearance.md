---
title: Appearance options
description: The options under Setup > Options > Appearance, with what each one controls.
type: reference
covers:
  - option:XF:adsDisallowedTemplates
  - option:XF:defaultEmailStyleId
  - option:XF:defaultLanguageId
  - option:XF:defaultStyleId
  - option:XF:embedTemplateNames
  - option:XF:extraFaIcons
replaces: []
verified: ""
sidebar_position: 3
---

These [options](../../concepts/board/options.md) are in the **Appearance** group. Administrators change them in the admin control panel at **Setup > Options > Appearance**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Default style {#defaultStyleId}

- **Option ID:** `defaultStyleId`
- **Type:** One of your styles
- **Default:** The style with the ID `1`
- **Read more:** [Choose a style](../../using/settings/choose-a-style.md), [Set the default style](../../running/appearance/styles/set-the-default-style.md)

## Default email style {#defaultEmailStyleId}

- **Option ID:** `defaultEmailStyleId`
- **Type:** One of your styles
- **Default:** Use default style
- **Also in:** **Setup > Options > Email options**

## Default language {#defaultLanguageId}

- **Option ID:** `defaultLanguageId`
- **Type:** One of your languages
- **Default:** The language with the ID `1`
- **Read more:** [Choose a language](../../using/settings/choose-a-language.md), [Set the default language](../../running/appearance/languages/set-the-default-language.md)

## Prevent ads showing in these templates {#adsDisallowedTemplates}

You may want to prevent all ads from showing within certain templates, such as errors or other pages that may be against your ad provider's ToS. List those templates here.

- **Option ID:** `adsDisallowedTemplates`
- **Type:** Text, on several lines
- **Default:** `error`, `login`, `login_password_confirm`, `login_two_step`, `message_page`, `register_complete`, `register_connected_account`, `register_confirm`, `register_form`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md)

## Additional icons to include in sprites {#extraFaIcons}

Icons are grouped into sprites to improve performance. Icons in use are typically inferred automatically, but you may include additional icons by entering them here. Enter one icon class per line. For example, enter "fa-acorn" to include the Acorn icon in the default variant(s), or enter "fas fa-acorn" to include the Acorn icon in the solid variant.

- **Option ID:** `extraFaIcons`
- **Type:** Text, on several lines
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Use icons in an add-on](../../../devs/guides/templates/use-icons.md)

## Embed template names in HTML {#embedTemplateNames}

If enabled, authenticated administrators will be able to inspect the final rendered HTML and identify the name of the template that controls the output of each page element using `data-template-name` attributes.

- **Option ID:** `embedTemplateNames`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Find which template renders a page](../../running/appearance/styles/templates/find-which-template-to-edit.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set the default style](../../running/appearance/styles/set-the-default-style.md)
- [Find which template renders a page](../../running/appearance/styles/templates/find-which-template-to-edit.md)
- [Set the default language](../../running/appearance/languages/set-the-default-language.md)
- [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md)
- [Choose a style](../../using/settings/choose-a-style.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
