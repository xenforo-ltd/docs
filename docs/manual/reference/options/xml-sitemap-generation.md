---
title: XML sitemap generation options
description: The options under Setup > Options > XML sitemap generation, with what each one controls.
type: reference
covers:
  - option:XF:sitemapAutoRebuild
  - option:XF:sitemapAutoSubmit
  - option:XF:sitemapExclude
  - option:XF:sitemapExtraUrls
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 30
---

These [options](../../concepts/board/options.md) are in the **XML sitemap generation** group. Administrators change them in the admin control panel at **Setup > Options > XML sitemap generation**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Automatically build sitemap {#sitemapAutoRebuild}

If this option is enabled, the sitemap will be rebuilt automatically periodically. If this option is disabled, the sitemap will only be updated when it is rebuilt manually through _Tools > Rebuild caches_. The current sitemap can be accessed via `sitemap.php`.

- **Option ID:** `sitemapAutoRebuild`
- **Type:** On or off
- **Default:** On
- **Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

## Automatically submit sitemap to search engines {#sitemapAutoSubmit}

Once a sitemap is built, if this option is enabled, the updated version will be automatically submitted to the search engines specified. `{$url}` is replaced with your sitemap URL automatically. If this option is not enabled, search engines will only know about the sitemap if it is listed in `robots.txt` or if you manually submit it to them.

**Note:** Most search engines no longer support sitemap pings and this option should be considered to be deprecated.

- **Option ID:** `sitemapAutoSubmit`
- **Type:** On or off, with text on several lines
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

## Included sitemap content {#sitemapExclude}

If you wish to exclude certain content types from the sitemap, that can be done here. Note that content must be guest accessible to be included in the sitemap, regardless of this setting.

- **Option ID:** `sitemapExclude`
- **Type:** Any of the types of content a sitemap can include
- **Default:** All of them
- **Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

## Extra sitemap URLs {#sitemapExtraUrls}

If desired, you may include additional URLs that would not otherwise be included in the sitemap. Place each URL on separate lines. Note that these URLs must match your board URL or they will not be included. Partial URLs will be converted to absolute URLs automatically.

- **Option ID:** `sitemapExtraUrls`
- **Type:** Text, on several lines
- **Default:** Empty
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set up the XML sitemap](../../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
