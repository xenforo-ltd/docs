---
title: External service provider options
description: The options under Setup > Options > External service providers, with what each one controls.
type: reference
covers:
  - option:XF:geoLocationUrl
  - option:XF:ipInfoUrl
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

These [options](../../concepts/board/options.md) are in the **External service providers** group. Administrators change them in the admin control panel at **Setup > Options > External service providers**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## IP information URL {#ipInfoUrl}

Specify a URL to be used for requesting more information about an IP address. The URL must include `{ip}`, which will be replaced with the actual IP address.

- **Option ID:** `ipInfoUrl`
- **Type:** Text
- **Default:** `https://whatismyipaddress.com/ip/{ip}`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Spam management**
- **Read more:** [Look up information about an IP address](../../moderating/members/look-up-an-ip-address.md)

## Location information URL {#geoLocationUrl}

The URL specified here will be used to give information (such as a map) about a physical location. The URL must include a `{location}` token.

- **Option ID:** `geoLocationUrl`
- **Type:** Text
- **Default:** `https://maps.google.com/maps?q={location}`
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Look up information about an IP address](../../moderating/members/look-up-an-ip-address.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
