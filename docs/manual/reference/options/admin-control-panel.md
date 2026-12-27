---
title: Admin control panel options
description: The options under Setup > Options > Admin control panel, with what each one controls.
type: reference
covers:
  - option:XF:acpSearchExclude
  - option:XF:adminRequireTfa
  - option:XF:emailFileCheckWarning
  - option:XF:templateHistoryLength
replaces: []
verified: ""
sidebar_position: 2
---

These [options](../../concepts/board/options.md) are in the **Admin control panel** group. Administrators change them in the admin control panel at **Setup > Options > Admin control panel**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Send file health check warning emails: {#emailFileCheckWarning}

If enabled, and no email address is provided, the warning emails will be sent to the [contact email address](./basic.md#contactEmailAddress).

- **Option ID:** `emailFileCheckWarning`
- **Type:** On or off, with text
- **Default:** On
- **Read more:** [Run a file health check](../../installing/maintenance/check-file-health.md)

## Template history length {#templateHistoryLength}

The number of days to maintain template edit history records. Use 0 to never remove history.

- **Option ID:** `templateHistoryLength`
- **Type:** A whole number, 0 or more, in days
- **Default:** 30 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [View or restore a template's history](../../running/appearance/styles/templates/view-template-history.md)

## Require two-step verification to access the admin control panel {#adminRequireTfa}

If enabled, admins will not be able to access the control panel until they have activated two-step verification. This will not affect users currently logged into the control panel until their next login.

- **Option ID:** `adminRequireTfa`
- **Type:** On or off
- **Default:** Off
- **Read more:** [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md), [Set up two-step verification](../../using/account/two-step-verification.md), [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md)

## Quick search content types {#acpSearchExclude}

When using the quick search facility in the control panel, content from the following types will be searched. Disabling content types here may speed-up searching slightly.

- **Option ID:** `acpSearchExclude`
- **Type:** Any of the types of content the quick search can find
- **Default:** All of them
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Add a control panel search handler](../../../devs/guides/search/add-a-control-panel-search-handler.md), [Search the admin control panel](../../running/system/admin-control-panel/search-the-admin-control-panel.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Run a file health check](../../installing/maintenance/check-file-health.md)
- [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md)
- [View or restore a template's history](../../running/appearance/styles/templates/view-template-history.md)
- [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md)
- [Search the admin control panel](../../running/system/admin-control-panel/search-the-admin-control-panel.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
