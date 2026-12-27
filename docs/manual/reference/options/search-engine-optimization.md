---
title: Search engine optimization (SEO) options
description: The options under Setup > Options > Search engine optimization (SEO), with what each one controls.
type: reference
covers:
  - option:XF:googleAnalyticsAnonymize
  - option:XF:googleAnalyticsWebPropertyId
  - option:XF:indexNow
replaces: []
verified: ""
sidebar_position: 19
---

These [options](../../concepts/board/options.md) are in the **Search engine optimization (SEO)** group. Administrators change them in the admin control panel at **Setup > Options > Search engine optimization (SEO)**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Google Analytics web property ID {#googleAnalyticsWebPropertyId}

You may enter your [Google Analytics](https://www.google.com/analytics/) web property ID here to have the Analytics HTML automatically added to your public-facing pages.

- **Option ID:** `googleAnalyticsWebPropertyId`
- **Type:** Text
- **Default:** Empty
- **Also in:** **Setup > Options > Statistics and metrics**
- **Read more:** [Add Google Analytics](../../running/communication-and-seo/integrations/add-google-analytics.md)

## Anonymize IP addresses for Google Analytics {#googleAnalyticsAnonymize}

If Google Analytics is enabled above and you wish to anonymize IP addresses, you can enable this option.

- **Option ID:** `googleAnalyticsAnonymize`
- **Type:** On or off
- **Default:** Off
- **Also in:** **Setup > Options > Statistics and metrics**
- **Read more:** [Add Google Analytics](../../running/communication-and-seo/integrations/add-google-analytics.md)

## Enable support for IndexNow {#indexNow}

IndexNow offers a way to inform supported search engines about new and updated content on your site allowing them to prioritise crawling the right content. You may learn more about IndexNow and supported search engines [indexnow.org](https://www.indexnow.org).

- **Option ID:** `indexNow`
- **Type:** Its own control, saved as several values
- **Default:** Off
- **Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Use full friendly URLs](./basic.md#useFriendlyUrls)
- [Include content title in URLs](./basic.md#includeTitleInUrls)
- [Include emoji in content title in URLs](./basic.md#includeEmojiInTitles)
- [Convert URLs to page titles](./message.md#urlToPageTitle)
- [Show signatures to guests](./message.md#guestShowSignatures)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Add Google Analytics](../../running/communication-and-seo/integrations/add-google-analytics.md)
- [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
