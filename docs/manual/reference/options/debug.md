---
title: Debug options
description: The options under Setup > Options > Debug options, with what each one controls.
type: reference
covers:
  - option:XF:currentVersionId
  - option:XF:editorDropdownConfig
  - option:XF:editorToolbarConfig
  - option:XF:extraCaptchaKeys
  - option:XF:iconSpriteLastUpdate
  - option:XF:jsLastUpdate
  - option:XF:privacyPolicyLastUpdate
  - option:XF:pushKeysVAPID
  - option:XF:termsLastUpdate
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

These [options](../../concepts/board/options.md) are in the **Debug options** group. Administrators change them in the admin control panel at **Setup > Options > Debug options**. XenForo shows this group only in [debug mode](../../../devs/concepts/add-ons/debugging.md).

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Current version ID {#currentVersionId}

- **Option ID:** `currentVersionId`
- **Type:** A whole number, 1 or more
- **Default:** 1000011
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Extra CAPTCHA keys {#extraCaptchaKeys}

This option can't be edited manually. It is edited only via the "captcha" option.

- **Option ID:** `extraCaptchaKeys`
- **Type:** Can't be changed in the list of options
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Add a CAPTCHA provider](../../../devs/guides/payments-captcha-and-spam/add-a-captcha-provider.md)

## Push VAPID keys {#pushKeysVAPID}

This option can't be edited manually. It is edited only via the "enablePush" option.

- **Option ID:** `pushKeysVAPID`
- **Type:** Can't be changed in the list of options
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md)

## Editor toolbar config {#editorToolbarConfig}

This option can't be edited manually. It is edited only via the "BB code button manager" page.

- **Option ID:** `editorToolbarConfig`
- **Type:** Can't be changed in the list of options
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Customize the editor toolbar](../../running/forums-and-content/posting/customize-the-editor-toolbar.md), [Add an editor button or dialog](../../../devs/guides/bb-code/add-an-editor-button.md), [Format text in the editor](../../using/editor/format-text.md)

## Editor dropdown config {#editorDropdownConfig}

This option can't be edited manually. It is edited only via the "BB code button manager" page.

- **Option ID:** `editorDropdownConfig`
- **Type:** Can't be changed in the list of options
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Customize the editor toolbar](../../running/forums-and-content/posting/customize-the-editor-toolbar.md)

## JavaScript last update {#jsLastUpdate}

The Unix time stamp of the last JS update. This can be changed to force a JS recache even if the XF version doesn't change.

- **Option ID:** `jsLastUpdate`
- **Type:** A whole number, 0 or more
- **Default:** 0
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Add JavaScript to an add-on](../../../devs/guides/javascript/add-javascript.md)

## Icon sprite last update {#iconSpriteLastUpdate}

The Unix time stamp of the last icon sprite update.

- **Option ID:** `iconSpriteLastUpdate`
- **Type:** A whole number, 0 or more
- **Default:** 0
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Privacy policy last update {#privacyPolicyLastUpdate}

The Unix time stamp of the last privacy policy update.

- **Option ID:** `privacyPolicyLastUpdate`
- **Type:** A whole number, 0 or more
- **Default:** 0
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Accept updated terms and privacy policy](../../using/account/accept-updated-terms.md), [Require acceptance of a privacy policy](../../running/spam-and-safety/terms-and-privacy/make-members-accept-an-updated-privacy-policy.md)

## Terms and rules last update {#termsLastUpdate}

The Unix time stamp of the last terms and rules update.

- **Option ID:** `termsLastUpdate`
- **Type:** A whole number, 0 or more
- **Default:** 0
- **Shown:** only in [debug mode](../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Accept updated terms and privacy policy](../../using/account/accept-updated-terms.md), [Require acceptance of new terms](../../running/spam-and-safety/terms-and-privacy/make-members-accept-updated-terms.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Enhanced search enabled](../../official-add-ons/enhanced-search/reference/options.md#xfesEnabled) (Enhanced Search)
- [Enhanced search config](../../official-add-ons/enhanced-search/reference/options.md#xfesConfig) (Enhanced Search)
- [Enhanced search recency relevance](../../official-add-ons/enhanced-search/reference/options.md#xfesRecencyRelevance) (Enhanced Search)
- [Enhanced search similar threads](../../official-add-ons/enhanced-search/reference/options.md#xfesSimilarThreads) (Enhanced Search)
- [Enhanced search similar threads excluded forums](../../official-add-ons/enhanced-search/reference/options.md#xfesSimilarThreadsExcludedForums) (Enhanced Search)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Customize the editor toolbar](../../running/forums-and-content/posting/customize-the-editor-toolbar.md)
- [Accept updated terms and privacy policy](../../using/account/accept-updated-terms.md)
- [Require acceptance of new terms](../../running/spam-and-safety/terms-and-privacy/make-members-accept-updated-terms.md)
- [Require acceptance of a privacy policy](../../running/spam-and-safety/terms-and-privacy/make-members-accept-an-updated-privacy-policy.md)
- [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
